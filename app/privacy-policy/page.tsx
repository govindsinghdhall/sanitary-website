import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { businessInfo } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for One Click Enterprises, Jabalpur. Learn how we collect, use and protect your personal information.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-background pt-12 pb-20">
      <div className="container-wide max-w-3xl">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
        <h1 className="mb-8 font-serif text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last updated: January 2026</p>

        <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">1. Introduction</h2>
            <p>
              One Click Enterprises (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy
              and is committed to protecting your personal data. This Privacy Policy explains
              how we collect, use and safeguard your information when you visit our website or
              contact us through our showroom in Jabalpur, Madhya Pradesh, India.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">2. Information We Collect</h2>
            <p className="mb-2">We may collect the following types of information:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>Name, phone number and WhatsApp number when you fill out our contact form.</li>
              <li>Product preferences and requirements you share with us.</li>
              <li>Messages and enquiries you send through our website or WhatsApp.</li>
              <li>Basic technical information such as browser type and pages visited.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">3. How We Use Your Information</h2>
            <p className="mb-2">We use the information we collect to:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>Respond to your enquiries and provide product information and pricing.</li>
              <li>Process your requests for quotes and product availability.</li>
              <li>Improve our website content and customer service.</li>
              <li>Communicate with you about your project requirements.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">4. Information Sharing</h2>
            <p>
              We do not sell, trade or rent your personal information to third parties. We may
              share your information with trusted service providers who assist us in operating
              our business, provided they agree to keep your information confidential.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your
              personal information against unauthorized access, alteration, disclosure or
              destruction.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">6. Cookies</h2>
            <p>
              Our website may use cookies to improve your browsing experience. You can choose
              to disable cookies through your browser settings, though some features of the
              website may not function properly without them.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">7. Your Rights</h2>
            <p>
              You have the right to request access to, correction of, or deletion of your
              personal information. To exercise these rights, please contact us using the
              details below.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">8. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <address className="not-italic mt-2">
              One Click Enterprises
              <br />
              {businessInfo.address.line1}
              <br />
              {businessInfo.address.line2}
              <br />
              {businessInfo.address.line3}
              <br />
              {businessInfo.address.line4}
              <br />
              Phone: {businessInfo.phone}
            </address>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We encourage you to review
              this page periodically to stay informed about any changes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
