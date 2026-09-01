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
  title: 'Wall Tiles in Jabalpur | Wall Tile Dealers - One Click Enterprises',
  description:
    'Buy quality wall tiles in Jabalpur at One Click Enterprises. We offer kitchen wall tiles, bathroom wall tiles and living space wall tiles in matt, glossy and textured finishes. Visit our Gorakhpur showroom.',
  alternates: { canonical: '/wall-tiles' },
};

const wallTileApps = [
  { title: 'Kitchen Walls', desc: 'Practical and stylish wall tiles for kitchen backsplashes and accent walls.', image: 'https://images.pexels.com/photos/7173661/pexels-photo-7173661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Bathroom Walls', desc: 'Moisture-resistant wall tiles that elevate your bathroom design.', image: 'https://images.pexels.com/photos/6587852/pexels-photo-6587852.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Living Space Walls', desc: 'Feature wall tiles that add character to your living areas.', image: 'https://images.pexels.com/photos/6436786/pexels-photo-6436786.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Accent Walls', desc: 'Decorative wall tiles for statement interiors.', image: 'https://images.pexels.com/photos/15156178/pexels-photo-15156178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const faqs = [
  {
    question: 'Where can I buy wall tiles in Jabalpur?',
    answer: 'You can buy wall tiles at One Click Enterprises, located at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur. We offer wall tiles for kitchens, bathrooms and living spaces.',
  },
  {
    question: 'What wall tile finishes are available?',
    answer: 'We offer wall tiles in matt finish, glossy finish and textured finishes suitable for kitchen, bathroom and living space applications.',
  },
  {
    question: 'Do you offer wholesale wall tile pricing in Jabalpur?',
    answer: 'Yes, we cater to wholesale wall tile requirements. Please contact us or visit our showroom to discuss your project needs and wholesale pricing.',
  },
];

export default function WallTilesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/6436786/pexels-photo-6436786.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Kitchen with ornamental wall tiles"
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
              Wall Tiles in Jabalpur
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              Transform your walls with premium wall tiles from One Click Enterprises.
              From kitchen backsplashes to bathroom feature walls, we have tiles to suit
              every space and style in Jabalpur.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-white/90">
              Get Latest Price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: 'Wall Tiles' }]} />
      </div>

      {/* Applications */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Applications"
            title="Wall Tiles for Every Space"
            description="From kitchens to bathrooms and living areas, our wall tiles add style and functionality."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {wallTileApps.map((app) => (
              <div key={app.title} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={app.image} alt={app.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{app.title}</h3>
                  <p className="text-sm text-white/80">{app.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Finishes"
            title="Wall Tile Finishes"
            description="Choose the finish that best complements your interior style."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Matt Finish', image: 'https://images.pexels.com/photos/10410101/pexels-photo-10410101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Glossy Finish', image: 'https://images.pexels.com/photos/15156178/pexels-photo-15156178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Textured Finish', image: 'https://images.pexels.com/photos/194096/pexels-photo-194096.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
            ].map((finish) => (
              <div key={finish.title} className="group relative overflow-hidden rounded-sm border border-border">
                <div className="relative aspect-[4/3]">
                  <Image src={finish.image} alt={finish.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif text-base font-bold text-white">{finish.title}</h3>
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
            title="Explore Wall Tiles at Our Showroom"
            description="Visit us in Gorakhpur, Jabalpur to see wall tile samples in person."
          />
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </section>

      <FAQSection items={faqs} title="Wall Tiles in Jabalpur — FAQs" />
      <CTASection />
    </>
  );
}
