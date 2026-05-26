import Card from "./Card";

export default function StatCard({ label, value, tone = "default", icon: Icon }) {
  const tones = {
    default: "text-white",
    warning: "text-[#FF9F0A]",
    success: "text-[#30D158]",
    danger: "text-red-300",
  };

  return (
    <Card className="min-h-28">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/45">{label}</p>
          <p className={`mt-3 text-3xl font-black ${tones[tone] || tones.default}`}>{value}</p>
        </div>
        {Icon ? (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.06] text-white/70">
            <Icon size={20} />
          </div>
        ) : null}
      </div>
    </Card>
  );
}
