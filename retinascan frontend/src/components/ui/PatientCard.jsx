import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function PatientCard({ patient }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={() => navigate(`/patient/${patient.id}`)}
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
          {patient.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{patient.name}</h3>
          <p className="text-sm text-gray-500">
            {patient.age ? `${patient.age} yrs` : "Age —"} | {patient.gender || "—"} | MRN {patient.mrn}
          </p>
        </div>
        <ChevronRight size={18} className="text-gray-300" />
      </div>
      <div className="mt-4 flex items-center gap-3 flex-wrap">
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 text-blue-700">
          {patient.report_count} report{patient.report_count === 1 ? "" : "s"}
        </span>
        {patient.created_at && (
          <span className="text-xs text-gray-400 ml-auto">
            Registered: {new Date(patient.created_at).toLocaleDateString()}
          </span>
        )}
      </div>
    </motion.div>
  );
}
