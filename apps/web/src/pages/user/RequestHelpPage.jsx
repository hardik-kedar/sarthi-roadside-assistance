import { BatteryCharging, Fuel, MapPin, ShieldAlert, Truck, Wrench } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import MapPanel from "../../components/ui/MapPanel";
import { ROUTES } from "../../constants/routes";
import { createAssistanceRequest } from "../../features/user/api/user-api";
import VehicleSelector from "../../features/user/components/VehicleSelector";

const services = [
  { value: "flat_tire", title: "Flat tire", desc: "Puncture or tire replacement", icon: Wrench },
  { value: "battery_dead", title: "Battery", desc: "Jumpstart or battery support", icon: BatteryCharging },
  { value: "fuel_empty", title: "Fuel", desc: "Emergency petrol or diesel", icon: Fuel },
  { value: "towing", title: "Towing", desc: "Vehicle recovery and tow", icon: Truck },
  { value: "other", title: "SOS", desc: "High priority rescue dispatch", icon: ShieldAlert },
];

export default function RequestHelpPage() {
  const navigate = useNavigate();
  const [selectedIssue, setSelectedIssue] = useState("flat_tire");
  const [vehicleType, setVehicleType] = useState("car");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [address, setAddress] = useState("");
  const [priority, setPriority] = useState(false);
  const [location, setLocation] = useState({ latitude: 28.6139, longitude: 77.209 });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported on this device.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setError("");
      },
      () => setError("Location permission denied. You can still submit with the default location."),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const submitRequest = async () => {
    setSubmitting(true);
    setError("");

    try {
      const request = await createAssistanceRequest({
        issueType: selectedIssue,
        issueDescription: notes || (priority ? "Emergency priority requested" : undefined),
        userLocation: location,
        userAddress: address || "Live location shared",
        preferredSkill: selectedIssue,
        radiusKm: priority ? 15 : 8,
      });

      sessionStorage.setItem(
        "sarthi_active_request",
        JSON.stringify({
          ...request,
          vehicleType,
          vehicleNumber,
          emergencyPriority: priority,
        })
      );

      navigate(ROUTES.USER.REQUEST_STATUS);
    } catch (err) {
      console.error("Request submission failed", err);
      setError("Unable to submit request right now. Your details are saved locally for retry.");
      sessionStorage.setItem(
        "sarthi_active_request",
        JSON.stringify({
          _id: "local-request",
          issueType: selectedIssue,
          status: "pending",
          etaMinutes: 8,
          vehicleType,
          vehicleNumber,
          issueDescription: notes,
          userAddress: address || "Live location shared",
          emergencyPriority: priority,
        })
      );
      navigate(ROUTES.USER.REQUEST_STATUS);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#30D158]">Sarthi rescue request</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">What happened?</h1>
            <p className="mt-2 max-w-2xl text-white/50">Select the issue, confirm location, and dispatch the nearest verified mechanic.</p>
          </div>
          <Button variant="outline" onClick={() => navigate(ROUTES.USER.DASHBOARD)}>Back</Button>
        </header>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-5">
            <Card>
              <h2 className="text-2xl font-black">Service type</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {services.map((service) => {
                  const Icon = service.icon;
                  const active = selectedIssue === service.value;
                  return (
                    <button
                      key={service.value}
                      type="button"
                      onClick={() => setSelectedIssue(service.value)}
                      className={`rounded-2xl border p-5 text-left transition ${
                        active ? "border-[#FF9F0A] bg-[#FF9F0A]/10" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                      }`}
                    >
                      <Icon className={active ? "text-[#FF9F0A]" : "text-white/45"} />
                      <h3 className="mt-4 text-lg font-black">{service.title}</h3>
                      <p className="mt-1 text-sm text-white/45">{service.desc}</p>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-black">Vehicle details</h2>
              <div className="mt-5 space-y-4">
                <VehicleSelector value={vehicleType} onChange={setVehicleType} />
                <input
                  value={vehicleNumber}
                  onChange={(event) => setVehicleNumber(event.target.value.toUpperCase())}
                  placeholder="Vehicle number"
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]"
                />
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Issue notes, landmarks, safety concerns"
                  rows={4}
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <MapPanel title="Pickup location" subtitle={`${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`} />
            <Card>
              <h2 className="text-2xl font-black">Location and priority</h2>
              <div className="mt-5 space-y-4">
                <Button variant="secondary" fullWidth onClick={useCurrentLocation}>
                  <MapPin size={18} />
                  Use current location
                </Button>
                <input
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Landmark or pickup address"
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-4 outline-none focus:border-[#FF9F0A]"
                />
                <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span>
                    <span className="block font-black">Emergency priority</span>
                    <span className="text-sm text-white/45">Wider radius and SOS-ready handling</span>
                  </span>
                  <input type="checkbox" checked={priority} onChange={(event) => setPriority(event.target.checked)} className="h-5 w-5 accent-[#FF9F0A]" />
                </label>
                {error ? <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p> : null}
                <Button fullWidth disabled={submitting} onClick={submitRequest}>
                  {submitting ? "Dispatching..." : "Submit rescue request"}
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
