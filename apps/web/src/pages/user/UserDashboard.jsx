import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../store/auth-store";

import BottomNav from "../../components/ui/BottomNav";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const commonIssues = [
  "Flat Tire",
  "Battery Dead",
  "Fuel Empty",
  "Engine Issue",
  "Towing",
  "Other",
];

export default function UserDashboard() {
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  const handleEmergencyHelp = () => {
    navigate("/user/nearby-mechanics");
  };

  const handleSOS = () => {
    navigate("/user/sos");
  };

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="Sarthi"
        subtitle="Roadside Assistance Dashboard"
        rightAction={
          <Button
            variant="outline"
            className="px-4 py-2 text-sm"
            onClick={handleLogout}
          >
            Logout
          </Button>
        }
      />

      {/* Main Emergency CTA */}
      <Card className="mt-10">
        <h2 className="text-2xl font-bold">
          Need Immediate Help?
        </h2>

        <p className="mt-2 text-sarthi-400">
          Connect instantly with nearby verified mechanics.
        </p>

        <Button
          variant="danger"
          fullWidth
          className="mt-6"
          onClick={handleEmergencyHelp}
        >
          Need Help Now
        </Button>
      </Card>

      {/* Common Issues */}
      <section className="mt-8">
        <h3 className="mb-4 text-xl font-semibold">
          Common Issues
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {commonIssues.map((issue) => (
            <button
              key={issue}
              onClick={() =>
                navigate(
                  `/user/request-help?issue=${encodeURIComponent(
                    issue
                  )}`
                )
              }
              className="rounded-2xl border border-sarthi-700 bg-sarthi-800 px-4 py-4 text-center text-sm font-medium transition hover:bg-sarthi-700"
            >
              {issue}
            </button>
          ))}
        </div>
      </section>

      {/* Safety / SOS */}
      <Card className="mt-10">
        <h3 className="text-xl font-semibold">
          Emergency SOS
        </h3>

        <p className="mt-2 text-sarthi-400">
          Share live location with emergency contacts instantly.
        </p>

        <Button
          variant="primary"
          fullWidth
          className="mt-6"
          onClick={handleSOS}
        >
          Trigger SOS
        </Button>
      </Card>

      {/* Footer Safety Note */}
      <p className="mt-6 text-center text-sm text-sarthi-400">
        Stay safe. Sarthi connects you with verified roadside help faster.
      </p>

      <BottomNav />
    </div>
  );
}