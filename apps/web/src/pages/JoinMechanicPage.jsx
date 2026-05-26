export default function JoinMechanicPage() {
  return (
    <div className="min-h-screen bg-[#0A0F18] text-white px-6 py-8">
      
      {/* Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between mb-10">
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight">Sarthi Mechanic Network</h1>
          <p className="text-gray-400 mt-2 text-lg">
            Join India’s fastest-growing AI-powered roadside rescue ecosystem.
          </p>
        </div>

        <a
          href="/"
          className="px-6 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
        >
          Back to Home
        </a>
      </header>

      {/* Hero Bento */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Left Hero */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-10 shadow-2xl">
          <p className="text-[#30D158] font-semibold mb-3">
            Verified Mechanic Partner Program
          </p>

          <h2 className="text-6xl font-black leading-tight">
            Earn more. <br />
            Rescue faster. <br />
            Grow smarter.
          </h2>

          <p className="text-gray-400 text-lg mt-6 max-w-xl">
            Get real-time roadside jobs, AI diagnostics, smart dispatch,
            secure payments, and location-based customer matching.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-[#FF9F0A] hover:scale-105 transition px-8 py-4 rounded-2xl text-black font-bold shadow-lg">
              Apply Now
            </button>

            <button className="border border-white/10 bg-white/[0.03] hover:bg-white/10 transition px-8 py-4 rounded-2xl">
              View Earnings Model
            </button>
          </div>
        </div>

        {/* Right Stats */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8">
          <h3 className="text-3xl font-bold mb-6">Live Partner Dashboard</h3>

          <div className="space-y-5">
            <div className="rounded-2xl bg-black/20 border border-white/5 p-5">
              <p className="text-gray-400">Average Monthly Earnings</p>
              <h4 className="text-4xl font-bold text-[#30D158]">₹48,000+</h4>
            </div>

            <div className="rounded-2xl bg-black/20 border border-white/5 p-5">
              <p className="text-gray-400">Jobs Nearby Today</p>
              <h4 className="text-4xl font-bold">27 Active Requests</h4>
            </div>

            <div className="rounded-2xl bg-black/20 border border-white/5 p-5">
              <p className="text-gray-400">AI Skill Boost</p>
              <h4 className="text-4xl font-bold">Diagnostics + Route Optimization</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-7xl mx-auto mb-10">
        <h3 className="text-4xl font-bold mb-6">Why Join Sarthi?</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            "Instant Job Matching",
            "AI Breakdown Detection",
            "Weekly Secure Payouts",
            "Nationwide Customer Reach",
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:scale-105 transition"
            >
              <h4 className="text-2xl font-bold mb-3">{item}</h4>
              <p className="text-gray-400">
                Premium mechanic tools designed for higher trust, speed, and income.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Form */}
      <section className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        <h3 className="text-4xl font-bold mb-8">Apply as a Mechanic</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Full Name"
            className="bg-black/20 border border-white/10 rounded-2xl p-4 outline-none"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="bg-black/20 border border-white/10 rounded-2xl p-4 outline-none"
          />
          <input
            type="text"
            placeholder="City / Location"
            className="bg-black/20 border border-white/10 rounded-2xl p-4 outline-none"
          />
          <input
            type="text"
            placeholder="Years of Experience"
            className="bg-black/20 border border-white/10 rounded-2xl p-4 outline-none"
          />
        </div>

        <button className="mt-8 w-full bg-[#FF9F0A] hover:scale-[1.01] transition py-4 rounded-2xl text-black font-extrabold text-xl">
          Submit Application
        </button>
      </section>
    </div>
  );
}