"""Human-readable recommendation text for each screening outcome.

This is AI-assisted screening guidance only — clearly not a diagnosis.
"""

DISCLAIMER = (
    "This is an AI-assisted screening result, not a medical diagnosis. "
    "Please consult a qualified ophthalmologist for confirmation and treatment."
)

_DISEASE_TEXT = {
    "Normal": (
        "No obvious signs of cataract, glaucoma, or diabetic retinopathy were "
        "detected in this fundus image. Continue routine eye check-ups."
    ),
    "Cataract": (
        "Signs consistent with cataract were detected. Refer the patient to an "
        "ophthalmologist for a slit-lamp lens evaluation and to discuss "
        "management options."
    ),
    "Glaucoma": (
        "Signs consistent with glaucoma were detected. Prompt referral to an "
        "ophthalmologist is advised for intraocular pressure measurement, "
        "optic-nerve assessment, and visual-field testing."
    ),
    "Diabetic": (
        "Signs consistent with diabetic retinopathy were detected. A severity "
        "grading has been performed below."
    ),
}

# Severity-specific advice for the diabetic pathway.
_SEVERITY_TEXT = {
    "No DR": (
        "The severity model did not find clear signs of diabetic retinopathy, "
        "which disagrees with the Stage-1 result. Clinical review is recommended "
        "to resolve this discrepancy."
    ),
    "Mild": (
        "Mild non-proliferative diabetic retinopathy. Monitor with regular "
        "screening and maintain good blood-sugar control."
    ),
    "Moderate": (
        "Moderate non-proliferative diabetic retinopathy. Referral to an "
        "ophthalmologist within a few weeks is advised."
    ),
    "Severe": (
        "Severe non-proliferative diabetic retinopathy. Prompt ophthalmology "
        "referral is advised due to high risk of progression."
    ),
    "Proliferative": (
        "Proliferative diabetic retinopathy. Urgent ophthalmology referral is "
        "advised — this stage can threaten vision and may need laser or surgical "
        "treatment."
    ),
}


def for_outcome(disease, severity=None):
    """Return recommendation text for a disease (and severity, if diabetic)."""
    parts = [_DISEASE_TEXT.get(disease, f"Detected: {disease}.")]

    if disease == "Diabetic" and severity is not None:
        parts.append(_SEVERITY_TEXT.get(severity, f"Severity grade: {severity}."))

    parts.append(DISCLAIMER)
    return "\n\n".join(parts)
