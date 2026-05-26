import { Navigate } from "react-router-dom";

import { ROUTES } from "../constants/routes";
import { useAuthStore } from "../store/auth-store";

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const {
    isAuthenticated,
    role,
  } = useAuthStore();

  /* NOT LOGGED IN */
  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.PUBLIC.LOGIN}
        replace
      />
    );
  }

  /* ROLE NOT ALLOWED */
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(role)
  ) {
    return (
      <Navigate
        to={ROUTES.PUBLIC.LANDING}
        replace
      />
    );
  }

  return children;
}