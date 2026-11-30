/**
 * 301-redirects fra den gamle WordPress-side, så eksisterende Google-placeringer
 * og links følger med over på de nye sider.
 */
const oldUrls = [
  ['/service-1', '/varmepumper/'], // Installation
  ['/service-2', '/service-og-rensning/'], // Rensning
  ['/service-3', '/service-og-rensning/'], // Inspektion
  ['/service-4', '/varmepumper/'], // Rådgivning (indgår nu i salgsprocessen)
  ['/service-5', '/'],
  ['/service-6', '/'],
  ['/skoler', '/erhverv/'],
  ['/institutioner', '/erhverv/'],
  ['/kontorlokaler', '/erhverv/'],
  ['/kontor', '/erhverv/'],
  ['/privat', '/varmepumper/'],
  ['/referencer', '/om-husen-gruppen/'],
  ['/referencer-2', '/om-husen-gruppen/'],
  ['/faqs', '/faq/'],
  ['/om-os', '/om-husen-gruppen/'],
];

/** @type {import('next').NextConfig} */
// Statisk preview til GitHub Pages (sat af .github/workflows/pages.yml)
const isPagesPreview = process.env.GITHUB_PAGES === '1';

const nextConfig = {
  // Samme URL-format som den gamle side (/kontakt/, /om-husen-gruppen/ ...)
  trailingSlash: true,
  ...(isPagesPreview && {
    output: 'export',
    basePath: process.env.PAGES_BASE_PATH || '',
    images: { unoptimized: true },
  }),
  env: { NEXT_PUBLIC_STATIC_PREVIEW: isPagesPreview ? '1' : '' },
  async redirects() {
    if (isPagesPreview) return [];
    return oldUrls.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
};

export default nextConfig;
