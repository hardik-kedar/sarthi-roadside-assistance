import { Navigate } from "react-router-dom";

import { useAuthStore } from "../../store/auth-store";

export default function PublicRoute({
  children,
}) {
  const {
    isAuthenticated,
    getDashboardRoute,
  } = useAuthStore();

  if (isAuthenticated) {
    return (
      <Navigate
        to={getDashboardRoute()}
        replace
      />
    );
  }

  return children;
}