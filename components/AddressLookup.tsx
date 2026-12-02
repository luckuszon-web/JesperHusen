'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { bbrEnabled, lookupBbr, postcodeFromTitle, searchAddresses, type AddressHit, type BbrResult } from '@/lib/bbr';
import { CheckIcon, MapPinIcon } from './Icons';

export type { BbrResult };

type Status = 'idle' | 'loading' | 'done' | 'nodata' | 'error';

/** Adressesøgning via Adressevælgeren; ved valg hentes boligdata fra BBR (Datafordeleren). */
export default function AddressLookup({
  onResult,
  label = (
    <>
      Slå din adresse op <span className="font-normal text-muted-foreground">(valgfrit)</span>
    </>
  ),
  preset,
  className = 'mt-8',
}: {
  onResult: (r: BbrResult) => void;
  label?: React.ReactNode;
  /** Udfylder feltet udefra, fx når adressen er valgt i toppen af siden */
  preset?: string;
  className?: string;
}) {
  const id = useId();
  const [text, setText] = useState('');
  const [hits, setHits] = useState<AddressHit[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [street, setStreet] = useState<{ vejnavn: string; postnr?: string } | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const inputRef = useRef<HTMLInputElement>(null);
  const skipSearch = useRef(false);

  useEffect(() => {
    if (preset) {
      skipSearch.current = true;
      setText(preset);
      setStatus('idle');
    }
  }, [preset]);

  // Søg med lille forsinkelse, mens man skriver
  useEffect(() => {
    if (skipSearch.current) {
      skipSearch.current = false;
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      searchAddresses(text, ctrl.signal)
        .then((found) => {
          // Har man valgt en vej i et bestemt postnummer, vises kun husnumre derfra
          const filtered = street?.postnr
            ? found.filter((f) => f.type !== 'husnummer' || postcodeFromTitle(f.titel) === street.postnr)
            : found;
          setHits(filtered);
          setActive(-1);
          setOpen(filtered.length > 0);
        })
        .catch(() => {});
    }, 180);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [text, street]);

  async function choose(hit: AddressHit) {
    if (hit.type !== 'husnummer') {
      // Vej valgt: fortsæt med husnummer
      setStreet({ vejnavn: hit.vejnavn ?? hit.titel, postnr: hit.postnr });
      setText(`${hit.vejnavn ?? hit.titel} `);
      inputRef.current?.focus();
      return;
    }
    skipSearch.current = true;
    setText(hit.titel);
    setOpen(false);
    setStreet(null);
    const postcode = postcodeFromTitle(hit.titel);
    if (!bbrEnabled) {
      onResult({ address: hit.titel, postcode });
      setStatus('nodata');
      return;
    }
    setStatus('loading');
    try {
      const bbr = await lookupBbr(hit.id);
      onResult({ address: hit.titel, postcode, ...(bbr ?? {}) });
      setStatus(bbr ? 'done' : 'nodata');
    } catch {
      onResult({ address: hit.titel, postcode });
      setStatus('error');
    }
  }

  const listId = `${id}-list`;

  return (
    <div className={`relative ${className}`}>
      <label htmlFor={`${id}-input`} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative mt-2">
        <MapPinIcon size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          ref={inputRef}
          id={`${id}-input`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder="Vejnavn og husnummer, fx Algade 12, Roskilde"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setStatus('idle');
            if (street && !e.target.value.startsWith(street.vejnavn)) setStreet(null);
          }}
          onFocus={() => hits.length && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (!open || !hits.length) return;
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => (a + 1) % hits.length);
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => (a <= 0 ? hits.length - 1 : a - 1));
            } else if (e.key === 'Enter' && active >= 0) {
              e.preventDefault();
              choose(hits[active]);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          className="w-full rounded-md border border-input bg-background py-3 pl-11 pr-4 text-sm outline-none focus:border-primary"
        />
      </div>

      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-md border border-border bg-card py-1 shadow-xl"
        >
          {hits.map((h, i) => (
            <li
              key={h.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(h);
              }}
              onMouseEnter={() => setActive(i)}
              className={`cursor-pointer px-4 py-2.5 text-sm ${i === active ? 'bg-secondary' : ''}`}
            >
              {h.titel}
              {h.type !== 'husnummer' && <span className="ml-2 text-xs text-muted-foreground">vælg husnummer →</span>}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">
        {status === 'loading' && 'Henter boligdata fra BBR …'}
        {status === 'done' && (
          <span className="inline-flex items-center gap-1 text-foreground">
            <CheckIcon size={14} className="text-primary" /> Boligdata hentet fra BBR. Ret gerne, hvis noget ikke passer.
          </span>
        )}
        {status === 'nodata' && 'Vi fandt ikke boligdata automatisk – udfyld resten nedenfor.'}
        {status === 'error' && 'BBR svarer ikke lige nu – udfyld resten nedenfor.'}
      </p>
    </div>
  );
}
