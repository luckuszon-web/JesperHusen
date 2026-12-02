'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { BOLIGTJEK_EVENT } from './HeroStart';
import Link from 'next/link';
import {
  ageLabels,
  emitterLabels,
  heatingLabels,
  recommend,
  sizeBucket,
  type Age,
  type BoligInput,
  type Emitter,
  type Heating,
} from '@/lib/boligtjek';
import { site } from '@/lib/site';
import AddressLookup, { type BbrResult } from './AddressLookup';
import { ArrowRightIcon, CheckIcon, MapPinIcon, PhoneIcon } from './Icons';

const fmt = (n: number) => n.toLocaleString('da-DK');
const kr = ([a, b]: [number, number]) => `${fmt(a)}–${fmt(b)} kr.`;

function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
  tag,
}: {
  tag?: ReactNode;
  label: string;
  value: T;
  options: Record<T, string>;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="mt-6">
      <legend className="text-sm font-semibold">
        {label}
        {tag}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {(Object.keys(options) as T[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={value === k}
            onClick={() => onChange(k)}
            className={`rounded-md border px-3.5 py-2 text-sm transition ${value === k ? 'border-ink bg-ink text-ink-foreground' : 'border-border bg-card hover:border-foreground/40'}`}
          >
            {options[k]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Boligtjek() {
  const [input, setInput] = useState<BoligInput>({
    heating: 'olie',
    area: 140,
    age: 'fra1950',
    emitter: 'radiator',
    postcode: '',
  });
  const [address, setAddress] = useState<string>('');
  const [hasHeatPump, setHasHeatPump] = useState(false);
  const [fromBbr, setFromBbr] = useState<string[]>([]);
  const [billText, setBillText] = useState('');
  const set = <K extends keyof BoligInput>(k: K, v: BoligInput[K]) => {
    setInput((i) => ({ ...i, [k]: v }));
    setFromBbr((f) => f.filter((x) => x !== k));
  };

  const rec = useMemo(() => recommend(input), [input]);

  // Adresse valgt i toppen af forsiden
  useEffect(() => {
    const onAddress = (e: Event) => applyBbr((e as CustomEvent<BbrResult>).detail);
    window.addEventListener(BOLIGTJEK_EVENT, onAddress);
    return () => window.removeEventListener(BOLIGTJEK_EVENT, onAddress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** BBR-data udfylder felterne automatisk. */
  const applyBbr = (r: BbrResult) => {
    setAddress(r.address);
    setHasHeatPump(Boolean(r.hasHeatPump));
    const filled: string[] = [];
    setInput((i) => {
      const next = { ...i, postcode: r.postcode ?? i.postcode };
      if (r.area) (next.area = Math.min(400, Math.max(40, r.area))), filled.push('area');
      if (r.age) (next.age = r.age), filled.push('age');
      if (r.heating) (next.heating = r.heating), filled.push('heating');
      if (r.emitter) (next.emitter = r.emitter), filled.push('emitter');
      return next;
    });
    setFromBbr(filled);
  };

  const params = new URLSearchParams({
    segment: 'privat',
    type: rec.type,
    size: sizeBucket(input.area),
    heating: heatingLabels[input.heating],
    ...(input.postcode ? { postcode: input.postcode } : {}),
    message: `Boligtjek – ${[
      address || null,
      `${input.area} m², ${ageLabels[input.age].toLowerCase()}`,
      emitterLabels[input.emitter],
      `Anbefaling: ${rec.title}`,
    ]
      .filter(Boolean)
      .join(' · ')}`,
  });

  const bbrTag = (k: string) =>
    fromBbr.includes(k) ? (
      <span className="ml-2 rounded-sm bg-accent px-1.5 py-0.5 text-[11px] font-semibold text-accent-foreground">fra BBR</span>
    ) : null;

  return (
    <div className="grid overflow-hidden rounded-md border border-border lg:grid-cols-[1.1fr_1fr]">
      {/* Input */}
      <div className="bg-card p-6 sm:p-10">
        <h2 className="text-3xl font-bold sm:text-4xl">Hvad passer til dit hus?</h2>
        <p className="mt-3 text-muted-foreground">
          Svar på fire spørgsmål – eller slå din adresse op – og få en personlig anbefaling med pris og
          besparelse.
        </p>

        <AddressLookup onResult={applyBbr} preset={address} />

        <Chips label="Hvad varmer du op med i dag?" value={input.heating} options={heatingLabels} onChange={(v: Heating) => set('heating', v)} tag={bbrTag('heating')} />

        <div className="mt-6">
          <label htmlFor="bt-area" className="flex justify-between text-sm font-semibold">
            <span>
              Boligareal {bbrTag('area')}
            </span>
            <span className="tabular-nums">{input.area} m²</span>
          </label>
          <input
            id="bt-area"
            type="range"
            min={40}
            max={400}
            step={5}
            value={input.area}
            onChange={(e) => set('area', Number(e.target.value))}
            className="mt-3 w-full accent-primary"
          />
        </div>

        <Chips label="Hvornår er huset bygget?" value={input.age} options={ageLabels} onChange={(v: Age) => set('age', v)} tag={bbrTag('age')} />

        <Chips label="Hvordan afgives varmen i dag?" value={input.emitter} options={emitterLabels} onChange={(v: Emitter) => set('emitter', v)} tag={bbrTag('emitter')} />

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bt-postcode" className="text-sm font-semibold">
              Postnummer
            </label>
            <input
              id="bt-postcode"
              inputMode="numeric"
              maxLength={4}
              placeholder="fx 4000"
              value={input.postcode}
              onChange={(e) => set('postcode', e.target.value.replace(/\D/g, ''))}
              className="mt-2 w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="bt-bill" className="text-sm font-semibold">
              Årlig varmeregning <span className="font-normal text-muted-foreground">(hvis du ved det)</span>
            </label>
            <input
              id="bt-bill"
              inputMode="numeric"
              placeholder="fx 25000"
              value={billText}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, '');
                setBillText(v);
                setInput((i) => ({ ...i, bill: v ? Number(v) : undefined }));
              }}
              className="mt-2 w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Resultat */}
      <div className="flex flex-col bg-ink p-6 text-ink-foreground sm:p-10" aria-live="polite">
        <p className="text-sm text-ink-foreground/60">Vores anbefaling{address ? ` til ${address}` : ''}</p>
        <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{rec.title}</h3>
        <p className="mt-3 text-ink-foreground/75">{rec.why}</p>
        {hasHeatPump && (
          <p className="mt-4 rounded-md border border-ink-foreground/25 bg-ink-foreground/5 p-4 text-sm">
            BBR viser, at huset allerede har en varmepumpe. Er den ældre eller virker den dårligt, kan{' '}
            <Link href="/service-og-rensning/" className="font-semibold underline underline-offset-4">
              service og rensning
            </Link>{' '}
            være det, du har brug for.
          </p>
        )}

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-ink-foreground/10">
          {[
            ['Varmebehov', `ca. ${fmt(rec.demandKwh)} kWh/år`],
            [rec.billIsEstimate ? 'Anslået varmeregning' : 'Din varmeregning', `ca. ${fmt(rec.bill)} kr./år`],
            ...(rec.saving ? [['Mulig besparelse', `${kr(rec.saving)}/år`]] : []),
            ...(rec.price ? [['Pris inkl. installation', kr(rec.price)]] : []),
            ...(rec.payback ? [['Tilbagebetaling', `ca. ${rec.payback[0]}–${rec.payback[1]} år`]] : []),
          ].map(([k, v], i, arr) => (
            <div key={k} className={`bg-ink p-4 ${i === arr.length - 1 && arr.length % 2 ? 'col-span-2' : ''}`}>
              <dt className="text-xs text-ink-foreground/55">{k}</dt>
              <dd className={`mt-1 font-semibold tabular-nums ${k === 'Mulig besparelse' ? 'text-xl' : ''}`}>{v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 space-y-2 text-sm text-ink-foreground/75">
          {rec.notes.map((n) => (
            <li key={n} className="flex gap-2">
              <CheckIcon size={16} className="mt-0.5 shrink-0 text-ink-foreground/50" /> {n}
            </li>
          ))}
          {rec.inArea !== null && (
            <li className="flex gap-2">
              <MapPinIcon size={16} className="mt-0.5 shrink-0 text-ink-foreground/50" />
              {rec.inArea ? 'Vi dækker dit område.' : 'Ligger du uden for Sjælland, så ring og hør, om vi kan hjælpe.'}
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <Link
            href={`/kontakt/?${params.toString()}`}
            className="inline-flex items-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-ink transition hover:brightness-110"
          >
            Få en fast pris på denne løsning <ArrowRightIcon size={16} />
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-md border border-ink-foreground/25 px-6 py-3.5 text-sm font-semibold hover:bg-ink-foreground/5"
          >
            <PhoneIcon size={16} /> Ring {site.phoneDisplay}
          </a>
        </div>
        <p className="mt-6 text-xs text-ink-foreground/45">
          Vejledende skøn ud fra typiske tal for huse som dit. Jesper giver dig en fast pris efter besigtigelsen.
        </p>
      </div>
    </div>
  );
}
