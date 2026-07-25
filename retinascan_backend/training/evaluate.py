"""Evaluate the trained models and produce confusion matrices.

Stage 1 (disease): a REAL confusion matrix on the held-out validation split
(same seed/split as training), plus a per-class precision/recall/F1 report.

Stage 2 (DR severity): this dataset has NO severity ground-truth labels, so a
true confusion matrix is not possible. We instead report (a) a sanity check on
the 5 labelled sample images shipped with the old project, and (b) the severity
prediction distribution over all diabetic_retinopathy images.

Run from retinascan/ with the venv python. Saves PNGs to reports/eval/.
"""
import sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8", errors="backslashreplace")
    except Exception:
        pass

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import numpy as np
import tensorflow as tf
from sklearn.metrics import confusion_matrix, classification_report

import config
from models import inference

IMG_SIZE = config.IMG_SIZE
BATCH = 32
SEED = 123
VAL_SPLIT = 0.2

OUT_DIR = config.BASE_DIR / "reports" / "eval"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def find_dataset_root():
    root = config.DATASET_DIR
    for _ in range(10):
        subs = [d for d in root.iterdir() if d.is_dir() and not d.name.startswith(".")]
        if len(subs) == 1:
            root = subs[0]
        else:
            break
    return root


def plot_cm(cm, labels, title, path, normalize=False):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    data = cm.astype("float")
    if normalize:
        data = data / data.sum(axis=1, keepdims=True).clip(min=1)

    fig, ax = plt.subplots(figsize=(6.5, 5.5))
    im = ax.imshow(data, cmap="Blues", vmin=0, vmax=data.max() if data.max() else 1)
    ax.set_xticks(range(len(labels)))
    ax.set_yticks(range(len(labels)))
    ax.set_xticklabels(labels, rotation=35, ha="right")
    ax.set_yticklabels(labels)
    ax.set_xlabel("Predicted")
    ax.set_ylabel("True")
    ax.set_title(title)
    for i in range(len(labels)):
        for j in range(len(labels)):
            val = cm[i, j]
            txt = f"{val}" if not normalize else f"{data[i, j]*100:.0f}%"
            ax.text(j, i, txt, ha="center", va="center",
                    color="white" if data[i, j] > data.max() * 0.6 else "black",
                    fontsize=10)
    fig.colorbar(im, fraction=0.046, pad=0.04)
    fig.tight_layout()
    fig.savefig(path, dpi=130)
    plt.close(fig)
    print(f"  saved {path}")


def eval_disease():
    print("\n" + "=" * 68)
    print("STAGE 1 — DISEASE MODEL: confusion matrix on validation split")
    print("=" * 68)
    root = find_dataset_root()

    val_ds = tf.keras.utils.image_dataset_from_directory(
        root, validation_split=VAL_SPLIT, subset="validation", seed=SEED,
        image_size=(IMG_SIZE, IMG_SIZE), batch_size=BATCH, label_mode="int",
    )
    raw_names = val_ds.class_names
    canon = {"normal": "Normal", "cataract": "Cataract", "glaucoma": "Glaucoma",
             "diabetic_retinopathy": "Diabetic"}
    labels = [canon.get(n, n.title()) for n in raw_names]

    preprocess = tf.keras.applications.efficientnet.preprocess_input
    model = inference.get_disease_model()

    y_true, y_pred = [], []
    for x, y in val_ds:
        probs = model.predict(preprocess(x), verbose=0)
        y_pred.extend(np.argmax(probs, axis=1).tolist())
        y_true.extend(y.numpy().tolist())

    y_true, y_pred = np.array(y_true), np.array(y_pred)
    cm = confusion_matrix(y_true, y_pred, labels=list(range(len(labels))))

    print(f"\nValidation images: {len(y_true)}")
    print("\nConfusion matrix (rows = TRUE, cols = PREDICTED):")
    header = "true\\pred".ljust(12) + "".join(l[:9].rjust(11) for l in labels)
    print(header)
    for i, l in enumerate(labels):
        row = l.ljust(12) + "".join(str(cm[i, j]).rjust(11) for j in range(len(labels)))
        print(row)

    print("\nPer-class report:")
    print(classification_report(y_true, y_pred, target_names=labels, digits=3))

    plot_cm(cm, labels, "Stage 1 — Disease (counts)", OUT_DIR / "disease_confusion.png")
    plot_cm(cm, labels, "Stage 1 — Disease (row-normalized)",
            OUT_DIR / "disease_confusion_norm.png", normalize=True)


def eval_dr():
    print("\n" + "=" * 68)
    print("STAGE 2 — DR SEVERITY MODEL")
    print("=" * 68)
    sev_labels = config.DR_SEVERITY_CLASSES
    sev_model = inference.get_severity_model()
    preprocess = tf.keras.applications.efficientnet.preprocess_input

    # (a) 5 labelled sample images from the old project (tiny sanity check).
    simg = np.load(config.BASE_DIR.parent / "EfficientNetB3" / "model" / "sample_images.npy")
    slab = np.load(config.BASE_DIR.parent / "EfficientNetB3" / "model" / "sample_labels.npy")
    x = preprocess(simg * 255.0)  # samples are [0,1]; model expects [0,255]
    pred = np.argmax(sev_model.predict(x, verbose=0), axis=1)
    print("\n(a) 5 labelled samples (NOT enough for a real matrix):")
    for t, p in zip(slab, pred):
        mark = "OK " if t == p else "XX "
        print(f"    {mark} true={sev_labels[t]:14s} pred={sev_labels[p]}")

    # (b) severity distribution over all diabetic images (no ground truth).
    root = find_dataset_root()
    dr_dir = root / "diabetic_retinopathy"
    files = [f for f in dr_dir.rglob("*") if f.suffix.lower() in {".jpg", ".jpeg", ".png"}]
    from PIL import Image
    from collections import Counter
    dist = Counter()
    for f in files:
        img = Image.open(f).convert("RGB").resize((IMG_SIZE, IMG_SIZE))
        arr = preprocess(np.expand_dims(np.array(img).astype("float32"), 0))
        dist[sev_labels[int(np.argmax(sev_model.predict(arr, verbose=0)[0]))]] += 1
    print(f"\n(b) Severity predicted on all {len(files)} diabetic images (no ground truth):")
    for lab in sev_labels:
        print(f"    {lab:14s}: {dist.get(lab,0)}")


if __name__ == "__main__":
    inference.load_models()
    eval_disease()
    eval_dr()
    print("\nDone. PNGs in reports/eval/")
