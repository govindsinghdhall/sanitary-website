import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'One Click Enterprises',
    short_name: 'One Click',
    description:
      'One Click Enterprises is a tiles and sanitaryware showroom in Jabalpur offering floor tiles, wall tiles, bathroom tiles, granite and home finishing products.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f3ef',
    theme_color: '#1a1a1a',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
