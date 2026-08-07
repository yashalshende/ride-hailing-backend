import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { ToastProvider } from "./context/ToastContext";
import { getSession, SESSION_KEY } from "./lib/session";
import AdminDashboard from "./pages/AdminDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterDriverPage from "./pages/RegisterDriverPage";
import RegisterRiderPage from "./pages/RegisterRiderPage";
import RiderDashboard from "./pages/RiderDashboard";

export default function App() {
  const [session, setSession] = useState(() => getSession());

  useEffect(() => {
    function syncSession(event) {
      if (event.key === SESSION_KEY) {
        setSession(getSession());
      }
    }

    window.addEventListener("storage", syncSession);
    return () => window.removeEventListener("storage", syncSession);
  }, []);

  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<LandingPage session={session} setSession={setSession} />} />
        <Route path="/login" element={<LoginPage session={session} setSession={setSession} />} />
        <Route
          path="/register/rider"
          element={<RegisterRiderPage session={session} setSession={setSession} />}
        />
        <Route
          path="/register/driver"
          element={<RegisterDriverPage session={session} setSession={setSession} />}
        />
        <Route
          path="/rider"
          element={
            <ProtectedRoute session={session} role="ROLE_RIDER">
              <RiderDashboard session={session} setSession={setSession} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/driver"
          element={
            <ProtectedRoute session={session} role="ROLE_DRIVER">
              <DriverDashboard session={session} setSession={setSession} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute session={session} role="ROLE_ADMIN">
              <AdminDashboard session={session} setSession={setSession} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ToastProvider>
  );
}
