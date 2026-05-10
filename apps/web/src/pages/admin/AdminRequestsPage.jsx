import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import AdminBottomNav from "../../components/ui/AdminBottomNav";

export default function AdminRequestsPage() {
  const [loading, setLoading] =
    useState(true);

  const [requests, setRequests] =
    useState([]);

  useEffect(() => {
    const fetchRequests =
      async () => {
        try {
          const response =
            await apiClient.get(
              "/admin/requests"
            );

          const requestsData =
            response.data?.requests ||
            response.data?.data ||
            response.data ||
            [];

          setRequests(
            requestsData
          );
        } catch (error) {
          console.error(
            "Failed to fetch requests:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchRequests();
  }, []);

  const getBadgeVariant = (
    status
  ) => {
    switch (status) {
      case "completed":
        return "success";

      case "cancelled":
        return "danger";

      case "accepted":
      case "mechanic_en_route":
      case "arrived":
      case "in_service":
        return "info";

      default:
        return "warning";
    }
  };

  if (loading) {
    return (
      <Loader text="Loading requests..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Live Requests"
        subtitle="Monitor all roadside assistance requests across the platform."
      />

      <div className="mt-8 space-y-4">
        {requests.length ===
        0 ? (
          <EmptyState
            title="No Requests Found"
            subtitle="Live roadside requests will appear here."
          />
        ) : (
          requests.map(
            (request) => (
              <Card
                key={
                  request._id
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      {
                        request.issueType
                      }
                    </h2>

                    <p className="mt-2 text-sarthi-400">
                      Request ID:{" "}
                      {
                        request._id
                      }
                    </p>

                    <p className="mt-2 text-sm text-sarthi-400">
                      Mechanic:{" "}
                      {request.mechanicId
                        ? "Assigned"
                        : "Unassigned"}
                    </p>
                  </div>

                  <Badge
                    variant={getBadgeVariant(
                      request.status
                    )}
                  >
                    {request.status.replaceAll(
                      "_",
                      " "
                    )}
                  </Badge>
                </div>
              </Card>
            )
          )
        )}
      </div>

      <AdminBottomNav />
    </div>
  );
}