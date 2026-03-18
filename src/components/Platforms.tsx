const platforms = [
  { name: "BigCommerce" },
  { name: "WooCommerce" },
  { name: "Amazon" },
  { name: "ShipStation" },
  { name: "UPS" },
  { name: "FedEx" },
  { name: "USPS" },
  { name: "DHL" },
];

export default function Platforms() {
  return (
    <section id="platforms" className="relative py-16 section-gradient-alt overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-8">
          Trusted Platforms & Carriers
        </p>

        {/* Horizontal logo strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="text-gray-500 text-lg font-semibold tracking-wide transition-colors hover:text-emerald-400"
            >
              {p.name}
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          We connect directly to the tools your business already relies on.
        </p>
      </div>
    </section>
  );
}
