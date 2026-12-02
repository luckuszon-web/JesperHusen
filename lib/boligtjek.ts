/**
 * Boligtjek: personlig anbefaling ud fra boligens data.
 *
 * Alle tal er VEJLEDENDE og samlet her, så de let kan justeres.
 * Når BBR-opslag (Datafordeleren) kobles på, udfylder det blot BoligInput automatisk.
 */

export type Heating = 'olie' | 'gas' | 'fjernvarme' | 'el' | 'pille';
export type Emitter = 'radiator' | 'gulvvarme' | 'begge' | 'ingen';
export type Age = 'foer1950' | 'fra1950' | 'fra1980' | 'fra2000' | 'fra2015';

export type BoligInput = {
  heating: Heating;
  area: number; // m²
  age: Age;
  emitter: Emitter;
  postcode: string;
  bill?: number; // kundens egen årlige varmeregning, hvis kendt
};

export const heatingLabels: Record<Heating, string> = {
  olie: 'Oliefyr',
  gas: 'Gasfyr',
  fjernvarme: 'Fjernvarme',
  el: 'Elvarme',
  pille: 'Pillefyr / brænde',
};

export const emitterLabels: Record<Emitter, string> = {
  radiator: 'Radiatorer (vand)',
  gulvvarme: 'Gulvvarme (vand)',
  begge: 'Både radiatorer og gulvvarme',
  ingen: 'Elpaneler / brændeovn',
};

export const ageLabels: Record<Age, string> = {
  foer1950: 'Før 1950',
  fra1950: '1950–1979',
  fra1980: '1980–1999',
  fra2000: '2000–2014',
  fra2015: '2015 eller nyere',
};

/** Typisk årligt varmebehov (kWh pr. m²) efter byggeår. Vejledende. */
const demandPerM2: Record<Age, number> = {
  foer1950: 170,
  fra1950: 150,
  fra1980: 115,
  fra2000: 85,
  fra2015: 55,
};

/**
 * Antaget pris pr. kWh leveret varme med nuværende opvarmning (kr.).
 * Bruges kun til at skønne varmeregningen, hvis kunden ikke selv kender den.
 * SKAL tjekkes af Jesper og opdateres, når energipriserne ændrer sig.
 */
const pricePerKwhHeat: Record<Heating, number> = {
  olie: 1.4,
  gas: 1.0,
  fjernvarme: 0.9,
  el: 2.0,
  pille: 0.8,
};

/** Andel af varmeregningen, man typisk sparer (samme tal som besparelsesberegneren). */
const savingShare: Record<Exclude<Heating, 'fjernvarme'>, [number, number]> = {
  olie: [0.4, 0.6],
  gas: [0.3, 0.5],
  el: [0.5, 0.65],
  pille: [0.2, 0.4],
};

/** Andel af varmebehovet, en luft/luft-løsning typisk dækker. */
const LUFT_LUFT_COVERAGE = 0.7;

/** Prisniveauer fra FAQ'en (inkl. installation). */
const investment = {
  luftVand: [80000, 150000] as [number, number],
  luftLuftPerUnit: [10000, 25000] as [number, number],
};

export type Recommendation = {
  type: 'luft-vand' | 'luft-luft' | 'ved-ikke';
  title: string;
  why: string;
  notes: string[];
  units?: number;
  demandKwh: number;
  bill: number;
  billIsEstimate: boolean;
  saving?: [number, number];
  price?: [number, number];
  payback?: [number, number];
  inArea: boolean | null;
};

const round = (n: number, to: number) => Math.round(n / to) * to;

/** Groft tjek af, om postnummeret ligger på Sjælland (inkl. København). */
export function isOnZealand(postcode: string): boolean | null {
  if (!/^\d{4}$/.test(postcode)) return null;
  const n = Number(postcode);
  if (n >= 3700 && n <= 3799) return false; // Bornholm
  return n >= 1000 && n <= 4799;
}

