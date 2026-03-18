import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Enhanced Fulfillment",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-24 pb-16 section-gradient">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-gray-500 mb-10">Last updated: March 2026</p>

        <div className="prose prose-invert prose-gray max-w-none space-y-6 text-gray-300 leading-relaxed">
          <h2 className="text-xl font-semibold text-white mt-8">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the website at enhancedfulfillment.com and any services
            provided by Enhanced Fulfillment (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot;
            or &quot;our&quot;), you agree to be bound by these Terms of Service. If you do not
            agree with any part of these terms, you must discontinue use of our website and services.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">2. Services</h2>
          <p>
            Enhanced Fulfillment provides e-commerce logistics and order fulfillment services,
            including but not limited to warehousing, pick-and-pack, shipping, returns management,
            and related supply-chain solutions. Specific service terms, pricing, and performance
            expectations will be detailed in individual service agreements between the Company
            and its clients.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">3. Use of Website</h2>
          <p>You agree to use our website only for lawful purposes and in a manner that does not:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe upon the rights of others</li>
            <li>Interfere with or disrupt the website or its servers</li>
            <li>Attempt to gain unauthorized access to any portion of the website</li>
            <li>Transmit malicious code or harmful content</li>
          </ul>

          <h2 className="text-xl font-semibold text-white mt-8">4. Intellectual Property</h2>
          <p>
            All content on this website, including text, graphics, logos, images, and software,
            is the property of Enhanced Fulfillment or its content suppliers and is protected
            by intellectual property laws. You may not reproduce, distribute, modify, or create
            derivative works from any content without our prior written consent.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">5. Disclaimer of Warranties</h2>
          <p>
            Our website and services are provided on an &quot;as is&quot; and &quot;as available&quot;
            basis without warranties of any kind, express or implied. We do not warrant that
            the website will be uninterrupted, error-free, or free of harmful components.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">6. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Enhanced Fulfillment shall not be liable
            for any indirect, incidental, special, consequential, or punitive damages arising
            out of or relating to your use of the website or our services. Our total liability
            shall not exceed the amount paid by you, if any, for accessing our website.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">7. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless Enhanced Fulfillment, its officers,
            directors, employees, and agents from and against any claims, damages, losses,
            liabilities, and expenses arising out of your use of the website or violation of
            these Terms.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">8. Governing Law</h2>
          <p>
            These Terms of Service shall be governed by and construed in accordance with the
            laws of the United States, without regard to conflict of law principles. Any disputes
            arising under these terms shall be subject to the exclusive jurisdiction of the
            courts in the applicable jurisdiction.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">9. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms of Service at any time. Changes take
            effect immediately upon posting. Your continued use of the website after changes are
            posted constitutes acceptance of the modified terms.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">10. Contact Us</h2>
          <p>
            If you have questions about these Terms of Service, please contact us at:
          </p>
          <p>
            <strong className="text-white">Enhanced Fulfillment</strong><br />
            Email: hello@enhancedfulfillment.com<br />
            Website: enhancedfulfillment.com
          </p>
        </div>
      </div>
    </div>
  );
}
