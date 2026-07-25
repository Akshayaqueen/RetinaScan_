"""RetinaScan Flask app — two-stage retinal disease screening with patient records.

Routes:
    GET  /                      upload form + patient details
    POST /scan                  run screening, store report, redirect to result
    GET  /report/<id>           view a stored report
    GET  /report/<id>/pdf       download the report as PDF
    GET  /patients              list all patients
    GET  /patient/<id>          one patient + their scan history
"""

import uuid

from flask import (
    Flask,
    abort,
    flash,
    jsonify,
    redirect,
    render_template,
    request,
    send_file,
    url_for,
)
from flask_cors import CORS
from PIL import Image
from werkzeug.utils import secure_filename

import config
from db.database import db, init_db
from db.schema import Patient, Report, upsert_patient
from models import inference, recommendations
from models.gradcam import generate_gradcam
from reports.pdf_generator import build_report_pdf

app = Flask(__name__)
app.config["SECRET_KEY"] = config.SECRET_KEY
app.config["MAX_CONTENT_LENGTH"] = config.MAX_CONTENT_LENGTH
app.config["SQLALCHEMY_DATABASE_URI"] = config.SQLALCHEMY_DATABASE_URI
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = config.SQLALCHEMY_TRACK_MODIFICATIONS

CORS(app, resources={r"/api/*": {"origins": config.FRONTEND_ORIGINS}})

init_db(app)

GENDERS = ["Male", "Female", "Other"]

# Try to load the models once at startup. If they're missing the app still runs
# (so records remain viewable) but scanning is disabled with a clear banner —
# it never fails mid-request.
MODELS_READY = False
MODELS_ERROR = ""
try:
    inference.load_models()
    MODELS_READY = True
    print("[RetinaScan] Models loaded successfully.")
except Exception as exc:  # noqa: BLE001
    MODELS_ERROR = str(exc)
    print("\n" + "=" * 70)
    print("[RetinaScan] MODELS NOT LOADED — scanning is disabled.")
    print(f"  Reason: {MODELS_ERROR}")
    print("  Fix: train Stage-1 (training/train_disease_model.py) and ensure")
    print("       models/dr_severity.keras exists, then restart.")
    print("=" * 70 + "\n")


# ----------------------------------------------------------------------------
# Helpers
# ----------------------------------------------------------------------------
def _ext_ok(filename):
    return "." in filename and ("." + filename.rsplit(".", 1)[1].lower()) in config.ALLOWED_EXTENSIONS


def _validate_form(form):
    """Return (data_dict, errors_list). Keeps entered values for re-render."""
    errors = []
    data = {
        "name": (form.get("name") or "").strip(),
        "mrn": (form.get("mrn") or "").strip(),
        "gender": (form.get("gender") or "").strip(),
        "contact": (form.get("contact") or "").strip(),
        "notes": (form.get("notes") or "").strip(),
        "age": (form.get("age") or "").strip(),
    }

    if not data["name"]:
        errors.append("Patient name is required.")
    if not data["mrn"]:
        errors.append("Patient ID / MRN is required.")

    age_val = None
    if data["age"]:
        try:
            age_val = int(data["age"])
            if age_val < 0 or age_val > 120:
                errors.append("Age must be between 0 and 120.")
        except ValueError:
            errors.append("Age must be a whole number.")
    data["age_int"] = age_val

    if data["gender"] and data["gender"] not in GENDERS:
        errors.append("Gender is invalid.")

    return data, errors


