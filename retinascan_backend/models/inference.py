"""Two-stage retinal screening inference.

Stage 1: 4-class disease detection (Normal / Cataract / Diabetic / Glaucoma).
Stage 2: DR severity grading — only runs when Stage 1 == "Diabetic".

Models are loaded once at startup. Stage-1 class order is read from labels.json
(written by the training script) so the app and model can never disagree.
"""

import json

import numpy as np
import tensorflow as tf

import config

_disease_model = None
_severity_model = None
_disease_labels = None


def load_models():
    """Load both models + labels. Raises a clear error if anything is missing."""
    global _disease_model, _severity_model, _disease_labels

    if not config.DISEASE_MODEL_PATH.exists():
        raise FileNotFoundError(
            f"{config.DISEASE_MODEL_PATH.name} not found in models/. "
            "Run training/train_disease_model.py first to create it."
        )
    if not config.DISEASE_LABELS_PATH.exists():
        raise FileNotFoundError(
            f"{config.DISEASE_LABELS_PATH.name} not found in models/. "
            "It is written by training/train_disease_model.py alongside the model."
        )
    if not config.DR_SEVERITY_MODEL_PATH.exists():
        raise FileNotFoundError(
            f"{config.DR_SEVERITY_MODEL_PATH.name} not found in models/. "
            "Copy EfficientNetB3/model/diabetic_retinopathy_fixed.keras there."
        )

    labels_data = json.loads(config.DISEASE_LABELS_PATH.read_text(encoding="utf-8"))
    _disease_labels = labels_data["classes"]

    _disease_model = tf.keras.models.load_model(config.DISEASE_MODEL_PATH, compile=False)
    _severity_model = tf.keras.models.load_model(config.DR_SEVERITY_MODEL_PATH, compile=False)


def get_disease_model():
    return _disease_model


def get_severity_model():
    return _severity_model


def preprocess(pil_image):
    """Resize + EfficientNet-preprocess a PIL image into a (1,H,W,3) batch."""
    img = pil_image.convert("RGB").resize((config.IMG_SIZE, config.IMG_SIZE))
    arr = np.array(img).astype("float32")
    arr = tf.keras.applications.efficientnet.preprocess_input(arr)
    return np.expand_dims(arr, axis=0)


def predict(pil_image):
    """Run the two-stage pipeline. Returns a dict of results.

    Keys: disease, disease_index, confidence, input (the preprocessed batch),
          severity, severity_index, severity_confidence (last three None unless
          the disease is Diabetic).
    """
    if _disease_model is None:
        raise RuntimeError("Models not loaded. Call load_models() at startup.")

    x = preprocess(pil_image)

    probs = _disease_model.predict(x, verbose=0)[0]
    idx = int(np.argmax(probs))
    disease = _disease_labels[idx]

    result = {
        "disease": disease,
        "disease_index": idx,
        "confidence": float(probs[idx]),
        "input": x,
        "severity": None,
        "severity_index": None,
        "severity_confidence": None,
    }

    if disease == config.DIABETIC_LABEL:
        sprobs = _severity_model.predict(x, verbose=0)[0]
        sidx = int(np.argmax(sprobs))
        result["severity"] = config.DR_SEVERITY_CLASSES[sidx]
        result["severity_index"] = sidx
        result["severity_confidence"] = float(sprobs[sidx])

    return result
