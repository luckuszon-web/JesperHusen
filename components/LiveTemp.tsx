'use client';

import { useEffect, useRef, useState } from 'react';

const FALLBACK = -4;
const INDOOR = 21;
const REFRESH_MS = 15 * 60 * 1000;

/** Tæller et tal op/ned til målet. */
function useCountTo(target: number | null, duration = 1200) {
  const [value, setValue] = useState<number | null>(null);
  const from = useRef(0);
  useEffect(() => {
    if (target === null) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setValue(target);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(a + (target - a) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

const fmt = (n: number | null) => (n === null ? '–' : `${n < 0 ? '−' : ''}${Math.abs(n)}°`);

/**
 * Viser den aktuelle udetemperatur i København (Open-Meteo, ingen nøgle eller cookies)
 * over for 21° inde, forbundet af en "varmestrøm".
 */
export default function LiveTemp() {
  const [outdoor, setOutdoor] = useState<number | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let ctrl: AbortController | null = null;
    let lastFetch = 0;
    let gotLive = false;

    const load = () => {
      ctrl?.abort();
      const c = new AbortController();
      ctrl = c;
      lastFetch = Date.now();
      const timer = setTimeout(() => c.abort(), 4000);
      fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=55.68&longitude=12.57&current=temperature_2m&timezone=Europe%2FCopenhagen',
        { signal: c.signal, cache: 'no-store' },
      )
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => {
          const t = d?.current?.temperature_2m;
          if (typeof t !== 'number') throw new Error();
          gotLive = true;
          setOutdoor(Math.round(t));
          setLive(true);
        })
        // Fejler en senere opdatering, beholdes den sidste rigtige værdi
        .catch(() => {
          if (!gotLive) setOutdoor(FALLBACK);
        })
        .finally(() => clearTimeout(timer));
    };

    load();
    // Hent igen hvert 15. minut (Open-Meteo opdaterer selv ca. hvert 15. minut)
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') load();
    }, REFRESH_MS);
    // Kommer man tilbage til fanen efter længere tid, opdateres med det samme
    const onVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastFetch >= REFRESH_MS) load();
    };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
      ctrl?.abort();
    };
  }, []);

  const shownOut = useCountTo(outdoor);
  const shownIn = useCountTo(outdoor === null ? null : INDOOR, 1600);
  const particles = 5;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-sm text-ink-foreground/50">
        <p className="flex items-center gap-2">
          {live && (
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cold opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cold" />
            </span>
          )}
          {live ? 'Ude i København lige nu' : 'Ude'}
        </p>
        <p>Inde hos dig</p>
      </div>
      <div className="mt-1 flex items-center gap-3 sm:gap-5">
        <p className="text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-none tabular-nums tracking-[-0.05em] text-cold">
          {fmt(shownOut)}
        </p>
        <div className="flex flex-1 items-center gap-2 sm:gap-3" aria-hidden="true">
          <div className="heat-flow heat-flow--cold relative h-1 flex-1 overflow-hidden rounded-sm">
            {Array.from({ length: particles }, (_, i) => (
              <span key={i} style={{ animationDelay: `${(i * 1.6) / particles}s` }} />
            ))}
          </div>
          <HeatPumpIcon />
          <div className="heat-flow heat-flow--warm relative h-1 flex-1 overflow-hidden rounded-sm">
            {Array.from({ length: particles }, (_, i) => (
              <span key={i} style={{ animationDelay: `${(i * 1.6) / particles + 0.3}s` }} />
            ))}
          </div>
        </div>
        <p className="text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-none tabular-nums tracking-[-0.05em] text-copper">
          {fmt(shownIn)}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {outdoor !== null &&
          `${live ? 'Udetemperaturen i København er lige nu' : 'Ude'} ${outdoor} grader. Inde ${INDOOR} grader.`}
      </p>
    </div>
  );
}

/** Lille udedel med roterende ventilator: her bliver kold luft til varme. */
function HeatPumpIcon() {
  return (
    <svg viewBox="0 0 64 52" className="h-11 w-14 shrink-0 sm:h-14 sm:w-[4.5rem]">
      <defs>
        <linearGradient id="pump-fan" x1="0" x2="1">
          <stop offset="0" stopColor="var(--cold)" />
          <stop offset="1" stopColor="var(--copper)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="42" rx="4" fill="var(--ink-raised)" stroke="var(--ink-foreground)" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="24" cy="23" r="15" fill="none" stroke="var(--ink-foreground)" strokeOpacity="0.25" strokeWidth="1.5" />
      <g className="pump-fan">
        {[0, 120, 240].map((r) => (
          <path key={r} d="M24 23 q 5 -12 0 -13 q -6 3 0 13" fill="url(#pump-fan)" transform={`rotate(${r} 24 23)`} />
        ))}
        <circle cx="24" cy="23" r="2.2" fill="var(--ink-foreground)" />
      </g>
      {[12, 18, 24, 30, 36].map((y) => (
        <line key={y} x1="46" x2="56" y1={y} y2={y} stroke="var(--ink-foreground)" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
      ))}
      <rect x="10" y="44" width="6" height="5" rx="1" fill="var(--ink-foreground)" fillOpacity="0.35" />
      <rect x="48" y="44" width="6" height="5" rx="1" fill="var(--ink-foreground)" fillOpacity="0.35" />
    </svg>
  );
}
