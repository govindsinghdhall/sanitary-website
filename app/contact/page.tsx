import type { Metadata } from 'next';
import { MapPin, Phone, MessageCircle, Navigation, Clock } from 'lucide-react';
import { businessInfo, whatsappUrl, telUrl, mapsDirectionsUrl } from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ContactForm } from '@/components/contact-form';
import { WhatsAppButton } from '@/components/whatsapp-button';

export const metadata: Metadata = {
  title: 'Contact Us | Get Best Price on Tiles & Sanitaryware',
  description:
    'Contact One Click Enterprises in Jabalpur for tiles, sanitaryware, granite and home finishing products. Call +91 93033 03909, WhatsApp us, or visit our Gorakhpur showroom.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-secondary/50 pt-12 pb-8">
        <div className="container-wide">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <SectionHeading
            eyebrow="Contact Us"
            title="Get in Touch"
            description="Have a question about our products or pricing? Reach out to us by phone, WhatsApp, or fill out the form below. We are here to help with your tiles, sanitaryware and granite needs."
          />
        </div>
      </section>

      <section className="bg-background pb-16">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Contact info */}
            <div>
              <h2 className="mb-6 font-serif text-2xl font-bold">One Click Enterprises</h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium">Showroom Address</h3>
                    <address className="not-italic text-sm leading-relaxed text-muted-foreground">
                      {businessInfo.address.line1}
                      <br />
                      {businessInfo.address.line2}
                      <br />
                      {businessInfo.address.line3}
                      <br />
                      {businessInfo.address.line4}
                    </address>
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Get Directions
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium">Phone</h3>
                    <a href={telUrl} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#25D366] text-white">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium">WhatsApp</h3>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Hours note */}
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium">Visit Our Showroom</h3>
                    <p className="text-sm text-muted-foreground">
                      We recommend calling ahead to confirm current showroom hours and
                      product availability before visiting.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={telUrl} className="btn-primary">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <WhatsAppButton label="WhatsApp Us" />
              </div>

              {/* Map placeholder */}
              <div className="mt-8 overflow-hidden rounded-sm border border-border">
                <div className="relative aspect-[16/10] bg-secondary">
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <MapPin className="h-10 w-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {businessInfo.address.full}
                    </p>
                    <a
                      href={mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      <Navigation className="h-4 w-4" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="rounded-sm border border-border bg-card p-6 lg:p-8">
              <h2 className="mb-2 font-serif text-2xl font-bold">Request a Quote</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Fill out the form below and we will get back to you with pricing and
                product information.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
