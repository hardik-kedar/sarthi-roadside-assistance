import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import MechanicBottomNav from "../../components/ui/MechanicBottomNav";

export default function MechanicEarningsPage() {
  const [loading, setLoading] =
    useState(true);

  const [earnings, setEarnings] =
    useState({
      today: 0,
      weekly: 0,
      completedJobs: 0,
    });

  useEffect(() => {
    const fetchEarnings =
      async () => {
        try {
          const response =
            await apiClient.get(
              "/mechanics/me"
            );

          const mechanic =
            response.data?.mechanic ||
            response.data?.data ||
            response.data;

          setEarnings({
            today:
              mechanic?.todayEarnings ||
              0,

            weekly:
              mechanic?.weeklyEarnings ||
              0,

            completedJobs:
              mechanic?.completedJobs ||
              0,
          });
        } catch (error) {
          console.error(
            "Failed to fetch earnings:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchEarnings();
  }, []);

  if (loading) {
    return (
      <Loader text="Loading earnings..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Earnings"
        subtitle="Track your roadside assistance income."
      />

      <div className="mt-8 space-y-4">
        
        <Card>
          <h2 className="text-xl font-semibold">
            Today’s Earnings
          </h2>

          <p className="mt-3 text-4xl font-bold">
            ₹{earnings.today}
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">
            Weekly Earnings
          </h2>

          <p className="mt-3 text-4xl font-bold">
            ₹{earnings.weekly}
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold">
            Completed Jobs
          </h2>

          <p className="mt-3 text-4xl font-bold">
            {earnings.completedJobs}
          </p>
        </Card>
      </div>

      {earnings.completedJobs ===
        0 && (
        <div className="mt-8">
          <EmptyState
            title="No Earnings Yet"
            subtitle="Complete roadside requests to start earning."
          />
        </div>
      )}

      <MechanicBottomNav />
    </div>
  );
}