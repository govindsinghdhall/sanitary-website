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
  title: 'Granite Suppliers in Jabalpur | Granite Dealers - One Click Enterprises',
  description:
    'Buy quality granite in Jabalpur at One Click Enterprises. We supply granite for kitchen countertops, stairs, flooring and architectural surfaces. Visit our Gorakhpur showroom for granite options.',
  alternates: { canonical: '/granite' },
};

const graniteApplications = [
  { title: 'Kitchen Countertops', desc: 'Durable granite surfaces that combine beauty with everyday functionality.', image: 'https://images.pexels.com/photos/12700512/pexels-photo-12700512.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Stairs', desc: 'Strong, wear-resistant granite for staircase treads and risers.', image: 'https://images.pexels.com/photos/194096/pexels-photo-194096.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Flooring', desc: 'Premium granite flooring for high-traffic and luxury spaces.', image: 'https://images.pexels.com/photos/8583895/pexels-photo-8583895.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { title: 'Architectural Surfaces', desc: 'Granite for architectural features, cladding and exterior applications.', image: 'https://images.pexels.com/photos/3990599/pexels-photo-3990599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

const faqs = [
  {
    question: 'Where can I buy granite in Jabalpur?',
    answer: 'You can buy granite at One Click Enterprises, located at 1405/C, Behind Sangam Book Depot, Gorakhpur, Jabalpur. We supply granite for kitchen countertops, stairs, flooring and architectural surfaces.',
  },
  {
    question: 'What granite applications does One Click Enterprises cater to?',
    answer: 'We supply granite for kitchen countertops, stairs, flooring and architectural surfaces. Visit our showroom or contact us to learn more about our granite options.',
  },
  {
    question: 'Do you offer wholesale granite pricing in Jabalpur?',
    answer: 'Yes, we cater to wholesale granite requirements. Please contact us or visit our showroom to discuss your project needs and wholesale pricing.',
  },
];

export default function GranitePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/8583895/pexels-photo-8583895.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Kitchen with granite countertops"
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
              Granite Suppliers in Jabalpur
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              One Click Enterprises supplies premium granite for kitchen countertops, stairs,
              flooring and architectural surfaces. Combining natural beauty with lasting
              strength, our granite is ideal for residential and commercial projects in
              Jabalpur.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-primary hover:bg-white/90">
              Get Latest Price
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Granite' }]} />
      </div>

      {/* Applications */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Applications"
            title="Granite for Every Surface"
            description="Explore the many applications of granite available at One Click Enterprises."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {graniteApplications.map((app) => (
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

      {/* Why granite */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Why Granite"
            title="Why Choose Granite?"
            description="Granite is a natural stone valued for its durability, beauty and versatility in architectural applications."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Natural Beauty', desc: 'Each granite slab has unique patterns and colours formed by nature.' },
              { title: 'Exceptional Durability', desc: 'Granite resists scratches, heat and wear — ideal for high-use surfaces.' },
              { title: 'Versatile Applications', desc: 'Suitable for countertops, stairs, flooring and architectural features.' },
              { title: 'Low Maintenance', desc: 'When properly sealed, granite is easy to clean and maintain.' },
              { title: 'Timeless Appeal', desc: 'Granite adds lasting value and elegance to any space.' },
              { title: 'Heat & Scratch Resistant', desc: 'An ideal surface for kitchens and high-traffic areas.' },
            ].map((item) => (
              <div key={item.title} className="rounded-sm border border-border bg-card p-6">
                <h3 className="mb-2 font-serif text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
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
            title="Explore Granite at Our Showroom"
            description="Visit us in Gorakhpur, Jabalpur to discuss your granite requirements."
          />
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <MapPin className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </section>

      <FAQSection items={faqs} title="Granite in Jabalpur — FAQs" />
      <CTASection />
    </>
  );
}
