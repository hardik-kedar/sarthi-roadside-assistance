export default function LandingPage() {
  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Brand */}
      <div className="mb-6">
        <h1 className="text-5xl font-extrabold tracking-tight">
          Sarthi
        </h1>
        <p className="mt-2 text-lg text-sarthi-400">
          Roadside Assistance
        </p>
      </div>

      {/* Hero Headline */}
      <h2 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
        Fast roadside help when your journey stops.
      </h2>

      {/* Subtext */}
      <p className="mt-6 max-w-xl text-base leading-relaxed text-sarthi-400 md:text-lg">
        Connect instantly with verified nearby mechanics for breakdowns,
        flat tires, battery issues, towing, and emergency roadside support —
        anytime, anywhere.
      </p>

      {/* CTA Buttons */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a
          href="/login"
          className="rounded-2xl bg-sarthi-200 px-8 py-4 font-semibold text-sarthi-900 shadow-lg transition hover:scale-105"
        >
          Get Help Now
        </a>

        <a
          href="/join-mechanic"
          className="rounded-2xl border border-sarthi-600 px-8 py-4 font-semibold text-sarthi-200 transition hover:bg-sarthi-700"
        >
          Join as Mechanic
        </a>
      </div>

      {/* Emergency Button */}
      <button className="mt-8 rounded-2xl bg-red-600 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-red-700">
        Emergency SOS
      </button>

      {/* Trust Footer */}
      <p className="mt-12 text-sm text-sarthi-400">
        Verified mechanics • Live tracking • Secure assistance
      </p>
    </div>
  );
}