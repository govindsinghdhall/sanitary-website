import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { mapsDirectionsUrl } from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';
import { FAQSection } from '@/components/faq-section';

export const metadata: Metadata = {
  title: 'Bathroom Tiles in Jabalpur | Bathroom Tile Dealers - One Click Enterprises',
  description:
    'Buy quality bathroom tiles in Jabalpur at One Click Enterprises. We offer anti-slip, matt finish, glossy finish, wall tiles and floor tiles for modern bathrooms. Visit our Gorakhpur showroom.',
  alternates: { canonical: '/bathroom-tiles' },
};

const bathroomOptions = [
  { title: 'Anti-Slip Floor Tiles', desc: 'Safety-focused floor tiles with textured surfaces for wet bathroom environments.', image: 'https://images.pexels.com/photos/6587852/pexels-photo-6587852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Matt Finish Tiles', desc: 'Subtle, non-reflective tiles for a calm, modern bathroom aesthetic.', image: 'https://images.pexels.com/photos/8082195/pexels-photo-8082195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Glossy Finish Tiles', desc: 'Reflective tiles that brighten and visually expand bathroom spaces.', image: 'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Bathroom Wall Tiles', desc: 'Moisture-resistant wall tiles that define your bathroom style.', image: 'https://images.pexels.com/photos/6908568/pexels-photo-6908568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const faqs = [
  {
    question: 'Where can I buy bathroom tiles in Jabalpur?',
    answer: 'You can buy bathroom tiles at One Click Enterprises, located at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur. We offer anti-slip, matt and glossy bathroom tiles for walls and floors.',
  },
  {
    question: 'What bathroom tile options are available?',
    answer: 'We offer anti-slip floor tiles, matt finish tiles, glossy finish tiles, bathroom wall tiles and bathroom floor tiles suitable for modern bathroom applications.',
  },
  {
    question: 'Do you offer wholesale bathroom tile pricing?',
    answer: 'Yes, we cater to wholesale bathroom tile requirements. Please contact us or visit our showroom to discuss your project needs and wholesale pricing.',
  },
];

export default function BathroomTilesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/7214163/pexels-photo-7214163.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Modern bathroom with marble tiles"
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
              Bathroom Tiles in Jabalpur
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              Create a beautiful and functional bathroom with quality tiles from One Click
              Enterprises. We offer anti-slip, matt and glossy options for walls and floors,
              designed for modern bathroom environments.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-white/90">
              Get Latest Price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Bathroom Tiles' }]} />
      </div>

      {/* Options */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Bathroom Tile Options"
            title="Bathroom Tiles for Every Style"
            description="From anti-slip safety tiles to elegant marble finishes, find the right tiles for your bathroom."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {bathroomOptions.map((opt) => (
              <div key={opt.title} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={opt.image} alt={opt.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{opt.title}</h3>
                  <p className="text-sm text-white/80">{opt.desc}</p>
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
            title="Modern Bathroom Applications"
            description="See how our bathroom tiles can transform different bathroom styles."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Marble Bathrooms', image: 'https://images.pexels.com/photos/7195883/pexels-photo-7195883.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Minimalist Bathrooms', image: 'https://images.pexels.com/photos/8082195/pexels-photo-8082195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Contemporary Bathrooms', image: 'https://images.pexels.com/photos/8089164/pexels-photo-8089164.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
            ].map((app) => (
              <div key={app.title} className="group relative overflow-hidden rounded-sm border border-border">
                <div className="relative aspect-[4/3]">
                  <Image src={app.image} alt={app.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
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
            title="Explore Bathroom Tiles at Our Showroom"
            description="Visit us in Gorakhpur, Jabalpur to see bathroom tile samples in person."
          />
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </section>

      <FAQSection items={faqs} title="Bathroom Tiles in Jabalpur — FAQs" />
      <CTASection />
    </>
  );
}
