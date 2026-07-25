import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Calendar, FileText, Activity, Download, ChevronRight,
  Clock, Eye, Heart, TrendingUp,
} from "lucide-react";
import StatCard from "../components/ui/StatCard";
import { patients, appointments, scans, doctors } from "../utils/data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const severityData = [
  { visit: "Sep '25", severity: 0 },
  { visit: "Dec '25", severity: 1 },
  { visit: "Mar '26", severity: 2 },
  { visit: "Jun '26", severity: 3 },
];

export default function PatientDashboard() {
  const navigate = useNavigate();
  const patient = patients[0];
  const patientScans = scans.filter(s => s.patientId === patient.id);
  const patientAppointments = appointments.filter(a => a.patientId === patient.id);
  const latestScan = patientScans[0];

  return (
    <div>
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-6 md:p-8 mb-8 text-white"
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">Welcome, {patient.name}</h2>
            <p className="text-amber-100">Your health summary and recent reports.</p>
          </div>
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold">
            {patient.name.split(" ").map(n => n[0]).join("")}
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Calendar, label: "Next Appointment", value: patientAppointments[0]?.date || "None", color: "blue" },
          { icon: FileText, label: "Total Reports", value: patientScans.length, color: "emerald" },
          { icon: Eye, label: "Last Checkup", value: patient.lastVisit, color: "amber" },
          { icon: Activity, label: "Current Status", value: patient.condition, color: "purple" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Health Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Health Summary</h3>
          <div className="space-y-4">
            {[
              { label: "Age", value: `${patient.age} years` },
              { label: "Gender", value: patient.gender },
              { label: "Blood Group", value: patient.bloodGroup },
              { label: "Diabetes", value: patient.diabetes },
              { label: "DR Grade", value: patient.drGrade },
              { label: "Condition", value: patient.condition },
            ].map((item) => (
              <div key={item.label} className="flex justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{item.label}</span>
                <span className="text-sm font-medium text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Severity Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Disease Severity Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={severityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="visit" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis domain={[0, 4]} tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <Tooltip />
              <Bar dataKey="severity" fill="#f97316" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Normal (0)</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500" /> Mild (1-2)</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500" /> Severe (3-4)</span>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="space-y-4"
        >
          {/* Upcoming Appointment */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Upcoming Appointment</h3>
            {patientAppointments[0] ? (
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <Calendar size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{patientAppointments[0].date}</p>
                  <p className="text-xs text-gray-500">{patientAppointments[0].time} • {patientAppointments[0].doctor}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400">No upcoming appointments</p>
            )}
          </div>

          {/* Download Reports */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Recent Reports</h3>
            <div className="space-y-2">
              {patientScans.slice(0, 3).map((scan) => (
                <button
                  key={scan.id}
                  onClick={() => navigate(`/analysis/${scan.id}`)}
                  className="w-full flex items-center justify-between p-2.5 hover:bg-gray-50 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={14} className="text-gray-400" />
                    <span className="text-sm text-gray-700">{scan.date} • {scan.disease}</span>
                  </div>
                  <Download size={14} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
