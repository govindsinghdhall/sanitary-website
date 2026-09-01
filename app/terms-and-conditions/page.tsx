import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { businessInfo } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions for One Click Enterprises, Jabalpur. Please read these terms before using our website or purchasing our products.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsPage() {
  return (
    <section className="bg-background pt-12 pb-20">
      <div className="container-wide max-w-3xl">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]} />
        <h1 className="mb-8 font-serif text-3xl font-bold sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last updated: January 2026</p>

        <div className="space-y-6 text-muted-foreground">
          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the One Click Enterprises website, you accept and agree to
              be bound by these Terms and Conditions. If you do not agree with any part of these
              terms, please do not use our website.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">2. Products and Services</h2>
            <p>
              One Click Enterprises offers tiles, sanitaryware, granite, tile adhesives, metal
              doors and home finishing products at our showroom in Jabalpur, Madhya Pradesh.
              Product availability, designs and finishes may vary. Please contact us to confirm
              current availability before placing an order.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">3. Pricing</h2>
            <p>
              All product pricing is provided on enquiry and may vary based on product type,
              quantity and project requirements. For the most accurate and current pricing,
              please contact us directly or visit our showroom.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">4. Orders and Enquiries</h2>
            <p>
              Submission of an enquiry or request for quote through our website does not
              constitute a confirmed order. Orders are confirmed only upon direct communication
              with our team and mutual agreement on product, quantity and pricing.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">5. Product Information</h2>
            <p>
              We strive to display product information accurately on our website. However,
              actual products may vary in colour, texture and finish from what appears on your
              screen due to display settings and natural variations in materials. We recommend
              visiting our showroom to view products in person before making a purchase decision.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">6. Intellectual Property</h2>
            <p>
              All content on this website, including text, images, graphics and logos, is the
              property of One Click Enterprises or its content providers and is protected by
              applicable intellectual property laws. You may not reproduce, distribute or use
              any content without our prior written consent.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">7. Limitation of Liability</h2>
            <p>
              One Click Enterprises shall not be liable for any direct, indirect, incidental or
              consequential damages arising from the use of our website or products. Our
              liability is limited to the value of the products purchased.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">8. External Links</h2>
            <p>
              Our website may contain links to third-party websites such as Google Maps. We are
              not responsible for the content or practices of these external sites.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">9. Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the
              laws of India. Any disputes shall be subject to the jurisdiction of the courts in
              Jabalpur, Madhya Pradesh.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">10. Contact Us</h2>
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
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
            <h2 className="mb-2 font-serif text-xl font-bold text-foreground">11. Changes to Terms</h2>
            <p>
              We reserve the right to update or modify these Terms and Conditions at any time.
              Changes will be posted on this page with an updated revision date.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
