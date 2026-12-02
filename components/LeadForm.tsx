'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import { formspreeId } from '@/lib/site';

type Segment = 'privat' | 'erhverv';
type PumpType = 'luft-luft' | 'luft-vand' | 'service' | 'ved-ikke';

const typeOptions: { value: PumpType; label: string; hint: string }[] = [
  { value: 'luft-luft', label: 'Luft/luft', hint: 'Varme og køling via indedel' },
  { value: 'luft-vand', label: 'Luft/vand', hint: 'Erstatter olie-, gas- eller pillefyr' },
  { value: 'service', label: 'Service / rensning', hint: 'Eftersyn, rensning eller fejl' },
  { value: 'ved-ikke', label: 'Ved ikke endnu', hint: 'Jesper rådgiver dig' },
];

const sizeOptions = {
  privat: ['Under 80 m²', '80–130 m²', '130–180 m²', '180–250 m²', 'Over 250 m²', 'Sommerhus'],
  erhverv: ['Under 200 m²', '200–500 m²', '500–1.000 m²', 'Over 1.000 m²', 'Flere bygninger'],
};

const heatingOptions = ['Oliefyr', 'Gasfyr', 'Fjernvarme', 'Elvarme', 'Pillefyr / brænde', 'Har varmepumpe', 'Andet'];

const STEPS = 4;

