'use client';

import { useState } from 'react';
import Link from 'next/link';

// Vejledende besparelse ved skift til luft/vand-varmepumpe (andel af nuværende varmeregning)
const fuels: Record<string, { label: string; low: number; high: number }> = {
  olie: { label: 'Oliefyr', low: 0.4, high: 0.6 },
  gas: { label: 'Gasfyr', low: 0.3, high: 0.5 },
  el: { label: 'Elvarme', low: 0.5, high: 0.65 },
  pille: { label: 'Pillefyr', low: 0.2, high: 0.4 },
};

const fmt = (n: number) => n.toLocaleString('da-DK');

export default function Calculator() {
  const [fuel, setFuel] = useState('olie');
  const [bill, setBill] = useState(24000);
  const f = fuels[fuel]!;
  const lo = Math.round((bill * f.low) / 500) * 500;
  const hi = Math.round((bill * f.high) / 500) * 500;

  return (
    <div className="grid overflow-hidden rounded-md border border-border lg:grid-cols-2">
      <div className="bg-card p-8 sm:p-12">
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
          <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
          Regn selv efter
        </p>
        <h2 className="text-3xl font-bold sm:text-4xl">Hvad kan du spare om året?</h2>
        <p className="mt-6 text-sm font-semibold" id="fuel-label">
          Hvad varmer du op med i dag?
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-labelledby="fuel-label">
          {Object.entries(fuels).map(([k, v]) => (
            <button
              key={k}
              type="button"
              aria-pressed={fuel === k}
              onClick={() => setFuel(k)}
              className={`rounded-md border px-4 py-2 text-sm transition ${fuel === k ? 'border-ink bg-ink text-ink-foreground' : 'border-border hover:border-foreground/40'}`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <label htmlFor="bill" className="mt-8 flex justify-between text-sm font-semibold">
          <span>Din varmeregning pr. år</span>
          <span>{fmt(bill)} kr.</span>
        </label>
        <input
          id="bill"
          type="range"
          min={8000}
          max={60000}
          step={1000}
          value={bill}
          onChange={(e) => setBill(Number(e.target.value))}
          className="mt-4 w-full accent-copper"
        />
        <p className="mt-6 text-xs text-muted-foreground">
          Vejledende skøn for luft/vand-varmepumper. Vi regner det præcist igennem for din bolig, når du beder
          om et tilbud.
        </p>
      </div>
      <div className="flex flex-col justify-between bg-thermal p-8 text-ink sm:p-12">
        <p className="text-sm font-semibold">Mulig besparelse pr. år</p>
        <p className="mt-6 text-[clamp(2.75rem,6vw,5rem)] font-bold leading-none tracking-[-0.04em]" aria-live="polite">
          {fmt(lo)}–{fmt(hi)} kr.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-6">
          <p className="text-sm">Typisk tilbagebetalt på 3–8 år</p>
          <Link
            href={`/kontakt/?type=luft-vand`}
            className="inline-flex items-center justify-center rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-ink-foreground transition hover:bg-primary/90"
          >
            Få en fast pris
          </Link>
        </div>
      </div>
    </div>
  );
}
