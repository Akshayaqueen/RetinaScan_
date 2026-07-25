import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Upload, Users, Camera, Clock, CheckCircle, AlertCircle,
  FileText, ArrowRight, Activity,
} from "lucide-react";
import StatCard from "../components/ui/StatCard";
import SearchBar from "../components/ui/SearchBar";
import PatientCard from "../components/ui/PatientCard";
import UploadBox from "../components/ui/UploadBox";
import { patients, scans, technicians } from "../utils/data";

export default function TechnicianDashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const technician = technicians[0];
  const pendingUploads = scans.filter(s => s.status === "Pending Upload");
  const todayScans = scans.filter(s => s.date === "2026-06-25");
  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const [showUpload, setShowUpload] = useState(false);

  return (
    <div>
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 md:p-8 mb-8 text-white"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-1">Good morning, {technician.name}</h2>
            <p className="text-purple-100">You have completed {technician.scans} scans total. {pendingUploads.length} pending uploads.</p>
          </div>
          <button onClick={() => setShowUpload(!showUpload)} className="px-5 py-2.5 bg-white text-purple-700 rounded-xl text-sm font-medium hover:bg-purple-50 transition-colors flex items-center gap-2">
            <Upload size={16} /> Upload New Scan
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Users, label: "Patients Today", value: patients.length, trend: "+2", color: "blue" },
          { icon: Camera, label: "Scans Uploaded", value: todayScans.length, trend: "+5", color: "emerald" },
          { icon: Clock, label: "Pending Uploads", value: pendingUploads.length, color: "amber" },
          { icon: CheckCircle, label: "Completed Today", value: todayScans.filter(s => s.status === "Completed").length, color: "purple" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      {/* Upload Section */}
      {showUpload && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Upload Retinal Scan</h3>
            <UploadBox onUpload={(file) => setTimeout(() => setShowUpload(false), 1000)} />
          </div>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Register Patient & Search */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900">Patient Management</h3>
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors">
                + Register New
              </button>
            </div>
            <div className="mb-4">
              <SearchBar value={search} onChange={setSearch} placeholder="Search patients to upload scans..." />
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredPatients.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <PatientCard patient={p} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Info */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900 mb-4">Upload Status</h3>
            <div className="space-y-4">
              {[
                { label: "Processed", value: "245", color: "bg-emerald-500", bar: "w-3/4" },
                { label: "In Queue", value: "12", color: "bg-blue-500", bar: "w-1/4" },
                { label: "Failed", value: "3", color: "bg-red-500", bar: "w-1/12" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-medium text-gray-900">{item.value}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full">
                    <div className={`h-full ${item.color} rounded-full ${item.bar}`} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
          >
            <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { icon: Camera, label: "Capture New Image", color: "text-blue-600", bg: "bg-blue-50" },
                { icon: FileText, label: "Bulk Upload", color: "text-purple-600", bg: "bg-purple-50" },
                { icon: Activity, label: "View Recent Scans", color: "text-emerald-600", bg: "bg-emerald-50" },
              ].map((a) => (
                <button key={a.label} className={`w-full flex items-center gap-3 p-3 ${a.bg} rounded-xl text-sm font-medium ${a.color} hover:opacity-80 transition-all`}>
                  <a.icon size={18} />
                  {a.label}
                  <ArrowRight size={14} className="ml-auto" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
