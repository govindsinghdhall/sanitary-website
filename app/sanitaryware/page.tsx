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
  title: 'Sanitaryware in Jabalpur | Sanitaryware Dealers - One Click Enterprises',
  description:
    'Buy quality sanitaryware in Jabalpur at One Click Enterprises. We offer wash basins, toilets, bathroom fixtures and bathroom accessories. Visit our Gorakhpur showroom for modern bathroom sanitaryware.',
  alternates: { canonical: '/sanitaryware' },
};

const sanitarywareCategories = [
  { title: 'Wash Basins', desc: 'A range of wash basins in modern designs for bathrooms and powder rooms.', image: 'https://images.pexels.com/photos/7031566/pexels-photo-7031566.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Toilets', desc: 'Quality toilet designs for residential and commercial bathrooms.', image: 'https://images.pexels.com/photos/6908568/pexels-photo-6908568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Bathroom Fixtures', desc: 'Modern fixtures including faucets, showers and fittings.', image: 'https://images.pexels.com/photos/8089093/pexels-photo-8089093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Bathroom Accessories', desc: 'Essential accessories to complete your bathroom setup.', image: 'https://images.pexels.com/photos/6653889/pexels-photo-6653889.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const faqs = [
  {
    question: 'Where can I buy sanitaryware in Jabalpur?',
    answer: 'You can buy sanitaryware at One Click Enterprises, located at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur. We offer wash basins, toilets, bathroom fixtures and accessories.',
  },
  {
    question: 'What sanitaryware products are available at One Click Enterprises?',
    answer: 'We offer wash basins, toilets, bathroom fixtures and bathroom accessories. Visit our showroom or contact us for current availability.',
  },
  {
    question: 'Do you offer wholesale sanitaryware pricing in Jabalpur?',
    answer: 'Yes, we cater to wholesale sanitaryware requirements. Please contact us or visit our showroom to discuss your project needs and wholesale pricing.',
  },
];

export default function SanitarywarePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/8089093/pexels-photo-8089093.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Modern bathroom with sleek sink and elegant lighting"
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
              Sanitaryware in Jabalpur
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              Complete your bathroom with quality sanitaryware from One Click Enterprises.
              From wash basins to bathroom accessories, we offer products that combine
              functionality with modern design for homes and commercial spaces in Jabalpur.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-white/90">
              Get Latest Price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Sanitaryware' }]} />
      </div>

      {/* Categories */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Sanitaryware Categories"
            title="Our Sanitaryware Range"
            description="Explore the sanitaryware categories available at our Jabalpur showroom."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {sanitarywareCategories.map((cat) => (
              <div key={cat.title} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={cat.image} alt={cat.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-lg font-bold text-white">{cat.title}</h3>
                  <p className="text-sm text-white/80">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bathroom inspiration */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Inspiration"
            title="Complete Bathroom Solutions"
            description="Pair our sanitaryware with quality bathroom tiles for a complete bathroom transformation."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Modern Bathroom', image: 'https://images.pexels.com/photos/7214163/pexels-photo-7214163.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Minimalist Design', image: 'https://images.pexels.com/photos/8082195/pexels-photo-8082195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
              { title: 'Classic Style', image: 'https://images.pexels.com/photos/6957082/pexels-photo-6957082.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
            ].map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-sm border border-border">
                <div className="relative aspect-[4/3]">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-serif text-base font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/bathroom-tiles" className="btn-outline">
              Explore Bathroom Tiles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Showroom */}
      <section className="bg-background">
        <div className="container-wide section-py text-center">
          <SectionHeading
            eyebrow="Showroom"
            title="Explore Sanitaryware at Our Showroom"
            description="Visit us in Gorakhpur, Jabalpur to see our sanitaryware collection in person."
          />
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </section>

      <FAQSection items={faqs} title="Sanitaryware in Jabalpur — FAQs" />
      <CTASection />
    </>
  );
}
