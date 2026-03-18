import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#070a06]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-lg font-bold text-white">
                Enhanced <span className="text-emerald-400">Fulfillment</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Reliable warehousing, order processing, and shipping for online brands that demand more from their logistics partner.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors">Services</a></li>
              <li><a href="#how-it-works" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors">How It Works</a></li>
              <li><a href="#about" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors">About</a></li>
              <li><a href="#contact" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy-policy" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} Enhanced Fulfillment. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-gray-600">
            <span className="text-xs">enhancedfulfillment.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
