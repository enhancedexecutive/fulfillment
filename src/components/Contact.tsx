export default function Contact() {
  return (
    <section id="contact" className="relative py-24 section-gradient-alt">
      <div className="gradient-orb w-96 h-96 bg-emerald-500/8 top-0 right-0 animate-pulse-glow" />
      <div className="gradient-orb w-64 h-64 bg-teal-500/8 bottom-0 left-10 animate-float" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Get Started</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">
            Let&apos;s <span className="gradient-text">Talk Logistics</span>
          </h2>
          <p className="mt-6 text-gray-400 text-lg leading-relaxed">
            Reach out for a personalized quote based on your product mix, order
            volume, and shipping destinations. We&apos;ll walk you through how
            Enhanced Fulfillment can streamline your operations and cut costs.
          </p>

          <div className="mt-10">
            <a
              href="mailto:hello@enhancedfulfillment.com"
              className="inline-flex items-center gap-3 rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-emerald-500 hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              hello@enhancedfulfillment.com
            </a>
          </div>

          <p className="mt-6 text-gray-600 text-sm">
            Most inquiries receive a response within one business day.
          </p>
        </div>
      </div>
    </section>
  );
}
