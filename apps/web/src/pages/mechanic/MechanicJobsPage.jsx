import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import MechanicBottomNav from "../../components/ui/MechanicBottomNav";

export default function MechanicJobsPage() {
  const [loading, setLoading] =
    useState(true);

  const [broadcastedJobs, setBroadcastedJobs] =
    useState([]);

  const [activeJob, setActiveJob] =
    useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response =
          await apiClient.get(
            "/mechanics/requests"
          );

        const requests =
          response.data?.requests ||
          response.data?.data ||
          response.data ||
          [];

        setBroadcastedJobs(
          requests.filter(
            (job) =>
              job.status ===
              "broadcasted"
          )
        );

        setActiveJob(
          requests.find(
            (job) =>
              [
                "accepted",
                "mechanic_en_route",
                "arrived",
                "in_service",
              ].includes(
                job.status
              )
          ) || null
        );
      } catch (error) {
        console.error(
          "Failed to fetch mechanic jobs:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleAcceptJob =
    async (jobId) => {
      try {
        await apiClient.post(
          `/requests/${jobId}/accept`
        );

        window.location.reload();
      } catch (error) {
        console.error(
          "Failed to accept job:",
          error
        );
      }
    };

  const handleStatusUpdate =
    async (status) => {
      if (!activeJob) return;

      try {
        await apiClient.patch(
          `/requests/${activeJob._id}/status`,
          { status }
        );

        window.location.reload();
      } catch (error) {
        console.error(
          "Failed to update status:",
          error
        );
      }
    };

  if (loading) {
    return (
      <Loader text="Loading mechanic jobs..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Mechanic Jobs"
        subtitle="Manage roadside requests and active service."
      />

      {/* Active Job */}
      <div className="mt-8">
        <h3 className="mb-4 text-xl font-semibold">
          Active Job
        </h3>

        {activeJob ? (
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {activeJob.issueType}
              </h2>

              <Badge variant="info">
                {activeJob.status.replaceAll(
                  "_",
                  " "
                )}
              </Badge>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button
                onClick={() =>
                  handleStatusUpdate(
                    "mechanic_en_route"
                  )
                }
              >
                En Route
              </Button>

              <Button
                onClick={() =>
                  handleStatusUpdate(
                    "arrived"
                  )
                }
              >
                Arrived
              </Button>

              <Button
                onClick={() =>
                  handleStatusUpdate(
                    "in_service"
                  )
                }
              >
                Start Service
              </Button>

              <Button
                variant="danger"
                onClick={() =>
                  handleStatusUpdate(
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
            subtitle="Accept a roadside request to begin service."
          />
        )}
      </div>

      {/* Broadcasted Jobs */}
      <div className="mt-8">
        <h3 className="mb-4 text-xl font-semibold">
          Available Requests
        </h3>

        {broadcastedJobs.length ===
        0 ? (
          <EmptyState
            title="No Available Jobs"
            subtitle="Nearby roadside jobs will appear here."
          />
        ) : (
          <div className="space-y-4">
            {broadcastedJobs.map(
              (job) => (
                <Card
                  key={job._id}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold">
                      {
                        job.issueType
                      }
                    </h4>

                    <Badge variant="warning">
                      New
                    </Badge>
                  </div>

                  <p className="mt-2 text-sarthi-400">
                    Nearby assistance request available.
                  </p>

                  <Button
                    fullWidth
                    className="mt-4"
                    onClick={() =>
                      handleAcceptJob(
                        job._id
                      )
                    }
                  >
                    Accept Job
                  </Button>
                </Card>
              )
            )}
          </div>
        )}
      </div>

      <MechanicBottomNav />
    </div>
  );
}