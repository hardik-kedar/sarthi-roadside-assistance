import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import apiClient from "../../services/api-client";

import BottomNav from "../../components/ui/BottomNav";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const issues = [
  "Flat Tire",
  "Battery Dead",
  "Fuel Empty",
  "Engine Issue",
  "Towing",
  "Other",
];

export default function RequestHelpPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const preselectedIssue =
    searchParams.get("issue") || "";

  const [selectedIssue, setSelectedIssue] =
    useState(preselectedIssue);

  const [loading, setLoading] = useState(false);

  const handleRequest = async () => {
    if (!selectedIssue) {
      alert("Please select an issue");
      return;
    }

    if (!navigator.geolocation) {
      alert(
        "Geolocation is not supported on this device."
      );
      return;
    }

    try {
      setLoading(true);

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const payload = {
              issueType: selectedIssue,
              userLocation: {
                type: "Point",
                coordinates: [
                  position.coords.longitude,
                  position.coords.latitude,
                ],
              },
            };

            const response = await apiClient.post(
              "/requests",
              payload
            );

            const requestId =
              response.data?.requestId ||
              response.data?.id ||
              response.data?.request?._id;

            if (!requestId) {
              throw new Error(
                "Request ID not returned"
              );
            }

            navigate(
              `/user/request/${requestId}`
            );
          } catch (error) {
            console.error(
              "Request creation failed:",
              error
            );

            alert(
              "Failed to create request."
            );
          } finally {
            setLoading(false);
          }
        },

        (error) => {
          console.error(
            "Geolocation error:",
            error
          );

          switch (error.code) {
            case error.PERMISSION_DENIED:
              alert(
                "Location permission denied."
              );
              break;

            case error.POSITION_UNAVAILABLE:
              alert(
                "Location unavailable."
              );
              break;

            case error.TIMEOUT:
              alert(
                "Location request timed out."
              );
              break;

            default:
              alert(
                "Unable to fetch your location."
              );
          }

          setLoading(false);
        },

        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } catch (error) {
      console.error(
        "Unexpected error:",
        error
      );

      alert("Something went wrong.");

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="Request Roadside Help"
        subtitle="Select the issue you’re facing right now."
      />

      {/* Issue Selection */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        {issues.map((issue) => {
          const active =
            selectedIssue === issue;

          return (
            <button
              key={issue}
              onClick={() =>
                setSelectedIssue(issue)
              }
              className={`rounded-2xl border px-4 py-4 font-medium transition ${
                active
                  ? "border-sarthi-200 bg-sarthi-200 text-sarthi-900"
                  : "border-sarthi-700 bg-sarthi-800 hover:bg-sarthi-700"
              }`}
            >
              {issue}
            </button>
          );
        })}
      </div>

      {/* Selected Issue */}
      {selectedIssue && (
        <Card className="mt-6">
          <p className="text-sm text-sarthi-400">
            Selected Issue
          </p>

          <p className="mt-1 text-lg font-semibold">
            {selectedIssue}
          </p>
        </Card>
      )}

      {/* CTA */}
      <Button
        variant="danger"
        fullWidth
        className="mt-10"
        disabled={loading}
        onClick={handleRequest}
      >
        {loading
          ? "Requesting Help..."
          : "Find Nearby Mechanics"}
      </Button>

      {/* Safety Note */}
      <p className="mt-4 text-center text-sm text-sarthi-400">
        Your live location will be used
        securely to find the fastest
        verified roadside assistance.
      </p>

      <BottomNav />
    </div>
  );
}