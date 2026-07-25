import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain, Download, AlertCircle, Eye, Thermometer, User, ChevronRight,
} from "lucide-react";
import { getReport } from "../services/api";
import Button from "../components/ui/Button";

const SEVERITY_LEVELS = ["No DR", "Mild", "Moderate", "Severe", "Proliferative"];

export default function Analysis() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setReport(null);
    setError("");
    getReport(id)
      .then(setReport)
      .catch((err) => setError(err.message || "Could not load this report."));
  }, [id]);

  if (error) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <AlertCircle size={40} className="text-red-400 mx-auto mb-3" />
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!report) {
    return <div className="text-center py-16 text-gray-400">Loading report...</div>;
  }

  const confidencePct = Math.round(report.confidence * 100);
  const severityIndex = report.dr_severity ? SEVERITY_LEVELS.indexOf(report.dr_severity) : null;
  const severityPercent = severityIndex !== null ? (severityIndex / (SEVERITY_LEVELS.length - 1)) * 100 : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6"
      >
        <div>
          <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-2">
            <ChevronRight size={14} className="rotate-180" /> Back
          </button>
          <h2 className="text-2xl font-bold text-gray-900">AI Analysis Report</h2>
          <p className="text-gray-500">
            Report #{report.id} • {report.patient?.name} • {new Date(report.scan_date).toLocaleDateString()}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" icon={Download} onClick={() => window.open(report.pdf_url, "_blank")}>
            PDF
          </Button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left - Image & GradCAM */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Retinal Scan</h3>
              <span className="text-xs px-2.5 py-1 bg-gray-100 rounded-lg text-gray-500">Fundus</span>
            </div>
            <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
              {report.image_url ? (
                <img src={report.image_url} alt="Retinal scan" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Eye size={64} className="text-blue-300" />
                </div>
              )}
            </div>
          </motion.div>

          {report.gradcam_url && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-orange-50 rounded-lg">
                  <Thermometer size={18} className="text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900">GradCAM Heatmap</h3>
              </div>
              <div className="aspect-square rounded-xl overflow-hidden border border-gray-100">
                <img src={report.gradcam_url} alt="GradCAM heatmap" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-gray-400 mt-3 text-center">Highlighted regions influenced the disease prediction above.</p>
            </motion.div>
          )}

          {report.dr_gradcam_url && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-orange-50 rounded-lg">
                  <Thermometer size={18} className="text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900">DR Severity Heatmap</h3>
              </div>
              <div className="aspect-square rounded-xl overflow-hidden border border-gray-100">
                <img src={report.dr_gradcam_url} alt="DR severity GradCAM heatmap" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Right - Results */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-blue-50 rounded-lg">
                <Brain size={18} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Disease Prediction</h3>
            </div>

            <div className="text-center mb-6">
              <div className={`inline-flex px-4 py-1.5 rounded-full text-sm font-bold mb-3 ${
                report.disease === "Normal" ? "bg-emerald-100 text-emerald-700"
                  : report.dr_severity === "Proliferative" ? "bg-red-100 text-red-700"
                  : "bg-amber-100 text-amber-700"
              }`}>
                {report.disease}
              </div>
              {report.dr_severity && (
                <>
                  <p className="text-3xl font-bold text-gray-900">{report.dr_severity}</p>
                  <p className="text-sm text-gray-400">DR Severity Grade</p>
                </>
              )}
            </div>

            <div className="mb-5">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-gray-500">Confidence</span>
                <span className="font-bold text-gray-900">{confidencePct}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidencePct}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={`h-full rounded-full ${
                    confidencePct >= 95 ? "bg-emerald-500"
                      : confidencePct >= 90 ? "bg-blue-500"
                      : confidencePct >= 80 ? "bg-amber-500"
                      : "bg-red-500"
                  }`}
                />
              </div>
            </div>

            {severityIndex !== null && (
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-gray-500">Severity Level</span>
                  <span className="font-bold text-gray-900">{SEVERITY_LEVELS[severityIndex]}</span>
                  <span className="text-gray-400">{Math.round(report.dr_severity_confidence * 100)}% confidence</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${severityPercent}%` }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  {SEVERITY_LEVELS.map((l) => <span key={l}>{l}</span>)}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900 mb-3">Recommendation</h3>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{report.recommendation}</p>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-blue-200/50">
                <AlertCircle size={14} className="text-blue-600" />
                <span className="text-xs text-blue-700">AI-generated screening result. Please review by a qualified ophthalmologist.</span>
              </div>
            </div>
          </motion.div>

          {report.notes && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-emerald-50 rounded-lg">
                  <User size={18} className="text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Scan Notes</h3>
              </div>
              <p className="text-sm text-gray-600">{report.notes}</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
