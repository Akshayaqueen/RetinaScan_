import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Building2, Shield, Bell, Key, Moon, Sun,
  ChevronRight, Eye, Save,
} from "lucide-react";
import Button from "../components/ui/Button";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "hospital", label: "Hospital", icon: Building2 },
  { id: "users", label: "Users", icon: User },
  { id: "api", label: "API Keys", icon: Key },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [theme, setTheme] = useState("light");

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-500">Manage your account and system preferences</p>
      </motion.div>

      <div className="flex flex-col gap-6">
        {/* Horizontal Tabs */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2 flex flex-wrap gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {activeTab === "profile" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Settings</h3>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold">
                  SC
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Dr. Sarah Chen</h4>
                  <p className="text-sm text-gray-500">Ophthalmologist</p>
                  <p className="text-sm text-gray-400">sarah.chen@retinacare.com</p>
                </div>
                <Button variant="outline" size="sm">Change Photo</Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", value: "Dr. Sarah Chen" },
                  { label: "Email", value: "sarah.chen@retinacare.com" },
                  { label: "Phone", value: "+1 (555) 234-5678" },
                  { label: "Specialization", value: "Ophthalmology" },
                  { label: "License ID", value: "LIC-2024-0042" },
                  { label: "Hospital", value: "RetinaCare Medical Center" },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs text-gray-400 mb-1">{field.label}</label>
                    <input
                      type="text"
                      defaultValue={field.value}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <Button variant="primary" icon={Save}>Save Changes</Button>
              </div>
            </div>
          )}

          {activeTab === "hospital" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Hospital Profile</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { label: "Hospital Name", value: "RetinaCare Medical Center" },
                  { label: "Address", value: "123 Healthcare Ave, NY" },
                  { label: "Phone", value: "+1 (555) 123-4567" },
                  { label: "Email", value: "contact@retinacare.com" },
                  { label: "License #", value: "HOSP-2023-001" },
                  { label: "Bed Capacity", value: "250" },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs text-gray-400 mb-1">{field.label}</label>
                    <input type="text" defaultValue={field.value} className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <Button variant="primary" icon={Save}>Save Changes</Button>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
                <Button variant="primary" size="sm">+ Invite User</Button>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Dr. Sarah Chen", role: "Doctor", email: "sarah.c@retinacare.com", status: "Active" },
                  { name: "Dr. James Wilson", role: "Doctor", email: "james.w@retinacare.com", status: "Active" },
                  { name: "Emily Rodriguez", role: "Technician", email: "emily.r@retinacare.com", status: "Active" },
                  { name: "Lisa Thompson", role: "Technician", email: "lisa.t@retinacare.com", status: "Inactive" },
                ].map((user, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-semibold text-sm">
                        {user.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email} • {user.role}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                      user.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-200 text-gray-500"
                    }`}>{user.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">API Keys</h3>
              <p className="text-sm text-gray-500 mb-6">Manage your API keys for external integrations.</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Production API Key</p>
                    <p className="text-xs text-gray-400">••••••••••••••••abcd</p>
                  </div>
                  <Button variant="outline" size="sm">Regenerate</Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Development API Key</p>
                    <p className="text-xs text-gray-400">••••••••••••••••efgh</p>
                  </div>
                  <Button variant="outline" size="sm">Regenerate</Button>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="primary" size="sm">+ Generate New Key</Button>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: "New scan uploads", desc: "When a new retinal scan is uploaded", enabled: true },
                  { label: "AI analysis completed", desc: "When AI finishes analyzing a scan", enabled: true },
                  { label: "Pending reviews", desc: "When a report needs your review", enabled: true },
                  { label: "Critical results", desc: "When AI detects critical conditions", enabled: true },
                  { label: "Weekly summary", desc: "Weekly email summary of activity", enabled: false },
                  { label: "System updates", desc: "Maintenance and feature updates", enabled: false },
                ].map((n, i) => (
                  <div key={i} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{n.label}</p>
                      <p className="text-xs text-gray-400">{n.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={n.enabled} className="sr-only peer" />
                      <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-3.5 after:w-3.5 after:transition-all" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Change Password</h4>
                  <div className="space-y-3">
                    <input type="password" placeholder="Current password" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                    <input type="password" placeholder="New password" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                    <input type="password" placeholder="Confirm new password" className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                  </div>
                  <div className="mt-3">
                    <Button variant="primary" size="sm">Update Password</Button>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Two-Factor Authentication</h4>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Authenticator App</p>
                      <p className="text-xs text-gray-400">Add an extra layer of security to your account</p>
                    </div>
                    <Button variant="outline" size="sm">Enable</Button>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Session Management</h4>
                  <div className="space-y-3">
                    {[
                      { device: "Chrome on Windows", lastActive: "Active now", ip: "192.168.1.1" },
                      { device: "Safari on iPhone", lastActive: "2 hours ago", ip: "192.168.1.2" },
                    ].map((s, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{s.device}</p>
                          <p className="text-xs text-gray-400">{s.lastActive} • {s.ip}</p>
                        </div>
                        <Button variant="ghost" size="sm" className="text-red-500">Revoke</Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
