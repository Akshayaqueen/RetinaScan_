"""Generate a medical-style PDF report for a single scan using reportlab."""

import io

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    Image,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

import config

ACCENT = colors.HexColor("#1f7a8c")


def _styles():
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle("H1", parent=styles["Title"], textColor=ACCENT, fontSize=20))
    styles.add(ParagraphStyle("Section", parent=styles["Heading2"], textColor=ACCENT, fontSize=13))
    styles.add(ParagraphStyle("Body", parent=styles["Normal"], fontSize=10, leading=14))
    styles.add(
        ParagraphStyle(
            "Disclaimer", parent=styles["Normal"], fontSize=8, textColor=colors.grey, leading=11
        )
    )
    return styles


def _kv_table(rows):
    t = Table(rows, colWidths=[45 * mm, 110 * mm])
    t.setStyle(
        TableStyle(
            [
                ("FONTSIZE", (0, 0), (-1, -1), 10),
                ("TEXTCOLOR", (0, 0), (0, -1), colors.HexColor("#555555")),
                ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("LINEBELOW", (0, 0), (-1, -1), 0.4, colors.HexColor("#e0e0e0")),
            ]
        )
    )
    return t


def _abs_static(rel_path):
    if not rel_path:
        return None
    p = config.STATIC_DIR / rel_path
    return p if p.exists() else None


def build_report_pdf(patient, report):
    """Return a BytesIO containing the PDF for the given patient + report."""
    buf = io.BytesIO()
    doc = SimpleDocTemplate(
        buf,
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=18 * mm,
        bottomMargin=16 * mm,
        title=f"RetinaScan Report #{report.id}",
    )
    styles = _styles()
    story = []

    story.append(Paragraph("RetinaScan AI — Screening Report", styles["H1"]))
    story.append(Spacer(1, 6))
    story.append(
        Paragraph(f"Report ID: {report.id} &nbsp;&nbsp; Date: "
                  f"{report.scan_date:%Y-%m-%d %H:%M}", styles["Body"])
    )
    story.append(Spacer(1, 12))

    # Patient block
    story.append(Paragraph("Patient Details", styles["Section"]))
    story.append(
        _kv_table(
            [
                ["Name", patient.name or "-"],
                ["MRN", patient.mrn or "-"],
                ["Age", str(patient.age) if patient.age is not None else "-"],
                ["Gender", patient.gender or "-"],
                ["Contact", patient.contact or "-"],
            ]
        )
    )
    story.append(Spacer(1, 12))

    # Result block
    story.append(Paragraph("Screening Result", styles["Section"]))
    result_rows = [
        ["Detected condition", report.stage1_disease or "-"],
        ["Confidence", f"{report.stage1_confidence * 100:.1f}%"
         if report.stage1_confidence is not None else "-"],
    ]
    if report.dr_severity:
        result_rows.append(["DR severity", report.dr_severity])
        result_rows.append(
            ["Severity confidence",
             f"{report.dr_severity_confidence * 100:.1f}%"
             if report.dr_severity_confidence is not None else "-"]
        )
    story.append(_kv_table(result_rows))
    story.append(Spacer(1, 12))

    # Images (original + Grad-CAM overlays)
    img_cells = []
    orig = _abs_static(report.image_path)
    if orig:
        img_cells.append(_captioned_image(orig, "Fundus image", styles))
    gc = _abs_static(report.gradcam_path)
    if gc:
        img_cells.append(_captioned_image(gc, "Grad-CAM (disease)", styles))
    drgc = _abs_static(report.dr_gradcam_path)
    if drgc:
        img_cells.append(_captioned_image(drgc, "Grad-CAM (severity)", styles))

    if img_cells:
        story.append(Paragraph("Images", styles["Section"]))
        img_table = Table([img_cells], hAlign="LEFT")
        img_table.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP")]))
        story.append(img_table)
        story.append(Spacer(1, 12))

    # Recommendation
    story.append(Paragraph("Recommendation", styles["Section"]))
    for para in (report.recommendation or "").split("\n\n"):
        if para.strip():
            story.append(Paragraph(para.strip(), styles["Body"]))
            story.append(Spacer(1, 4))

    if report.notes:
        story.append(Spacer(1, 8))
        story.append(Paragraph("Operator Notes", styles["Section"]))
        story.append(Paragraph(report.notes, styles["Body"]))

    story.append(Spacer(1, 16))
    story.append(
        Paragraph(
            "RetinaScan AI is a screening aid and does not replace examination by a "
            "qualified ophthalmologist.",
            styles["Disclaimer"],
        )
    )

    doc.build(story)
    buf.seek(0)
    return buf


def _captioned_image(path, caption, styles):
    """A small vertical table: image on top, caption below."""
    img = Image(str(path), width=48 * mm, height=48 * mm)
    cell = Table([[img], [Paragraph(caption, styles["Body"])]], colWidths=[48 * mm])
    cell.setStyle(TableStyle([("ALIGN", (0, 0), (-1, -1), "CENTER")]))
    return cell
