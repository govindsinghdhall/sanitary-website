import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  MapPin,
  Star,
  ShieldCheck,
  Tag,
  LayoutGrid,
  HelpCircle,
  HeartHandshake,
  CheckCircle2,
  Phone,
  Navigation,
} from 'lucide-react';
import {
  businessInfo,
  productCategories,
  tileFinishes,
  spaceInspirations,
  whyChooseUs,
  trustIndicators,
  faqs,
  galleryImages,
  whatsappUrl,
  telUrl,
  mapsDirectionsUrl,
} from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { CategoryCard } from '@/components/category-card';
import { CTASection } from '@/components/cta-section';
import { FAQSection } from '@/components/faq-section';
import { WhatsAppButton } from '@/components/whatsapp-button';

const iconMap: Record<string, React.ElementType> = {
  Tag,
  LayoutGrid,
  ShieldCheck,
  HelpCircle,
  MapPin,
  HeartHandshake,
};

const heroImage =
  'https://images.pexels.com/photos/7195883/pexels-photo-7195883.jpeg?auto=compress&cs=tinysrgb&w=1600';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  const previewImages = galleryImages.slice(0, 6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Modern luxury bathroom with marble tiles and freestanding bathtub"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        </div>
        <div className="container-wide relative z-10 py-20">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5" />
              Gorakhpur, Jabalpur, Madhya Pradesh
            </div>
            <h1 className="mb-5 font-serif text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Premium Tiles &amp; Sanitaryware at the Right Price
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Discover a wide range of tiles, sanitaryware, granite and home finishing
              products at One Click Enterprises, Jabalpur. Quality products, attractive
              designs and competitive prices for homes, offices and commercial spaces.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary bg-white text-primary hover:bg-white/90">
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-outline border-white/30 text-white hover:border-white hover:bg-white/10">
                Get Best Price
              </Link>
              <WhatsAppButton label="WhatsApp Us" variant="outline" className="border-white/30 text-white hover:border-white hover:bg-white/10" />
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {trustIndicators.map((indicator) => (
                <div key={indicator} className="flex items-center gap-1.5 text-sm text-white/70">
                  <CheckCircle2 className="h-4 w-4 text-white/50" />
                  {indicator}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-background">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Our Product Range"
            title="Explore Our Product Range"
            description="From floor tiles to granite and everything in between — find quality products for every space at our Jabalpur showroom."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                title={cat.title}
                description={cat.shortDesc}
                image={cat.image}
                href={cat.slug === 'tile-adhesives' || cat.slug === 'metal-doors' ? '/products' : `/${cat.slug}`}
                alt={cat.title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TILE COLLECTION */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Tile Collection"
            title="Tiles for Every Space"
            description="Explore our wide range of tile finishes and applications — each designed to bring character and quality to your interiors."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tileFinishes.map((tile) => (
              <div key={tile.title} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={tile.image}
                    alt={tile.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{tile.title}</h3>
                  <p className="mb-3 text-sm text-white/80">{tile.description}</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:text-white/80"
                  >
                    Get Latest Price
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-background">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Customers Choose One Click Enterprises"
            description="We are committed to providing quality products, helpful guidance and competitive pricing for every project."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((benefit) => {
              const Icon = iconMap[benefit.icon] || Star;
              return (
                <div
                  key={benefit.title}
                  className="rounded-sm border border-border bg-card p-6 transition-shadow hover:shadow-md"
                >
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

      {/* SPACE INSPIRATION */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Space Inspiration"
            title="Find Inspiration for Every Space"
            description="Browse by room type to discover how the right tiles and finishes can transform your home or commercial space."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {spaceInspirations.map((space) => (
              <div key={space.title} className="group relative overflow-hidden rounded-sm border border-border">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={space.image}
                    alt={space.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif text-base font-bold text-white sm:text-lg">{space.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWROOM CTA */}
      <section className="bg-background">
        <div className="container-wide section-py">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Visit Us"
                title="Visit Our Jabalpur Showroom"
                description="Come explore our full range of tiles, sanitaryware and granite in person. Our team is ready to help you find the right products for your project."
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
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
                <a href={telUrl} className="btn-outline">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <WhatsAppButton label="WhatsApp" />
              </div>
            </div>
            <div className="relative overflow-hidden rounded-sm border border-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.pexels.com/photos/4249687/pexels-photo-4249687.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Tile samples on display at a showroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm bg-background/95 px-4 py-3 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-background"
                >
                  <MapPin className="h-4 w-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Gallery"
            title="A Glimpse of Our Collection"
            description="Browse a selection of tiles, bathrooms, granite and interior applications from our showroom."
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {previewImages.map((image, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-sm border border-border ${
                  index === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''
                }`}
              >
                <div className={`relative ${index === 0 ? 'aspect-square md:aspect-[4/3]' : 'aspect-square'}`}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/gallery" className="btn-outline">
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="bg-background">
        <div className="container-wide section-py">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-accent text-accent" />
              ))}
            </div>
            <h2 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
              Trusted by Customers in Jabalpur
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground">
              We value every customer who walks through our doors. Your trust drives us
              to maintain quality products and helpful service for every project.
            </p>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View Google Reviews
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-sm border border-border">
              <div className="relative aspect-[4/3]">
                <Image
                  src="https://images.pexels.com/photos/7505568/pexels-photo-7505568.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Customer browsing tile samples at One Click Enterprises showroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="About Us"
                title="Your Trusted Partner for Tiles &amp; Home Finishing"
                description="One Click Enterprises is a tiles and sanitaryware showroom located in Gorakhpur, Jabalpur, serving homeowners, contractors and businesses across the region."
                align="left"
              />
              <p className="mb-4 text-base leading-relaxed text-muted-foreground">
                We offer a comprehensive selection of floor tiles, wall tiles, bathroom
                tiles, sanitaryware, granite, tile adhesives and home finishing products.
                Whether you are working on a residential renovation, a commercial project
                or a wholesale requirement, our team is here to help.
              </p>
              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                Visit our showroom to explore products in person, or reach out to us by
                phone or WhatsApp for pricing and availability.
              </p>
              <Link href="/about" className="btn-outline">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection items={faqs} />

      {/* FINAL CTA */}
      <CTASection />
    </>
  );
}
