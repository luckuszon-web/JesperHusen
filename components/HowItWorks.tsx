'use client';

import { useEffect, useState } from 'react';

const steps = [
  {
    title: 'Luften afgiver varme',
    text: 'Udedelen suger udeluft ind. Selv ved −20° er der energi i luften, og kølemidlet opsamler den, fordi det koger ved meget lave temperaturer.',
  },
  {
    title: 'Kompressoren hæver temperaturen',
    text: 'Kompressoren presser kølemidlet sammen, så temperaturen stiger markant. Det er her, strømmen bliver brugt.',
  },
  {
    title: 'Varmen afgives i boligen',
    text: 'Det varme kølemiddel afgiver varmen til indedelen, radiatorerne eller gulvvarmen – og til dit varme brugsvand.',
  },
  {
    title: 'Kredsløbet starter forfra',
    text: 'Ekspansionsventilen sænker trykket. Kølemidlet bliver koldt igen og er klar til at hente mere varme ude.',
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 4500);
    return () => clearInterval(t);
  }, [auto]);

  const on = (i: number) => (active === i ? 'is-active' : '');

  return (
    <div className="how grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
      <svg
        viewBox="0 50 800 315"
        className="w-full"
        role="img"
        aria-label="Diagram: udedelen henter varme fra luften, kompressoren hæver temperaturen, varmen afgives i huset, og ekspansionsventilen køler kølemidlet igen."
      >
        <defs>
          <linearGradient id="hiw-warm" x1="0" x2="1">
            <stop offset="0" stopColor="var(--cold)" />
            <stop offset="1" stopColor="var(--copper)" />
          </linearGradient>
          <linearGradient id="hiw-cold" x1="1" x2="0">
            <stop offset="0" stopColor="var(--copper)" />
            <stop offset="1" stopColor="var(--cold)" />
          </linearGradient>
        </defs>

        {/* Kold udeluft */}
        <g className="hiw-air" stroke="var(--cold)" strokeWidth="3" fill="none" strokeLinecap="round">
          {[120, 170, 220].map((y, i) => (
            <path key={y} d={`M10 ${y} q 15 -10 30 0 t 30 0`} style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
        </g>

        {/* Rørføring: varm (top) og kold (bund) */}
        <path d="M200 120 H600" stroke="url(#hiw-warm)" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.35" />
        <path d="M600 260 H200" stroke="url(#hiw-cold)" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.35" />
        <path className="hiw-flow" d="M200 120 H600" stroke="var(--copper)" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path className="hiw-flow" d="M600 260 H200" stroke="var(--cold)" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* 1: Udedel */}
        <g className={`hiw-part ${on(0)}`}>
          <rect x="70" y="80" width="140" height="220" rx="10" fill="var(--ink-raised)" stroke="var(--cold)" strokeWidth="2" />
          <circle cx="140" cy="175" r="48" fill="none" stroke="var(--cold)" strokeWidth="2" opacity="0.6" />
          <g className="hiw-fan" style={{ transformOrigin: '140px 175px' }}>
            {[0, 120, 240].map((r) => (
              <path key={r} d="M140 175 q 10 -36 0 -42 q -12 8 0 42" fill="var(--cold)" transform={`rotate(${r} 140 175)`} />
            ))}
          </g>
          <text x="140" y="330" textAnchor="middle" className="hiw-label">Udedel</text>
        </g>

        {/* 2: Kompressor */}
        <g className={`hiw-part ${on(1)}`}>
          <circle cx="320" cy="120" r="30" fill="var(--ink-raised)" stroke="var(--copper)" strokeWidth="2" />
          <path d="M306 128 l14 -18 l14 18" fill="none" stroke="var(--copper)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="320" y="72" textAnchor="middle" className="hiw-label">Kompressor</text>
        </g>

        {/* 4: Ekspansionsventil */}
        <g className={`hiw-part ${on(3)}`}>
          <rect x="384" y="244" width="32" height="32" transform="rotate(45 400 260)" fill="var(--ink-raised)" stroke="var(--cold)" strokeWidth="2" />
          <text x="400" y="320" textAnchor="middle" className="hiw-label">Ekspansionsventil</text>
        </g>

        {/* 3: Huset */}
        <g className={`hiw-part ${on(2)}`}>
          <path d="M590 150 L680 70 L770 150 V320 H590 Z" fill="var(--ink-raised)" stroke="var(--copper)" strokeWidth="2" strokeLinejoin="round" />
          <rect x="625" y="240" width="90" height="44" rx="4" fill="none" stroke="var(--copper)" strokeWidth="2" />
          {[640, 655, 670, 685, 700].map((x) => (
            <line key={x} x1={x} y1="246" x2={x} y2="278" stroke="var(--copper)" strokeWidth="2" />
          ))}
          <g className="hiw-heat" stroke="var(--copper)" strokeWidth="3" fill="none" strokeLinecap="round">
            {[645, 670, 695].map((x, i) => (
              <path key={x} d={`M${x} 228 q -8 -12 0 -24 t 0 -24`} style={{ animationDelay: `${i * 0.5}s` }} />
            ))}
          </g>
          <text x="680" y="350" textAnchor="middle" className="hiw-label">Din bolig · 21°</text>
        </g>
      </svg>

      <div>
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-expanded={active === i}
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
                className={`w-full rounded-md border p-5 text-left transition ${active === i ? 'border-ink-foreground/50 bg-ink-foreground/5' : 'border-ink-foreground/10 hover:border-ink-foreground/30'}`}
              >
                <span className="flex items-center gap-4">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-sm text-sm font-bold transition ${active === i ? 'bg-ink-foreground text-ink' : 'bg-ink-foreground/10'}`}
                  >
                    {i + 1}
                  </span>
                  <span className="font-semibold">{s.title}</span>
                </span>
                <span
                  className={`grid transition-all duration-500 ${active === i ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <span className="overflow-hidden pl-12 text-sm leading-relaxed text-ink-foreground/70">{s.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** 1 kWh strøm + 3 kWh fra luften = 4 kWh varme, vist som søjler. */
export function EnergyEquation() {
  const rows = [
    { label: '1 kWh strøm', sub: 'det du betaler for', w: '25%', cls: 'bg-copper' },
    { label: '+ 3 kWh fra udeluften', sub: 'gratis', w: '75%', cls: 'bg-cold' },
    { label: '= 4 kWh varme', sub: 'typisk 3–5 kWh', w: '100%', cls: 'bg-thermal' },
  ];
  return (
    <div className="energy mt-10 grid gap-4 border-t border-ink-foreground/10 pt-8">
      {rows.map((r, i) => (
        <div key={r.label} className="grid items-center gap-2 sm:grid-cols-[14rem_1fr] sm:gap-6">
          <p>
            <span className="font-semibold">{r.label}</span>{' '}
            <span className="text-sm text-ink-foreground/50">{r.sub}</span>
          </p>
          <div className="h-10 overflow-hidden rounded-md bg-ink-foreground/5">
            <div
              className={`energy-bar h-full rounded-md ${r.cls}`}
              style={{ ['--w' as string]: r.w, transitionDelay: `${300 + i * 350}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
