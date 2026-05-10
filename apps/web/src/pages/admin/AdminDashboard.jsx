import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Loader from "../../components/ui/Loader";
import AdminBottomNav from "../../components/ui/AdminBottomNav";

export default function AdminDashboard() {
  const [loading, setLoading] =
    useState(true);

  const [stats, setStats] =
    useState({
      users: 0,
      pendingMechanics: 0,
      activeRequests: 0,
      sosIncidents: 0,
      revenue: 0,
    });

  useEffect(() => {
    const fetchAdminStats =
      async () => {
        try {
          const response =
            await apiClient.get(
              "/admin/dashboard"
            );

          const data =
            response.data?.data ||
            response.data;

          setStats({
            users:
              data?.users || 0,
            pendingMechanics:
              data?.pendingMechanics ||
              0,
            activeRequests:
              data?.activeRequests ||
              0,
            sosIncidents:
              data?.sosIncidents ||
              0,
            revenue:
              data?.revenue || 0,
          });
        } catch (error) {
          console.error(
            "Failed to fetch admin dashboard:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchAdminStats();
  }, []);

  if (loading) {
    return (
      <Loader text="Loading admin dashboard..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Admin Dashboard"
        subtitle="Monitor platform health, trust, and operations."
      />

      <div className="mt-8 grid grid-cols-2 gap-4">
        
        <Card>
          <h3 className="text-sm text-sarthi-400">
            Users
          </h3>

          <p className="mt-2 text-3xl font-bold">
            {stats.users}
          </p>
        </Card>

        <Card>
          <h3 className="text-sm text-sarthi-400">
            Pending Mechanics
          </h3>

          <p className="mt-2 text-3xl font-bold">
            {
              stats.pendingMechanics
            }
          </p>
        </Card>

        <Card>
          <h3 className="text-sm text-sarthi-400">
            Active Requests
          </h3>

          <p className="mt-2 text-3xl font-bold">
            {
              stats.activeRequests
            }
          </p>
        </Card>

        <Card>
          <h3 className="text-sm text-sarthi-400">
            SOS Incidents
          </h3>

          <p className="mt-2 text-3xl font-bold">
            {
              stats.sosIncidents
            }
          </p>
        </Card>
      </div>

      <Card className="mt-6">
        <h3 className="text-sm text-sarthi-400">
          Platform Revenue
        </h3>

        <p className="mt-2 text-4xl font-bold">
          ₹{stats.revenue}
        </p>
      </Card>

      <AdminBottomNav />
    </div>
  );
}