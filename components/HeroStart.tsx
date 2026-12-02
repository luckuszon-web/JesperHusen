'use client';

import Link from 'next/link';
import { useState } from 'react';
import AddressLookup, { type BbrResult } from './AddressLookup';
import { ArrowRightIcon, PhoneIcon } from './Icons';
import { site } from '@/lib/site';

export const BOLIGTJEK_EVENT = 'boligtjek:address';

/** Startkort i toppen: adressen først, derefter glider siden ned til boligtjekket. */
export default function HeroStart() {
  const [picked, setPicked] = useState(false);

  const goToBoligtjek = (r?: BbrResult) => {
    if (r) window.dispatchEvent(new CustomEvent<BbrResult>(BOLIGTJEK_EVENT, { detail: r }));
    setTimeout(
      () => document.getElementById('boligtjek')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      r ? 700 : 0,
    );
  };

  return (
    <div className="rounded-md border border-border bg-card p-6 text-card-foreground shadow-2xl sm:p-8">
      <p className="text-sm font-semibold text-primary">Gratis boligtjek · 1 minut</p>
      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Hvad passer til dit hus?</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Skriv din adresse, så finder vi boligens data og giver dig en anbefaling med pris og besparelse.
      </p>

      <AddressLookup
        className="mt-6"
        label="Din adresse"
        onResult={(r) => {
          setPicked(true);
          goToBoligtjek(r);
        }}
      />

      <button
        type="button"
        onClick={() => goToBoligtjek()}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-ink transition hover:brightness-110"
      >
        {picked ? 'Se din anbefaling' : 'Start boligtjekket'} <ArrowRightIcon size={16} />
      </button>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-sm">
        <span className="text-muted-foreground">Vil du hellere tale med Jesper?</span>
        <span className="flex items-center gap-4">
          <a href={site.phoneHref} className="inline-flex items-center gap-1.5 font-semibold">
            <PhoneIcon size={15} /> {site.phoneDisplay}
          </a>
          <Link href="/kontakt/" className="font-semibold underline underline-offset-4">
            Få et tilbud
          </Link>
        </span>
      </div>
    </div>
  );
}