def _process_scan(form, files):
    """Validate, run the two-stage pipeline, and persist a Report.

    Shared by the HTML /scan route and the JSON /api/scan route. Assumes
    MODELS_READY has already been checked by the caller. Returns a dict:
    {"ok": False, "errors": [...], "form": data} on validation failure, or
    {"ok": True, "report": Report, "patient": Patient, "name_mismatch": bool}.
    """
    data, errors = _validate_form(form)

    # Validate the uploaded file.
    file = files.get("image")
    if not file or not file.filename:
        errors.append("Please choose a fundus image to upload.")
    elif not _ext_ok(file.filename):
        errors.append("Image must be a .jpg, .jpeg, or .png file.")

    if errors:
        return {"ok": False, "errors": errors, "form": data}

    # Save the upload under a safe random filename.
    ext = "." + secure_filename(file.filename).rsplit(".", 1)[1].lower()
    uid = uuid.uuid4().hex
    saved_name = f"{uid}{ext}"
    saved_path = config.UPLOADS_DIR / saved_name
    file.save(str(saved_path))

    # Confirm it's a real, decodable image.
    try:
        with Image.open(saved_path) as im:
            im.verify()
        pil_image = Image.open(saved_path).convert("RGB")
    except Exception:
        saved_path.unlink(missing_ok=True)
        return {"ok": False, "errors": ["That file is not a valid image."], "form": data}

    # Run the two-stage pipeline.
    result = inference.predict(pil_image)

    # Grad-CAM overlays (never fatal).
    disease_gc_rel = f"gradcam/{uid}_disease.png"
    ok = generate_gradcam(
        inference.get_disease_model(), result["input"], result["disease_index"],
        pil_image, config.GRADCAM_DIR / f"{uid}_disease.png",
    )
    disease_gc_rel = disease_gc_rel if ok else None

    dr_gc_rel = None
    if result["severity"] is not None:
        ok = generate_gradcam(
            inference.get_severity_model(), result["input"], result["severity_index"],
            pil_image, config.GRADCAM_DIR / f"{uid}_dr.png",
        )
        dr_gc_rel = f"gradcam/{uid}_dr.png" if ok else None

    recommendation = recommendations.for_outcome(result["disease"], result["severity"])

    # Upsert patient + save the report.
    patient, name_mismatch = upsert_patient(
        data["mrn"], data["name"], data["age_int"], data["gender"], data["contact"]
    )
    report = Report(
        patient_id=patient.id,
        image_path=f"uploads/{saved_name}",
        gradcam_path=disease_gc_rel,
        dr_gradcam_path=dr_gc_rel,
        stage1_disease=result["disease"],
        stage1_confidence=result["confidence"],
        dr_severity=result["severity"],
        dr_severity_confidence=result["severity_confidence"],
        recommendation=recommendation,
        notes=data["notes"],
    )
    db.session.add(report)
    db.session.commit()

    return {"ok": True, "report": report, "patient": patient, "name_mismatch": name_mismatch}


# ----------------------------------------------------------------------------
# JSON serializers (for the /api/* routes)
# ----------------------------------------------------------------------------
def _static_url(rel_path):
    return url_for("static", filename=rel_path, _external=True) if rel_path else None


def serialize_patient(patient, include_reports=False):
    data = {
        "id": patient.id,
        "mrn": patient.mrn,
        "name": patient.name,
        "age": patient.age,
        "gender": patient.gender,
        "contact": patient.contact,
        "created_at": patient.created_at.isoformat() if patient.created_at else None,
        "report_count": len(patient.reports),
    }
    if include_reports:
        data["reports"] = [serialize_report(r) for r in patient.reports]
    return data


def serialize_report(report, include_patient=False):
    data = {
        "id": report.id,
        "patient_id": report.patient_id,
        "scan_date": report.scan_date.isoformat() if report.scan_date else None,
        "image_url": _static_url(report.image_path),
        "gradcam_url": _static_url(report.gradcam_path),
        "dr_gradcam_url": _static_url(report.dr_gradcam_path),
        "disease": report.stage1_disease,
        "confidence": report.stage1_confidence,
        "dr_severity": report.dr_severity,
        "dr_severity_confidence": report.dr_severity_confidence,
        "recommendation": report.recommendation,
        "notes": report.notes,
        "pdf_url": url_for("report_pdf", report_id=report.id, _external=True),
    }
    if include_patient:
        data["patient"] = serialize_patient(report.patient)
    return data


