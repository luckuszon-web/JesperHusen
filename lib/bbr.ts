/**
 * Adresse- og BBR-opslag.
 *
 * - Adressevælgeren (Klimadatastyrelsen) erstatter DAWA. Kræver en token på mindst 10 tegn;
 *   Klimadatastyrelsen anbefaler "adressevaelger123", indtil brugerstyring indføres.
 * - BBR hentes fra Datafordelerens GraphQL-tjeneste og kræver en API-nøgle
 *   (NEXT_PUBLIC_DATAFORDELER_API_KEY). Uden nøgle virker adressesøgningen stadig,
 *   men boligdata udfyldes ikke automatisk.
 *
 * BBR-data er offentlige, men en nøgle i browser-koden kan ses af alle. Flyttes siden til en host
 * med serverfunktioner (fx Vercel), bør kaldet gå gennem en server, så nøglen holdes skjult.
 */
import type { Age, Emitter, Heating } from './boligtjek';

const ADRESSEVAELGER = 'https://adressevaelger.dk';
const ADRESSEVAELGER_TOKEN = process.env.NEXT_PUBLIC_ADRESSEVAELGER_TOKEN || 'adressevaelger123';
const BBR_GRAPHQL = 'https://graphql.datafordeler.dk/BBR/v3';
const BBR_API_KEY = process.env.NEXT_PUBLIC_DATAFORDELER_API_KEY || '';

export const bbrEnabled = Boolean(BBR_API_KEY);

export type AddressHit = {
  type: 'husnummer' | 'navngivenvejpostnummer' | 'vejnavn' | string;
  id: string;
  titel: string;
  vejnavn?: string;
  husnummer?: string;
  postnr?: string;
};

export async function searchAddresses(text: string, signal?: AbortSignal): Promise<AddressHit[]> {
  const q = text.trim().slice(0, 73); // Adressevælgerens maksimale tekstlængde
  if (q.length < 2) return [];
  const url = `${ADRESSEVAELGER}/husnumre/soeg?tekst=${encodeURIComponent(q)}&token=${ADRESSEVAELGER_TOKEN}&maksimum=8`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Adressevælger ${res.status}`);
  const data = await res.json();
  return Array.isArray(data?.fund) ? data.fund : [];
}

export function postcodeFromTitle(titel: string): string | undefined {
  const all = [...titel.matchAll(/\b(\d{4})\b/g)];
  return all.length ? all[all.length - 1][1] : undefined;
}

export type BbrResult = {
  address: string;
  postcode?: string;
  area?: number;
  year?: number;
  age?: Age;
  heating?: Heating;
  emitter?: Emitter;
  hasHeatPump?: boolean;
};

type BbrBygning = {
  byg021BygningensAnvendelse?: string | null;
  byg026Opfoerelsesaar?: number | string | null;
  byg038SamletBygningsareal?: number | string | null;
  byg056Varmeinstallation?: string | null;
  byg057Opvarmningsmiddel?: string | null;
};

const num = (v: unknown) => (v === null || v === undefined || v === '' ? undefined : Number(v));

function ageFromYear(y?: number): Age | undefined {
  if (!y) return undefined;
  if (y < 1950) return 'foer1950';
  if (y < 1980) return 'fra1950';
  if (y < 2000) return 'fra1980';
  if (y < 2015) return 'fra2000';
  return 'fra2015';
}

/**
 * Oversætter BBR-koder til boligtjekkets valg.
 * byg056Varmeinstallation: 1 fjernvarme, 2/6 centralvarme, 3 ovne, 5 varmepumpe, 7 elvarme, 8 gasradiator, 9 ingen.
 * byg057Opvarmningsmiddel: 1 el, 2 gasværksgas, 3 olie, 4 fast brændsel, 6 halm, 7 naturgas.
 */
export function mapHeating(inst?: string | null, middel?: string | null): Pick<BbrResult, 'heating' | 'emitter' | 'hasHeatPump'> {
  const i = inst ? String(Number(inst)) : '';
  const m = middel ? String(Number(middel)) : '';
  const byMiddel = (): Heating | undefined =>
    m === '3' ? 'olie' : m === '7' || m === '2' ? 'gas' : m === '4' || m === '6' ? 'pille' : m === '1' ? 'el' : undefined;

  switch (i) {
    case '1':
      return { heating: 'fjernvarme', emitter: 'radiator' };
    case '2':
    case '6':
      return { heating: byMiddel(), emitter: 'radiator' };
    case '3':
      return { heating: byMiddel() ?? 'pille', emitter: 'ingen' };
    case '5':
      return { heating: 'el', hasHeatPump: true };
    case '7':
      return { heating: 'el', emitter: 'ingen' };
    case '8':
      return { heating: 'gas', emitter: 'ingen' };
    default:
      return { heating: byMiddel() };
  }
}

/** Vælger boligbygningen blandt evt. flere bygninger på adressen (garage, carport osv.). */
function pickDwelling(list: BbrBygning[]): BbrBygning | undefined {
  const isDwelling = (b: BbrBygning) => {
    const a = Number(b.byg021BygningensAnvendelse);
    return (a >= 110 && a < 200) || a === 510 || a === 520;
  };
  const candidates = list.filter(isDwelling);
  const pool = candidates.length ? candidates : list;
  return pool.sort((a, b) => (num(b.byg038SamletBygningsareal) ?? 0) - (num(a.byg038SamletBygningsareal) ?? 0))[0];
}

export async function lookupBbr(husnummerId: string, signal?: AbortSignal): Promise<Omit<BbrResult, 'address' | 'postcode'> | null> {
  if (!BBR_API_KEY) return null;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(husnummerId)) return null;
  const now = new Date().toISOString();
  const query = `{
    BBR_Bygning(first: 20, registreringstid: "${now}", virkningstid: "${now}", where: { husnummer: { eq: "${husnummerId}" } }) {
      nodes {
        byg021BygningensAnvendelse
        byg026Opfoerelsesaar
        byg038SamletBygningsareal
        byg056Varmeinstallation
        byg057Opvarmningsmiddel
      }
    }
  }`;
  const res = await fetch(`${BBR_GRAPHQL}?apiKey=${encodeURIComponent(BBR_API_KEY)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
    signal,
  });
  if (!res.ok) throw new Error(`BBR ${res.status}`);
  const data = await res.json();
  if (data?.errors?.length) throw new Error(`BBR: ${data.errors[0]?.message ?? 'ukendt fejl'}`);
  const b = pickDwelling(data?.data?.BBR_Bygning?.nodes ?? []);
  if (!b) return null;
  const year = num(b.byg026Opfoerelsesaar);
  return {
    area: num(b.byg038SamletBygningsareal),
    year,
    age: ageFromYear(year),
    ...mapHeating(b.byg056Varmeinstallation, b.byg057Opvarmningsmiddel),
  };
}
