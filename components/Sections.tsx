import Link from 'next/link';
import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import { img } from '@/lib/images';
import { site, prices, mainCities } from '@/lib/site';
import type { FaqItem } from '@/lib/faq';
import { faqJsonLd } from '@/lib/faq';
import { ArrowRightIcon, CheckIcon, ShieldIcon, TagIcon, UserIcon } from './Icons';

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Redaktionel overskrift over sektioner, fx "01 — Løsninger". */
export function Eyebrow({ children, n }: { children: ReactNode; n?: string }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
      {n && <span className="tabular-nums">{n}</span>}
      <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
      {children}
    </p>
  );
}

type BtnVariant = 'solid' | 'ghost' | 'dark';

export function Btn({
  href,
  children,
  variant = 'solid',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  className?: string;
}) {
  const v = {
    solid: 'bg-copper text-ink hover:brightness-110',
    ghost: 'border border-current/25 hover:bg-current/5',
    dark: 'bg-ink text-ink-foreground hover:bg-primary/90',
  }[variant];
  const cls = `inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition ${v} ${className}`;
  return href.startsWith('/') ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

/** Samme CTA i alle sektioner: tilbud + ring. */
export function CtaButtons({ light = false, type }: { light?: boolean; type?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Btn href={type ? `/kontakt/?type=${type}` : '/kontakt/'}>Få gratis tilbud</Btn>
      <Btn href={site.phoneHref} variant={light ? 'ghost' : 'dark'}>
        Ring {site.phoneDisplay}
      </Btn>
    </div>
  );
}

export function CtaBand({
  title = 'Få en fast pris inden for 48 timer',
  text = 'Svar på fire korte spørgsmål, så ringer Jesper dig op. Hellere tale med det samme?',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
      <div className="rounded-md bg-ink px-8 py-16 text-center text-ink-foreground sm:px-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-lg text-ink-foreground/70">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Btn href="/kontakt/">Få gratis tilbud</Btn>
          <Btn href={site.phoneHref} variant="ghost">
            Ring {site.phoneDisplay}
          </Btn>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
        <div className="flex items-center gap-3">
          <Image src={img.kmoLogo} alt="KMO-logo" height={40} className="h-10 w-auto shrink-0 rounded-sm" />
          <div className="min-w-0">
            <p className="text-sm font-semibold">KMO-autoriseret</p>
            <p className="text-xs text-muted-foreground">ID {site.kmoId}</p>
          </div>
        </div>
        {(
          [
            ['Fast pris', 'Ingen ekstraregninger', TagIcon],
            ['Fast kontaktperson', 'Du taler med Jesper', UserIcon],
            ['Tilfredshedsgaranti', 'Færdig når du er tilfreds', ShieldIcon],
          ] as const
        ).map(([a, b, Icon]) => (
          <div key={a} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-accent text-copper">
              <Icon size={18} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold">{a}</p>
              <p className="text-xs text-muted-foreground">{b}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const solutions = [
  {
    id: 'luft-luft',
    title: 'Luft/luft-varmepumpe',
    price: prices.luftLuft,
    note: 'inkl. standardinstallation',
    text: 'Billig varme og køling i huset, sommerhuset eller på kontoret. Hurtig installation, ofte på én dag.',
    image: img.luftLuftUdedel,
    alt: 'Udedel til luft/luft-varmepumpe ved et rødt træhus',
    href: '/varmepumper/luft-luft/',
  },
  {
    id: 'luft-vand',
    title: 'Luft/vand-varmepumpe',
    price: prices.luftVand,
    note: 'inkl. installation',
    text: 'Erstatter olie-, gas- eller pillefyr. Varmer radiatorer, gulvvarme og brugsvand. Spar typisk 30–60 %.',
    image: img.luftVandUdedel,
    alt: 'Luft/vand-varmepumpe ved et gult murstenshus',
    href: '/varmepumper/luft-vand/',
  },
  {
    id: 'service',
    title: 'Service & rensning',
    price: prices.service,
    note: 'serviceeftersyn af luft/luft',
    text: 'Årligt eftersyn, totalrensning og fejlfinding på alle mærker. Hold forbruget nede og anlægget kørende.',
    image: img.montoerService,
    alt: 'Montør udfører service på et varmeanlæg',
    href: '/service-og-rensning/',
  },
];

export function SolutionCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {solutions.map((s) => (
        <article
          key={s.id}
          className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition duration-500 hover:border-foreground/30"
        >
          <Link href={s.href} className="relative block aspect-[4/3] overflow-hidden">
            <Image
              src={s.image}
              alt={s.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </Link>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="text-2xl font-semibold">
              <Link href={s.href}>{s.title}</Link>
            </h3>
            <p className="mt-3 font-semibold text-copper">
              {s.price} <span className="text-sm font-normal text-muted-foreground">{s.note}</span>
            </p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            <div className="mt-6 flex items-center justify-between gap-4 text-sm font-semibold">
              <Link href={`/kontakt/?type=${s.id}`} className="inline-flex items-center gap-2">
                Få tilbud <ArrowRightIcon size={16} className="transition group-hover:translate-x-1" />
              </Link>
              <Link href={s.href} className="text-muted-foreground hover:text-foreground">
                Læs mere
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

const steps = [
  ['Du kontakter os', 'Udfyld formularen eller ring. Du får et uforpligtende tilbud inden for 48 timer.'],
  ['Besigtigelse og fast pris', 'Vi ser på boligen, finder den rigtige løsning og giver dig en fast pris. Ingen overraskelser.'],
  ['Installation', 'Vi monterer, tester og indstiller anlægget og viser dig, hvordan du bruger det.'],
  ['Service', 'Vi står for årligt eftersyn, så anlægget holder længe og bruger mindst muligt strøm.'],
];

export function ProcessSteps() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">
      {steps.map(([t, d], i) => (
        <li key={t} className="bg-card p-8">
          <span className="grid h-9 w-9 place-items-center rounded-sm bg-ink text-sm font-bold text-ink-foreground">
            {i + 1}
          </span>
          <h3 className="mt-6 text-xl font-semibold">{t}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function MeetJesper({ withLink = true }: { withLink?: boolean }) {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md">
        <Image
          src={img.jesper}
          alt="Jesper Husen, indehaver af Husen Gruppen"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          style={{ objectPosition: '62% 30%' }}
        />
      </div>
      <div>
        <Eyebrow n="04">Mød Jesper</Eyebrow>
        <h2 className="text-3xl font-bold sm:text-4xl">Du har én kontaktperson fra første opkald til service</h2>
        <p className="mt-6 text-muted-foreground">
          Jeg hedder Jesper Husen og driver Husen Gruppen. Når du ringer, er det mig, du taler med, og det er
          også mig, der står for besigtigelsen og følger op, når anlægget kører.
        </p>
        <blockquote className="mt-8 border-l-2 border-copper pl-6 text-xl leading-relaxed text-foreground">
          “Jeg vil hellere bruge en ekstra time på at finde den rigtige løsning end sælge dig en varmepumpe,
          der ikke passer til dit hus.”
        </blockquote>
        <div className="mt-10 flex flex-wrap gap-3">
          <Btn href={site.phoneHref} variant="dark">
            Ring til Jesper: {site.phoneDisplay}
          </Btn>
          {withLink && (
            <Btn href="/om-husen-gruppen/" variant="ghost">
              Læs mere om os
            </Btn>
          )}
        </div>
      </div>
    </div>
  );
}

const compare = [
  ['Oliefyr', 'Næsten altid', 'Markant lavere driftsudgift, ingen olietank og ingen påfyldning. Ofte 30–60 % besparelse.'],
  ['Gasfyr', 'I de fleste tilfælde', 'Lavere varmeregning og intet gasabonnement. Mange sparer flere tusinde kroner om året.'],
  ['Pillefyr / brændefyr', 'Ofte', 'Intet brændsel at fylde på og ingen aske. Mere komfort og mindre arbejde.'],
  ['Fjernvarme', 'Det afhænger', 'Afhænger af den lokale fjernvarmepris. I nogle områder er besparelsen stor, i andre ikke.'],
  ['Elvarme / elradiatorer', 'Ja', 'En varmepumpe giver 3–5 gange så meget varme for den samme mængde strøm.'],
];

/** Sammenligning med olie, gas og fjernvarme. `dark` til brug på mørk baggrund. */
export function SavingsCompare({ dark = false }: { dark?: boolean }) {
  const line = dark ? 'border-ink-foreground/10' : 'border-border';
  const soft = dark ? 'text-ink-foreground/70' : 'text-muted-foreground';
  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          ['3–5×', 'mere varme end den strøm, varmepumpen bruger'],
          ['30–60 %', 'lavere varmeregning ved skift fra olie eller gas*'],
          ['3–8 år', 'typisk tilbagebetalingstid'],
        ].map(([a, b]) => (
          <div key={a} className={`rounded-md border p-8 ${line} ${dark ? 'bg-ink-foreground/5' : 'bg-card'}`}>
            <p className="text-5xl font-bold text-copper">{a}</p>
            <p className={`mt-3 text-sm ${soft}`}>{b}</p>
          </div>
        ))}
      </div>
      <div className={`mt-10 overflow-x-auto rounded-md border ${line} ${dark ? '' : 'bg-card'}`}>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead
            className={`text-xs uppercase tracking-wider ${dark ? 'bg-ink-foreground/5 text-ink-foreground/60' : 'bg-secondary text-muted-foreground'}`}
          >
            <tr>
              <th className="px-6 py-4 font-medium">Du varmer op med i dag</th>
              <th className="px-6 py-4 font-medium">Kan det betale sig?</th>
              <th className="px-6 py-4 font-medium">Hvad du typisk kan forvente</th>
            </tr>
          </thead>
          <tbody>
            {compare.map(([a, b, c]) => (
              <tr key={a} className={`border-t ${line}`}>
                <td className="px-6 py-5 font-semibold">{a}</td>
                <td className="px-6 py-5 font-semibold text-copper">{b}</td>
                <td className={`px-6 py-5 ${soft}`}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={`mt-6 max-w-3xl text-xs ${dark ? 'text-ink-foreground/50' : 'text-muted-foreground'}`}>
        *Gælder luft/vand-varmepumper. Besparelsen afhænger af boligen, dit forbrug og energipriserne. Vi
        regner det igennem for netop din bolig, når du beder om et tilbud.
      </p>
    </>
  );
}

export function AreaSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
      <div>
        <Eyebrow n="06">Område</Eyebrow>
        <h2 className="text-3xl font-bold sm:text-4xl">Vi dækker hele Sjælland</h2>
        <p className="mt-6 text-muted-foreground">Fra Helsingør til Næstved og fra København til Kalundborg.</p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {mainCities.map((c) => (
            <li key={c} className="rounded-md border border-border bg-card px-4 py-2 text-sm">
              {c}
            </li>
          ))}
          <li className="rounded-md px-4 py-2 text-sm text-muted-foreground">… og omegn</li>
        </ul>
        <div className="mt-10">
          <CtaButtons />
        </div>
      </div>
      <div className="rounded-md bg-ink p-10">
        <Image
          src={img.kortSjaelland}
          alt="Kort over Danmark med Sjælland markeret"
          data-no-grade
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="mx-auto h-auto w-full max-w-sm"
        />
      </div>
    </section>
  );
}

export function Faq({ items, withSchema = false }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {withSchema && <JsonLd data={faqJsonLd(items)} />}
      {items.map((i) => (
        <details key={i.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {i.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border transition group-open:rotate-45 group-open:border-copper group-open:text-copper">
              +
            </span>
          </summary>
          <p className="mt-4 pr-12 text-sm leading-relaxed text-muted-foreground">{i.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  image,
}: {
  image?: StaticImageData;
  eyebrow?: string;
  title: string;
  lead: string;
  crumbs?: { href?: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-14 lg:pb-20 lg:pt-20">
        {crumbs && (
          <nav className="mb-8 text-sm text-ink-foreground/50" aria-label="Brødkrummer">
            <Link href="/" className="hover:text-ink-foreground">
              Forside
            </Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                {' / '}
                {c.href ? (
                  <Link href={c.href} className="hover:text-ink-foreground">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-ink-foreground/80">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] sm:text-5xl">{title}</h1>
        <div className="mt-6 h-1.5 w-32 rounded-sm bg-thermal" />
        <p className="mt-6 max-w-2xl text-lg text-ink-foreground/70">{lead}</p>
        {children ?? (
          <div className="mt-8">
            <CtaButtons light />
          </div>
        )}
      </div>
      {image && (
        <div className="relative h-[30vh] min-h-56 w-full">
          <Image src={image} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover" />
        </div>
      )}
    </section>
  );
}

export function AsideOffer({ type }: { type?: string }) {
  return (
    <aside className="aside-box">
      <p className="text-xl font-semibold">Få et fast tilbud</p>
      <ul>
        {['Svar inden for 48 timer', 'Fast pris uden ekstraregninger', 'Fast kontaktperson', `KMO-autoriseret (ID ${site.kmoId})`].map(
          (t) => (
            <li key={t}>
              <span className="check" /> {t}
            </li>
          ),
        )}
      </ul>
      <div className="flex flex-col gap-3">
        <Btn href={type ? `/kontakt/?type=${type}` : '/kontakt/'}>Få gratis tilbud</Btn>
        <Btn href={site.phoneHref} variant="dark">
          Ring {site.phoneDisplay}
        </Btn>
      </div>
    </aside>
  );
}

const brands = ['Daikin', 'Panasonic', 'Mitsubishi', 'Samsung', 'Toshiba', 'Hyundai', 'Gree'];

/** Mærkebånd: hvilke mærker vi servicerer (fra FAQ'en). Vist som tekst, ikke logoer. */
export function BrandStrip() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:gap-12">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground lg:max-w-48">
          Vi servicerer alle førende mærker
        </p>
        <ul className="flex flex-1 flex-wrap items-center justify-between gap-x-10 gap-y-4">
          {brands.map((b) => (
            <li key={b} className="text-xl font-bold tracking-tight text-foreground/35 sm:text-2xl">
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
