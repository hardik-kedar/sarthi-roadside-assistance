import { Clock3, MapPin } from "lucide-react";

import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function RequestCard({ request, onOpen, actionLabel = "View status" }) {
  const status = request?.status || "pending";
  const issue = request?.issueType?.replaceAll("_", " ") || "Roadside help";

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/45">Active request</p>
          <h3 className="mt-2 text-2xl font-black capitalize">{issue}</h3>
        </div>
        <Badge variant={status === "completed" ? "success" : "warning"}>{status.replaceAll("_", " ")}</Badge>
      </div>

      <div className="mt-5 grid gap-3 text-sm text-white/55 sm:grid-cols-2">
        <span className="flex items-center gap-2">
          <Clock3 size={16} className="text-[#FF9F0A]" />
          ETA {request?.etaMinutes || "--"} mins
        </span>
        <span className="flex items-center gap-2">
          <MapPin size={16} className="text-[#30D158]" />
          {request?.userAddress || "Live location shared"}
        </span>
      </div>

      {onOpen ? (
        <Button fullWidth className="mt-5" variant="secondary" onClick={onOpen}>
          {actionLabel}
        </Button>
      ) : null}
    </Card>
  );
}
