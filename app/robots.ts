import type { MetadataRoute } from 'next';
import { businessInfo } from '@/lib/site-data';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/thank-you'],
    },
    sitemap: `${businessInfo.url}/sitemap.xml`,
  };
}
