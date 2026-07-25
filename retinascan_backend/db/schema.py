"""Database models: Patient and Report.

One Patient (identified by MRN) can have many Reports (one per scan).
"""

from datetime import datetime

from db.database import db


class Patient(db.Model):
    __tablename__ = "patient"

    id = db.Column(db.Integer, primary_key=True)
    mrn = db.Column(db.String(64), unique=True, index=True, nullable=False)
    name = db.Column(db.String(120), nullable=False)
    age = db.Column(db.Integer)
    gender = db.Column(db.String(20))
    contact = db.Column(db.String(120))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    reports = db.relationship(
        "Report",
        backref="patient",
        lazy=True,
        cascade="all, delete-orphan",
        order_by="Report.scan_date.desc()",
    )

    def __repr__(self):
        return f"<Patient {self.mrn} {self.name}>"


class Report(db.Model):
    __tablename__ = "report"

    id = db.Column(db.Integer, primary_key=True)
    patient_id = db.Column(db.Integer, db.ForeignKey("patient.id"), nullable=False)
    scan_date = db.Column(db.DateTime, default=datetime.utcnow)

    # File paths are stored relative to the static/ dir so templates can use url_for.
    image_path = db.Column(db.String(255))       # e.g. uploads/<uuid>.jpg
    gradcam_path = db.Column(db.String(255))      # e.g. gradcam/<uuid>_disease.jpg
    dr_gradcam_path = db.Column(db.String(255))   # e.g. gradcam/<uuid>_dr.jpg (Diabetic only)

    # Stage 1 — disease detection.
    stage1_disease = db.Column(db.String(40))
    stage1_confidence = db.Column(db.Float)

    # Stage 2 — DR severity (only populated when stage1_disease == Diabetic).
    dr_severity = db.Column(db.String(40), nullable=True)
    dr_severity_confidence = db.Column(db.Float, nullable=True)

    recommendation = db.Column(db.Text)
    notes = db.Column(db.Text)

    def __repr__(self):
        return f"<Report {self.id} {self.stage1_disease}>"


def upsert_patient(mrn, name, age, gender, contact):
    """Find a patient by MRN or create a new one.

    Returns (patient, name_mismatch_flag). The flag is True when an existing
    patient was found under this MRN but the submitted name differs — so the
    caller/UI can surface the discrepancy instead of silently overwriting.
    """
    patient = Patient.query.filter_by(mrn=mrn).first()
    if patient is None:
        patient = Patient(mrn=mrn, name=name, age=age, gender=gender, contact=contact)
        db.session.add(patient)
        db.session.flush()  # assign an id without a full commit
        return patient, False

    mismatch = (patient.name or "").strip().lower() != (name or "").strip().lower()
    return patient, mismatch
