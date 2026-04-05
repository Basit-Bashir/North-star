import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/cart', '/checkout', '/api/', '/_next/'],
    },
    sitemap: 'https://www.hp-store-demo.com/sitemap.xml',
  };
}
