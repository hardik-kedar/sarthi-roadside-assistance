import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import apiClient from "../../services/api-client";

import BottomNav from "../../components/ui/BottomNav";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import Badge from "../../components/ui/Badge";

const STATUS_STEPS = [
  "pending",
  "broadcasted",
  "accepted",
  "mechanic_en_route",
  "arrived",
  "in_service",
  "completed",
];

export default function RequestStatusPage() {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!requestId) {
      setError("Invalid request ID.");
      setLoading(false);
      return;
    }

    let intervalId;

    const fetchRequest = async () => {
      try {
        const response = await apiClient.get(
          `/requests/${requestId}`
        );

        const requestData =
          response.data?.request ||
          response.data?.data ||
          response.data;

        if (!requestData) {
          throw new Error(
            "Request data unavailable"
          );
        }

        setRequest(requestData);
        setError("");
      } catch (error) {
        console.error(
          "Failed to fetch request:",
          error
        );

        setError(
          "Unable to fetch request status."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();

    intervalId = setInterval(
      fetchRequest,
      5000
    );

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [requestId]);

  const currentStep = useMemo(() => {
    if (!request?.status) {
      return -1;
    }

    return STATUS_STEPS.indexOf(
      request.status
    );
  }, [request]);

  const formatStatus = (status) => {
    if (!status) {
      return "Unknown";
    }

    return status.replaceAll(
      "_",
      " "
    );
  };

  const getStatusBadgeVariant = (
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
        return "default";
    }
  };

  if (loading) {
    return (
      <Loader text="Loading request status..." />
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
        <EmptyState
          title="Something Went Wrong"
          subtitle={error}
          action={
            <Button
              variant="primary"
              onClick={() =>
                window.location.reload()
              }
            >
              Retry
            </Button>
          }
        />

        <BottomNav />
      </div>
    );
  }

  if (!request) {
    return (
      <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
        <EmptyState
          title="Request Not Found"
          subtitle="We couldn’t locate this assistance request."
          action={
            <Button
              variant="primary"
              onClick={() =>
                navigate(
                  "/user/dashboard"
                )
              }
            >
              Return Home
            </Button>
          }
        />

        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="Roadside Help Status"
        subtitle={`Request ID: ${requestId}`}
      />

      {/* Current Status */}
      <Card className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Current Status
            </h2>

            <p className="mt-2 text-lg capitalize text-sarthi-300">
              {formatStatus(
                request.status
              )}
            </p>
          </div>

          <Badge
            variant={getStatusBadgeVariant(
              request.status
            )}
          >
            {formatStatus(
              request.status
            )}
          </Badge>
        </div>
      </Card>

      {/* Progress Timeline */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Progress Timeline
        </h3>

        <div className="mt-6 space-y-4">
          {STATUS_STEPS.map(
            (step, index) => {
              const completed =
                index <=
                currentStep;

              return (
                <div
                  key={step}
                  className="flex items-center gap-4"
                >
                  <div
                    className={`h-4 w-4 rounded-full ${
                      completed
                        ? "bg-green-500"
                        : "bg-sarthi-600"
                    }`}
                  />

                  <p
                    className={`capitalize ${
                      completed
                        ? "text-sarthi-200"
                        : "text-sarthi-400"
                    }`}
                  >
                    {formatStatus(
                      step
                    )}
                  </p>
                </div>
              );
            }
          )}
        </div>
      </Card>

      {/* Mechanic */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Assigned Mechanic
        </h3>

        {request.mechanicId ? (
          <div className="mt-3">
            <p className="text-sarthi-300">
              Mechanic assigned and responding.
            </p>

            <p className="mt-2 text-sm text-sarthi-400">
              Help is actively on the way.
            </p>
          </div>
        ) : (
          <p className="mt-3 text-sarthi-400">
            Searching for nearby verified mechanics...
          </p>
        )}
      </Card>

      {/* ETA */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Estimated Arrival
        </h3>

        <p className="mt-3 text-lg text-sarthi-300">
          {request.eta
            ? `${request.eta} mins`
            : "Calculating ETA..."}
        </p>
      </Card>

      {/* SOS */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Safety & Emergency
        </h3>

        <p className="mt-2 text-sarthi-400">
          Stay visible, keep your phone accessible,
          and use SOS if you feel unsafe.
        </p>

        <Button
          variant="danger"
          fullWidth
          className="mt-6"
          onClick={() =>
            navigate("/user/sos")
          }
        >
          Emergency SOS
        </Button>
      </Card>

      <BottomNav />
    </div>
  );
}