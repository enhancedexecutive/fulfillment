const services = [
  {
    title: "Pick, Pack & Ship",
    description:
      "Every order is handled with care — picked accurately, packed securely, and shipped on time to keep your customers coming back.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    title: "Warehouse Storage",
    description:
      "Secure, climate-monitored facilities with real-time inventory visibility so you always know exactly what you have and where it is.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 20h20M4 20V9l8-5 8 5v11M9 20v-5h6v5" />
      </svg>
    ),
  },
  {
    title: "Carrier Optimization",
    description:
      "We compare rates across multiple carriers in real time to find the fastest, most affordable route for every package you send.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12l2 5-2 5H8l-2-5 2-5zM3 12h5" />
      </svg>
    ),
  },
  {
    title: "Returns & Exchanges",
    description:
      "A smooth returns workflow that gets products inspected, restocked, or exchanged quickly — minimizing lost revenue and keeping buyers happy.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 15v-1a4 4 0 00-4-4H5m0 0l3 3m-3-3l3-3m9 14V9a2 2 0 00-2-2H9" />
      </svg>
    ),
  },
  {
    title: "Branded Packaging",
    description:
      "Custom inserts, branded boxes, and thoughtful presentation that turns every delivery into a memorable unboxing moment.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
  },
  {
    title: "Performance Insights",
    description:
      "Clear dashboards tracking order volume, shipping speed, cost per shipment, and delivery success so you can make smarter decisions.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 section-gradient-alt">
      <div className="gradient-orb w-72 h-72 bg-emerald-500/8 -top-36 left-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Featured service — large left card */}
          <div className="lg:w-1/2">
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Our Services</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white mb-8">
              Everything You Need to <span className="gradient-text">Ship Smarter</span>
            </h2>

            <div className="group rounded-2xl border border-gray-800 bg-gray-900/40 p-10 transition-all hover:border-emerald-500/30 hover:bg-gray-900/70 hover:shadow-xl hover:shadow-emerald-500/5 h-auto lg:h-[calc(100%-140px)]">
              <div className="mb-5 inline-flex items-center justify-center rounded-xl bg-emerald-500/10 p-4 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                {services[0].icon}
              </div>
              <h3 className="mb-3 text-2xl font-semibold text-white">{services[0].title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">{services[0].description}</p>
              <p className="mt-4 text-gray-500 leading-relaxed">
                From the moment inventory arrives at our warehouse to the second it
                lands on your customer&apos;s doorstep — speed, precision, and care at every step.
              </p>
            </div>
          </div>

          {/* Smaller cards — right column */}
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:pt-[140px]">
            {services.slice(1).map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-800 bg-gray-900/40 p-6 transition-all hover:border-emerald-500/30 hover:bg-gray-900/70 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-emerald-500/10 p-3 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                  {service.icon}
                </div>
                <h3 className="mb-1.5 text-lg font-semibold text-white">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