export default function LeadForm({
  initialType,
  initialSegment,
  id = 'tilbud',
}: {
  initialType?: PumpType;
  initialSegment?: Segment;
  id?: string;
}) {
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(initialSegment ? 2 : 1);
  const [segment, setSegment] = useState<Segment | ''>(initialSegment ?? '');
  const [type, setType] = useState<PumpType | ''>(initialType ?? '');
  const [size, setSize] = useState('');
  const [heating, setHeating] = useState('');
  const [postcode, setPostcode] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  // Forvalg fra URL, fx /kontakt/?type=luft-vand eller ?segment=erhverv
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get('type');
    const s = p.get('segment');
    const pc = p.get('postcode');
    const sz = p.get('size');
    const ht = p.get('heating');
    const msg = p.get('message');
    if (sz) setSize(sz);
    if (ht && heatingOptions.includes(ht)) setHeating(ht);
    if (msg) setMessage(msg.slice(0, 500));
    if (pc && /^\d{4}$/.test(pc)) setPostcode(pc);
    // Kommer kunden fra boligtjekket med alt udfyldt, springes direkte til kontaktoplysninger
    if ((s === 'privat' || s === 'erhverv') && t && pc && /^\d{4}$/.test(pc) && typeOptions.some((o) => o.value === t)) {
      setSegment(s as Segment);
      setType(t as PumpType);
      setStep(4);
      return;
    }
    if (t && typeOptions.some((o) => o.value === t)) setType(t as PumpType);
    if (s === 'privat' || s === 'erhverv') {
      setSegment(s);
      setStep((cur) => (cur === 1 ? 2 : cur));
    }
  }, []);

  function go(to: number) {
    setError('');
    setStep(to);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function next() {
    if (step === 1 && !segment) return setError('Vælg privat eller erhverv.');
    if (step === 2 && !type) return setError('Vælg hvad du har brug for.');
    if (step === 3) {
      if (!/^\d{4}$/.test(postcode.trim())) return setError('Skriv et gyldigt postnummer (4 cifre).');
    }
    go(step + 1);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < STEPS) return next();
    if (name.trim().length < 2) return setError('Skriv dit navn.');
    if (phone.replace(/\D/g, '').length < 8) return setError('Skriv et telefonnummer, så Jesper kan ringe dig op.');
    if (!consent) return setError('Sæt kryds for at give samtykke til, at vi må kontakte dig.');
    if (!formspreeId) {
      return setError('Formularen er ikke sat op endnu. Ring direkte til Jesper på 22 80 00 22.');
    }
    setSending(true);
    setError('');
    const typeLabel = typeOptions.find((o) => o.value === type)?.label ?? type;
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Ny tilbudsforespørgsel: ${name} (${postcode}) – ${typeLabel}, ${segment}`,
          _gotcha: website, // honeypot: Formspree kasserer beskeder, hvor feltet er udfyldt
          Kundetype: segment,
          Behov: typeLabel,
          Størrelse: size,
          'Opvarmning i dag': heating,
          Postnummer: postcode,
          Navn: name,
          Virksomhed: company,
          Telefon: phone,
          email,
          Besked: message,
          'Sendt fra side': window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error();
      router.push('/tak/');
    } catch {
      setError('Beskeden kunne ikke sendes. Prøv igen, eller ring direkte på 22 80 00 22.');
      setSending(false);
    }
  }

  return (
    <div className="lead-form" id={id} ref={topRef}>
      <div className="progress" aria-hidden="true">
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className={i < step ? 'done' : ''} />
        ))}
      </div>
      <p className="step-label">
        Trin {step} af {STEPS} · tager under 1 minut
      </p>

      <form onSubmit={submit} noValidate>
        <input
          className="hp"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />

        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}

        {step === 1 && (
          <fieldset>
            <legend>Er det til en privat bolig eller en virksomhed?</legend>
            <div className="choices">
              {(
                [
                  ['privat', 'Privat', 'Hus, rækkehus, lejlighed eller sommerhus'],
                  ['erhverv', 'Erhverv', 'Virksomhed, kontor, skole eller institution'],
                ] as const
              ).map(([v, l, h]) => (
                <label className="choice" key={v}>
                  <input
                    type="radio"
                    name="segment"
                    value={v}
                    checked={segment === v}
                    onChange={() => {
                      setSegment(v);
                      setSize('');
                      go(2);
                    }}
                  />
                  <span>
                    {l}
                    <small>{h}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend>Hvad har du brug for?</legend>
            <div className="choices">
              {typeOptions.map((o) => (
                <label className="choice" key={o.value}>
                  <input
                    type="radio"
                    name="type"
                    value={o.value}
                    checked={type === o.value}
                    onChange={() => {
                      setType(o.value);
                      go(3);
                    }}
                  />
                  <span>
                    {o.label}
                    <small>{o.hint}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend>Fortæl lidt om {segment === 'erhverv' ? 'bygningen' : 'boligen'}</legend>
            <div className="field-row">
              <div className="field">
                <label htmlFor={`${id}-size`}>Størrelse</label>
                <select id={`${id}-size`} value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="">Vælg (valgfrit)</option>
                  {sizeOptions[segment || 'privat'].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor={`${id}-postcode`}>Postnummer *</label>
                <input
                  id={`${id}-postcode`}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={4}
                  placeholder="fx 2750"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.replace(/\D/g, ''))}
                />
              </div>
            </div>
            {type !== 'service' && (
              <div className="field">
                <label htmlFor={`${id}-heating`}>Hvad varmer du op med i dag?</label>
                <select id={`${id}-heating`} value={heating} onChange={(e) => setHeating(e.target.value)}>
                  <option value="">Vælg (valgfrit)</option>
                  {heatingOptions.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
              </div>
            )}
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend>Hvor kan Jesper kontakte dig?</legend>
            <div className="field-row">
              <div className="field">
                <label htmlFor={`${id}-name`}>Navn *</label>
                <input
                  id={`${id}-name`}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor={`${id}-phone`}>Telefon *</label>
                <input
                  id={`${id}-phone`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor={`${id}-email`}>E-mail</label>
                <input
                  id={`${id}-email`}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {segment === 'erhverv' ? (
                <div className="field">
                  <label htmlFor={`${id}-company`}>Virksomhed</label>
                  <input
                    id={`${id}-company`}
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              ) : (
                <div />
              )}
            </div>
            <div className="field">
              <label htmlFor={`${id}-message`}>Besked (valgfrit)</label>
              <textarea
                id={`${id}-message`}
                rows={3}
                placeholder="Fx ønsket placering, antal rum eller hvornår det passer dig"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <label className="consent">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>
                Ja, Husen Gruppen må kontakte mig om mit tilbud. Læs{' '}
                <Link href="/privatlivspolitik/">privatlivspolitikken</Link>.
              </span>
            </label>
          </fieldset>
        )}

        <div className="form-nav">
          {step > 1 && (
            <button type="button" className="btn btn--outline" onClick={() => go(step - 1)}>
              <ArrowLeftIcon size={15} /> Tilbage
            </button>
          )}
          {step < STEPS ? (
            <button type="button" className="btn btn--primary" onClick={next}>
              Næste <ArrowRightIcon size={15} />
            </button>
          ) : (
            <button type="submit" className="btn btn--primary" disabled={sending}>
              {sending ? 'Sender…' : 'Få mit gratis tilbud'}
            </button>
          )}
        </div>
        <p className="form-note">Uforpligtende. Du hører fra os inden for 48 timer – som regel samme dag.</p>
      </form>
    </div>
  );
}
