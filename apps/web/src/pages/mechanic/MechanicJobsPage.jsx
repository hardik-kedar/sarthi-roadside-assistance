import { Navigation } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import MapPanel from "../../components/ui/MapPanel";
import {
  acceptJob,
  completeJob,
  fetchMechanicJobs,
  rejectJob,
  updateJobStatus,
} from "../../features/mechanic/api/mechanic-api";
import EmergencyJobBanner from "../../features/mechanic/components/EmergencyJobBanner";
import JobCard from "../../features/mechanic/components/JobCard";

export default function MechanicJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMechanicJobs().then((data) => {
      setJobs(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, []);

  const incomingJobs = jobs.filter((job) => ["new", "broadcasted"].includes(job.status));
  const activeJob = jobs.find((job) => ["accepted", "mechanic_en_route", "arrived", "in_service"].includes(job.status));
  const emergencyJob = useMemo(() => incomingJobs.find((job) => job.emergencyPriority), [incomingJobs]);

  const updateLocalJob = (jobId, patch) => {
    setJobs((current) => current.map((job) => (job._id === jobId ? { ...job, ...patch } : job)));
  };

  const handleAccept = async (job) => {
    updateLocalJob(job._id, { status: "accepted" });
    try {
      await acceptJob(job._id);
    } catch (error) {
      console.error("Accept job failed", error);
    }
  };

  const handleReject = async (job) => {
    setJobs((current) => current.filter((item) => item._id !== job._id));
    try {
      await rejectJob(job._id);
    } catch (error) {
      console.error("Reject job failed", error);
    }
  };

  const handleStatus = async (status) => {
    if (!activeJob) return;
    updateLocalJob(activeJob._id, { status });
    try {
      if (status === "completed") {
        await completeJob(activeJob._id);
      } else {
        await updateJobStatus(activeJob._id, status);
      }
    } catch (error) {
      console.error("Status update failed", error);
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FF9F0A]">Mechanic jobs</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Request queue</h1>
            <p className="mt-2 text-white/50">Accept, reject, navigate, and move jobs through the rescue state machine.</p>
          </div>
          <Button variant="secondary"><Navigation size={17} /> Open navigation</Button>
        </header>

        <div className="mt-6">
          <EmergencyJobBanner job={emergencyJob} onAccept={handleAccept} onReject={handleReject} />
        </div>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-5">
            <h2 className="text-2xl font-black">Active job</h2>
            {activeJob ? (
              <JobCard job={activeJob} active onStatus={handleStatus} />
            ) : (
              <EmptyState title="No active job" subtitle="Accept an incoming request to begin navigation and service." />
            )}

            <h2 className="pt-3 text-2xl font-black">Incoming requests</h2>
            {loading ? (
              <Card><p className="text-white/55">Loading jobs...</p></Card>
            ) : incomingJobs.length ? (
              incomingJobs.map((job) => (
                <JobCard key={job._id} job={job} onAccept={handleAccept} onReject={handleReject} />
              ))
            ) : (
              <EmptyState title="No incoming jobs" subtitle="New nearby jobs will arrive here in realtime." />
            )}
          </div>

          <MapPanel title="Customer route map" subtitle={activeJob ? `${activeJob.distanceKm} km to customer` : "Waiting for active job"} />
        </section>
      </div>
    </main>
  );
}
