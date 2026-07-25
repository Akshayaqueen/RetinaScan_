import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User, Calendar, Phone, Hash, FileText, Eye, Clock, ChevronRight, Download, AlertCircle,
} from "lucide-react";
import { getPatient } from "../services/api";
import Table from "../components/ui/Table";
import Button from "../components/ui/Button";

const tabs = ["Overview", "Reports", "History"];

const diseaseColors = {
  Normal: "bg-emerald-100 text-emerald-700",
  Diabetic: "bg-amber-100 text-amber-700",
  Cataract: "bg-blue-100 text-blue-700",
  Glaucoma: "bg-orange-100 text-orange-700",
};

export default function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setPatient(null);
    setError("");
    getPatient(id)
      .then(setPatient)
      .catch((err) => setError(err.message || "Could not load this patient."));
  }, [id]);

  if (error) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <AlertCircle size={40} className="text-red-400 mx-auto mb-3" />
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!patient) {
    return <div className="text-center py-16 text-gray-400">Loading patient...</div>;
  }

  const reports = patient.reports || [];
  const latestReport = reports[0];

  return (
    <div>
      <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-gray-700 mb-4 flex items-center gap-1">
        <ChevronRight size={14} className="rotate-180" /> Back
      </button>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6"
      >
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {patient.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{patient.name}</h2>
                <p className="text-gray-400">MRN {patient.mrn}</p>
              </div>
              <div className="flex gap-2">
                {latestReport && (
                  <Button variant="primary" size="sm" onClick={() => navigate(`/analysis/${latestReport.id}`)}>
                    View Latest Analysis
                  </Button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {[
                { icon: Calendar, label: "Age", value: patient.age ? `${patient.age} yrs` : "—" },
                { icon: User, label: "Gender", value: patient.gender || "—" },
                { icon: Hash, label: "Reports", value: patient.report_count },
                { icon: Clock, label: "Registered", value: patient.created_at ? new Date(patient.created_at).toLocaleDateString() : "—" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <item.icon size={18} className="text-blue-600" />
                  <div>
                    <p className="text-xs text-gray-400">{item.label}</p>
                    <p className="text-sm font-medium text-gray-900">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            {patient.contact && (
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                <div className="flex items-center gap-1.5"><Phone size={14} />{patient.contact}</div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab ? "bg-blue-600 text-white" : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {activeTab === "Overview" && (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Latest Screening Result</h3>
            {latestReport ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${diseaseColors[latestReport.disease] || "bg-gray-100 text-gray-600"}`}>
                  {latestReport.disease}
                </span>
                {latestReport.dr_severity && (
                  <span className="text-sm text-gray-600">DR Severity: <strong>{latestReport.dr_severity}</strong></span>
                )}
                <span className="text-sm text-gray-400">{Math.round(latestReport.confidence * 100)}% confidence</span>
                <span className="text-xs text-gray-400 sm:ml-auto">{new Date(latestReport.scan_date).toLocaleDateString()}</span>
              </div>
            ) : (
              <p className="text-sm text-gray-400">No scans have been recorded for this patient yet.</p>
            )}
          </div>
        )}

        {activeTab === "Reports" && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 pb-0">
              <h3 className="font-semibold text-gray-900 mb-4">Report History</h3>
            </div>
            {reports.length === 0 ? (
              <p className="text-sm text-gray-400 px-6 pb-6">No reports yet.</p>
            ) : (
              <Table
                columns={[
                  { header: "Date", render: (row) => new Date(row.scan_date).toLocaleDateString() },
                  { header: "Disease", render: (row) => (
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${diseaseColors[row.disease] || "bg-gray-100 text-gray-600"}`}>{row.disease}</span>
                  )},
                  { header: "DR Severity", render: (row) => row.dr_severity || "—" },
                  { header: "Confidence", render: (row) => `${Math.round(row.confidence * 100)}%` },
                  { header: "", render: (row) => (
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="sm" icon={Download} onClick={(e) => { e.stopPropagation(); window.open(row.pdf_url, "_blank"); }} />
                    </div>
                  )},
                ]}
                data={reports}
                onRowClick={(row) => navigate(`/analysis/${row.id}`)}
              />
            )}
          </div>
        )}

        {activeTab === "History" && (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Visit History</h3>
            {reports.length === 0 ? (
              <p className="text-sm text-gray-400">No visits recorded yet.</p>
            ) : (
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
                {reports.map((report, i) => (
                  <div key={report.id} className="relative flex gap-6 pb-8 last:pb-0">
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      i === 0 ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"
                    }`}>
                      {i === 0 ? <Eye size={14} /> : <Clock size={14} />}
                    </div>
                    <div className="flex-1 cursor-pointer" onClick={() => navigate(`/analysis/${report.id}`)}>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex justify-between mb-1">
                          <h4 className="font-medium text-gray-900 flex items-center gap-2">
                            <FileText size={14} className="text-gray-400" /> Fundus Scan
                          </h4>
                          <span className="text-xs text-gray-400">{new Date(report.scan_date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-gray-600">
                          Diagnosis: {report.disease}{report.dr_severity ? ` (${report.dr_severity})` : ""}
                        </p>
                        <p className="text-sm text-gray-500">Confidence: {Math.round(report.confidence * 100)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
