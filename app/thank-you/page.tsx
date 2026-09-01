import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { businessInfo, whatsappUrl, telUrl } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Thank you for contacting One Click Enterprises. We will get back to you soon.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="bg-background">
      <div className="container-wide flex min-h-[60vh] items-center justify-center py-20">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
            Thank You for Reaching Out!
          </h1>
          <p className="mb-8 text-base leading-relaxed text-muted-foreground">
            Your enquiry has been received. Our team at One Click Enterprises will get back to
            you as soon as possible. For urgent enquiries, feel free to call us or message us on
            WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={telUrl} className="btn-primary">
              <Phone className="h-4 w-4" />
              Call {businessInfo.phone}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline border-[#25D366]/40 text-[#1da851] hover:border-[#25D366]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <Link href="/products" className="btn-ghost">
              Continue Browsing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
