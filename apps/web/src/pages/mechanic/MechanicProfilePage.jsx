import { FileBadge, LogOut, ShieldCheck, Star, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { ROUTES } from "../../constants/routes";
import { fetchMechanicProfile, fetchMechanicSubscription } from "../../features/mechanic/api/mechanic-api";
import RatingSummary from "../../features/mechanic/components/RatingSummary";
import SubscriptionStatusCard from "../../features/mechanic/components/SubscriptionStatusCard";
import { useAuthStore } from "../../store/auth-store";

export default function MechanicProfilePage() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [profile, setProfile] = useState(null);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    Promise.all([fetchMechanicProfile().catch(() => null), fetchMechanicSubscription()]).then(([profileData, subscriptionData]) => {
      setProfile(profileData || getDemoProfile());
      setSubscription(subscriptionData);
    });
  }, []);

  const mechanic = profile || getDemoProfile();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.PUBLIC.LANDING);
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#FF9F0A]">Mechanic profile</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Identity, trust, tools</h1>
            <p className="mt-2 text-white/50">KYC state, services, subscription, ratings, and documents.</p>
          </div>
          <Button variant="ghost" onClick={handleLogout}><LogOut size={17} /> Logout</Button>
        </header>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <Card>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black">{mechanic.fullName}</h2>
                <p className="mt-2 text-white/45">{mechanic.phone}</p>
                <p className="mt-1 text-white/45">{mechanic.shopName}</p>
              </div>
              <Badge variant={mechanic.verificationStatus === "verified" ? "success" : "warning"}>
                {mechanic.verificationStatus}
              </Badge>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <InfoBlock label="Service radius" value={`${mechanic.serviceRadius} km`} />
              <InfoBlock label="Aadhaar" value={mechanic.aadhaarMasked || "********1234"} />
              <InfoBlock label="Availability" value={mechanic.availability?.isOnline ? "Online" : "Offline"} />
              <InfoBlock label="Completed jobs" value={mechanic.earnings?.completedJobs || 37} />
            </div>
          </Card>

          <SubscriptionStatusCard subscription={subscription} />
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-3">
          <Card>
            <ShieldCheck className="text-[#30D158]" />
            <h2 className="mt-4 text-2xl font-black">KYC status</h2>
            <p className="mt-2 text-white/45">Aadhaar metadata is masked. Document encryption hooks are backend-ready.</p>
          </Card>
          <Card>
            <Wrench className="text-[#FF9F0A]" />
            <h2 className="mt-4 text-2xl font-black">Services offered</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {mechanic.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-white/[0.06] px-3 py-1 text-sm text-white/60">{skill}</span>
              ))}
            </div>
          </Card>
          <Card>
            <FileBadge className="text-white/60" />
            <h2 className="mt-4 text-2xl font-black">Documents</h2>
            <p className="mt-2 text-white/45">License, shop proof, and insurance uploads will attach here.</p>
          </Card>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <RatingSummary rating={mechanic.reviewAverage} count={mechanic.reviewCount} />
          <Card>
            <div className="flex items-center gap-2">
              <Star className="text-[#FF9F0A]" />
              <h2 className="text-2xl font-black">Recent reviews</h2>
            </div>
            <div className="mt-5 space-y-3">
              {["Fast arrival and polite service.", "Fixed the battery issue quickly.", "Helpful during an emergency tow."].map((review) => (
                <div key={review} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-white/65">{review}</div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-sm text-white/45">{label}</p>
      <p className="mt-2 text-xl font-black">{value}</p>
    </div>
  );
}

function getDemoProfile() {
  return {
    fullName: "Rahul Sharma",
    phone: "+91 90000 10001",
    shopName: "Rapid Road Assist",
    aadhaarMasked: "********1234",
    verificationStatus: "verified",
    serviceRadius: 8,
    availability: { isOnline: true },
    skills: ["flat tire", "battery", "fuel", "towing"],
    reviewAverage: 4.8,
    reviewCount: 128,
    earnings: { completedJobs: 37 },
  };
}
