import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import apiClient from "../../services/api-client";

import BottomNav from "../../components/ui/BottomNav";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import Badge from "../../components/ui/Badge";

const SEARCH_RADIUS = 10000;

export default function NearbyMechanicsPage() {
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestingMechanicId, setRequestingMechanicId] =
    useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const getCurrentLocation = useCallback(() => {
    return new Promise(
      (resolve, reject) => {
        if (!navigator.geolocation) {
          reject(
            new Error(
              "Geolocation is not supported."
            )
          );
          return;
        }

        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              latitude:
                position.coords.latitude,
              longitude:
                position.coords.longitude,
            });
          },
          (err) => reject(err),
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
          }
        );
      }
    );
  }, []);

  const fetchNearbyMechanics = useCallback(
    async (latitude, longitude) => {
      try {
        setLoading(true);
        setError("");

        const response =
          await apiClient.get(
            "/mechanics/nearby",
            {
              params: {
                latitude,
                longitude,
                radius: SEARCH_RADIUS,
              },
            }
          );

        const mechanicsData =
          response.data?.mechanics ||
          response.data?.data ||
          response.data ||
          [];

        setMechanics(
          Array.isArray(mechanicsData)
            ? mechanicsData
            : []
        );
      } catch (error) {
        console.error(
          "Failed to fetch nearby mechanics:",
          error
        );

        setError(
          "Unable to fetch nearby mechanics."
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleRequestMechanic =
    useCallback(
      async (mechanicId) => {
        try {
          setRequestingMechanicId(
            mechanicId
          );

          const location =
            await getCurrentLocation();

          const payload = {
            mechanicId,
            issueType: "Other",
            userLocation: {
              type: "Point",
              coordinates: [
                location.longitude,
                location.latitude,
              ],
            },
          };

          const response =
            await apiClient.post(
              "/requests",
              payload
            );

          const requestId =
            response.data?.requestId ||
            response.data?.id ||
            response.data?.request?._id;

          if (!requestId) {
            throw new Error(
              "Request ID missing"
            );
          }

          navigate(
            `/user/request/${requestId}`
          );
        } catch (error) {
          console.error(
            "Failed to request mechanic:",
            error
          );

          if (error.code === 1) {
            alert(
              "Location permission denied."
            );
          } else {
            alert(
              "Failed to request mechanic."
            );
          }
        } finally {
          setRequestingMechanicId(
            null
          );
        }
      },
      [getCurrentLocation, navigate]
    );

  const handleBroadcastRequest =
    useCallback(() => {
      navigate("/user/request-help");
    }, [navigate]);

  useEffect(() => {
    const initializeSearch =
      async () => {
        try {
          const location =
            await getCurrentLocation();

          await fetchNearbyMechanics(
            location.latitude,
            location.longitude
          );
        } catch (error) {
          console.error(
            "Location fetch failed:",
            error
          );

          if (error.code === 1) {
            setError(
              "Location permission denied."
            );
          } else {
            setError(
              "Unable to access your location."
            );
          }

          setLoading(false);
        }
      };

    initializeSearch();
  }, [
    fetchNearbyMechanics,
    getCurrentLocation,
  ]);

  if (loading) {
    return (
      <Loader text="Finding nearby mechanics..." />
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
        <EmptyState
          title="Unable to Load Mechanics"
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

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="Nearby Mechanics"
        subtitle="Verified mechanics available near your location."
      />

      {/* Fastest Help */}
      <Button
        variant="danger"
        fullWidth
        className="mt-6"
        onClick={handleBroadcastRequest}
      >
        Find Fastest Help (Broadcast Request)
      </Button>

      {/* Mechanics */}
      <div className="mt-8 space-y-4">
        {mechanics.length === 0 ? (
          <EmptyState
            title="No Mechanics Found"
            subtitle="No nearby mechanics are available right now."
          />
        ) : (
          mechanics.map((mechanic) => {
            const mechanicId =
              mechanic._id ||
              mechanic.id;

            return (
              <Card
                key={mechanicId}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      {mechanic.fullName ||
                        "Verified Mechanic"}
                    </h2>

                    <p className="mt-2 text-sarthi-400">
                      {mechanic.shopName ||
                        "Roadside Service Partner"}
                    </p>
                  </div>

                  <Badge
                    variant={
                      mechanic.availability
                        ? "success"
                        : "default"
                    }
                  >
                    {mechanic.availability
                      ? "Available"
                      : "Offline"}
                  </Badge>
                </div>

                <p className="mt-4 text-sarthi-300">
                  Distance:{" "}
                  {mechanic.distance
                    ? `${(
                        mechanic.distance /
                        1000
                      ).toFixed(1)} km`
                    : "Nearby"}
                </p>

                <Button
                  variant="primary"
                  fullWidth
                  className="mt-4"
                  disabled={
                    requestingMechanicId ===
                    mechanicId
                  }
                  onClick={() =>
                    handleRequestMechanic(
                      mechanicId
                    )
                  }
                >
                  {requestingMechanicId ===
                  mechanicId
                    ? "Requesting..."
                    : "Request This Mechanic"}
                </Button>
              </Card>
            );
          })
        )}
      </div>

      <BottomNav />
    </div>
  );
}