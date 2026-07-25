import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Users, Clock, FileText, Activity, TrendingUp, Search,
  ChevronRight, Brain, AlertCircle, CheckCircle,
} from "lucide-react";
import StatCard from "../components/ui/StatCard";
import SearchBar from "../components/ui/SearchBar";
import PatientCard from "../components/ui/PatientCard";
import { patients, scans, reports, doctors } from "../utils/data";

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const doctor = doctors[0];
  const pendingReviews = reports.filter(r => r.status === "Pending Review");
  const completedReports = reports.filter(r => r.status === "Completed");
  const todayPatients = patients.slice(0, 4);

  return (
    <div>
      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-6 md:p-8 mb-8 text-white"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">Good morning, {doctor.name}</h2>
            <p className="text-blue-100">You have {pendingReviews.length} pending reviews and {todayPatients.length} patients scheduled today.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/patients")} className="px-4 py-2 bg-white/20 backdrop-blur rounded-xl text-sm font-medium hover:bg-white/30 transition-colors">
              View Patients
            </button>
            <button onClick={() => navigate("/reports")} className="px-4 py-2 bg-white text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-50 transition-colors">
              New Report
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Users, label: "Today's Patients", value: todayPatients.length, trend: "+3", color: "blue" },
          { icon: Clock, label: "Pending Reviews", value: pendingReviews.length, trend: "-2", color: "amber" },
          { icon: FileText, label: "Completed Reports", value: completedReports.length, trend: "+12", color: "emerald" },
          { icon: Activity, label: "Patient Queue", value: patients.length, color: "purple" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Patient Queue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900">Patient Queue</h3>
              <div className="w-64">
                <SearchBar placeholder="Search patients..." />
              </div>
            </div>
            <div className="space-y-3">
              {patients.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <PatientCard patient={p} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Recent AI Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900 mb-4">Recent AI Results</h3>
            <div className="space-y-3">
              {scans.slice(0, 4).map((scan) => {
                const patient = patients.find(p => p.id === scan.patientId);
                return (
                  <div
                    key={scan.id}
                    onClick={() => navigate(`/analysis/${scan.id}`)}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-semibold ${
                      scan.disease === "Normal" ? "bg-emerald-500" : "bg-blue-600"
                    }`}>
                      <Brain size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{patient?.name}</p>
                      <p className="text-xs text-gray-400">{scan.disease} • {scan.confidence}% confidence</p>
                    </div>
                    <ChevronRight size={14} className="text-gray-300" />
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Analytics Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900 mb-4">Quick Analytics</h3>
            <div className="space-y-4">
              {[
                { icon: Brain, label: "AI Accuracy", value: "97.3%", color: "text-blue-600" },
                { icon: CheckCircle, label: "Today's Diagnoses", value: "8", color: "text-emerald-600" },
                { icon: AlertCircle, label: "Critical Cases", value: "2", color: "text-red-500" },
                { icon: TrendingUp, label: "Recovery Rate", value: "85%", color: "text-purple-600" },
              ].map((a, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <a.icon size={18} className={a.color} />
                    <span className="text-sm text-gray-600">{a.label}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{a.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
