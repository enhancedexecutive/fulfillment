const steps = [
  {
    number: "01",
    title: "Connect Your Store",
    description: "Link your e-commerce platform in minutes. We support all major carts and marketplaces.",
  },
  {
    number: "02",
    title: "Send Us Inventory",
    description: "Ship your products to our warehouse. We receive, inspect, and catalog everything.",
  },
  {
    number: "03",
    title: "We Fulfill Orders",
    description: "As orders come in, we pick, pack, and ship same-day with the best carrier for each package.",
  },
  {
    number: "04",
    title: "You Grow",
    description: "Focus on marketing, product, and customers while we handle the operational heavy lifting.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 section-gradient">
      <div className="gradient-orb w-80 h-80 bg-teal-500/8 top-0 right-0 animate-pulse-glow" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">How It Works</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">
            Four Steps to <span className="gradient-text">Effortless</span> Fulfillment
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-0">
          {steps.map((step, i) => (
            <div key={step.number} className="relative group">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+32px)] right-0 h-px bg-gradient-to-r from-emerald-500/30 to-gray-800" />
              )}

              <div className="text-center px-6 py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-emerald-500/30 bg-emerald-500/10 mb-5 transition-all group-hover:border-emerald-400 group-hover:bg-emerald-500/20">
                  <span className="text-lg font-bold text-emerald-400">{step.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
