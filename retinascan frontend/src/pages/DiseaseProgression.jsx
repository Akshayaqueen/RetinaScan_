import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { TrendingUp, Activity, Heart, Thermometer, ChevronRight, ArrowUp, ArrowDown } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, Legend,
} from "recharts";
import { progressionData, treatmentResponse, patientProgress } from "../utils/data";

const severityColors = {
  "Normal": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Mild DR": "bg-amber-100 text-amber-700 border-amber-200",
  "Moderate DR": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Severe DR": "bg-orange-100 text-orange-700 border-orange-200",
  "Improved": "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const stageIcons = {
  "Normal": "🟢",
  "Mild DR": "🟡",
  "Moderate DR": "🟠",
  "Severe DR": "🔴",
  "Improved": "✅",
};

export default function DiseaseProgression() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-gray-900">Disease Progression Tracking</h2>
        <p className="text-gray-500">Monitor disease severity changes and treatment response over time</p>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6"
      >
        <h3 className="font-semibold text-gray-900 mb-6">Visit Timeline</h3>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />
          <div className="space-y-0">
            {progressionData.map((visit, idx) => (
              <div key={idx} className="relative flex gap-6 pb-8 last:pb-0">
                <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 text-lg border-2 shadow-md ${
                  visit.trend === "Normal" ? "bg-emerald-50 border-emerald-300"
                    : visit.trend === "Mild DR" ? "bg-amber-50 border-amber-300"
                    : visit.trend === "Moderate DR" ? "bg-yellow-50 border-yellow-300"
                    : visit.trend === "Severe DR" ? "bg-orange-50 border-orange-300"
                    : "bg-emerald-50 border-emerald-300"
                }`}>
                  {stageIcons[visit.trend] || "⚪"}
                </div>
                <div className="flex-1">
                  <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{visit.visit}</h4>
                        <p className="text-xs text-gray-400">{visit.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${severityColors[visit.trend]}`}>
                        {visit.trend}
                      </span>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div>
                        <span className="text-gray-400">Severity:</span>
                        <div className="flex gap-1 mt-1">
                          {[0, 1, 2, 3, 4].map((level) => (
                            <div key={level} className={`w-5 h-2 rounded-full ${
                              level <= visit.severity
                                ? level <= 1 ? "bg-emerald-400"
                                  : level === 2 ? "bg-amber-400"
                                  : level <= 3 ? "bg-orange-400"
                                  : "bg-red-500"
                                : "bg-gray-200"
                            }`} />
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-400">Confidence:</span>
                        <p className="font-semibold text-gray-900">{visit.confidence}%</p>
                      </div>
                    </div>
                    {/* Arrow between visits */}
                    {idx < progressionData.length - 1 && (
                      <div className="mt-3 flex justify-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          progressionData[idx + 1].severity > visit.severity ? "bg-red-100" :
                          progressionData[idx + 1].severity < visit.severity ? "bg-emerald-100" : "bg-gray-100"
                        }`}>
                          {progressionData[idx + 1].severity > visit.severity ? (
                            <ArrowUp size={16} className="text-red-500" />
                          ) : progressionData[idx + 1].severity < visit.severity ? (
                            <ArrowDown size={16} className="text-emerald-500" />
                          ) : (
                            <ChevronRight size={16} className="text-gray-400" />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Disease Severity Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Thermometer size={18} className="text-orange-500" />
            <h3 className="font-semibold text-gray-900">Disease Severity Over Time</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={progressionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="visit" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis domain={[0, 4]} tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip />
              <Area type="monotone" dataKey="severity" stroke="#f97316" fill="#f97316" fillOpacity={0.15} strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-3 text-xs text-gray-400">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-400" /> Normal (0)</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-400" /> Mild (1)</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-400" /> Moderate (2)</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500" /> Severe (3-4)</span>
          </div>
        </motion.div>

        {/* Confidence Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity size={18} className="text-blue-500" />
            <h3 className="font-semibold text-gray-900">Confidence Over Time</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="visit" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip />
              <Line type="monotone" dataKey="confidence" stroke="#3b82f6" strokeWidth={3} dot={{ fill: "#3b82f6", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Treatment Response */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Heart size={18} className="text-emerald-500" />
            <h3 className="font-semibold text-gray-900">Treatment Response</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={treatmentResponse}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip />
              <Area type="monotone" dataKey="response" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Patient Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-purple-500" />
            <h3 className="font-semibold text-gray-900">Patient Progress Metrics</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={patientProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="metric" tick={{ fontSize: 11, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="baseline" name="Baseline" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="current" name="Current" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" name="Target" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl p-6 border border-blue-100"
      >
        <h3 className="font-semibold text-gray-900 mb-3">Progression Summary</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white/80 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">Initial Severity</p>
            <p className="text-xl font-bold text-gray-900">Normal (Grade 0)</p>
            <p className="text-xs text-gray-400">Sep 2025</p>
          </div>
          <div className="bg-white/80 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">Peak Severity</p>
            <p className="text-xl font-bold text-orange-600">Severe DR (Grade 3)</p>
            <p className="text-xs text-gray-400">Jun 2026</p>
          </div>
          <div className="bg-white/80 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">Current Status</p>
            <p className="text-xl font-bold text-emerald-600">Moderate DR (Grade 2)</p>
            <p className="text-xs text-emerald-500">Improving →</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
