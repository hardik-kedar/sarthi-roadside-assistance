import { IndianRupee, MapPinned, Radio, Wrench } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import MapPanel from "../../components/ui/MapPanel";
import { ROUTES } from "../../constants/routes";
import {
  acceptJob,
  fetchMechanicJobs,
  fetchMechanicProfile,
  updateMechanicAvailability,
} from "../../features/mechanic/api/mechanic-api";
import AvailabilityToggle from "../../features/mechanic/components/AvailabilityToggle";
import EmergencyJobBanner from "../../features/mechanic/components/EmergencyJobBanner";
import JobCard from "../../features/mechanic/components/JobCard";
import MechanicStatsPanel from "../../features/mechanic/components/MechanicStatsPanel";
import { useAuthStore } from "../../store/auth-store";

export default function MechanicDashboard() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [isOnline, setIsOnline] = useState(false);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    Promise.all([fetchMechanicProfile().catch(() => null), fetchMechanicJobs()]).then(([profileData, jobsData]) => {
      setProfile(profileData);
      setIsOnline(Boolean(profileData?.availability?.isOnline));
      setJobs(Array.isArray(jobsData) ? jobsData : []);
    });
  }, []);

  const incomingJobs = jobs.filter((job) => ["new", "broadcasted"].includes(job.status));
  const activeJob = jobs.find((job) => ["accepted", "mechanic_en_route", "arrived", "in_service"].includes(job.status));
  const emergencyJob = incomingJobs.find((job) => job.emergencyPriority);

  const stats = useMemo(
    () => ({
      incoming: incomingJobs.length,
      completed: profile?.earnings?.completedJobs || 37,
      rating: profile?.reviewAverage || "4.8",
      avgEta: "11m",
    }),
    [incomingJobs.length, profile]
  );

  const toggleAvailability = async () => {
    const next = !isOnline;
    setAvailabilityLoading(true);
    setIsOnline(next);
    try {
      await updateMechanicAvailability({ isOnline: next });
    } catch (error) {
      console.error("Availability update failed", error);
      setIsOnline(!next);
    } finally {
      setAvailabilityLoading(false);
    }
  };

  const handleAccept = async (job) => {
    setJobs((current) => current.map((item) => (item._id === job._id ? { ...item, status: "accepted" } : item)));
    try {
      await acceptJob(job._id);
    } catch (error) {
      console.error("Accept failed", error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.PUBLIC.LANDING);
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FF9F0A]">Mechanic command center</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Service console</h1>
            <p className="mt-2 text-white/50">Go online, catch emergency jobs, navigate, complete, and earn.</p>
          </div>
          <div className="flex gap-2">
            <AvailabilityToggle online={isOnline} loading={availabilityLoading} onToggle={toggleAvailability} />
            <Button variant="ghost" onClick={handleLogout}>Logout</Button>
          </div>
        </header>

        <div className="mt-6">
          <EmergencyJobBanner job={emergencyJob} onAccept={handleAccept} onReject={(job) => setJobs((current) => current.filter((item) => item._id !== job._id))} />
        </div>

        <div className="mt-6">
          <MechanicStatsPanel stats={stats} />
        </div>

        <section className="mt-6 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            {activeJob ? (
              <JobCard job={activeJob} active onStatus={(status) => setJobs((current) => current.map((item) => (item._id === activeJob._id ? { ...item, status } : item)))} />
            ) : (
              <Card className="p-6 sm:p-8">
                <Radio className="text-white/35" size={34} />
                <h2 className="mt-4 text-3xl font-black">Job queue</h2>
                <p className="mt-3 text-white/55">Nearby broadcasted requests appear here through Socket.IO request alerts.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Link to={ROUTES.MECHANIC.JOBS}><Button fullWidth variant="secondary">View jobs</Button></Link>
                  <Link to={ROUTES.MECHANIC.PROFILE}><Button fullWidth variant="outline">Profile</Button></Link>
                </div>
              </Card>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <Wrench className="text-[#FF9F0A]" />
                <h3 className="mt-4 text-xl font-black">Skills</h3>
                <p className="mt-2 text-sm text-white/45">{profile?.skills?.join(", ") || "Tire, battery, towing, fuel"}</p>
              </Card>
              <Card>
                <IndianRupee className="text-[#30D158]" />
                <h3 className="mt-4 text-xl font-black">Today</h3>
                <p className="mt-2 text-3xl font-black">₹{profile?.earnings?.today || 1850}</p>
              </Card>
            </div>
          </div>

          <MapPanel title="Route-to-customer staging" subtitle={isOnline ? "Live location ready" : "Go online to share location"} />
        </section>

        <section className="mt-6">
          <Card>
            <MapPinned className="text-[#30D158]" />
            <h3 className="mt-4 text-xl font-black">Service radius</h3>
            <p className="mt-2 text-sm text-white/45">{profile?.serviceRadius || 8} km geofenced matching radius with skill-based priority.</p>
          </Card>
        </section>
      </div>
    </main>
  );
}
