import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/auth-store";

export default function ProtectedRoute({ children, role }) {
  const { token, role: currentRole } = useAuthStore();

  // Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Wrong role
  if (role && currentRole !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}