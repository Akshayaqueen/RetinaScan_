"""Train the Stage-1 disease-detection model (Normal / Cataract / Diabetic / Glaucoma).

CPU-friendly transfer learning: an ImageNet EfficientNetB0 base is FROZEN and
only a small classification head is trained, which keeps training feasible on a
CPU (Intel Ultra 5). The base is built UNNESTED so Grad-CAM can reach its last
conv layer cleanly at inference time.

Usage:
    cd retinascan
    python training/train_disease_model.py

Expects the Kaggle dataset extracted under retinascan/training/dataset/ with one
subfolder per class (e.g. cataract/, diabetic_retinopathy/, glaucoma/, normal/).
Writes models/disease_model.keras and models/labels.json.
"""

import json
import sys
from collections import Counter
from pathlib import Path

# On Windows the default cp1252 console can't encode the Unicode characters in
# Keras' weight-download progress bar, which crashes training. Force UTF-8.
for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="backslashreplace")
    except Exception:
        pass

# Make the project root importable so we can use config.py.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import numpy as np
import tensorflow as tf
from tensorflow.keras import layers

import config

# ----------------------------------------------------------------------------
# Settings
# ----------------------------------------------------------------------------
IMG_SIZE = config.IMG_SIZE
BATCH_SIZE = 32
VAL_SPLIT = 0.2
SEED = 123

# Two-phase training. Every epoch runs to completion (no EarlyStopping) — the
# best epoch of each phase is checkpointed and the better phase is kept.
HEAD_EPOCHS = 8           # Phase 1: train the head with the base frozen
FINE_TUNE = True          # Phase 2: unfreeze the WHOLE base (BN kept frozen)
FINE_TUNE_EPOCHS = 30     # Phase 2 epochs (full fine-tuning, all run)
LABEL_SMOOTHING = 0.1     # regularization -> better generalization/calibration
FT_PEAK_LR = 1e-4         # peak LR for the cosine-decay fine-tuning schedule

IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".bmp", ".gif"}

# Map raw dataset folder names -> canonical display labels the app expects.
CANONICAL = {
    "normal": "Normal",
    "cataract": "Cataract",
    "glaucoma": "Glaucoma",
    "diabetic_retinopathy": "Diabetic",
    "diabetic retinopathy": "Diabetic",
    "diabetic": "Diabetic",
    "diabeticretinopathy": "Diabetic",
}


def canonical_label(raw_name):
    key = raw_name.strip().lower()
    if key in CANONICAL:
        return CANONICAL[key]
    # Fallback: title-case whatever the folder is named.
    return raw_name.strip().replace("_", " ").title()


def find_dataset_root():
    """Locate the directory that directly contains the class subfolders.

    Handles the common case where a Kaggle zip extracts into one nested folder.
    """
    root = config.DATASET_DIR
    if not root.exists():
        sys.exit(
            f"Dataset folder not found: {root}\n"
            "Download the Kaggle dataset and extract it there (one folder per class)."
        )

    def class_subdirs(p):
        return [d for d in p.iterdir() if d.is_dir() and not d.name.startswith(".")]

    # Descend through any chain of single-subfolder nesting (e.g. a zip that
    # extracts into archive/seg_dataset/<classes>) until we reach the directory
    # that holds the actual class folders.
    for _ in range(10):  # guard against pathological loops
        subdirs = class_subdirs(root)
        if len(subdirs) == 1:
            root = subdirs[0]
        else:
            break

    subdirs = class_subdirs(root)
    if len(subdirs) < 2:
        sys.exit(
            f"Expected multiple class folders inside {root}, found: "
            f"{[d.name for d in subdirs]}"
        )
    return root


def count_images_per_class(root, class_names):
    counts = {}
    for name in class_names:
        n = sum(
            1
            for f in (root / name).rglob("*")
            if f.is_file() and f.suffix.lower() in IMAGE_EXTS
        )
        counts[name] = n
    return counts


