import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

# Allow overriding the writable-data location via env var (for a mounted disk in production)
DATA_DIR = Path(os.environ.get("DATA_DIR", BASE_DIR))

MODELS_DIR = BASE_DIR / "models"
STATIC_DIR = BASE_DIR / "static"
UPLOADS_DIR = DATA_DIR / "static" / "uploads"
GRADCAM_DIR = DATA_DIR / "static" / "gradcam"
INSTANCE_DIR = DATA_DIR / "instance"
TRAINING_DIR = BASE_DIR / "training"
DATASET_DIR = TRAINING_DIR / "dataset"

for _d in (UPLOADS_DIR, GRADCAM_DIR, INSTANCE_DIR, MODELS_DIR):
    _d.mkdir(parents=True, exist_ok=True)

DISEASE_MODEL_PATH = MODELS_DIR / "disease_model.keras"
DISEASE_LABELS_PATH = MODELS_DIR / "labels.json"
DR_SEVERITY_MODEL_PATH = MODELS_DIR / "dr_severity.keras"
DR_SEVERITY_CLASSES = ["No DR", "Mild", "Moderate", "Severe", "Proliferative"]
DIABETIC_LABEL = "Diabetic"
IMG_SIZE = 224

SECRET_KEY = os.environ.get("SECRET_KEY", "retinascan-local-dev-key")
MAX_CONTENT_LENGTH = 10 * 1024 * 1024
ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}
SQLALCHEMY_DATABASE_URI = os.environ.get(
    "DATABASE_URL", f"sqlite:///{(INSTANCE_DIR / 'retinascan.db').as_posix()}"
)
SQLALCHEMY_TRACK_MODIFICATIONS = False

FRONTEND_ORIGINS = os.environ.get(
    "FRONTEND_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
).split(",")