# ----------------------------------------------------------------------------
# Routes
# ----------------------------------------------------------------------------
@app.route("/")
def index():
    return render_template(
        "index.html", genders=GENDERS, form={}, models_ready=MODELS_READY,
        models_error=MODELS_ERROR,
    )


@app.route("/scan", methods=["POST"])
def scan():
    if not MODELS_READY:
        flash("Models are not loaded yet — train the Stage-1 model first.", "error")
        return redirect(url_for("index"))

    result = _process_scan(request.form, request.files)

    if not result["ok"]:
        for e in result["errors"]:
            flash(e, "error")
        return render_template(
            "index.html", genders=GENDERS, form=result.get("form", {}),
            models_ready=MODELS_READY, models_error=MODELS_ERROR,
        )

    if result["name_mismatch"]:
        flash(
            f"Note: MRN {result['patient'].mrn} already exists under the name "
            f"\"{result['patient'].name}\". The existing record was used.",
            "warning",
        )

    return redirect(url_for("view_report", report_id=result["report"].id))


@app.route("/report/<int:report_id>")
def view_report(report_id):
    report = db.session.get(Report, report_id)
    if report is None:
        abort(404)
    return render_template("result.html", report=report, patient=report.patient)


@app.route("/report/<int:report_id>/pdf")
def report_pdf(report_id):
    report = db.session.get(Report, report_id)
    if report is None:
        abort(404)
    try:
        pdf = build_report_pdf(report.patient, report)
    except Exception:
        flash("Could not generate the PDF for this report.", "error")
        return redirect(url_for("view_report", report_id=report_id))
    return send_file(
        pdf,
        mimetype="application/pdf",
        as_attachment=True,
        download_name=f"retinascan_report_{report.id}.pdf",
    )


@app.route("/patients")
def patients():
    all_patients = Patient.query.order_by(Patient.created_at.desc()).all()
    return render_template("patients.html", patients=all_patients)


@app.route("/patient/<int:patient_id>")
def patient_detail(patient_id):
    patient = db.session.get(Patient, patient_id)
    if patient is None:
        abort(404)
    return render_template("patient_detail.html", patient=patient)


@app.errorhandler(413)
def too_large(_e):
    if request.path.startswith("/api/"):
        return jsonify({"error": "That file is too large (max 10 MB)."}), 413
    flash("That file is too large (max 10 MB).", "error")
    return redirect(url_for("index"))


# ----------------------------------------------------------------------------
# JSON API — same data/pipeline as above, for the React frontend
# ----------------------------------------------------------------------------
@app.route("/api/scan", methods=["POST"])
def api_scan():
    if not MODELS_READY:
        return jsonify({"error": "Models are not loaded yet — train the Stage-1 model first."}), 503

    result = _process_scan(request.form, request.files)
    if not result["ok"]:
        return jsonify({"errors": result["errors"]}), 400

    payload = serialize_report(result["report"], include_patient=True)
    payload["name_mismatch"] = result["name_mismatch"]
    return jsonify(payload), 201


@app.route("/api/reports")
def api_reports():
    all_reports = Report.query.order_by(Report.scan_date.desc()).all()
    return jsonify([serialize_report(r, include_patient=True) for r in all_reports])


@app.route("/api/patients")
def api_patients():
    all_patients = Patient.query.order_by(Patient.created_at.desc()).all()
    return jsonify([serialize_patient(p) for p in all_patients])


@app.route("/api/patients/<int:patient_id>")
def api_patient_detail(patient_id):
    patient = db.session.get(Patient, patient_id)
    if patient is None:
        return jsonify({"error": "Patient not found."}), 404
    return jsonify(serialize_patient(patient, include_reports=True))


@app.route("/api/reports/<int:report_id>")
def api_report_detail(report_id):
    report = db.session.get(Report, report_id)
    if report is None:
        return jsonify({"error": "Report not found."}), 404
    return jsonify(serialize_report(report, include_patient=True))


if __name__ == "__main__":
    app.run(debug=True, port=5000)
