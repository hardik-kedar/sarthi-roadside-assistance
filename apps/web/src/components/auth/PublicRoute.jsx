import { Navigate } from "react-router-dom";

import { useAuthStore } from "../../store/auth-store";

import { getRoleDashboardRoute } from "../../utils/role-redirect";

export default function PublicRoute({
  children,
}) {
  const {
    isAuthenticated,
    user,
  } = useAuthStore();

  if (
    isAuthenticated &&
    user?.role
  ) {
    return (
      <Navigate
        to={getRoleDashboardRoute(
          user.role
        )}
        replace
      />
    );
  }

  return children;
}