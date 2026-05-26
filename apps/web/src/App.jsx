import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";

import { ROLES, ROUTES } from "./constants/routes";

/* PUBLIC */
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import JoinMechanicPage from "./pages/JoinMechanicPage";

/* USER */
import UserDashboard from "./pages/user/UserDashboard";
import RequestHelpPage from "./pages/user/RequestHelpPage";
import NearbyMechanicsPage from "./pages/user/NearbyMechanicsPage";
import RequestStatusPage from "./pages/user/RequestStatusPage";
import SOSPage from "./pages/user/SOSPage";
import UserProfilePage from "./pages/user/UserProfilePage";

/* MECHANIC */
import MechanicDashboard from "./pages/mechanic/MechanicDashboard";
import MechanicJobsPage from "./pages/mechanic/MechanicJobsPage";
import MechanicEarningsPage from "./pages/mechanic/MechanicEarningsPage";
import MechanicProfilePage from "./pages/mechanic/MechanicProfilePage";

/* ADMIN */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMechanicsPage from "./pages/admin/AdminMechanicsPage";
import AdminRequestsPage from "./pages/admin/AdminRequestsPage";
import AdminSupportPage from "./pages/admin/AdminSupportPage";

export default function App() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route
        path={ROUTES.PUBLIC.LANDING}
        element={<LandingPage />}
      />

      <Route
        path={ROUTES.PUBLIC.LOGIN}
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      {/* FIX APPLIED HERE: Changed <LoginPage /> to <RegisterPage /> */}
      <Route
        path={ROUTES.PUBLIC.REGISTER}
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />

      {/* USER */}
      <Route
        path={ROUTES.USER.DASHBOARD}
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.USER.REQUEST_HELP}
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <RequestHelpPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.USER.NEARBY_MECHANICS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <NearbyMechanicsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.USER.REQUEST_STATUS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <RequestStatusPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.USER.SOS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <SOSPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.USER.PROFILE}
        element={
          <ProtectedRoute allowedRoles={[ROLES.USER]}>
            <UserProfilePage />
          </ProtectedRoute>
        }
      />

      {/* MECHANIC */}
      <Route
        path={ROUTES.MECHANIC.DASHBOARD}
        element={
          <ProtectedRoute allowedRoles={[ROLES.MECHANIC]}>
            <MechanicDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.MECHANIC.JOBS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.MECHANIC]}>
            <MechanicJobsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.MECHANIC.EARNINGS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.MECHANIC]}>
            <MechanicEarningsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.MECHANIC.PROFILE}
        element={
          <ProtectedRoute allowedRoles={[ROLES.MECHANIC]}>
            <MechanicProfilePage />
          </ProtectedRoute>
        }
      />

      {/* ADMIN */}
      <Route
        path={ROUTES.ADMIN.DASHBOARD}
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.ADMIN.MECHANICS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminMechanicsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.ADMIN.REQUESTS}
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminRequestsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path={ROUTES.ADMIN.SUPPORT}
        element={
          <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
            <AdminSupportPage />
          </ProtectedRoute>
        }
      />

      {/* JOIN MECHANIC */}
      <Route
        path={ROUTES.PUBLIC.JOIN_MECHANIC}
        element={
          <ProtectedRoute allowedRoles={[ROLES.MECHANIC]}>
            <JoinMechanicPage />
          </ProtectedRoute>
        }
      />

      {/* LEGACY */}
      <Route
        path={ROUTES.LEGACY.USER_DASHBOARD}
        element={
          <Navigate
            to={ROUTES.USER.DASHBOARD}
            replace
          />
        }
      />

      {/* FALLBACK */}
      <Route
        path="*"
        element={
          <Navigate
            to={ROUTES.PUBLIC.LANDING}
            replace
          />
        }
      />
    </Routes>
  );
}