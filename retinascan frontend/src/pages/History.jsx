import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Eye, Calendar, ChevronRight, AlertCircle } from "lucide-react";
import { getReports } from "../services/api";

const diseaseColors = {
  Normal: "bg-emerald-100 text-emerald-700",
  Diabetic: "bg-amber-100 text-amber-700",
  Cataract: "bg-blue-100 text-blue-700",
  Glaucoma: "bg-orange-100 text-orange-700",
};

export default function History() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getReports()
      .then(setReports)
      .catch((err) => setError(err.message || "Could not load scan history."))
      .finally(() => setLoading(false));
  }, []);

  const groupedByYear = reports.reduce((acc, report) => {
    const year = new Date(report.scan_date).getFullYear();
    (acc[year] ||= []).push(report);
    return acc;
  }, {});
  const years = Object.keys(groupedByYear).sort((a, b) => b - a);

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-gray-900">Scan History</h2>
        <p className="text-gray-500">Timeline of all retinal scans and diagnoses</p>
      </motion.div>

      {loading ? (
        <p className="text-center text-gray-400 py-16">Loading history...</p>
      ) : error ? (
        <div className="text-center py-16">
          <AlertCircle size={40} className="text-red-400 mx-auto mb-3" />
          <p className="text-red-500">{error}</p>
        </div>
      ) : reports.length === 0 ? (
        <p className="text-center text-gray-400 py-16">No scans have been recorded yet.</p>
      ) : (
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-emerald-500 to-gray-200" />

          {years.map((year) => (
            <div key={year}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative z-10 flex items-center gap-4 mb-6 mt-6 first:mt-0"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {year}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{year}</h3>
              </motion.div>

              <div className="space-y-4 ml-16">
                {groupedByYear[year].map((report, idx) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => navigate(`/analysis/${report.id}`)}
                    className="relative pl-8 pb-4 group cursor-pointer"
                  >
                    <div className="absolute left-0 top-3 w-4 h-4 rounded-full border-4 border-white bg-blue-600 shadow group-hover:scale-125 transition-transform" />
                    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-blue-50 rounded-xl">
                            <Eye size={20} className="text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{report.patient?.name || "Unknown Patient"}</h4>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                              <Calendar size={12} />
                              <span>{new Date(report.scan_date).toLocaleDateString()}</span>
                              <span>•</span>
                              <span>Fundus</span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <div className="mt-3 flex items-center gap-3 flex-wrap">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${diseaseColors[report.disease] || "bg-gray-100 text-gray-600"}`}>
                          {report.disease}
                        </span>
                        {report.dr_severity && (
                          <span className="text-sm text-gray-600">DR: {report.dr_severity}</span>
                        )}
                        <span className="text-xs text-gray-400">{Math.round(report.confidence * 100)}% confidence</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
