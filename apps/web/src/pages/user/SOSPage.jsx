import { useNavigate } from "react-router-dom";

import BottomNav from "../../components/ui/BottomNav";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function SOSPage() {
  const navigate = useNavigate();

  const handleShareLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const mapsLink = `https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`;

        navigator.clipboard
          .writeText(mapsLink)
          .then(() => {
            alert(
              "Live location link copied. Share it with emergency contacts immediately."
            );
          })
          .catch(() => {
            alert(
              `Live location ready:\n${mapsLink}`
            );
          });
      },
      () => {
        alert(
          "Unable to fetch location."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  };

  const handleEmergencyAlert = () => {
    alert(
      "Emergency alert triggered. Full emergency integrations will connect in Phase 2."
    );
  };

  const handleTowing = () => {
    navigate(
      "/user/request-help?issue=Towing"
    );
  };

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="Emergency SOS"
        subtitle="Use SOS when you feel unsafe, stranded, or need urgent roadside escalation."
      />

      {/* Emergency Alert */}
      <Card className="mt-8 border-red-700 bg-red-700">
        <h2 className="text-2xl font-bold text-white">
          Emergency Assistance
        </h2>

        <p className="mt-3 text-red-100">
          Trigger an urgent safety escalation when immediate support is needed.
        </p>

        <Button
          variant="primary"
          fullWidth
          className="mt-6 bg-white text-red-700 hover:scale-[1.01]"
          onClick={handleEmergencyAlert}
        >
          Trigger Emergency Alert
        </Button>
      </Card>

      {/* Share Location */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Share Live Location
        </h3>

        <p className="mt-2 text-sarthi-400">
          Copy your exact live location and send it instantly to trusted contacts.
        </p>

        <Button
          variant="primary"
          fullWidth
          className="mt-6"
          onClick={handleShareLocation}
        >
          Share My Location
        </Button>
      </Card>

      {/* Towing */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Need Towing?
        </h3>

        <p className="mt-2 text-sarthi-400">
          Escalate to towing support if your vehicle cannot be repaired roadside.
        </p>

        <Button
          variant="outline"
          fullWidth
          className="mt-6"
          onClick={handleTowing}
        >
          Request Towing
        </Button>
      </Card>

      {/* Safety Guidance */}
      <Card className="mt-8">
        <h3 className="text-xl font-semibold">
          Safety Guidance
        </h3>

        <ul className="mt-4 space-y-3 text-sarthi-400">
          <li>
            • Stay inside your vehicle if the area feels unsafe.
          </li>

          <li>
            • Turn on hazard lights for visibility.
          </li>

          <li>
            • Keep your phone charged and accessible.
          </li>

          <li>
            • Share your location with trusted contacts.
          </li>
        </ul>
      </Card>

      <BottomNav />
    </div>
  );
}