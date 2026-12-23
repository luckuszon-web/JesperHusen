import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header, Footer, CallBar } from '@/components/Layout';
import { JsonLd } from '@/components/Sections';
import { site, mainCities, sameAs } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Varmepumper på hele Sjælland | Husen Gruppen',
    template: '%s | Husen Gruppen',
  },
  description:
    'Luft/luft- og luft/vand-varmepumper til private og erhverv på Sjælland. KMO-autoriseret, fast pris og uforpligtende tilbud inden for 48 timer. Ring 22 80 00 22.',
  openGraph: {
    type: 'website',
    locale: 'da_DK',
    siteName: 'Husen Gruppen',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Husen Gruppen – varmepumper på hele Sjælland' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#0d2b3e',
};

const orgId = `${site.url}/#organisation`;

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  '@id': orgId,
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/og.png`,
  description:
    'KMO-autoriseret installatør af luft/luft- og luft/vand-varmepumper til private og erhverv på hele Sjælland. Salg, installation, service og rensning med fast pris.',
  telephone: '+45 22 80 00 22',
  email: site.email,
  vatID: `DK${site.cvr}`,
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'CVR', value: site.cvr },
    { '@type': 'PropertyValue', propertyID: 'KMO-ID', value: site.kmoId },
  ],
  sameAs,
  address: {
    '@type': 'PostalAddress',
    ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: 'DK',
  },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Sjælland' }, ...mainCities.map((c) => ({ '@type': 'City', name: c }))],
  founder: { '@type': 'Person', '@id': `${site.url}/#jesper-husen`, name: site.contactPerson, jobTitle: 'Indehaver' },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+45 22 80 00 22',
    email: site.email,
    contactType: 'customer service',
    areaServed: 'DK',
    availableLanguage: 'da',
  },
  knowsAbout: ['Luft/luft-varmepumper', 'Luft/vand-varmepumper', 'Service og rensning af varmepumper'],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Installation af luft/luft-varmepumpe' }, price: '10000', priceCurrency: 'DKK', description: 'Fra ca. 10.000 kr. inkl. standardinstallation' },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Installation af luft/vand-varmepumpe' }, price: '80000', priceCurrency: 'DKK', description: 'Fra ca. 80.000 kr. inkl. installation' },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Serviceeftersyn af luft/luft-varmepumpe' }, price: '900', priceCurrency: 'DKK', description: 'Fra 900 kr. + moms' },
  ],
  priceRange: '900 kr. – 150.000 kr.',
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: `KMO-autorisation (ID ${site.kmoId})`,
    recognizedBy: { '@type': 'Organization', name: 'Kølebranchens Miljøordning (KMO)' },
  },
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: 'da-DK',
  publisher: { '@id': orgId },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2" href="#main">
          Spring til indhold
        </a>
        <JsonLd data={localBusiness} />
        <JsonLd data={website} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
