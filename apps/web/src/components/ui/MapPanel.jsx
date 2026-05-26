import { MapPin } from "lucide-react";

export default function MapPanel({ title = "Live rescue map", subtitle = "Map provider scaffold" }) {
  return (
    <div className="relative min-h-64 overflow-hidden rounded-[26px] border border-white/10 bg-black/25 p-5">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px]" />
      <div className="absolute left-8 top-10 h-4 w-4 rounded-full bg-[#30D158] shadow-[0_0_24px_rgba(48,209,88,0.8)]" />
      <div className="absolute bottom-12 right-12 h-4 w-4 rounded-full bg-[#FF9F0A] shadow-[0_0_24px_rgba(255,159,10,0.8)]" />
      <div className="relative z-10 flex h-full min-h-52 flex-col justify-between">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-sm text-white/70 backdrop-blur-xl">
          <MapPin size={16} />
          {subtitle}
        </div>
        <div>
          <h3 className="text-2xl font-black">{title}</h3>
          <p className="mt-2 max-w-sm text-sm text-white/45">Ready for Google Maps, Mapbox, or native provider integration.</p>
        </div>
      </div>
    </div>
  );
}
