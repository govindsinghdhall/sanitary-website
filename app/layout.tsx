import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MadeByBrosavo } from '@/components/made-by-brosavo';
import { MobileBottomBar } from '@/components/mobile-bottom-bar';
import { businessInfo } from '@/lib/site-data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a1a1a',
};

export const metadata: Metadata = {
  metadataBase: new URL(businessInfo.url),
  title: {
    default: 'One Click Enterprises | Tiles & Sanitaryware Shop in Jabalpur',
    template: '%s | One Click Enterprises',
  },
  description:
    'One Click Enterprises is a tiles and sanitaryware showroom in Jabalpur offering floor tiles, wall tiles, bathroom tiles, granite and home finishing products at competitive prices. Visit our Gorakhpur showroom.',
  keywords: [
    'tiles shop in Jabalpur',
    'tile dealers in Jabalpur',
    'tile wholesalers in Jabalpur',
    'tiles showroom in Jabalpur',
    'wholesale tiles Jabalpur',
    'floor tiles Jabalpur',
    'wall tiles Jabalpur',
    'bathroom tiles Jabalpur',
    'sanitaryware dealers in Jabalpur',
    'granite suppliers in Jabalpur',
    'tiles shop Gorakhpur Jabalpur',
    'One Click Enterprises Jabalpur',
  ],
  authors: [{ name: 'One Click Enterprises' }],
  creator: 'One Click Enterprises',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: businessInfo.url,
    siteName: 'One Click Enterprises',
    title: 'One Click Enterprises | Tiles & Sanitaryware Shop in Jabalpur',
    description:
      'One Click Enterprises is a tiles and sanitaryware showroom in Jabalpur offering floor tiles, wall tiles, bathroom tiles, granite and home finishing products at competitive prices.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'One Click Enterprises - Tiles & Sanitaryware in Jabalpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'One Click Enterprises | Tiles & Sanitaryware Shop in Jabalpur',
    description:
      'Tiles, sanitaryware, granite and home finishing products at competitive prices in Jabalpur.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  alternates: {
    canonical: '/',
  },
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  '@id': `${businessInfo.url}/#store`,
  name: businessInfo.name,
  description: businessInfo.description,
  url: businessInfo.url,
  telephone: businessInfo.phoneRaw,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1405/C, Behind Sangam Book Depot, In Front of Kotak Mahindra Bank, Gorakhpur',
    addressLocality: 'Jabalpur',
    addressRegion: 'Madhya Pradesh',
    postalCode: '482001',
    addressCountry: 'IN',
  },
  areaServed: 'Jabalpur, Madhya Pradesh',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Header />
        <main className="min-h-screen pb-14 lg:pb-0">{children}</main>
        <Footer />
        <MobileBottomBar />
        <MadeByBrosavo />
      </body>
    </html>
  );
}