export function recommend(input: BoligInput): Recommendation {
  const demandKwh = round(input.area * demandPerM2[input.age], 500);
  const billIsEstimate = !input.bill;
  const bill = input.bill ?? round(demandKwh * pricePerKwhHeat[input.heating], 500);
  const inArea = isOnZealand(input.postcode);
  const notes: string[] = [];

  // Fjernvarme: ærligt svar
  if (input.heating === 'fjernvarme') {
    return {
      type: 'ved-ikke',
      title: 'Ærligt svar: Fjernvarme er ofte svær at slå',
      why: 'Med fjernvarme kan det sjældent betale sig at skifte helt. Det afhænger af din lokale fjernvarmepris. En luft/luft-varmepumpe kan dog supplere i store rum og give køling om sommeren.',
      notes: ['Ring, så regner Jesper på netop din fjernvarmepris – uden at sælge dig noget, du ikke har brug for.'],
      demandKwh,
      bill,
      billIsEstimate,
      inArea,
    };
  }

  const share = savingShare[input.heating];
  // Luft/luft dækker typisk ikke hele huset (lukkede rum, varmt vand), så besparelsen regnes på ca. 70 %
  const coverage = input.emitter === 'ingen' ? LUFT_LUFT_COVERAGE : 1;
  const saving: [number, number] = [
    round(bill * share[0] * coverage, 500),
    round(bill * share[1] * coverage, 500),
  ];
  const payback = (price: [number, number]): [number, number] => [
    Math.max(1, Math.round(price[0] / Math.max(saving[1], 1))),
    Math.max(1, Math.round(price[1] / Math.max(saving[0], 1))),
  ];

  // Ingen vandbåren varme → luft/luft
  if (input.emitter === 'ingen') {
    const units = Math.min(4, Math.max(1, Math.ceil(input.area / 90)));
    const price: [number, number] = [
      investment.luftLuftPerUnit[0] * units,
      investment.luftLuftPerUnit[1] * units,
    ];
    if (units > 1) notes.push(`Ved ${input.area} m² anbefaler vi typisk ${units} indedele, så varmen fordeles i hele huset.`);
    notes.push('Om sommeren kan samme anlæg køle.');
    return {
      type: 'luft-luft',
      units,
      title: units > 1 ? `Luft/luft-varmepumpe med ${units} indedele` : 'Luft/luft-varmepumpe',
      why: 'Dit hus har ikke vandbåren varme, så en luft/luft-varmepumpe er den enkle og billige løsning. Den varmer direkte op i rummene.',
      notes,
      demandKwh,
      bill,
      billIsEstimate,
      saving,
      price,
      payback: payback(price),
      inArea,
    };
  }

  // Vandbåren varme → luft/vand
  const price = investment.luftVand;
  if (input.emitter === 'gulvvarme' || input.emitter === 'begge') notes.push('Gulvvarme giver den bedste effektivitet med en luft/vand-varmepumpe.');
  if (input.emitter === 'radiator' && (input.age === 'foer1950' || input.age === 'fra1950'))
    notes.push('I ældre huse kan enkelte radiatorer være for små. Det vurderer vi ved besigtigelsen.');
  notes.push('Laver også dit varme brugsvand.');
  return {
    type: 'luft-vand',
    title: 'Luft/vand-varmepumpe',
    why: `Du har ${input.heating === 'el' ? 'vandbåren elvarme' : heatingLabels[input.heating].toLowerCase()} og vandbåren varme, så en luft/vand-varmepumpe kan erstatte din nuværende opvarmning helt.`,
    notes,
    demandKwh,
    bill,
    billIsEstimate,
    saving,
    price,
    payback: payback(price),
    inArea,
  };
}

/** Matcher størrelsesvalgene i tilbudsformularen. */
export function sizeBucket(area: number) {
  if (area < 80) return 'Under 80 m²';
  if (area < 130) return '80–130 m²';
  if (area < 180) return '130–180 m²';
  if (area < 250) return '180–250 m²';
  return 'Over 250 m²';
}
