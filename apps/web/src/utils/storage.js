const STORAGE_KEYS = {
  ACCESS_TOKEN:
    "sarthi_access_token",

  REFRESH_TOKEN:
    "sarthi_refresh_token",

  USER:
    "sarthi_user",
};

export const storage = {
  /* ACCESS TOKEN */
  getAccessToken() {
    return localStorage.getItem(
      STORAGE_KEYS.ACCESS_TOKEN
    );
  },

  setAccessToken(token) {
    localStorage.setItem(
      STORAGE_KEYS.ACCESS_TOKEN,
      token
    );
  },

  removeAccessToken() {
    localStorage.removeItem(
      STORAGE_KEYS.ACCESS_TOKEN
    );
  },

  /* REFRESH TOKEN */
  getRefreshToken() {
    return localStorage.getItem(
      STORAGE_KEYS.REFRESH_TOKEN
    );
  },

  setRefreshToken(token) {
    localStorage.setItem(
      STORAGE_KEYS.REFRESH_TOKEN,
      token
    );
  },

  removeRefreshToken() {
    localStorage.removeItem(
      STORAGE_KEYS.REFRESH_TOKEN
    );
  },

  /* USER */
  getUser() {
    const user =
      localStorage.getItem(
        STORAGE_KEYS.USER
      );

    return user
      ? JSON.parse(user)
      : null;
  },

  setUser(user) {
    localStorage.setItem(
      STORAGE_KEYS.USER,
      JSON.stringify(user)
    );
  },

  removeUser() {
    localStorage.removeItem(
      STORAGE_KEYS.USER
    );
  },

  /* SESSION */
  getSession() {
    const user = this.getUser();

    const accessToken =
      this.getAccessToken();

    const refreshToken =
      this.getRefreshToken();

    if (
      !user &&
      !accessToken &&
      !refreshToken
    ) {
      return null;
    }

    return {
      user,

      email: user?.email || "",

      role: user?.role || "",

      accessToken:
        accessToken || "",

      refreshToken:
        refreshToken || "",
    };
  },

  setSession(session) {
    this.setAccessToken(
      session.accessToken
    );

    this.setRefreshToken(
      session.refreshToken
    );

    this.setUser(
      session.user
    );
  },

  clearSession() {
    this.removeAccessToken();

    this.removeRefreshToken();

    this.removeUser();
  },
};