"""Central configuration and paths for the RetinaScan app.

Everything path-related lives here so the rest of the app never guesses
where things are. All writable dirs are created at import time so the app
never fails mid-request because a folder is missing (Windows-safe via pathlib).
"""

from pathlib import Path

# ----------------------------------------------------------------------------
# Base directories
# ----------------------------------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent

MODELS_DIR = BASE_DIR / "models"
STATIC_DIR = BASE_DIR / "static"
UPLOADS_DIR = STATIC_DIR / "uploads"
GRADCAM_DIR = STATIC_DIR / "gradcam"
INSTANCE_DIR = BASE_DIR / "instance"
TRAINING_DIR = BASE_DIR / "training"
DATASET_DIR = TRAINING_DIR / "dataset"

# Make sure every writable directory exists.
for _d in (UPLOADS_DIR, GRADCAM_DIR, INSTANCE_DIR, MODELS_DIR):
    _d.mkdir(parents=True, exist_ok=True)

# ----------------------------------------------------------------------------
# Model files
# ----------------------------------------------------------------------------
DISEASE_MODEL_PATH = MODELS_DIR / "disease_model.keras"      # Stage 1 (trained by us)
DISEASE_LABELS_PATH = MODELS_DIR / "labels.json"             # class order for Stage 1
DR_SEVERITY_MODEL_PATH = MODELS_DIR / "dr_severity.keras"    # Stage 2 (reused)

# Fixed severity class order (matches the reused EfficientNetB3 model).
DR_SEVERITY_CLASSES = ["No DR", "Mild", "Moderate", "Severe", "Proliferative"]

# The canonical Stage-1 label the app treats as "run the severity model".
DIABETIC_LABEL = "Diabetic"

# Image size expected by both models.
IMG_SIZE = 224

# ----------------------------------------------------------------------------
# Flask / upload settings
# ----------------------------------------------------------------------------
SECRET_KEY = "retinascan-local-dev-key"  # local app, not exposed to internet
MAX_CONTENT_LENGTH = 10 * 1024 * 1024    # 10 MB upload cap
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}

SQLALCHEMY_DATABASE_URI = f"sqlite:///{(INSTANCE_DIR / 'retinascan.db').as_posix()}"
SQLALCHEMY_TRACK_MODIFICATIONS = False

# ----------------------------------------------------------------------------
# CORS — origins allowed to call the JSON API (see /api/* routes in app.py)
# ----------------------------------------------------------------------------
FRONTEND_ORIGINS = ["http://localhost:5173", "http://127.0.0.1:5173"]
