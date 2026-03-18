import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Enhanced Fulfillment",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-24 pb-16 section-gradient">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-gray-500 mb-10">Last updated: March 2026</p>

        <div className="prose prose-invert prose-gray max-w-none space-y-6 text-gray-300 leading-relaxed">
          <h2 className="text-xl font-semibold text-white mt-8">1. Information We Collect</h2>
          <p>
            When you visit enhancedfulfillment.com or engage with our services, we may collect
            personal information you voluntarily share, such as your name, email address, business
            name, phone number, and details about your fulfillment requirements. We also
            automatically gather certain technical data including your IP address, browser type,
            and browsing behavior through cookies and similar technologies.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Respond to inquiries and provide customized fulfillment proposals</li>
            <li>Deliver and continuously improve our logistics services</li>
            <li>Communicate with you regarding your account and service updates</li>
            <li>Analyze website usage to enhance user experience</li>
            <li>Meet legal obligations and safeguard our rights</li>
          </ul>

          <h2 className="text-xl font-semibold text-white mt-8">3. Information Sharing</h2>
          <p>
            We do not sell your personal information. We may share data with trusted third-party
            service providers who help us operate our business, including shipping carriers,
            warehouse management platforms, and communication tools. These providers are
            contractually required to protect your data and use it solely for purposes we define.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">4. Data Security</h2>
          <p>
            We employ industry-standard safeguards to protect your personal information from
            unauthorized access, disclosure, alteration, or destruction. That said, no method of
            internet transmission or electronic storage is entirely secure, and we cannot
            guarantee absolute protection.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">5. Cookies</h2>
          <p>
            Our website uses cookies and similar tracking technologies to improve your browsing
            experience and analyze traffic. You can manage cookie preferences through your browser
            settings. Disabling cookies may limit certain website features.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">6. Your Rights</h2>
          <p>
            Depending on your location, you may have the right to access, correct, delete, or
            restrict processing of your personal data. You may also have the right to data
            portability and to withdraw consent. To exercise these rights, reach out to us at
            hello@enhancedfulfillment.com.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">7. Third-Party Links</h2>
          <p>
            Our website may link to third-party sites. We are not responsible for the privacy
            practices or content of those sites. We encourage you to review the privacy policies
            of any external website you visit.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">8. Changes to This Policy</h2>
          <p>
            We may revise this Privacy Policy periodically. Material changes will be reflected on
            this page with an updated &quot;Last updated&quot; date.
          </p>

          <h2 className="text-xl font-semibold text-white mt-8">9. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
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
