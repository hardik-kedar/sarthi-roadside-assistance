import { LayoutList, Map } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import MapPanel from "../../components/ui/MapPanel";
import { ROUTES } from "../../constants/routes";
import { getNearbyMechanics } from "../../features/user/api/user-api";
import MechanicCard from "../../features/user/components/MechanicCard";

const fallbackMechanics = [
  {
    mechanicId: "demo-1",
    fullName: "Rahul Sharma",
    shopName: "Rapid Road Assist",
    distanceKm: 2.4,
    reviewAverage: 4.9,
    reviewCount: 128,
    skills: ["flat_tire", "battery_dead"],
    availability: { isOnline: true },
  },
  {
    mechanicId: "demo-2",
    fullName: "Amit Verma",
    shopName: "Highway Rescue Works",
    distanceKm: 4.1,
    reviewAverage: 4.7,
    reviewCount: 84,
    skills: ["towing", "fuel_empty"],
    availability: { isOnline: true },
  },
];

export default function NearbyMechanicsPage() {
  const navigate = useNavigate();
  const [view, setView] = useState("list");
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const position = await getLocation();
        const result = await getNearbyMechanics({
          latitude: position.latitude,
          longitude: position.longitude,
          radiusKm: 10,
        });
        setMechanics(result.list.length ? result.list : fallbackMechanics);
      } catch (err) {
        console.error("Nearby mechanics failed", err);
        setError("Showing demo-ready mechanics until location/API is available.");
        setMechanics(fallbackMechanics);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const requestMechanic = (mechanic) => {
    sessionStorage.setItem("sarthi_selected_mechanic", JSON.stringify(mechanic));
    navigate(ROUTES.USER.REQUEST_HELP);
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#30D158]">Nearby network</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Verified mechanics</h1>
            <p className="mt-2 text-white/50">Sorted by distance, availability, and rating placeholders.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1">
            <Button variant={view === "list" ? "primary" : "ghost"} onClick={() => setView("list")}><LayoutList size={17} /> List</Button>
            <Button variant={view === "map" ? "primary" : "ghost"} onClick={() => setView("map")}><Map size={17} /> Map</Button>
          </div>
        </header>

        {error ? <p className="mt-5 rounded-2xl border border-[#FF9F0A]/30 bg-[#FF9F0A]/10 px-4 py-3 text-sm text-[#FF9F0A]">{error}</p> : null}

        {view === "map" ? (
          <div className="mt-6">
            <MapPanel title="Mechanics map" subtitle={`${mechanics.length} mechanics visible`} />
          </div>
        ) : null}

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          {loading ? (
            <Card><p className="text-white/55">Finding nearby mechanics...</p></Card>
          ) : mechanics.length ? (
            mechanics.map((mechanic) => (
              <MechanicCard key={mechanic.mechanicId || mechanic.profileId} mechanic={mechanic} onRequest={requestMechanic} />
            ))
          ) : (
            <EmptyState title="No mechanics online" subtitle="Start a broadcast request and Sarthi will keep searching." />
          )}
        </section>
      </div>
    </main>
  );
}

function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation unsupported"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
      reject,
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });
}
