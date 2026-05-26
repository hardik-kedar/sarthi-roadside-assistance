import { Clock3, IndianRupee, MapPin, Navigation, PhoneCall, ShieldAlert } from "lucide-react";

import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/Card";

export default function JobCard({ job, onAccept, onReject, onStatus, active = false }) {
  const issue = job.issueType?.replaceAll("_", " ") || "Roadside help";
  const status = job.status || "new";

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/45">{active ? "Active job" : "Incoming request"}</p>
          <h3 className="mt-2 text-2xl font-black capitalize">{issue}</h3>
          <p className="mt-1 text-sm text-white/45">{job.userName || "Sarthi user"}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant={job.emergencyPriority ? "danger" : "warning"}>
            {job.emergencyPriority ? "Emergency" : status.replaceAll("_", " ")}
          </Badge>
          <span className="text-sm text-white/45">#{job._id}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/55 sm:grid-cols-4">
        <span className="flex items-center gap-1"><MapPin size={15} className="text-[#30D158]" /> {job.distanceKm || "--"} km</span>
        <span className="flex items-center gap-1"><Clock3 size={15} className="text-[#FF9F0A]" /> {job.etaMinutes || "--"} min</span>
        <span className="flex items-center gap-1"><IndianRupee size={15} /> ₹{job.fareEstimate || "--"}</span>
        <span className="flex items-center gap-1"><ShieldAlert size={15} /> {job.userAddress || "Live pin"}</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {!active ? (
          <>
            <Button onClick={() => onAccept?.(job)} fullWidth>Accept</Button>
            <Button onClick={() => onReject?.(job)} variant="outline" fullWidth>Reject</Button>
            <Button variant="secondary" fullWidth><PhoneCall size={16} /> Call</Button>
          </>
        ) : (
          <>
            <Button onClick={() => onStatus?.("mechanic_en_route")} variant="secondary" fullWidth><Navigation size={16} /> En route</Button>
            <Button onClick={() => onStatus?.("arrived")} fullWidth>Arrived</Button>
            <Button onClick={() => onStatus?.("in_service")} variant="outline" fullWidth>Start</Button>
            <Button onClick={() => onStatus?.("completed")} variant="success" fullWidth>Complete</Button>
          </>
        )}
      </div>
    </Card>
  );
}
