import type { Metadata } from 'next';
import { SectionHeading } from '@/components/section-heading';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { GalleryGrid } from '@/components/gallery-grid';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = {
  title: 'Gallery | Tiles, Bathrooms, Granite & Showroom',
  description:
    'Browse our gallery of tiles, bathrooms, granite, sanitaryware and interior applications at One Click Enterprises, Jabalpur. See our products in real settings.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-secondary/50 pt-12 pb-8">
        <div className="container-wide">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]} />
          <SectionHeading
            eyebrow="Gallery"
            title="Our Gallery"
            description="Explore a curated selection of tiles, bathrooms, granite, sanitaryware and interior applications from our collection. Click any image to view it larger."
          />
        </div>
      </section>

      <section className="bg-secondary/50 pb-16">
        <div className="container-wide">
          <GalleryGrid />
        </div>
      </section>

      <CTASection
        title="See Something You Like?"
        description="Visit our showroom in Gorakhpur, Jabalpur or get in touch to enquire about any product you see in our gallery."
      />
    </>
  );
}
