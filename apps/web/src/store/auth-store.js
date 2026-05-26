import { create } from "zustand";

import apiClient from "../services/api-client";

import { ROLES } from "../constants/routes";

import {
  getRoleDashboardRoute,
  normalizeRole,
} from "../utils/role-redirect";

import { storage } from "../utils/storage";

const getInitialAuth = () => {
  const storedSession =
    storage.getSession();

  const role = normalizeRole(
    storedSession?.role ||
      ROLES.USER
  );

  return {
    accessToken:
      storedSession?.accessToken ||
      "",

    refreshToken:
      storedSession?.refreshToken ||
      "",

    email:
      storedSession?.email || "",

    role,

    user:
      storedSession?.user || null,

    isAuthenticated:
      Boolean(
        storedSession?.accessToken
      ),

    loading: false,
  };
};

export const useAuthStore =
  create((set, get) => ({
    ...getInitialAuth(),

    /* REGISTER */
    register: async ({
      name,
      email,
      password,
      role,
    }) => {
      try {
        set({
          loading: true,
        });

        const response =
          await apiClient.post(
            "/auth/register",
            {
              name,
              email,
              password,
              role,
            }
          );

        return response.data.data;
      } catch (error) {
        throw (
          error.response?.data ||
          error
        );
      } finally {
        set({
          loading: false,
        });
      }
    },

    /* LOGIN */
    login: async ({
      email,
      password,
      role,
    }) => {
      try {
        set({
          loading: true,
        });

        const response =
          await apiClient.post(
            "/auth/login",
            {
              email,
              password,
              role,
            }
          );

        const data =
          response.data.data;

        const session = {
          email:
            data.user.email,

          role:
            normalizeRole(
              data.user.role
            ),

          user: data.user,

          accessToken:
            data.accessToken,

          refreshToken:
            data.refreshToken,
        };

        storage.setSession(
          session
        );

        set({
          ...session,

          isAuthenticated: true,
        });

        return data.user.role;
      } catch (error) {
        throw (
          error.response?.data ||
          error
        );
      } finally {
        set({
          loading: false,
        });
      }
    },

    /* LOGOUT */
    logout: async () => {
      try {
        const refreshToken =
          get().refreshToken;

        if (refreshToken) {
          await apiClient.post(
            "/auth/logout",
            {
              refreshToken,
            }
          );
        }
      } catch {
        // ignore logout errors
      }

      storage.clearSession();

      set({
        accessToken: "",

        refreshToken: "",

        email: "",

        role: ROLES.USER,

        user: null,

        isAuthenticated: false,
      });
    },

    /* UPDATE ROLE */
    updateRole: (
      role
    ) => {
      const normalizedRole =
        normalizeRole(role);

      set({
        role:
          normalizedRole,
      });
    },

    /* ROLE CHECK */
    hasRole: (
      allowedRoles = []
    ) => {
      const role =
        normalizeRole(
          get().role
        );

      return allowedRoles
        .map(normalizeRole)
        .includes(role);
    },

    /* DASHBOARD */
    getDashboardRoute:
      () =>
        getRoleDashboardRoute(
          get().role
        ),
  }));