import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Scan, Info, AlertCircle } from "lucide-react";
import UploadBox from "../components/ui/UploadBox";
import Button from "../components/ui/Button";
import SearchBar from "../components/ui/SearchBar";
import { getPatients, scanImage } from "../services/api";

const GENDERS = ["Male", "Female", "Other"];

const emptyForm = { name: "", mrn: "", age: "", gender: "", contact: "", notes: "" };

export default function UploadScan() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getPatients().then(setPatients).catch(() => {});
  }, []);

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.mrn.toLowerCase().includes(search.toLowerCase())
  );

  const selectPatient = (p) => {
    setSelectedPatientId(p.id);
    setForm({
      name: p.name,
      mrn: p.mrn,
      age: p.age ?? "",
      gender: p.gender ?? "",
      contact: p.contact ?? "",
      notes: "",
    });
    setSearch("");
  };

  const changePatient = () => {
    setSelectedPatientId(null);
    setForm(emptyForm);
  };

  const updateField = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const canSubmit = form.name.trim() && form.mrn.trim() && file && !submitting;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setError("");
    try {
      const data = new FormData();
      data.append("image", file);
      data.append("name", form.name);
      data.append("mrn", form.mrn);
      if (form.age) data.append("age", form.age);
      if (form.gender) data.append("gender", form.gender);
      data.append("contact", form.contact);
      data.append("notes", form.notes);

      const report = await scanImage(data);
      navigate(`/analysis/${report.id}`);
    } catch (err) {
      setError(err.message || "Something went wrong while analyzing the scan.");
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-blue-50 rounded-xl">
            <Scan size={24} className="text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Upload Retinal Scan</h2>
            <p className="text-sm text-gray-500">Upload a fundus image for AI screening</p>
          </div>
        </div>

        {/* Patient Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Patient</label>
          {selectedPatientId ? (
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-semibold">
                  {form.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{form.name}</p>
                  <p className="text-xs text-gray-500">MRN {form.mrn}</p>
                </div>
              </div>
              <button onClick={changePatient} className="text-sm text-red-500 hover:text-red-600">Change</button>
            </div>
          ) : (
            <>
              <SearchBar value={search} onChange={setSearch} placeholder="Search existing patient by name or MRN..." />
              {search && (
                <div className="mt-3 space-y-2 max-h-48 overflow-y-auto">
                  {filteredPatients.length === 0 && (
                    <p className="text-sm text-gray-400 px-1">No matches — fill in the form below to register a new patient.</p>
                  )}
                  {filteredPatients.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => selectPatient(p)}
                      className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-900">{p.name}</p>
                        <p className="text-xs text-gray-500">MRN {p.mrn} • {p.report_count} report{p.report_count === 1 ? "" : "s"}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* New / editable patient details */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Full Name *</label>
            <input
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder="Patient name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Patient ID / MRN *</label>
            <input
              value={form.mrn}
              onChange={(e) => updateField("mrn", e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder="MRN"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Age</label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => updateField("age", e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder="Age"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => updateField("gender", e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            >
              <option value="">Select</option>
              {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Contact</label>
            <input
              value={form.contact}
              onChange={(e) => updateField("contact", e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder="Phone or email"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Notes</label>
            <input
              value={form.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder="Optional"
            />
          </div>
        </div>

        {/* Upload Area */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Fundus Image</label>
          <UploadBox onUpload={setFile} accept=".jpg,.png,.jpeg" />
        </div>

        {error && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-4">
            <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <Button variant="primary" size="lg" onClick={handleSubmit} disabled={!canSubmit} className="w-full">
          {submitting ? "Analyzing..." : "Run AI Screening"}
        </Button>

        {/* Info */}
        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl mt-4">
          <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-700">
            <p className="font-medium mb-1">Supported formats: JPEG, PNG</p>
            <p>Maximum file size: 10MB. For best results, use high-resolution fundus images.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
