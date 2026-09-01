'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MapPin, ChevronDown } from 'lucide-react';
import { navLinks, productNavItems, whatsappUrl, telUrl } from '@/lib/site-data';
import { cn } from '@/lib/utils';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          scrolled
            ? 'bg-background/95 shadow-sm backdrop-blur-md'
            : 'bg-background'
        )}
      >
        <div className="container-wide">
          <div className="flex h-16 items-center justify-between lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2" aria-label="One Click Enterprises Home">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground lg:h-10 lg:w-10">
                <span className="font-serif text-lg font-bold lg:text-xl">1</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-base font-bold tracking-tight lg:text-lg">
                  ONE CLICK
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground lg:text-[11px]">
                  Enterprises
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) => {
                if (link.label === 'Products') {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setProductsOpen(true)}
                      onMouseLeave={() => setProductsOpen(false)}
                    >
                      <button
                        className={cn(
                          'flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors hover:text-foreground',
                          pathname === '/products' || pathname.startsWith('/floor-tiles') || pathname.startsWith('/wall-tiles') || pathname.startsWith('/bathroom-tiles')
                            ? 'text-foreground'
                            : 'text-muted-foreground'
                        )}
                        aria-expanded={productsOpen}
                      >
                        {link.label}
                        <ChevronDown className={cn('h-3 w-3 transition-transform', productsOpen && 'rotate-180')} />
                      </button>
                      {productsOpen && (
                        <div className="absolute left-0 top-full pt-2">
                          <div className="w-64 rounded-sm border border-border bg-popover p-2 shadow-lg">
                            <Link
                              href="/products"
                              className="block rounded-sm px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                            >
                              All Products
                            </Link>
                            <div className="my-1 h-px bg-border" />
                            {productNavItems.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="block rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-3 py-2 text-sm font-medium transition-colors hover:text-foreground',
                      active ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={telUrl}
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4" />
                <span>{'+91 93033 03909'}</span>
              </a>
              <Link href="/contact" className="btn-primary">
                Get Best Price
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-foreground lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-background p-6 shadow-xl animate-fade-in">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-serif text-lg font-bold">Menu</span>
              <button
                onClick={() => setIsOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'rounded-sm px-3 py-2.5 text-sm font-medium transition-colors',
                      active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="my-4 h-px bg-border" />
            <div className="flex flex-col gap-2">
              <Link href="/contact" className="btn-primary w-full">
                Get Best Price
              </Link>
              <a
                href={telUrl}
                className="btn-outline w-full"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full border-[#25D366]/40 text-[#1da851] hover:border-[#25D366]"
              >
                WhatsApp Us
              </a>
            </div>
            <div className="mt-6 flex items-start gap-2 rounded-sm bg-muted p-3 text-xs text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Gorakhpur, Jabalpur, Madhya Pradesh 482001</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
