import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Tag, LayoutGrid, ShieldCheck, HelpCircle, HeartHandshake } from 'lucide-react';
import { tileFinishes, faqs, whyChooseUs, businessInfo, mapsDirectionsUrl } from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { FAQSection } from '@/components/faq-section';

export const metadata: Metadata = {
  title: 'Tiles in Jabalpur | Tile Shop & Dealers - One Click Enterprises',
  description:
    'Shop quality tiles in Jabalpur at One Click Enterprises. We offer floor tiles, wall tiles, bathroom tiles, kitchen tiles, large format tiles and more. Visit our Gorakhpur showroom for wholesale tile pricing.',
  alternates: { canonical: '/tiles' },
};

const tilesFaq = [
  {
    question: 'Where can I buy tiles in Jabalpur?',
    answer:
      'You can buy tiles at One Click Enterprises, located at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur. We offer a wide selection of floor tiles, wall tiles, bathroom tiles and more.',
  },
  {
    question: 'What types of tiles are available at One Click Enterprises?',
    answer:
      'We offer floor tiles, wall tiles, bathroom tiles, kitchen tiles, large format tiles, marble finish tiles, wooden finish tiles, stone finish tiles, matt finish tiles and glossy tiles.',
  },
  {
    question: 'Does One Click Enterprises offer wholesale tile pricing in Jabalpur?',
    answer:
      'Yes, we cater to wholesale requirements for tiles. Please contact us or visit our showroom to discuss your project needs and wholesale pricing.',
  },
  {
    question: 'Where is the One Click Enterprises tile showroom located?',
    answer:
      'Our showroom is at 1405/C, Behind Sangam Book Depot, In Front of Kotak Mahindra Bank, Gorakhpur, Jabalpur, Madhya Pradesh 482001.',
  },
];

const iconMap: Record<string, React.ElementType> = { Tag, LayoutGrid, ShieldCheck, HelpCircle, MapPin, HeartHandshake };

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: businessInfo.url },
    { '@type': 'ListItem', position: 2, name: 'Tiles', item: `${businessInfo.url}/tiles` },
  ],
};

export default function TilesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/1652544/pexels-photo-1652544.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Geometric marble tile pattern"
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
              Tiles in Jabalpur
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              One Click Enterprises is your trusted tile shop in Jabalpur, offering a wide
              range of floor tiles, wall tiles, bathroom tiles and more for residential and
              commercial projects. Visit our Gorakhpur showroom to explore our collection.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-white/90">
              Get Latest Price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tiles' }]} />
      </div>

      {/* Tile Categories */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Tile Categories"
            title="Explore Our Tile Categories"
            description="From floor tiles to bathroom tiles, we have options for every space and application."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Floor Tiles', href: '/floor-tiles', desc: 'Marble, stone, wooden, matt and glossy finishes for durable floors.', image: 'https://images.pexels.com/photos/1652544/pexels-photo-1652544.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Wall Tiles', href: '/wall-tiles', desc: 'Elegant wall tiles for kitchens, bathrooms and living spaces.', image: 'https://images.pexels.com/photos/6436786/pexels-photo-6436786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Bathroom Tiles', href: '/bathroom-tiles', desc: 'Anti-slip and moisture-resistant tiles for wet environments.', image: 'https://images.pexels.com/photos/6587852/pexels-photo-6587852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Kitchen Tiles', href: '/products', desc: 'Stylish and practical tiles for kitchen walls and floors.', image: 'https://images.pexels.com/photos/7173661/pexels-photo-7173661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Large Format Tiles', href: '/products', desc: 'Seamless, expansive surfaces with minimal grout lines.', image: 'https://images.pexels.com/photos/15273824/pexels-photo-15273824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Decorative Tiles', href: '/products', desc: 'Statement tiles for feature walls and decorative accents.', image: 'https://images.pexels.com/photos/15156178/pexels-photo-15156178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
            ].map((cat) => (
              <Link key={cat.title} href={cat.href} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={cat.image} alt={cat.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{cat.title}</h3>
                  <p className="mb-2 text-sm text-white/80 line-clamp-2">{cat.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                    Get Price <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Finishes"
            title="Tile Finishes for Every Style"
            description="Choose from a variety of finishes to match your interior design vision."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tileFinishes.map((tile) => (
              <div key={tile.title} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={tile.image} alt={tile.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{tile.title}</h3>
                  <p className="text-sm text-white/80">{tile.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-background">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Applications"
            title="Tiles for Every Application"
            description="Whether it is a home renovation or a commercial project, our tiles suit a wide range of applications."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Living Rooms', image: 'https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Kitchens', image: 'https://images.pexels.com/photos/10855206/pexels-photo-10855206.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Bathrooms', image: 'https://images.pexels.com/photos/7214163/pexels-photo-7214163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Outdoor', image: 'https://images.pexels.com/photos/6956617/pexels-photo-6956617.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
            ].map((app) => (
              <div key={app.title} className="group relative overflow-hidden rounded-sm border border-border">
                <div className="relative aspect-square">
                  <Image src={app.image} alt={app.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif text-base font-bold text-white">{app.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Buy Tiles from One Click Enterprises?"
            description="We provide quality tiles, competitive pricing and helpful guidance for every project in Jabalpur."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((benefit) => {
              const Icon = iconMap[benefit.icon] || Tag;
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

      {/* Showroom */}
      <section className="bg-background">
        <div className="container-wide section-py text-center">
          <SectionHeading
            eyebrow="Showroom"
            title="Visit Our Tile Showroom in Jabalpur"
            description="Explore our tile collection in person at our Gorakhpur showroom."
          />
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </section>

      <FAQSection items={tilesFaq} title="Tiles in Jabalpur — FAQs" />
      <CTASection />
    </>
  );
}
