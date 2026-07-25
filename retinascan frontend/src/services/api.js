const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = body.errors?.join(" ") || body.error || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return res.json();
}

export function getPatients() {
  return request("/api/patients");
}

export function getPatient(id) {
  return request(`/api/patients/${id}`);
}

export function getReport(id) {
  return request(`/api/reports/${id}`);
}

export function getReports() {
  return request("/api/reports");
}

export function scanImage(formData) {
  return request("/api/scan", { method: "POST", body: formData });
}

export function reportPdfUrl(id) {
  return `${API_URL}/report/${id}/pdf`;
}
