import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Landing from "../pages/Landing";
import Login from "../pages/Login";
import HospitalDashboard from "../pages/HospitalDashboard";
import DoctorDashboard from "../pages/DoctorDashboard";
import TechnicianDashboard from "../pages/TechnicianDashboard";
import PatientDashboard from "../pages/PatientDashboard";
import PatientDetails from "../pages/PatientDetails";
import UploadScan from "../pages/UploadScan";
import Analysis from "../pages/Analysis";
import History from "../pages/History";
import ReportsPage from "../pages/Reports";
import Analytics from "../pages/Analytics";
import Settings from "../pages/Settings";
import DiseaseProgression from "../pages/DiseaseProgression";
import PatientsPage from "../pages/PatientsPage";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard/hospital"
        element={<ProtectedRoute><Layout /></ProtectedRoute>}
      >
        <Route index element={<HospitalDashboard />} />
      </Route>
      <Route
        path="/dashboard/doctor"
        element={<ProtectedRoute><Layout /></ProtectedRoute>}
      >
        <Route index element={<DoctorDashboard />} />
      </Route>
      <Route
        path="/dashboard/technician"
        element={<ProtectedRoute><Layout /></ProtectedRoute>}
      >
        <Route index element={<TechnicianDashboard />} />
      </Route>
      <Route
        path="/dashboard/patient"
        element={<ProtectedRoute><Layout /></ProtectedRoute>}
      >
        <Route index element={<PatientDashboard />} />
      </Route>
      <Route
        path="/patients"
        element={<ProtectedRoute><Layout /></ProtectedRoute>}
      >
        <Route index element={<PatientsPage />} />
      </Route>
      <Route path="/patient/:id" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<PatientDetails />} />
      </Route>
      <Route path="/upload" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<UploadScan />} />
      </Route>
      <Route path="/analysis/:id" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Analysis />} />
      </Route>
      <Route path="/history" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<History />} />
      </Route>
      <Route path="/reports" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<ReportsPage />} />
      </Route>
      <Route path="/analytics" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Analytics />} />
      </Route>
      <Route path="/settings" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Settings />} />
      </Route>
      <Route path="/progression" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<DiseaseProgression />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
