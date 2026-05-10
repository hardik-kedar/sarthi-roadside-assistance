import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';

import { AdminShell } from '../layouts/AdminShell.jsx';
import { AnalyticsPage } from '../pages/AnalyticsPage.jsx';
import { CommissionsPage } from '../pages/CommissionsPage.jsx';
import { FraudReviewPage } from '../pages/FraudReviewPage.jsx';
import { MechanicVerificationPage } from '../pages/MechanicVerificationPage.jsx';
import { SupportPage } from '../pages/SupportPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AdminShell />,
    children: [
      { index: true, element: <MechanicVerificationPage /> },
      { path: 'mechanics', element: <MechanicVerificationPage /> },
      { path: 'fraud', element: <FraudReviewPage /> },
      { path: 'commissions', element: <CommissionsPage /> },
      { path: 'support', element: <SupportPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
      { path: '*', element: <Navigate to="/" replace /> }
    ]
  }
]);

export function AdminApp() {
  return <RouterProvider router={router} />;
}

