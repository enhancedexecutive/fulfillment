const highlights = [
  { value: "99.9%", label: "Accuracy" },
  { value: "<24hr", label: "Turnaround" },
  { value: "40+", label: "Carriers" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-emerald-950 to-gray-900 animate-gradient" />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,.3) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating gradient orbs */}
      <div className="gradient-orb w-96 h-96 bg-emerald-500/15 top-10 right-1/4 animate-float" />
      <div className="gradient-orb w-64 h-64 bg-teal-500/10 bottom-32 left-1/3 animate-pulse-glow" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full py-32">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Left content — takes 3 cols */}
          <div className="lg:col-span-3 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 mb-8">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-300">Warehousing &middot; Processing &middot; Shipping</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.05]">
              Fulfillment That
              <br />
              <span className="gradient-text">Elevates</span> Your Brand
            </h1>

            <p className="max-w-xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
              Stop worrying about logistics. Enhanced Fulfillment handles
              warehousing, picking, packing, and delivery so you can pour your
              energy into building something customers love.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href="#contact"
                className="rounded-full bg-emerald-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5"
              >
                Get a Custom Quote
              </a>
              <a
                href="#how-it-works"
                className="rounded-full border border-gray-600 px-8 py-3.5 text-sm font-semibold text-gray-300 transition-all hover:border-emerald-500/50 hover:text-emerald-400"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Right — stats column, takes 2 cols */}
          <div className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="space-y-5">
              {highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gray-800 bg-gray-900/50 backdrop-blur-sm p-7 transition-all hover:border-emerald-500/20"
                >
                  <div className="text-4xl md:text-5xl font-bold gradient-text">{stat.value}</div>
                  <div className="mt-1 text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0c0f0a] to-transparent" />
    </section>
  );
}
