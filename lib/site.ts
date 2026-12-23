export const site = {
  name: 'Husen Gruppen',
  url: 'https://husengruppen.dk',
  contactPerson: 'Jesper Husen',
  phoneDisplay: '22 80 00 22',
  phoneHref: 'tel:+4522800022',
  email: 'husen@husengruppen.dk',
  cvr: '25353501',
  kmoId: '11614',
  city: 'Ballerup',
  // TODO: Indsæt adresse, når Jesper har bekræftet den (vises i footer, kontakt og Google-data)
  streetAddress: '',
  postalCode: '2750',
};

/**
 * Profiler, der bekræfter firmaets identitet (schema.org sameAs).
 * Tilføj Google-virksomhedsprofil, Facebook, LinkedIn osv., når adresserne er kendt.
 */
export const sameAs: string[] = [
  'https://datacvr.virk.dk/enhed/virksomhed/25353501',
  // 'https://www.google.com/maps/place/...',
  // 'https://www.facebook.com/...',
  // 'https://www.linkedin.com/company/...',
];

export const mainCities = [
  'København',
  'Frederiksberg',
  'Ballerup',
  'Roskilde',
  'Køge',
  'Hillerød',
  'Holbæk',
  'Helsingør',
  'Næstved',
  'Slagelse',
  'Ringsted',
  'Kalundborg',
];

export const prices = {
  luftLuft: 'fra ca. 10.000 kr.',
  luftVand: 'fra ca. 80.000 kr.',
  service: 'fra 900 kr. + moms',
};

export const nav = [
  {
    href: '/varmepumper/',
    label: 'Varmepumper',
    children: [
      { href: '/varmepumper/luft-luft/', label: 'Luft/luft-varmepumpe', desc: 'Varme og køling · fra ca. 10.000 kr.' },
      { href: '/varmepumper/luft-vand/', label: 'Luft/vand-varmepumpe', desc: 'Erstatter olie- og gasfyr · fra ca. 80.000 kr.' },
    ],
  },
  { href: '/service-og-rensning/', label: 'Service & rensning' },
  { href: '/erhverv/', label: 'Erhverv' },
  { href: '/om-husen-gruppen/', label: 'Om os' },
  { href: '/faq/', label: 'FAQ' },
];

/**
 * Formspree-formularens ID (den sidste del af https://formspree.io/f/XXXXXXXX).
 * Indsæt det her, eller sæt NEXT_PUBLIC_FORMSPREE_ID ved build.
 */
export const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || '';
