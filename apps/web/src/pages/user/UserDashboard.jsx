import { BatteryCharging, Clock3, Fuel, LifeBuoy, MapPin, ShieldAlert, Wrench } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import MapPanel from "../../components/ui/MapPanel";
import StatCard from "../../components/ui/StatCard";
import { ROUTES } from "../../constants/routes";
import RequestCard from "../../features/user/components/RequestCard";
import { useAuthStore } from "../../store/auth-store";

const issueTypes = [
  { label: "Flat tire", icon: Wrench },
  { label: "Battery", icon: BatteryCharging },
  { label: "Fuel", icon: Fuel },
  { label: "SOS", icon: ShieldAlert },
];

export default function UserDashboard() {
  const navigate = useNavigate();
  const { phone, logout } = useAuthStore();
  let activeRequest = null;

  try {
    activeRequest = JSON.parse(sessionStorage.getItem("sarthi_active_request"));
  } catch {
    activeRequest = null;
  }

  const handleLogout = () => {
    logout();
    navigate(ROUTES.PUBLIC.LANDING);
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#30D158]">User command</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Rescue dashboard</h1>
            <p className="mt-2 text-white/50">{phone || "Ready for emergency dispatch"}</p>
          </div>
          <Button variant="ghost" onClick={handleLogout}>Logout</Button>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard label="Avg ETA" value="8 min" tone="warning" icon={Clock3} />
          <StatCard label="Verified mechanics" value="2.3k" tone="success" icon={LifeBuoy} />
          <StatCard label="Coverage" value="24/7" icon={MapPin} />
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="p-6 sm:p-8">
            <h2 className="text-3xl font-black sm:text-5xl">Need help now?</h2>
            <p className="mt-4 max-w-xl text-white/55">
              Start a roadside rescue request, share live location, and connect with verified mechanics nearby.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Button onClick={() => navigate(ROUTES.USER.REQUEST_HELP)} fullWidth>
                Need Help Now
              </Button>
              <Button variant="danger" onClick={() => navigate(ROUTES.USER.SOS)} fullWidth>
                Emergency SOS
              </Button>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {issueTypes.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to={ROUTES.USER.REQUEST_HELP}
                    className="rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-[#FF9F0A]/50 hover:bg-white/[0.06]"
                  >
                    <Icon className="text-[#FF9F0A]" size={22} />
                    <span className="mt-3 block text-sm font-bold">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </Card>

          <MapPanel title="Nearby rescue grid" subtitle="Live GPS scaffold" />
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          {activeRequest ? (
            <RequestCard request={activeRequest} onOpen={() => navigate(ROUTES.USER.REQUEST_STATUS)} />
          ) : (
            <Card>
              <p className="text-sm text-white/45">Active request</p>
              <h3 className="mt-3 text-2xl font-black">No active rescue</h3>
              <p className="mt-2 text-sm text-white/45">Your current request lifecycle will appear here.</p>
            </Card>
          )}
          <Card>
            <p className="text-sm text-white/45">Nearby mechanics</p>
            <h3 className="mt-3 text-2xl font-black">Map/list ready</h3>
            <p className="mt-2 text-sm text-white/45">Prepared for `/mechanics/nearby` integration.</p>
          </Card>
          <Card>
            <p className="text-sm text-white/45">Safety</p>
            <h3 className="mt-3 text-2xl font-black">SOS armed</h3>
            <p className="mt-2 text-sm text-white/45">Emergency contacts and live-share hooks are ready.</p>
          </Card>
        </section>
      </div>
    </main>
  );
}
