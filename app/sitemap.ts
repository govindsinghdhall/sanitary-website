import type { MetadataRoute } from 'next';
import { businessInfo } from '@/lib/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/products',
    '/tiles',
    '/floor-tiles',
    '/wall-tiles',
    '/bathroom-tiles',
    '/sanitaryware',
    '/granite',
    '/gallery',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${businessInfo.url}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/contact' || route === '/products' ? 0.9 : 0.8,
  }));
}
