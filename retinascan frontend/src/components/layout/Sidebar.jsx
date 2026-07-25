import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, Users, Microscope, FileText, Activity,
  Clock, Settings, Upload, Eye, LogOut, ChevronLeft, TrendingUp, BarChart3,
} from "lucide-react";

const roleLinks = {
  hospital: [
    { to: "/dashboard/hospital", label: "Dashboard", icon: LayoutDashboard },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/upload", label: "Upload Scan", icon: Upload },
    { to: "/reports", label: "Reports", icon: FileText },
    { to: "/history", label: "History", icon: Clock },
    { to: "/analytics", label: "Analytics", icon: TrendingUp },
    { to: "/progression", label: "Progression", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
  doctor: [
    { to: "/dashboard/doctor", label: "Dashboard", icon: LayoutDashboard },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/reports", label: "Reports", icon: FileText },
    { to: "/history", label: "History", icon: Clock },
    { to: "/analytics", label: "Analytics", icon: TrendingUp },
    { to: "/progression", label: "Progression", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
  technician: [
    { to: "/dashboard/technician", label: "Dashboard", icon: LayoutDashboard },
    { to: "/patients", label: "Patients", icon: Users },
    { to: "/upload", label: "Upload Scan", icon: Upload },
    { to: "/history", label: "History", icon: Clock },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
  patient: [
    { to: "/dashboard/patient", label: "Dashboard", icon: LayoutDashboard },
    { to: "/reports", label: "Reports", icon: FileText },
    { to: "/history", label: "History", icon: Clock },
    { to: "/settings", label: "Settings", icon: Settings },
  ],
};

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const links = roleLinks[user?.role] || roleLinks.hospital;

  const isActive = (path) => {
    if (path === "/dashboard/hospital") return location.pathname === "/dashboard/hospital";
    if (path === "/dashboard/doctor") return location.pathname === "/dashboard/doctor";
    if (path === "/dashboard/technician") return location.pathname === "/dashboard/technician";
    if (path === "/dashboard/patient") return location.pathname === "/dashboard/patient";
    return location.pathname.startsWith(path);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      className="h-screen bg-white border-r border-gray-100 flex flex-col flex-shrink-0 sticky top-0 z-30"
    >
      <div className="flex items-center gap-3 px-4 h-16 border-b border-gray-100">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center flex-shrink-0">
          <Eye size={18} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="font-bold text-lg text-gray-900 whitespace-nowrap"
            >
              Retina<span className="text-emerald-600">AI</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const active = isActive(link.to);
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <link.icon size={20} className={active ? "text-blue-600" : "text-gray-400"} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-all mb-1"
        >
          <ChevronLeft size={18} className={`transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
        <button
          onClick={() => { logout(); }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          <LogOut size={20} className="text-gray-400" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
