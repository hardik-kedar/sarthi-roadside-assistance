import { CheckCircle2, Circle } from "lucide-react";

const steps = [
  { key: "pending", label: "Pending" },
  { key: "broadcasted", label: "Matched" },
  { key: "accepted", label: "Accepted" },
  { key: "mechanic_en_route", label: "En route" },
  { key: "arrived", label: "Arrived" },
  { key: "in_service", label: "In service" },
  { key: "completed", label: "Completed" },
];

export default function StatusTimeline({ status = "pending" }) {
  const activeIndex = Math.max(0, steps.findIndex((step) => step.key === status));

  return (
    <div className="space-y-3">
      {steps.map((step, index) => {
        const isDone = index <= activeIndex;
        const Icon = isDone ? CheckCircle2 : Circle;

        return (
          <div key={step.key} className="flex items-center gap-3">
            <Icon size={20} className={isDone ? "text-[#30D158]" : "text-white/25"} />
            <div className="flex-1">
              <p className={isDone ? "font-bold text-white" : "text-white/45"}>{step.label}</p>
            </div>
            {index === activeIndex ? <span className="rounded-full bg-[#FF9F0A]/15 px-3 py-1 text-xs font-bold text-[#FF9F0A]">Live</span> : null}
          </div>
        );
      })}
    </div>
  );
}
