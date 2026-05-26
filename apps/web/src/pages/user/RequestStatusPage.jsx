import { Clock3, PhoneCall, ShieldCheck, Star, Wrench } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import MapPanel from "../../components/ui/MapPanel";
import { ROUTES } from "../../constants/routes";
import { cancelAssistanceRequest, getAssistanceRequest } from "../../features/user/api/user-api";
import EmergencyActionBar from "../../features/user/components/EmergencyActionBar";
import StatusTimeline from "../../features/user/components/StatusTimeline";
import { joinRequestRoom } from "../../services/socket-client";

const fallbackMechanic = {
  fullName: "Rahul Sharma",
  shopName: "Rapid Road Assist",
  rating: 4.9,
  skills: ["Tire", "Battery"],
};

export default function RequestStatusPage() {
  const navigate = useNavigate();
  const [request, setRequest] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("sarthi_active_request")) || null;
    } catch {
      return null;
    }
  });
  const [cancelling, setCancelling] = useState(false);

  const requestId = request?._id || request?.id;
  const status = request?.status || "pending";
  const mechanic = request?.mechanic || fallbackMechanic;

  useEffect(() => {
    if (!requestId || requestId === "local-request") return;
    joinRequestRoom(requestId);

    getAssistanceRequest(requestId)
      .then((data) => {
        setRequest(data);
        sessionStorage.setItem("sarthi_active_request", JSON.stringify(data));
      })
      .catch((error) => console.error("Unable to refresh request", error));
  }, [requestId]);

  const summary = useMemo(() => {
    const issue = request?.issueType?.replaceAll("_", " ") || "Roadside assistance";
    return {
      issue,
      eta: request?.etaMinutes || 8,
      address: request?.userAddress || "Live location shared",
    };
  }, [request]);

  const cancelRequest = async () => {
    if (!requestId) return;
    setCancelling(true);
    try {
      if (requestId !== "local-request") {
        await cancelAssistanceRequest(requestId, "Cancelled by user");
      }
      const updated = { ...request, status: "cancelled", cancellationReason: "Cancelled by user" };
      setRequest(updated);
      sessionStorage.setItem("sarthi_active_request", JSON.stringify(updated));
    } catch (error) {
      console.error("Cancel failed", error);
    } finally {
      setCancelling(false);
    }
  };

  if (!request) {
    return (
      <main className="min-h-screen bg-[#0A0F18] px-4 py-6 text-white">
        <div className="mx-auto max-w-3xl">
          <Card className="text-center">
            <h1 className="text-3xl font-black">No active request</h1>
            <p className="mt-3 text-white/50">Start a rescue request to track mechanic dispatch here.</p>
            <Button className="mt-6" onClick={() => navigate(ROUTES.USER.REQUEST_HELP)}>Request help</Button>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0F18] px-4 pb-28 pt-5 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#30D158]">Live rescue tracker</p>
            <h1 className="mt-2 text-4xl font-black capitalize sm:text-5xl">{summary.issue}</h1>
            <p className="mt-2 text-white/50">{summary.address}</p>
          </div>
          <Button variant="outline" onClick={() => navigate(ROUTES.USER.DASHBOARD)}>Dashboard</Button>
        </header>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <MapPanel title="Mechanic en route" subtitle="Realtime map scaffold" />

          <div className="space-y-5">
            <Card>
              <div className="flex items-center gap-3 text-[#30D158]">
                <ShieldCheck />
                <span className="font-bold">Verified mechanic</span>
              </div>
              <h2 className="mt-4 text-3xl font-black">{mechanic.fullName}</h2>
              <p className="mt-2 text-white/45">{mechanic.shopName}</p>
              <div className="mt-5 grid grid-cols-3 gap-3 text-sm text-white/55">
                <span className="flex items-center gap-1"><Star size={15} className="text-[#FF9F0A]" /> {mechanic.rating}</span>
                <span className="flex items-center gap-1"><Wrench size={15} /> {mechanic.skills?.[0]}</span>
                <span className="flex items-center gap-1"><Clock3 size={15} /> {summary.eta} min</span>
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-black">Status timeline</h2>
              <div className="mt-5">
                <StatusTimeline status={status === "matched" ? "broadcasted" : status} />
              </div>
            </Card>

            <Card>
              <h2 className="text-2xl font-black">Request controls</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Button variant="secondary">
                  <PhoneCall size={17} />
                  Call mechanic
                </Button>
                <Button variant="danger" disabled={cancelling || ["completed", "cancelled"].includes(status)} onClick={cancelRequest}>
                  {cancelling ? "Cancelling..." : "Cancel request"}
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </div>

      <EmergencyActionBar
        onSos={() => navigate(ROUTES.USER.SOS)}
        onCall={() => {}}
        onShare={() => {}}
      />
    </main>
  );
}
