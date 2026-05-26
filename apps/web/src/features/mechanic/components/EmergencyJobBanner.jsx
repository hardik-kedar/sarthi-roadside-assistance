import { useEffect, useState } from "react";
import { Siren } from "lucide-react";

import Button from "../../../components/ui/Button";

export default function EmergencyJobBanner({ job, onAccept, onReject, seconds = 30 }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (!job) return undefined;
    setRemaining(seconds);
    const timer = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [job, seconds]);

  if (!job) return null;

  return (
    <div className="rounded-[28px] border border-red-400/30 bg-red-500/10 p-4 shadow-[0_0_34px_rgba(239,68,68,0.16)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-red-500 p-3 text-white">
            <Siren size={22} />
          </div>
          <div>
            <p className="font-black text-red-100">Emergency priority job</p>
            <p className="mt-1 text-sm text-white/60">{job.issueType?.replaceAll("_", " ")} • {job.distanceKm} km away • ₹{job.fareEstimate}</p>
            <p className="mt-1 text-xs text-red-200">Auto-expires in {remaining}s</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:min-w-56">
          <Button variant="danger" onClick={() => onReject?.(job)}>Reject</Button>
          <Button onClick={() => onAccept?.(job)}>Accept</Button>
        </div>
      </div>
    </div>
  );
}
