const stats = [
  { value: "99.9%", label: "Pick Accuracy" },
  { value: "<24hr", label: "Order Turnaround" },
  { value: "40+", label: "Carrier Options" },
  { value: "24/7", label: "Live Monitoring" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 section-gradient overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-transparent to-teal-950/15 animate-gradient-slow" />
      <div className="gradient-orb w-80 h-80 bg-emerald-500/8 top-10 left-0 animate-float" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Full-width narrative */}
        <div className="max-w-3xl">
          <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">About Us</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">
            Built Around <span className="gradient-text">Your Success</span>
          </h2>
          <p className="mt-6 text-gray-400 text-lg leading-relaxed">
            Enhanced Fulfillment exists to remove the operational burden from
            online sellers. We started because too many growing brands were
            being held back by clunky logistics — missed shipments, inventory
            errors, and rising costs that ate into margins.
          </p>
          <p className="mt-4 text-gray-400 text-lg leading-relaxed">
            Our team brings years of supply-chain and e-commerce operations
            experience together with modern technology to deliver a fulfillment
            service that actually works. Whether you process a few hundred
            orders per week or tens of thousands, our infrastructure adapts
            to your pace.
          </p>
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25"
            >
              Start a Conversation
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Stats bar — horizontal strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-gray-800">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-900/60 p-8 text-center transition-all hover:bg-gray-900/80"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
              <div className="mt-2 text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
