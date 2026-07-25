# RetinaScan

A **two-stage retinal disease screening system** built using **TensorFlow/Keras + Flask + React**.

RetinaScan takes a fundus (retinal) photograph and turns it into a structured clinical screening result: disease classification, diabetic retinopathy severity grading, Grad-CAM explainability heatmaps, and a downloadable PDF report — all backed by real patient records.

---

## What it does

- Classifies a fundus image into **Normal / Cataract / Diabetic / Glaucoma** (Stage 1)
- When the result is Diabetic, grades **DR severity** — No DR / Mild / Moderate / Severe / Proliferative (Stage 2)
- Generates **Grad-CAM heatmaps** showing which regions of the retina drove each prediction
- Produces a plain-language clinical **recommendation** based on the outcome
- Stores every scan against a patient record (by MRN), building a scan history over time
- Exports any report as a **PDF**
- Serves results through both a server-rendered web UI and a **JSON API** for the React frontend

---

## Architecture

The system is two cooperating apps sharing one backend:

1. **Flask backend** (`retinascan/`) — loads both Keras models once at startup, runs the two-stage inference pipeline, persists patients/reports to SQLite, generates Grad-CAM overlays and PDFs, and exposes both HTML routes and a `/api/*` JSON API (CORS-enabled).
2. **React frontend** (`retinascan frontend/`) — a Vite + React SPA that talks to the Flask JSON API for patient search, scan upload, and report viewing.

```
Fundus image
     │
     ▼
Stage 1 — disease classifier (EfficientNetB0, 4 classes)
     │
     ├── Normal / Cataract / Glaucoma ──► done
     │
     └── Diabetic
              │
              ▼
       Stage 2 — DR severity grader (EfficientNetB3, 5 classes)
              │
              ▼
       Grad-CAM + recommendation + PDF report
```

---

## Core Features

- Hybrid two-stage classification pipeline (only runs Stage 2 when Stage 1 says "Diabetic")
- Grad-CAM visual explainability for both stages
- Patient upsert by MRN — repeat scans build a longitudinal history automatically
- PDF report generation (ReportLab)
- JSON REST API for the React frontend, alongside the original server-rendered UI
- Graceful startup: if model files are missing, the app still runs (records stay viewable) with scanning disabled and a clear error banner

---

## Technologies Used

**Backend**
- Flask, Flask-SQLAlchemy, Flask-CORS
- TensorFlow / Keras (EfficientNetB0 for disease detection, EfficientNetB3 for DR severity)
- OpenCV, Pillow, NumPy
- ReportLab (PDF generation)
- SQLite

**Frontend**
- React 19 + Vite
- React Router
- Tailwind CSS
- Framer Motion, Recharts, lucide-react

---

## Installation

### Backend

```bash
cd retinascan
python -m venv .venv
.venv\Scripts\activate        # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Runs on `http://localhost:5000`. See [`training/README.md`](retinascan/training/README.md) for how to train the Stage-1 disease model — the app needs `models/disease_model.keras`, `models/labels.json`, and `models/dr_severity.keras` to enable scanning.

### Frontend

```bash
cd "retinascan frontend"
npm install
npm run dev
```

Runs on `http://localhost:5173` and expects the backend at the URL set in `.env` (`VITE_API_URL`, defaults to `http://localhost:5000`).

---

## API

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/scan` | Upload a fundus image + patient fields, run inference, persist the report |
| `GET` | `/api/patients` | List all patients |
| `GET` | `/api/patients/<id>` | One patient + their full report history |
| `GET` | `/api/reports/<id>` | A single report (disease, severity, Grad-CAM URLs, recommendation) |
| `GET` | `/report/<id>/pdf` | Download a report as PDF |

---

## Project Structure

```
retinascan/                 Flask backend
├── app.py                  routes (HTML + JSON API)
├── config.py                paths, upload limits, CORS origins
├── db/                      SQLAlchemy models (Patient, Report)
├── models/                  inference pipeline, Grad-CAM, trained .keras models
├── reports/                 PDF generation
├── training/                Stage-1 model training script
└── templates/                server-rendered HTML views

retinascan frontend/         React (Vite) frontend
└── src/
    ├── pages/                Upload, Analysis, Patients, dashboards
    ├── components/           reusable UI
    └── services/api.js       calls into the Flask JSON API
```

---

## Disclaimer

RetinaScan produces AI-assisted screening results, not a medical diagnosis. All outputs should be reviewed by a qualified ophthalmologist before any clinical decision is made.
