import { Navigate } from "react-router-dom";

import { useAuthStore } from "../../store/auth-store";

import { ROUTES } from "../../constants/routes";

export default function ProtectedRoute({
  children,
  role,
}) {
  const {
    isAuthenticated,
    user,
    accessToken,
  } = useAuthStore();

  // Not authenticated
  if (
    !isAuthenticated ||
    !accessToken ||
    !user
  ) {
    return (
      <Navigate
        to={ROUTES.PUBLIC.LOGIN}
        replace
      />
    );
  }

  // Role mismatch
  if (
    role &&
    user.role !== role
  ) {
    return (
      <Navigate
        to={ROUTES.PUBLIC.LOGIN}
        replace
      />
    );
  }

  return children;
}