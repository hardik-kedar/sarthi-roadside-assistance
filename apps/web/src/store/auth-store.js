import { create } from "zustand";

import { storage } from "../utils/storage";

export const useAuthStore = create(
  (set) => ({
    user:
      storage.getUser(),

    accessToken:
      storage.getAccessToken(),

    refreshToken:
      storage.getRefreshToken(),

    isAuthenticated:
      !!storage.getAccessToken(),

    login: ({
      user,
      accessToken,
      refreshToken,
    }) => {
      storage.setUser(user);
      storage.setAccessToken(
        accessToken
      );

      if (refreshToken) {
        storage.setRefreshToken(
          refreshToken
        );
      }

      set({
        user,
        accessToken,
        refreshToken:
          refreshToken ||
          null,
        isAuthenticated: true,
      });
    },

    logout: () => {
      storage.clearSession();

      set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      });
    },

    updateUser: (updatedUser) => {
      storage.setUser(
        updatedUser
      );

      set({
        user: updatedUser,
      });
    },
  })
);