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
const nextConfig = {
  // Samme URL-format som den gamle side (/kontakt/, /om-husen-gruppen/ ...)
  trailingSlash: true,
  async redirects() {
    return oldUrls.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
};

export default nextConfig;
