import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { businessInfo, whyChooseUs, telUrl, mapsDirectionsUrl } from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { Tag, LayoutGrid, ShieldCheck, HelpCircle, HeartHandshake } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | One Click Enterprises, Jabalpur',
  description:
    'Learn about One Click Enterprises, a tiles and sanitaryware showroom in Gorakhpur, Jabalpur offering floor tiles, wall tiles, bathroom tiles, sanitaryware, granite and home finishing products for residential and commercial projects.',
  alternates: { canonical: '/about' },
};

const iconMap: Record<string, React.ElementType> = { Tag, LayoutGrid, ShieldCheck, HelpCircle, MapPin, HeartHandshake };

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/7505568/pexels-photo-7505568.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Customer browsing tile samples at One Click Enterprises"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
        </div>
        <div className="container-wide relative z-10">
          <div className="max-w-2xl">
            <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">
              About One Click Enterprises
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              A trusted tiles and sanitaryware showroom in Jabalpur, serving homeowners,
              contractors and businesses with quality products and helpful service.
            </p>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      </div>

      {/* Story */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-sm border border-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.pexels.com/photos/4249687/pexels-photo-4249687.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Tile and material samples on display"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="Your Local Destination for Quality Tiles & Home Finishing"
                align="left"
              />
              <p className="mb-4 text-base leading-relaxed text-muted-foreground">
                One Click Enterprises is a tiles and sanitaryware showroom located in
                Gorakhpur, Jabalpur, Madhya Pradesh. We serve homeowners, contractors,
                architects and businesses across the region with a comprehensive range of
                quality products.
              </p>
              <p className="mb-4 text-base leading-relaxed text-muted-foreground">
                Our product range includes floor tiles, wall tiles, bathroom tiles, kitchen
                tiles, large format tiles, marble finish tiles, wooden finish tiles, stone
                finish tiles, matt finish tiles, glossy tiles, sanitaryware, granite, tile
                adhesives, metal doors and home finishing products.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Whether you are working on a residential renovation, a commercial project or
                a wholesale requirement, our team is here to provide helpful guidance and
                competitive pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="What We Offer"
            title="Products & Services"
            description="A comprehensive range of tiles, sanitaryware, granite and home finishing products under one roof."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Floor Tiles',
              'Wall Tiles',
              'Bathroom Tiles',
              'Kitchen Tiles',
              'Large Format Tiles',
              'Marble Finish Tiles',
              'Wooden Finish Tiles',
              'Stone Finish Tiles',
              'Matt & Glossy Tiles',
              'Sanitaryware',
              'Granite',
              'Tile Adhesives & Metal Doors',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-sm border border-border bg-card p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-foreground" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-background">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Our Commitment to You"
            description="We are dedicated to providing quality products, helpful guidance and competitive pricing for every customer."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((benefit) => {
              const Icon = iconMap[benefit.icon] || CheckCircle2;
              return (
                <div key={benefit.title} className="rounded-sm border border-border bg-card p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-serif text-lg font-bold">{benefit.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Our Location"
                title="Find Us in Jabalpur"
                align="left"
              />
              <address className="mb-6 not-italic text-base leading-relaxed text-muted-foreground">
                {businessInfo.address.line1}
                <br />
                {businessInfo.address.line2}
                <br />
                {businessInfo.address.line3}
                <br />
                {businessInfo.address.line4}
              </address>
              <div className="flex flex-wrap gap-3">
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MapPin className="h-4 w-4" />
                  Get Directions
                </a>
                <a href={telUrl} className="btn-outline">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </div>
            </div>
            <div className="overflow-hidden rounded-sm border border-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Showroom interior with modern furniture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
