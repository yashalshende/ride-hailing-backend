import { Navigate } from "react-router-dom";
import { clearSession } from "../lib/session";

export default function ProtectedRoute({ children, session, role }) {
  if (!session?.accessToken) {
    clearSession();
    return <Navigate to="/login" replace />;
  }

  if (role && session.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}
