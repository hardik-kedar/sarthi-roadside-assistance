import {
  Wrench,
  BatteryCharging,
  Fuel,
  Truck,
  Brain,
  ShieldCheck,
  MapPin,
  Clock3,
  Activity,
} from "lucide-react";

const services = [
  {
    title: "Towing",
    desc: "24/7 heavy-duty rescue and vehicle transport.",
    icon: Truck,
  },
  {
    title: "Flat Tire",
    desc: "Instant puncture fix and tire replacement.",
    icon: Wrench,
  },
  {
    title: "Battery",
    desc: "Jumpstart, replacement, and diagnostics.",
    icon: BatteryCharging,
  },
  {
    title: "Fuel Delivery",
    desc: "Emergency fuel drop directly to your location.",
    icon: Fuel,
  },
  {
    title: "AI Diagnostics",
    desc: "Smart issue prediction before mechanic arrival.",
    icon: Brain,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0F18] text-white overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,159,10,0.08),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(48,209,88,0.06),_transparent_30%)]" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-8 lg:px-10">
        {/* NAVBAR */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
              Sarthi
            </h1>
            <p className="mt-2 text-lg text-gray-400">
              AI-Powered Roadside Rescue
            </p>
          </div>

          <a
            href="/login"
            className="rounded-2xl bg-[#FF9F0A] px-8 py-4 text-lg font-bold text-black shadow-[0_0_30px_rgba(255,159,10,0.35)] transition hover:scale-105"
          >
            Tap for Instant Rescue
          </a>
        </header>

        {/* LIVE TRUST BAR */}
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <span className="flex items-center gap-2 text-sm text-[#30D158]">
              <Activity size={16} />
              2,341 Mechanics Online
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <span className="flex items-center gap-2 text-sm text-[#FF9F0A]">
              <Clock3 size={16} />
              Avg ETA: 8 mins
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
            <span className="flex items-center gap-2 text-sm text-white">
              <ShieldCheck size={16} />
              Verified Emergency Network
            </span>
          </div>
        </div>

        {/* HERO BENTO */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LEFT HERO */}
          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-10 backdrop-blur-2xl shadow-2xl">
            <h2 className="max-w-3xl text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight">
              Fast roadside rescue when your journey fails.
            </h2>

            <p className="mt-8 max-w-xl text-xl md:text-2xl leading-relaxed text-gray-400">
              Instant help for towing, flat tires, fuel, battery issues,
              and AI diagnostics.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/login"
                className="rounded-2xl bg-[#FF9F0A] px-10 py-5 text-xl font-bold text-black transition hover:scale-105"
              >
                Get Help Now
              </a>

              <a
                href="/join-mechanic"
                className="rounded-2xl border border-white/10 bg-white/5 px-10 py-5 text-xl font-semibold transition hover:bg-white/10"
              >
                Join as Mechanic
              </a>
            </div>
          </div>

          {/* RIGHT AI CARD */}
          <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-10 backdrop-blur-2xl shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-4xl font-bold">Sarthi AI</h3>
              <span className="rounded-full bg-[#30D158]/20 px-4 py-2 text-sm font-semibold text-[#30D158]">
                Live Tracking Active
              </span>
            </div>

            <p className="mt-4 text-xl text-gray-400">
              Mechanic dispatched • ETA 08 mins
            </p>

            {/* AI MAP */}
            <div className="relative mt-8 h-72 rounded-[28px] border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(48,209,88,0.15),_transparent_60%)]" />

              <div className="absolute left-10 top-12 h-4 w-4 rounded-full bg-[#30D158] shadow-[0_0_20px_rgba(48,209,88,0.8)] animate-pulse" />
              <div className="absolute right-16 bottom-16 h-4 w-4 rounded-full bg-[#FF9F0A] shadow-[0_0_20px_rgba(255,159,10,0.8)] animate-pulse" />

              <div className="absolute left-16 top-16 right-20 bottom-20 border border-dashed border-white/10 rounded-[24px]" />

              <div className="absolute bottom-6 left-6 rounded-2xl bg-black/30 px-4 py-3 backdrop-blur-lg">
                <p className="font-semibold">Rahul S.</p>
                <p className="text-sm text-gray-400">
                  Battery Specialist • 3.2 km away
                </p>
              </div>

              <div className="flex h-full items-center justify-center text-gray-500 text-lg">
                Live AI Rescue Map
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <div
                key={i}
                className="group rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition duration-300 hover:scale-[1.03] hover:border-[#FF9F0A]/40 hover:shadow-[0_0_30px_rgba(255,159,10,0.15)]"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF9F0A]/10 text-[#FF9F0A]">
                  <Icon size={28} />
                </div>

                <h4 className="text-3xl font-bold">{service.title}</h4>

                <p className="mt-3 text-lg leading-relaxed text-gray-400">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </section>

        {/* SOS STRIP */}
        <section className="mt-10">
          <a
            href="/login"
            className="block w-full rounded-[30px] bg-red-600 px-8 py-8 text-center text-3xl md:text-4xl font-extrabold tracking-tight text-white shadow-[0_0_40px_rgba(255,0,0,0.35)] transition hover:bg-red-500"
          >
            Emergency SOS — Immediate Dispatch
          </a>
        </section>

        {/* FOOTER TRUST */}
        <footer className="mt-12 grid grid-cols-1 gap-4 rounded-[32px] border border-white/10 bg-white/[0.03] p-8 text-center md:grid-cols-3">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="text-[#30D158]" />
            Verified Mechanics
          </div>

          <div className="flex items-center justify-center gap-2">
            <MapPin className="text-[#FF9F0A]" />
            Live GPS Tracking
          </div>

          <div className="flex items-center justify-center gap-2">
            <Brain className="text-[#30D158]" />
            AI Stress Reduction Support
          </div>
        </footer>
      </div>
    </div>
  );
}

