import { Clock3, Radio, Star, Wrench } from "lucide-react";

import StatCard from "../../../components/ui/StatCard";

export default function MechanicStatsPanel({ stats = {} }) {
  return (
    <section className="grid gap-4 sm:grid-cols-4">
      <StatCard label="Incoming" value={stats.incoming ?? 0} tone="warning" icon={Radio} />
      <StatCard label="Completed" value={stats.completed ?? 0} tone="success" icon={Wrench} />
      <StatCard label="Rating" value={stats.rating ?? "4.8"} icon={Star} />
      <StatCard label="Avg ETA" value={stats.avgEta ?? "11m"} icon={Clock3} />
    </section>
  );
}
