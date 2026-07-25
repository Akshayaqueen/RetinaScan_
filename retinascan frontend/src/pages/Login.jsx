import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, Building2, Stethoscope, Microscope, User, ArrowRight, Mail, Lock, Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const roles = [
  { id: "hospital", label: "Hospital", icon: Building2, desc: "Manage facility, doctors, and overall operations", color: "bg-blue-600", dashboard: "/dashboard/hospital" },
  { id: "doctor", label: "Doctor", icon: Stethoscope, desc: "Review diagnoses, manage patients, and reports", color: "bg-emerald-600", dashboard: "/dashboard/doctor" },
  { id: "technician", label: "Technician", icon: Microscope, desc: "Upload scans and manage imaging workflow", color: "bg-purple-600", dashboard: "/dashboard/technician" },
  { id: "patient", label: "Patient", icon: User, desc: "View reports, history, and health summary", color: "bg-amber-600", dashboard: "/dashboard/patient" },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [step, setStep] = useState("role");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setStep("credentials");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!selectedRole) return;
    login(selectedRole.id);
    navigate(selectedRole.dashboard);
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left Panel - Branding */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-700 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
              <Eye size={28} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-white">RetinaAI</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-6 leading-tight">
            AI-Powered Retinal<br />Disease Detection
          </h1>
          <p className="text-blue-200 text-lg mb-10 max-w-md">
            Secure platform for healthcare professionals to detect, monitor, and manage retinal diseases with deep learning.
          </p>
          <div className="space-y-5">
            {[
              { icon: Shield, text: "HIPAA Compliant & End-to-End Encrypted" },
              { icon: Eye, text: "97%+ Diagnostic Accuracy" },
              { icon: Microscope, text: "Real-time GradCAM Heatmap Analysis" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3 text-white/90"
              >
                <div className="p-1.5 bg-white/10 rounded-lg">
                  <item.icon size={16} />
                </div>
                <span className="text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {step === "role" && (
            <>
              <div className="text-center mb-10">
                <div className="flex lg:hidden items-center justify-center gap-2 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                    <Eye size={20} className="text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">RetinaAI</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Welcome to RetinaAI</h2>
                <p className="text-gray-500 mt-2">Select your role to get started</p>
              </div>
              <div className="space-y-3">
                {roles.map((role, i) => (
                  <motion.button
                    key={role.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => handleRoleSelect(role)}
                    className="w-full flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-2xl hover:border-blue-400 hover:shadow-md transition-all text-left group"
                  >
                    <div className={`p-3 rounded-xl ${role.color} text-white flex-shrink-0`}>
                      <role.icon size={22} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{role.label}</p>
                      <p className="text-sm text-gray-400">{role.desc}</p>
                    </div>
                    <ArrowRight size={18} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                  </motion.button>
                ))}
              </div>
            </>
          )}

          {step === "credentials" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <button onClick={() => setStep("role")} className="text-sm text-gray-500 hover:text-gray-700 mb-8 flex items-center gap-1">
                <ArrowRight size={14} className="rotate-180" /> Back to roles
              </button>
              <div className="text-center mb-8">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${selectedRole?.color} flex items-center justify-center`}>
                  {selectedRole && <selectedRole.icon size={30} className="text-white" />}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Sign in as {selectedRole?.label}</h2>
                <p className="text-gray-500 mt-1">Enter your credentials to continue</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      required
                      defaultValue={selectedRole?.id === "hospital" ? "admin@retinacare.com"
                        : selectedRole?.id === "doctor" ? "sarah.chen@retinacare.com"
                        : selectedRole?.id === "technician" ? "emily.r@retinacare.com"
                        : "john.anderson@email.com"}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="Enter your password"
                      defaultValue="password"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-gray-500">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    Remember me
                  </label>
                  <button type="button" className="text-blue-600 hover:text-blue-700 font-medium">Forgot password?</button>
                </div>
                <button type="submit" className="w-full py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2">
                  Sign In <ArrowRight size={18} />
                </button>
              </form>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
