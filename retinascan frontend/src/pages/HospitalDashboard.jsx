import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Users, Activity, Brain, Stethoscope, Microscope, FileText,
  TrendingUp, Clock, AlertCircle, Eye, ChevronRight,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import StatCard from "../components/ui/StatCard";
import Table from "../components/ui/Table";
import { patients, scans, doctors, technicians, diseaseDistribution, weeklyScans, notifications, reports } from "../utils/data";

const recentReports = reports.slice(0, 5);

const statusColors = {
  "Completed": "text-emerald-600 bg-emerald-50",
  "Pending Review": "text-amber-600 bg-amber-50",
  "Pending Upload": "text-gray-500 bg-gray-100",
};

export default function HospitalDashboard() {
  const navigate = useNavigate();

  const stats = [
    { icon: Users, label: "Total Patients", value: patients.length, trend: "+12%", color: "blue" },
    { icon: Activity, label: "Today's Scans", value: scans.filter(s => s.date === "2026-06-25").length || 3, trend: "+5%", color: "emerald" },
    { icon: Brain, label: "AI Diagnoses", value: scans.filter(s => s.status === "Completed").length, trend: "+8%", color: "purple" },
    { icon: Stethoscope, label: "Active Doctors", value: doctors.length, color: "amber" },
    { icon: Microscope, label: "Technicians", value: technicians.length, color: "indigo" },
    { icon: FileText, label: "Pending Reports", value: reports.filter(r => r.status !== "Completed").length, trend: "-3%", color: "red" },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Disease Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm lg:col-span-1"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Disease Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={diseaseDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {diseaseDistribution.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Weekly Scans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm lg:col-span-2"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Weekly Scans</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyScans}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip />
              <Bar dataKey="scans" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 pb-4">
            <h3 className="font-semibold text-gray-900">Recent Reports</h3>
            <button onClick={() => navigate("/reports")} className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <Table
            columns={[
              { header: "Patient", accessor: "patientName" },
              { header: "Date", accessor: "date" },
              { header: "Disease", accessor: "disease" },
              { header: "Status", render: (row) => (
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[row.status]}`}>{row.status}</span>
              )},
            ]}
            data={recentReports}
            onRowClick={(row) => navigate(`/patient/${row.patientId}`)}
          />
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {notifications.map((n, i) => (
              <div key={n.id} className="flex gap-3">
                <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${
                  n.type === "success" ? "bg-emerald-500"
                    : n.type === "warning" ? "bg-amber-500"
                    : "bg-blue-500"
                }`} />
                <div>
                  <p className="text-sm text-gray-700">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
