import Link from 'next/link';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { businessInfo, footerNav, whatsappUrl, telUrl, mapsDirectionsUrl } from '@/lib/site-data';

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container-wide section-py">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary-foreground text-primary">
                <span className="font-serif text-xl font-bold">1</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg font-bold">ONE CLICK</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/60">
                  Enterprises
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              {businessInfo.shortDescription}
            </p>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
              Visit Us
            </h3>
            <address className="not-italic text-sm leading-relaxed text-primary-foreground/70">
              {businessInfo.address.line1}
              <br />
              {businessInfo.address.line2}
              <br />
              {businessInfo.address.line3}
              <br />
              {businessInfo.address.line4}
            </address>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" />
              Get Directions
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li>
                <a
                  href={telUrl}
                  className="flex items-center gap-2 transition-colors hover:text-primary-foreground"
                >
                  <Phone className="h-4 w-4" />
                  {businessInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-primary-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/70">
              {footerNav.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-6">
          <p className="text-center text-xs text-primary-foreground/50">
            &copy; 2026 One Click Enterprises. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
