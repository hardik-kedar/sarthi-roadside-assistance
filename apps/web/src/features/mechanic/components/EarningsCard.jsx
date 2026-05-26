import { IndianRupee } from "lucide-react";

import Card from "../../../components/ui/Card";

export default function EarningsCard({ label, value, helper, tone = "default" }) {
  const tones = {
    default: "text-white",
    success: "text-[#30D158]",
    warning: "text-[#FF9F0A]",
  };

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/45">{label}</p>
          <p className={`mt-3 text-4xl font-black ${tones[tone] || tones.default}`}>₹{value}</p>
          {helper ? <p className="mt-2 text-sm text-white/45">{helper}</p> : null}
        </div>
        <div className="rounded-2xl bg-white/[0.06] p-3 text-white/60">
          <IndianRupee size={22} />
        </div>
      </div>
    </Card>
  );
}
