import { ROLES, ROUTES } from "../constants/routes";

export function normalizeRole(role) {
  return String(role || ROLES.USER).toLowerCase();
}

export function getRoleDashboardRoute(role) {
  switch (normalizeRole(role)) {
    case ROLES.MECHANIC:
      return ROUTES.MECHANIC.DASHBOARD;
    case ROLES.ADMIN:
      return ROUTES.ADMIN.DASHBOARD;
    case ROLES.USER:
    default:
      return ROUTES.USER.DASHBOARD;
  }
}
