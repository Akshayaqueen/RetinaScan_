import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const pageTitles = {
  "/dashboard/hospital": "Hospital Dashboard",
  "/dashboard/doctor": "Doctor Dashboard",
  "/dashboard/technician": "Technician Dashboard",
  "/dashboard/patient": "Patient Dashboard",
  "/patients": "Patients",
  "/upload": "Upload Scan",
  "/reports": "Reports",
  "/history": "History",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const getTitle = () => {
    const path = location.pathname;
    if (path.startsWith("/patient/")) return "Patient Details";
    if (path.startsWith("/analysis/")) return "AI Analysis";
    if (pageTitles[path]) return pageTitles[path];
    return "Dashboard";
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title={getTitle()} />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
