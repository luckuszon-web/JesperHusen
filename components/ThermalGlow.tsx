'use client';

import { useRef, type ReactNode } from 'react';

/**
 * Baggrund, hvor en varmeglød følger musen: kold blå i venstre side,
 * kobber i højre. Kun på enheder med mus; slås fra ved reduceret bevægelse (CSS).
 */
export default function ThermalGlow({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`thermal-glow ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        ref.current.style.setProperty('--gx', `${x * 100}%`);
        ref.current.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
        ref.current.style.setProperty('--gwarm', `${Math.round(x * 100)}%`);
      }}
    >
      {children}
    </div>
  );
}
