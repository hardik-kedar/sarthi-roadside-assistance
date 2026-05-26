import { Crown } from "lucide-react";

import Badge from "../../../components/ui/Badge";
import Card from "../../../components/ui/Card";

export default function SubscriptionStatusCard({ subscription = {} }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <Crown className="text-[#FF9F0A]" />
          <h3 className="mt-4 text-2xl font-black">{subscription.plan || "Sarthi Pro"}</h3>
          <p className="mt-2 text-sm text-white/45">Renews {subscription.renewalDate || "soon"} • ₹{subscription.monthlyFee || 499}/mo</p>
        </div>
        <Badge variant={subscription.status === "active" ? "success" : "warning"}>{subscription.status || "active"}</Badge>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {(subscription.benefits || ["Priority jobs", "Lower commission", "Analytics"]).map((benefit) => (
          <span key={benefit} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/60">{benefit}</span>
        ))}
      </div>
    </Card>
  );
}
