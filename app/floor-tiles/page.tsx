import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { businessInfo, mapsDirectionsUrl } from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { FAQSection } from '@/components/faq-section';

export const metadata: Metadata = {
  title: 'Floor Tiles in Jabalpur | Floor Tile Dealers - One Click Enterprises',
  description:
    'Buy quality floor tiles in Jabalpur at One Click Enterprises. We offer marble finish, stone finish, wooden finish, matt finish, glossy finish and large format floor tiles. Wholesale floor tile pricing available.',
  alternates: { canonical: '/floor-tiles' },
};

const floorTileFinishes = [
  { title: 'Marble Finish', desc: 'Elegant marble-look floor tiles with natural veining patterns.', image: 'https://images.pexels.com/photos/4705853/pexels-photo-4705853.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Stone Finish', desc: 'Rugged, natural stone textures for a grounded aesthetic.', image: 'https://images.pexels.com/photos/194096/pexels-photo-194096.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Wooden Finish', desc: 'Warm wood-look tiles with the durability of ceramic.', image: 'https://images.pexels.com/photos/368754/pexels-photo-368754.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Matt Finish', desc: 'Subtle, non-reflective surfaces for a modern look.', image: 'https://images.pexels.com/photos/10410101/pexels-photo-10410101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Glossy Finish', desc: 'Bright, reflective surfaces that enhance natural light.', image: 'https://images.pexels.com/photos/15156178/pexels-photo-15156178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Large Format', desc: 'Seamless, expansive floor surfaces with minimal grout lines.', image: 'https://images.pexels.com/photos/15273824/pexels-photo-15273824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const faqs = [
  {
    question: 'Where can I buy floor tiles in Jabalpur?',
    answer: 'You can buy floor tiles at One Click Enterprises, located at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur. We offer a wide range of finishes including marble, stone, wooden, matt and glossy.',
  },
  {
    question: 'Do you offer wholesale floor tile pricing in Jabalpur?',
    answer: 'Yes, we cater to wholesale floor tile requirements. Please contact us or visit our showroom to discuss your project needs and wholesale pricing.',
  },
  {
    question: 'What floor tile finishes are available at One Click Enterprises?',
    answer: 'We offer marble finish, stone finish, wooden finish, matt finish, glossy finish and large format floor tiles at our Jabalpur showroom.',
  },
];

export default function FloorTilesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Contemporary living room with tile flooring"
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
              Floor Tiles in Jabalpur
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              Discover a wide range of floor tiles at One Click Enterprises — from marble
              finishes to large format tiles, designed for durability and style in homes,
              offices and commercial spaces across Jabalpur.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-white/90">
              Get Latest Price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Floor Tiles' }]} />
      </div>

      {/* Finishes */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Floor Tile Finishes"
            title="Floor Tile Finishes for Every Style"
            description="Choose from a variety of finishes to match your interior design and functional needs."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {floorTileFinishes.map((finish) => (
              <div key={finish.title} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={finish.image} alt={finish.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{finish.title}</h3>
                  <p className="text-sm text-white/80">{finish.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Applications"
            title="Where to Use Floor Tiles"
            description="Our floor tiles are suitable for a wide range of residential and commercial applications."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Living Rooms', image: 'https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Kitchens', image: 'https://images.pexels.com/photos/3990599/pexels-photo-3990599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Bathrooms', image: 'https://images.pexels.com/photos/6587852/pexels-photo-6587852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Commercial', image: 'https://images.pexels.com/photos/6794970/pexels-photo-6794970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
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

      {/* Showroom */}
      <section className="bg-background">
        <div className="container-wide section-py text-center">
          <SectionHeading
            eyebrow="Showroom"
            title="Explore Floor Tiles at Our Jabalpur Showroom"
            description="Visit us in Gorakhpur to see floor tile samples in person and discuss your project requirements."
          />
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </section>

      <FAQSection items={faqs} title="Floor Tiles in Jabalpur — FAQs" />
      <CTASection />
    </>
  );
}
