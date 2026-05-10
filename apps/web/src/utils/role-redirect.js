import { ROUTES } from "../constants/routes";

export function getRoleDashboardRoute(
  role
) {
  switch (role) {
    case "user":
      return ROUTES.USER.DASHBOARD;

    case "mechanic":
      return ROUTES.MECHANIC.DASHBOARD;

    case "admin":
      return ROUTES.ADMIN.DASHBOARD;

    default:
      return ROUTES.PUBLIC.LOGIN;
  }
}