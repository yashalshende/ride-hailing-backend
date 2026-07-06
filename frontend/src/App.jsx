import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import { getSession } from "./lib/session";
import AdminDashboard from "./pages/AdminDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterDriverPage from "./pages/RegisterDriverPage";
import RegisterRiderPage from "./pages/RegisterRiderPage";
import RiderDashboard from "./pages/RiderDashboard";

export default function App() {
  const [session, setSession] = useState(() => getSession());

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
          element={<RiderDashboard session={session} setSession={setSession} />}
        />
        <Route
          path="/driver"
          element={<DriverDashboard session={session} setSession={setSession} />}
        />
        <Route
          path="/admin"
          element={<AdminDashboard session={session} setSession={setSession} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ToastProvider>
  );
}
