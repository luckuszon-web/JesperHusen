import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/tak/'] },
    sitemap: 'https://husengruppen.dk/sitemap.xml',
  };
}
