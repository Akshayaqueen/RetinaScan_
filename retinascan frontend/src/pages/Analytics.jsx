import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area,
} from "recharts";
import { diseaseDistribution, monthlyScans, predictionAccuracy, patientGrowth, recoveryTrends } from "../utils/data";

const COLORS = ["#10b981", "#f59e0b", "#f97316", "#ef4444", "#7c3aed"];

const charts = [
  {
    title: "Disease Distribution",
    subtitle: "Current patient breakdown by condition",
    chart: (height) => (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={diseaseDistribution} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value">
            {diseaseDistribution.map((entry, idx) => (
              <Cell key={idx} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: "Monthly Scans",
    subtitle: "Scans and diagnoses over the past 6 months",
    chart: (height) => (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={monthlyScans}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="scans" name="Scans" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          <Bar dataKey="diagnoses" name="Diagnoses" fill="#10b981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: "Prediction Accuracy",
    subtitle: "AI model accuracy over time",
    chart: (height) => (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={predictionAccuracy}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <YAxis domain={[90, 100]} tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <Tooltip />
          <Line type="monotone" dataKey="accuracy" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: "Patient Growth",
    subtitle: "Total patients over time",
    chart: (height) => (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={patientGrowth}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <Tooltip />
          <Area type="monotone" dataKey="patients" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    ),
  },
  {
    title: "Recovery Trends",
    subtitle: "Patient outcomes over 6 months",
    chart: (height) => (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={recoveryTrends} stackOffset="expand">
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="improved" name="Improved" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
          <Bar dataKey="stable" name="Stable" stackId="a" fill="#f59e0b" />
          <Bar dataKey="worsened" name="Worsened" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    ),
  },
];

export default function Analytics() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-500">Comprehensive insights into your retinal screening operations</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Scans", value: "1,295", change: "+12%", color: "text-blue-600" },
          { label: "Avg Accuracy", value: "97.3%", change: "+1.2%", color: "text-emerald-600" },
          { label: "Active Patients", value: "650", change: "+8%", color: "text-purple-600" },
          { label: "Recovery Rate", value: "85%", change: "+5%", color: "text-amber-600" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          >
            <p className="text-sm text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <span className="text-xs text-emerald-600">{s.change} vs last month</span>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {charts.map((chart, i) => (
          <motion.div
            key={chart.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <div className="mb-4">
              <h3 className="font-semibold text-gray-900">{chart.title}</h3>
              <p className="text-xs text-gray-400">{chart.subtitle}</p>
            </div>
            {chart.chart(280)}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
