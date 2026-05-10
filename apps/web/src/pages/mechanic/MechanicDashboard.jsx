import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";
import { useAuthStore } from "../../store/auth-store";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import MechanicBottomNav from "../../components/ui/MechanicBottomNav";
export default function MechanicDashboard() {
  const logout = useAuthStore(
    (state) => state.logout
  );

  const [loading, setLoading] =
    useState(true);

  const [available, setAvailable] =
    useState(false);

  const [incomingRequests, setIncomingRequests] =
    useState([]);

  const [activeRequest, setActiveRequest] =
    useState(null);

  const [earnings, setEarnings] =
    useState(0);

  useEffect(() => {
    const fetchMechanicDashboard =
      async () => {
        try {
          const [
            mechanicProfile,
            requestsResponse,
          ] = await Promise.all([
            apiClient.get(
              "/mechanics/me"
            ),

            apiClient.get(
              "/mechanics/requests"
            ),
          ]);

          const mechanic =
            mechanicProfile.data?.mechanic ||
            mechanicProfile.data?.data ||
            mechanicProfile.data;

          const requests =
            requestsResponse.data?.requests ||
            requestsResponse.data?.data ||
            requestsResponse.data ||
            [];

          setAvailable(
            mechanic?.availability ||
              false
          );

          setIncomingRequests(
            requests.filter(
              (req) =>
                req.status ===
                "broadcasted"
            )
          );

          const currentActive =
            requests.find(
              (req) =>
                [
                  "accepted",
                  "mechanic_en_route",
                  "arrived",
                  "in_service",
                ].includes(
                  req.status
                )
            ) || null;

          setActiveRequest(
            currentActive
          );

          setEarnings(
            mechanic?.todayEarnings ||
              0
          );
        } catch (error) {
          console.error(
            "Failed to fetch mechanic dashboard:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchMechanicDashboard();
  }, []);

  const toggleAvailability =
    async () => {
      try {
        const newAvailability =
          !available;

        await apiClient.patch(
          "/mechanics/me",
          {
            availability:
              newAvailability,
          }
        );

        setAvailable(
          newAvailability
        );
      } catch (error) {
        console.error(
          "Failed to update availability:",
          error
        );
      }
    };

  const handleAcceptRequest =
    async (requestId) => {
      try {
        await apiClient.post(
          `/requests/${requestId}/accept`
        );

        window.location.reload();
      } catch (error) {
        console.error(
          "Failed to accept request:",
          error
        );
      }
    };

  const handleUpdateStatus =
    async (status) => {
      if (!activeRequest) {
        return;
      }

      try {
        await apiClient.patch(
          `/requests/${activeRequest._id}/status`,
          {
            status,
          }
        );

        window.location.reload();
      } catch (error) {
        console.error(
          "Failed to update request status:",
          error
        );
      }
    };

  if (loading) {
    return (
      <Loader text="Loading mechanic dashboard..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="Mechanic Dashboard"
        subtitle="Manage availability, incoming jobs, active requests, and earnings."
        rightAction={
          <Button
            variant="outline"
            className="px-4 py-2 text-sm"
            onClick={logout}
          >
            Logout
          </Button>
        }
      />

      {/* Availability */}
      <Card className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Availability Status
            </h2>

            <p className="mt-2 text-sarthi-400">
              Control whether you are visible for roadside requests.
            </p>
          </div>

          <Badge
            variant={
              available
                ? "success"
                : "default"
            }
          >
            {available
              ? "Online"
              : "Offline"}
          </Badge>
        </div>

        <Button
          fullWidth
          className="mt-6"
          variant={
            available
              ? "outline"
              : "primary"
          }
          onClick={
            toggleAvailability
          }
        >
          {available
            ? "Go Offline"
            : "Go Online"}
        </Button>
      </Card>

      {/* Active Job */}
      <div className="mt-8">
        <h3 className="mb-4 text-xl font-semibold">
          Active Job
        </h3>

        {activeRequest ? (
          <Card>
            <p className="text-lg font-bold">
              {activeRequest.issueType}
            </p>

            <p className="mt-2 text-sarthi-400 capitalize">
              Status:{" "}
              {activeRequest.status.replaceAll(
                "_",
                " "
              )}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button
                variant="primary"
                onClick={() =>
                  handleUpdateStatus(
                    "mechanic_en_route"
                  )
                }
              >
                En Route
              </Button>

              <Button
                variant="primary"
                onClick={() =>
                  handleUpdateStatus(
                    "arrived"
                  )
                }
              >
                Arrived
              </Button>

              <Button
                variant="primary"
                onClick={() =>
                  handleUpdateStatus(
                    "in_service"
                  )
                }
              >
                Start Service
              </Button>

              <Button
                variant="danger"
                onClick={() =>
                  handleUpdateStatus(
                    "completed"
                  )
                }
              >
                Complete
              </Button>
            </div>
          </Card>
        ) : (
          <EmptyState
            title="No Active Job"
            subtitle="You currently have no assigned roadside assistance request."
          />
        )}
      </div>

      {/* Incoming Requests */}
      <div className="mt-8">
        <h3 className="mb-4 text-xl font-semibold">
          Incoming Requests
        </h3>

        {incomingRequests.length ===
        0 ? (
          <EmptyState
            title="No Incoming Requests"
            subtitle="New roadside requests will appear here when available."
          />
        ) : (
          <div className="space-y-4">
            {incomingRequests.map(
              (request) => (
                <Card
                  key={
                    request._id
                  }
                >
                  <h4 className="text-lg font-bold">
                    {
                      request.issueType
                    }
                  </h4>

                  <p className="mt-2 text-sarthi-400">
                    Nearby roadside assistance request
                  </p>

                  <Button
                    variant="primary"
                    fullWidth
                    className="mt-4"
                    onClick={() =>
                      handleAcceptRequest(
                        request._id
                      )
                    }
                  >
                    Accept Request
                  </Button>
                </Card>
              )
            )}
          </div>
        )}
      </div>

      {/* Earnings */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Today’s Earnings
        </h3>

        <p className="mt-3 text-3xl font-bold">
          ₹{earnings}
        </p>

        <p className="mt-2 text-sarthi-400">
          Completed roadside assistance jobs today.
        </p>
      </Card>
      <MechanicBottomNav />
    </div>
  );
}