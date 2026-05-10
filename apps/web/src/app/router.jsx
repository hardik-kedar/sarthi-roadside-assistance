import { createBrowserRouter, Navigate } from "react-router-dom";

// Public
import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import VerifyOtpPage from "../pages/public/VerifyOtpPage";

// User
import UserDashboard from "../pages/user/UserDashboard";
import RequestHelpPage from "../pages/user/RequestHelpPage";
import RequestStatusPage from "../pages/user/RequestStatusPage";
import NearbyMechanicsPage from "../pages/user/NearbyMechanicsPage";
import SOSPage from "../pages/user/SOSPage";
import UserProfilePage from "../pages/user/UserProfilePage";

// Mechanic
import MechanicDashboard from "../pages/mechanic/MechanicDashboard";
import MechanicJobsPage from "../pages/mechanic/MechanicJobsPage";
import MechanicEarningsPage from "../pages/mechanic/MechanicEarningsPage";
import MechanicProfilePage from "../pages/mechanic/MechanicProfilePage";

// Admin
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminMechanicsPage from "../pages/admin/AdminMechanicsPage";
import AdminRequestsPage from "../pages/admin/AdminRequestsPage";
import AdminSupportPage from "../pages/admin/AdminSupportPage";

// Auth Guards
import ProtectedRoute from "../components/auth/ProtectedRoute";
import PublicRoute from "../components/auth/PublicRoute";

const router = createBrowserRouter([
  // PUBLIC
  {
    path: "/",
    element: (
      <PublicRoute>
        <LandingPage />
      </PublicRoute>
    ),
  },

  {
    path: "/login",
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },

  {
    path: "/verify-otp",
    element: (
      <PublicRoute>
        <VerifyOtpPage />
      </PublicRoute>
    ),
  },

  // USER
  {
    path: "/user/dashboard",
    element: (
      <ProtectedRoute role="user">
        <UserDashboard />
      </ProtectedRoute>
    ),
  },

  {
    path: "/user/request-help",
    element: (
      <ProtectedRoute role="user">
        <RequestHelpPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/user/request/:requestId",
    element: (
      <ProtectedRoute role="user">
        <RequestStatusPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/user/nearby-mechanics",
    element: (
      <ProtectedRoute role="user">
        <NearbyMechanicsPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/user/sos",
    element: (
      <ProtectedRoute role="user">
        <SOSPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/user/profile",
    element: (
      <ProtectedRoute role="user">
        <UserProfilePage />
      </ProtectedRoute>
    ),
  },

  // MECHANIC
  {
    path: "/mechanic/dashboard",
    element: (
      <ProtectedRoute role="mechanic">
        <MechanicDashboard />
      </ProtectedRoute>
    ),
  },

  {
    path: "/mechanic/jobs",
    element: (
      <ProtectedRoute role="mechanic">
        <MechanicJobsPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/mechanic/earnings",
    element: (
      <ProtectedRoute role="mechanic">
        <MechanicEarningsPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/mechanic/profile",
    element: (
      <ProtectedRoute role="mechanic">
        <MechanicProfilePage />
      </ProtectedRoute>
    ),
  },

  // ADMIN
  {
    path: "/admin/dashboard",
    element: (
      <ProtectedRoute role="admin">
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },

  {
    path: "/admin/mechanics",
    element: (
      <ProtectedRoute role="admin">
        <AdminMechanicsPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/admin/requests",
    element: (
      <ProtectedRoute role="admin">
        <AdminRequestsPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/admin/support",
    element: (
      <ProtectedRoute role="admin">
        <AdminSupportPage />
      </ProtectedRoute>
    ),
  },

  // FALLBACK
  {
    path: "*",
    element: (
      <Navigate
        to="/"
        replace
      />
    ),
  },
]);

export default router;