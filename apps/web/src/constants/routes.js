export const ROUTES = {
  PUBLIC: {
    LANDING: "/",
    LOGIN: "/login",
    VERIFY_OTP: "/verify-otp",
  },

  USER: {
    DASHBOARD: "/user/dashboard",
    REQUEST_HELP: "/user/request-help",
    NEARBY_MECHANICS:
      "/user/nearby-mechanics",
    SOS: "/user/sos",
    PROFILE: "/user/profile",
  },

  MECHANIC: {
    DASHBOARD:
      "/mechanic/dashboard",
    JOBS: "/mechanic/jobs",
    EARNINGS:
      "/mechanic/earnings",
    PROFILE:
      "/mechanic/profile",
  },

  ADMIN: {
    DASHBOARD:
      "/admin/dashboard",
    MECHANICS:
      "/admin/mechanics",
    REQUESTS:
      "/admin/requests",
    SUPPORT:
      "/admin/support",
  },
};