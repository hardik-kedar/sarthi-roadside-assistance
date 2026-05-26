export const ROLES = {
  USER: "user",
  MECHANIC: "mechanic",
  ADMIN: "admin",
};

export const ROUTES = {
  PUBLIC: {
    LANDING: "/",
    LOGIN: "/login",
    REGISTER: "/register",
    JOIN_MECHANIC: "/join-mechanic",
  },

  USER: {
    DASHBOARD: "/user/dashboard",
    REQUEST_HELP: "/user/request-help",
    NEARBY_MECHANICS: "/user/nearby-mechanics",
    REQUEST_STATUS: "/user/request-status",
    SOS: "/user/sos",
    PROFILE: "/user/profile",
  },

  MECHANIC: {
    DASHBOARD: "/mechanic/dashboard",
    JOBS: "/mechanic/jobs",
    EARNINGS: "/mechanic/earnings",
    PROFILE: "/mechanic/profile",
  },

  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    MECHANICS: "/admin/mechanics",
    REQUESTS: "/admin/requests",
    SUPPORT: "/admin/support",
  },

  LEGACY: {
    USER_DASHBOARD: "/user-dashboard",
    ADMIN: "/admin",
  },
};