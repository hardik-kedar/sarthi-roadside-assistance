import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import AdminBottomNav from "../../components/ui/AdminBottomNav";

export default function AdminMechanicsPage() {
  const [loading, setLoading] =
    useState(true);

  const [mechanics, setMechanics] =
    useState([]);

  useEffect(() => {
    const fetchMechanics =
      async () => {
        try {
          const response =
            await apiClient.get(
              "/admin/mechanics"
            );

          const mechanicsData =
            response.data?.mechanics ||
            response.data?.data ||
            response.data ||
            [];

          setMechanics(
            mechanicsData
          );
        } catch (error) {
          console.error(
            "Failed to fetch mechanics:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchMechanics();
  }, []);

  const handleVerification =
    async (
      mechanicId,
      status
    ) => {
      try {
        await apiClient.patch(
          `/admin/mechanics/${mechanicId}/verify`,
          {
            verificationStatus:
              status,
          }
        );

        setMechanics((prev) =>
          prev.map((mechanic) =>
            mechanic._id ===
            mechanicId
              ? {
                  ...mechanic,
                  verificationStatus:
                    status,
                }
              : mechanic
          )
        );
      } catch (error) {
        console.error(
          "Failed to update mechanic verification:",
          error
        );
      }
    };

  if (loading) {
    return (
      <Loader text="Loading mechanics..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Mechanic Verification"
        subtitle="Review, verify, or reject mechanics before marketplace activation."
      />

      <div className="mt-8 space-y-4">
        {mechanics.length ===
        0 ? (
          <EmptyState
            title="No Mechanics Found"
            subtitle="New mechanic applications will appear here."
          />
        ) : (
          mechanics.map(
            (mechanic) => (
              <Card
                key={
                  mechanic._id
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      {
                        mechanic.fullName
                      }
                    </h2>

                    <p className="mt-2 text-sarthi-400">
                      {
                        mechanic.shopName
                      }
                    </p>

                    <p className="mt-2 text-sm text-sarthi-400">
                      Skills:{" "}
                      {mechanic.skills?.join(
                        ", "
                      ) ||
                        "N/A"}
                    </p>
                  </div>

                  <Badge
                    variant={
                      mechanic.verificationStatus ===
                      "verified"
                        ? "success"
                        : mechanic.verificationStatus ===
                          "rejected"
                        ? "danger"
                        : "warning"
                    }
                  >
                    {
                      mechanic.verificationStatus
                    }
                  </Badge>
                </div>

                {mechanic.verificationStatus ===
                  "pending" && (
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <Button
                      onClick={() =>
                        handleVerification(
                          mechanic._id,
                          "verified"
                        )
                      }
                    >
                      Verify
                    </Button>

                    <Button
                      variant="danger"
                      onClick={() =>
                        handleVerification(
                          mechanic._id,
                          "rejected"
                        )
                      }
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </Card>
            )
          )
        )}
      </div>

      <AdminBottomNav />
    </div>
  );
}