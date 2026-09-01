import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { allProductItems, productCategories } from '@/lib/site-data';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = {
  title: 'Products | Tiles, Sanitaryware, Granite & More',
  description:
    'Explore the complete product range at One Click Enterprises, Jabalpur — floor tiles, wall tiles, bathroom tiles, kitchen tiles, large format tiles, sanitaryware, granite, tile adhesives and metal doors.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center overflow-hidden bg-primary py-16 lg:py-24">
        <div className="absolute inset-0">
          <Image
            src="https://images.pexels.com/photos/4249687/pexels-photo-4249687.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Tile and material samples on display"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50" />
        </div>
        <div className="container-wide relative z-10">
          <div className="max-w-2xl">
            <h1 className="mb-4 font-serif text-4xl font-bold text-white sm:text-5xl">
              Our Products
            </h1>
            <p className="mb-6 text-base leading-relaxed text-white/80 sm:text-lg">
              From floor tiles to granite and metal doors — explore the complete range of
              quality products available at One Click Enterprises, Jabalpur.
            </p>
          </div>
        </div>
      </section>

      <div className="container-wide py-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products' }]} />
      </div>

      {/* Main product grid */}
      <section className="bg-background">
        <div className="container-wide pb-16">
          <SectionHeading
            eyebrow="Complete Range"
            title="Browse All Products"
            description="Every product category available at our Jabalpur showroom. Click any item to learn more or enquire about pricing."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allProductItems.map((item) => (
              <div
                key={item.label}
                className="group flex flex-col rounded-sm border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="mb-2 font-serif text-lg font-bold">{item.label}</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-muted-foreground"
                >
                  Enquire Now
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category showcase */}
      <section className="bg-secondary/50">
        <div className="container-wide section-py">
          <SectionHeading
            eyebrow="Featured Categories"
            title="Explore Our Key Categories"
            description="Dive deeper into our most popular product ranges with dedicated pages for each."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((cat) => (
              <div key={cat.slug} className="group relative overflow-hidden rounded-sm border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="mb-1 font-serif text-xl font-bold text-white">{cat.title}</h3>
                  <p className="mb-3 text-sm text-white/80 line-clamp-2">{cat.shortDesc}</p>
                  <Link
                    href={cat.slug === 'tile-adhesives' || cat.slug === 'metal-doors' ? '/products' : `/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:text-white/80"
                  >
                    Get Price
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
