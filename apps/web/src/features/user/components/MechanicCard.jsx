import { MapPin, Star, Wrench } from "lucide-react";

import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function MechanicCard({ mechanic, onRequest, compact = false }) {
  const isAvailable = mechanic?.availability?.isOnline ?? mechanic?.availability ?? true;

  return (
    <Card className={compact ? "p-4" : ""}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-black">{mechanic?.fullName || "Verified Mechanic"}</h3>
          <p className="mt-1 text-sm text-white/45">{mechanic?.shopName || "Roadside Service Partner"}</p>
        </div>
        <Badge variant={isAvailable ? "success" : "default"}>{isAvailable ? "Online" : "Offline"}</Badge>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 text-sm text-white/55">
        <span className="flex items-center gap-1">
          <MapPin size={15} className="text-[#30D158]" />
          {mechanic?.distanceKm ? `${mechanic.distanceKm} km` : "Nearby"}
        </span>
        <span className="flex items-center gap-1">
          <Star size={15} className="text-[#FF9F0A]" />
          {mechanic?.reviewAverage || "4.8"}
        </span>
        <span className="flex items-center gap-1">
          <Wrench size={15} className="text-white/50" />
          {mechanic?.skills?.[0] || "Multi"}
        </span>
      </div>

      {onRequest ? (
        <Button fullWidth className="mt-5" onClick={() => onRequest(mechanic)}>
          Request mechanic
        </Button>
      ) : null}
    </Card>
  );
}
