import { Power } from "lucide-react";

export default function AvailabilityToggle({ online, onToggle, loading = false }) {
  return (
    <button
      type="button"
      disabled={loading}
      onClick={onToggle}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition ${
        online
          ? "bg-[#30D158] text-black shadow-[0_0_26px_rgba(48,209,88,0.2)]"
          : "border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08]"
      } disabled:opacity-60`}
    >
      <Power size={18} />
      {loading ? "Updating..." : online ? "Online" : "Go online"}
    </button>
  );
}
