"""Grad-CAM explainability with a guaranteed fallback.

`generate_gradcam` tries proper Grad-CAM against the last 4D (conv) feature map.
If that fails for any reason (e.g. the reused severity model nests its
EfficientNetB3 base as a single layer, which can cause "graph disconnected"
errors), it falls back to input-gradient saliency — the method already proven
in EfficientNetB3/gradcam.py. In the worst case it returns False and the caller
simply omits the heatmap. A heatmap failure can never crash a scan.
"""

import numpy as np
import tensorflow as tf
import cv2

import config


def _last_4d_layer_output(model):
    """Return the output tensor of the last layer with a rank-4 (H,W,C) shape.

    Works for both the unnested Stage-1 model (finds e.g. `top_activation`) and
    the nested severity model (finds the EfficientNetB3 base sub-model output).
    """
    for layer in reversed(model.layers):
        try:
            shape = layer.output.shape
        except Exception:
            continue
        if shape is not None and len(shape) == 4:
            return layer.output
    return None


def _grad_cam(model, img_array, class_index):
    """Proper Grad-CAM. Raises if the graph can't be wired to a conv output."""
    conv_output = _last_4d_layer_output(model)
    if conv_output is None:
        raise ValueError("No 4D conv feature map found for Grad-CAM.")

    grad_model = tf.keras.Model(model.inputs, [conv_output, model.output])

    img_tensor = tf.convert_to_tensor(img_array)
    with tf.GradientTape() as tape:
        conv_out, preds = grad_model(img_tensor)
        loss = preds[:, class_index]

    grads = tape.gradient(loss, conv_out)              # (1, H, W, C)
    if grads is None:
        raise ValueError("Gradient did not flow to conv output.")

    pooled = tf.reduce_mean(grads, axis=(0, 1, 2))     # (C,)
    conv_out = conv_out[0]                             # (H, W, C)
    heatmap = tf.reduce_sum(conv_out * pooled, axis=-1)  # (H, W)
    heatmap = tf.nn.relu(heatmap)
    heatmap = heatmap / (tf.reduce_max(heatmap) + 1e-8)
    return heatmap.numpy()


def _saliency(model, img_array, class_index):
    """Input-gradient saliency fallback (always works)."""
    img_tensor = tf.convert_to_tensor(img_array)
    with tf.GradientTape() as tape:
        tape.watch(img_tensor)
        preds = model(img_tensor)
        loss = preds[:, class_index]

    grads = tape.gradient(loss, img_tensor)
    grads = tf.abs(grads)
    heatmap = tf.reduce_mean(grads, axis=-1)[0]
    lo, hi = tf.reduce_min(heatmap), tf.reduce_max(heatmap)
    heatmap = (heatmap - lo) / (hi - lo + 1e-8)
    return heatmap.numpy()


def _save_overlay(original_pil, heatmap, out_path):
    """Blend a JET-colored heatmap over the original fundus image and save it."""
    size = config.IMG_SIZE
    base = np.array(original_pil.convert("RGB").resize((size, size)))  # RGB

    heatmap = cv2.resize(heatmap.astype("float32"), (size, size))
    heatmap_uint = np.uint8(255 * np.clip(heatmap, 0, 1))
    color = cv2.applyColorMap(heatmap_uint, cv2.COLORMAP_JET)          # BGR
    color = cv2.cvtColor(color, cv2.COLOR_BGR2RGB)                     # RGB

    overlay = np.uint8(0.6 * base + 0.4 * color)
    cv2.imwrite(str(out_path), cv2.cvtColor(overlay, cv2.COLOR_RGB2BGR))


def generate_gradcam(model, img_array, class_index, original_pil, out_path):
    """Produce a Grad-CAM overlay PNG at out_path. Returns True on success.

    Never raises: tries proper Grad-CAM, then saliency, then gives up cleanly.
    """
    heatmap = None
    try:
        heatmap = _grad_cam(model, img_array, class_index)
    except Exception:
        try:
            heatmap = _saliency(model, img_array, class_index)
        except Exception:
            return False

    try:
        _save_overlay(original_pil, heatmap, out_path)
        return True
    except Exception:
        return False