def build_model(num_classes):
    """EfficientNetB2 frozen base (built UNNESTED) + small head.

    B2 has more capacity than B0 — needed to separate the hard Glaucoma/Normal
    boundary and push validation accuracy past 0.90. Kept at 224px (shared with
    the severity model) so the app's preprocessing is unchanged.
    """
    base = tf.keras.applications.EfficientNetB2(
        include_top=False,
        weights="imagenet",
        input_shape=(IMG_SIZE, IMG_SIZE, 3),
    )
    base.trainable = False

    # Unnested: reuse the base's own input/output tensors directly so the conv
    # layers are top-level in `model.layers` (Grad-CAM finds `top_activation`).
    inputs = base.input
    x = base.output
    x = layers.GlobalAveragePooling2D(name="global_average_pooling2d")(x)
    x = layers.Dropout(0.3, name="dropout")(x)
    x = layers.Dense(128, activation="relu", name="dense")(x)
    x = layers.Dropout(0.3, name="dropout_1")(x)
    outputs = layers.Dense(num_classes, activation="softmax", name="dense_1")(x)

    return tf.keras.Model(inputs, outputs, name="disease_model"), base


def main():
    root = find_dataset_root()
    print(f"Using dataset root: {root}")

    # Datasets. label_mode='categorical' -> one-hot, matches softmax + CCE.
    train_ds = tf.keras.utils.image_dataset_from_directory(
        root,
        validation_split=VAL_SPLIT,
        subset="training",
        seed=SEED,
        image_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        label_mode="categorical",
    )
    val_ds = tf.keras.utils.image_dataset_from_directory(
        root,
        validation_split=VAL_SPLIT,
        subset="validation",
        seed=SEED,
        image_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        label_mode="categorical",
    )

    raw_class_names = train_ds.class_names  # alphabetical folder names
    canonical_names = [canonical_label(n) for n in raw_class_names]
    num_classes = len(raw_class_names)
    print(f"Raw classes:       {raw_class_names}")
    print(f"Canonical classes: {canonical_names}")

    # Class weights to counter imbalance.
    counts = count_images_per_class(root, raw_class_names)
    total = sum(counts.values())
    class_weight = {
        i: total / (num_classes * max(counts[name], 1))
        for i, name in enumerate(raw_class_names)
    }
    print(f"Image counts: {counts}")
    print(f"Class weights: {class_weight}")

    # Steps per epoch (batches in the training set) — needed for the cosine LR.
    steps_per_epoch = int(tf.data.experimental.cardinality(train_ds).numpy())

    # Stronger, fundus-appropriate augmentation. No vertical flip (retinas have a
    # fixed orientation); brightness/contrast jitter matches real capture variance.
    augment = tf.keras.Sequential(
        [
            layers.RandomFlip("horizontal"),
            layers.RandomRotation(0.10),
            layers.RandomZoom(0.15),
            layers.RandomContrast(0.15),
            layers.RandomBrightness(0.15, value_range=(0, 255)),
        ],
        name="augment",
    )
    preprocess = tf.keras.applications.efficientnet.preprocess_input
    AUTOTUNE = tf.data.AUTOTUNE

    # Label-smoothed loss for both phases.
    loss_fn = tf.keras.losses.CategoricalCrossentropy(label_smoothing=LABEL_SMOOTHING)

    train_ds = (
        train_ds.map(lambda x, y: (augment(x, training=True), y), num_parallel_calls=AUTOTUNE)
        .map(lambda x, y: (preprocess(x), y), num_parallel_calls=AUTOTUNE)
        .prefetch(AUTOTUNE)
    )
    val_ds = val_ds.map(lambda x, y: (preprocess(x), y), num_parallel_calls=AUTOTUNE).prefetch(AUTOTUNE)

    tmp_p1 = config.MODELS_DIR / "_phase1_best.keras"
    tmp_p2 = config.MODELS_DIR / "_phase2_best.keras"

    def fit_all_epochs(mdl, epochs, ckpt_path, tag):
        """Run ALL epochs (no EarlyStopping); checkpoint the best epoch."""
        print(f"\n=== {tag}: {epochs} epochs (every epoch runs; best saved) ===")
        hist = mdl.fit(
            train_ds,
            validation_data=val_ds,
            epochs=epochs,
            class_weight=class_weight,
            callbacks=[
                tf.keras.callbacks.ModelCheckpoint(
                    str(ckpt_path), monitor="val_accuracy",
                    save_best_only=True, verbose=0,
                )
            ],
        )
        best = max(hist.history["val_accuracy"])
        print(f"{tag} best validation accuracy: {best:.3f}")
        return best

    # ---- Phase 1: head only (base frozen) ----
    model, base = build_model(num_classes)
    model.compile(optimizer=tf.keras.optimizers.Adam(1e-3),
                  loss=loss_fn, metrics=["accuracy"])
    p1_best = fit_all_epochs(model, HEAD_EPOCHS, tmp_p1, "Phase 1 (head, frozen base)")

    best_ckpt, best_acc = tmp_p1, p1_best

    # ---- Phase 2: full fine-tuning (unfreeze the WHOLE base, BN frozen) ----
    if FINE_TUNE:
        # Continue from Phase 1's best head weights.
        model = tf.keras.models.load_model(tmp_p1, compile=False)
        for layer in model.layers:
            layer.trainable = True
        # Keep every BatchNormalization frozen — unfreezing BN under a tiny lr
        # would corrupt the ImageNet running statistics and tank accuracy.
        bn_frozen = 0
        for layer in model.layers:
            if isinstance(layer, tf.keras.layers.BatchNormalization):
                layer.trainable = False
                bn_frozen += 1
        print(f"Unfroze full base; kept {bn_frozen} BatchNorm layers frozen.")
        # Cosine-decay LR: start at FT_PEAK_LR and smoothly anneal toward ~0 over
        # all fine-tune epochs. This escapes the plateau a flat 1e-5 got stuck at.
        cosine_lr = tf.keras.optimizers.schedules.CosineDecay(
            initial_learning_rate=FT_PEAK_LR,
            decay_steps=steps_per_epoch * FINE_TUNE_EPOCHS,
            alpha=0.01,  # floor at 1% of the peak LR
        )
        model.compile(optimizer=tf.keras.optimizers.Adam(cosine_lr),
                      loss=loss_fn, metrics=["accuracy"])
        p2_best = fit_all_epochs(model, FINE_TUNE_EPOCHS, tmp_p2, "Phase 2 (full fine-tune)")
        if p2_best >= p1_best:
            print(f"Fine-tuning improved: {p1_best:.3f} -> {p2_best:.3f}")
            best_ckpt, best_acc = tmp_p2, p2_best
        else:
            print(f"Fine-tuning did not help ({p2_best:.3f} < {p1_best:.3f}); keeping Phase 1.")

    # ---- Robust save (Fix 1): move the best weights into a FRESH, cleanly-built
    # model, then save. A fresh graph + set_weights avoids the EfficientNet
    # save/reload accuracy drop seen when re-serializing a fitted model. ----
    best_model = tf.keras.models.load_model(best_ckpt, compile=False)
    final_model, _ = build_model(num_classes)          # clean, frozen-base graph
    final_model.set_weights(best_model.get_weights())  # copy trained weights in
    final_model.save(config.DISEASE_MODEL_PATH)

    labels = {"classes": canonical_names, "source_dirs": raw_class_names}
    config.DISEASE_LABELS_PATH.write_text(json.dumps(labels, indent=2), encoding="utf-8")

    # ---- Verify the DEPLOYED model: reload from disk and measure on val ----
    reloaded = tf.keras.models.load_model(config.DISEASE_MODEL_PATH, compile=False)
    reloaded.compile(loss="categorical_crossentropy", metrics=["accuracy"])
    reload_acc = reloaded.evaluate(val_ds, verbose=0)[1]

    # Clean up temp checkpoints.
    for p in (tmp_p1, tmp_p2):
        p.unlink(missing_ok=True)

    print("\n" + "=" * 60)
    print(f"Best (in-training) validation accuracy : {best_acc:.3f}")
    print(f"Reloaded-from-disk validation accuracy : {reload_acc:.3f}  <-- what the app uses")
    if abs(best_acc - reload_acc) > 0.02:
        print("WARNING: reload drop detected — the saved model differs from training.")
    print(f"Saved model  -> {config.DISEASE_MODEL_PATH}")
    print(f"Saved labels -> {config.DISEASE_LABELS_PATH}")
    print("=" * 60)


if __name__ == "__main__":
    main()
