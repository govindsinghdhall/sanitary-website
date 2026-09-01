import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { whatsappUrl, telUrl } from '@/lib/site-data';
import { WhatsAppButton } from '@/components/whatsapp-button';

interface CTASectionProps {
  title?: string;
  description?: string;
}

export function CTASection({
  title = 'Ready to Start Your Project?',
  description = 'Visit our showroom in Gorakhpur, Jabalpur or get in touch to discuss your tiles, sanitaryware and granite requirements.',
}: CTASectionProps) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-wide section-py text-center">
        <h2 className="mx-auto mb-4 max-w-2xl font-serif text-3xl font-bold sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-primary-foreground/70">
          {description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="btn-primary bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            Get Best Price
            <ArrowRight className="h-4 w-4" />
          </Link>
          <WhatsAppButton label="WhatsApp Us" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/5" />
          <a
            href={telUrl}
            className="btn-outline border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/5"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
