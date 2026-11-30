import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header, Footer, CallBar } from '@/components/Layout';
import { JsonLd } from '@/components/Sections';
import { site, mainCities } from '@/lib/site';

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

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: site.name,
  url: site.url,
  telephone: '+45 22 80 00 22',
  email: site.email,
  vatID: `DK${site.cvr}`,
  address: {
    '@type': 'PostalAddress',
    ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: 'DK',
  },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Sjælland' }, ...mainCities.map((c) => ({ '@type': 'City', name: c }))],
  founder: { '@type': 'Person', name: site.contactPerson },
  priceRange: '900 kr. – 150.000 kr.',
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: `KMO-autorisation (ID ${site.kmoId})`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="da">
      <body>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2" href="#main">
          Spring til indhold
        </a>
        <JsonLd data={localBusiness} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
      </body>
    </html>
  );
}
