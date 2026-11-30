'use client';

import { useEffect, useRef, useState } from 'react';

const FALLBACK = -4;
const INDOOR = 21;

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
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    fetch('https://api.open-meteo.com/v1/forecast?latitude=55.68&longitude=12.57&current=temperature_2m&timezone=Europe%2FCopenhagen', {
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const t = d?.current?.temperature_2m;
        if (typeof t !== 'number') throw new Error();
        setOutdoor(Math.round(t));
        setLive(true);
      })
      .catch(() => setOutdoor(FALLBACK))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, []);

  const shownOut = useCountTo(outdoor);
  const shownIn = useCountTo(outdoor === null ? null : INDOOR, 1600);
  // Jo koldere ude, jo flere "partikler" løber gennem strømmen
  const particles = 7;

  return (
    <div>
      <div className="flex items-end gap-4 sm:gap-6">
        <div className="leading-none">
          <p className="flex items-center gap-2 text-sm text-ink-foreground/50">
            {live && (
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cold opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cold" />
              </span>
            )}
            {live ? 'Ude i København lige nu' : 'Ude'}
          </p>
          <p className="text-[clamp(2.75rem,6vw,4.5rem)] font-bold tabular-nums tracking-[-0.05em] text-cold">
            {fmt(shownOut)}
          </p>
        </div>
        <div className="heat-flow relative mb-3.5 h-1 flex-1 overflow-hidden rounded-sm bg-thermal" aria-hidden="true">
          {Array.from({ length: particles }, (_, i) => (
            <span key={i} style={{ animationDelay: `${(i * 2.4) / particles}s` }} />
          ))}
        </div>
        <div className="text-right leading-none">
          <p className="text-sm text-ink-foreground/50">Inde hos dig</p>
          <p className="text-[clamp(2.75rem,6vw,4.5rem)] font-bold tabular-nums tracking-[-0.05em] text-copper">
            {fmt(shownIn)}
          </p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {outdoor !== null &&
          `${live ? 'Udetemperaturen i København er lige nu' : 'Ude'} ${outdoor} grader. Inde ${INDOOR} grader.`}
      </p>
    </div>
  );
}
