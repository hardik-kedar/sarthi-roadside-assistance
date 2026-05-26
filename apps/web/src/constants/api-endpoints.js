export const API_ENDPOINTS = {
  AUTH: {
    REQUEST_OTP: "/auth/otp/request",
    VERIFY_OTP: "/auth/otp/verify",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
  },

  USER: {
    PROFILE: "/users/me",
  },

  MECHANIC: {
    PROFILE: "/mechanics/me",
    NEARBY: "/mechanics/nearby",
    REQUESTS: "/mechanics/requests",
  },

  REQUESTS: {
    CREATE: "/requests",
    DETAILS: (requestId) =>
      `/requests/${requestId}`,
    ACCEPT: (requestId) =>
      `/requests/${requestId}/accept`,
    STATUS: (requestId) =>
      `/requests/${requestId}/status`,
  },

  ADMIN: {
    DASHBOARD:
      "/admin/dashboard",

    MECHANICS:
      "/admin/mechanics",

    VERIFY_MECHANIC: (
      mechanicId
    ) =>
      `/admin/mechanics/${mechanicId}/verify`,

    REQUESTS:
      "/admin/requests",

    SUPPORT:
      "/admin/support",

    SUPPORT_TICKET: (
      ticketId
    ) =>
      `/admin/support/${ticketId}`,
  },
};
