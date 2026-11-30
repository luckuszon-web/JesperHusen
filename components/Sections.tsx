import Link from 'next/link';
import Image, { type StaticImageData } from 'next/image';
import { img } from '@/lib/images';
import type { ReactNode } from 'react';
import { site, prices, mainCities } from '@/lib/site';
import type { FaqItem } from '@/lib/faq';
import { faqJsonLd } from '@/lib/faq';

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Samme CTA i alle sektioner: tilbud + ring. */
export function CtaButtons({ light = false }: { light?: boolean }) {
  return (
    <div className="btn-row">
      <Link className="btn btn--primary" href="/kontakt/">
        Få gratis tilbud
      </Link>
      <a className={`btn ${light ? 'btn--light' : 'btn--outline'}`} href={site.phoneHref}>
        Ring {site.phoneDisplay}
      </a>
    </div>
  );
}

export function CtaBand({
  title = 'Få et uforpligtende tilbud inden for 48 timer',
  text = 'Fast pris, fast kontaktperson og ingen ekstraregninger.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="cta-band">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/kontakt/">
              Få gratis tilbud
            </Link>
            <a className="btn btn--light" href={site.phoneHref}>
              Ring {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  const items = [
    { t: 'KMO-autoriseret', s: `ID ${site.kmoId}` },
    { t: 'Fast pris', s: 'Ingen ekstraregninger' },
    { t: 'Fast kontaktperson', s: 'Du taler med Jesper' },
    { t: 'Tilfredshedsgaranti', s: 'Vi er først færdige, når du er tilfreds' },
  ];
  return (
    <div className="trust-bar">
      <div className="container">
        <ul>
          {items.map((i) => (
            <li key={i.t}>
              {i.t === 'KMO-autoriseret' ? (
                <Image src={img.kmoLogo} alt="KMO-logo" height={36} />
              ) : (
                <span className="check" aria-hidden="true">
                  ✓
                </span>
              )}
              <div>
                {i.t}
                <small>{i.s}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const icons = {
  air: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7" strokeLinecap="round" />
    </svg>
  ),
  water: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" strokeLinejoin="round" />
    </svg>
  ),
  tool: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path
        d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6z"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export function SolutionCards() {
  const cards = [
    {
      icon: icons.air,
      image: img.luftLuftUdedel,
      alt: 'Udedel til luft/luft-varmepumpe ved et rødt træhus',
      title: 'Luft/luft-varmepumpe',
      price: prices.luftLuft,
      note: 'inkl. standardinstallation',
      text: 'Billig varme og køling i huset, sommerhuset eller på kontoret. Hurtig installation, ofte på én dag.',
      href: '/varmepumper/luft-luft/',
      type: 'luft-luft',
    },
    {
      icon: icons.water,
      image: img.luftVandUdedel,
      alt: 'Luft/vand-varmepumpe ved et gult murstenshus',
      title: 'Luft/vand-varmepumpe',
      price: prices.luftVand,
      note: 'inkl. installation',
      text: 'Erstatter olie-, gas- eller pillefyr. Varmer radiatorer, gulvvarme og brugsvand. Spar typisk 30–60 %.',
      href: '/varmepumper/luft-vand/',
      type: 'luft-vand',
    },
    {
      icon: icons.tool,
      image: img.montoerService,
      alt: 'Montør udfører service på et varmeanlæg',
      title: 'Service & rensning',
      price: prices.service,
      note: 'serviceeftersyn af luft/luft',
      text: 'Årligt eftersyn, totalrensning og fejlfinding på alle mærker. Hold forbruget nede og anlægget kørende.',
      href: '/service-og-rensning/',
      type: 'service',
    },
  ];
  return (
    <div className="grid-3">
      {cards.map((c) => (
        <article className="card card--media" key={c.title}>
          <Image src={c.image} alt={c.alt} className="card-img" sizes="(max-width: 640px) 100vw, 380px" />
          <div className="card-icon">{c.icon}</div>
          <h3>{c.title}</h3>
          <div className="price">
            {c.price}
            <small>{c.note}</small>
          </div>
          <p>{c.text}</p>
          <div className="card-actions">
            <Link className="btn btn--primary" href={`/kontakt/?type=${c.type}`}>
              Få tilbud
            </Link>
            <Link className="link" href={c.href}>
              Læs mere →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProcessSteps() {
  const steps = [
    {
      t: 'Du kontakter os',
      d: 'Udfyld formularen eller ring. Du får et uforpligtende tilbud inden for 48 timer.',
    },
    {
      t: 'Besigtigelse og fast pris',
      d: 'Vi ser på boligen, finder den rigtige løsning og giver dig en fast pris. Ingen overraskelser.',
    },
    {
      t: 'Installation',
      d: 'Vi monterer, tester og indstiller anlægget og viser dig, hvordan du bruger det.',
    },
    {
      t: 'Service',
      d: 'Vi står for årligt eftersyn, så anlægget holder længe og bruger mindst muligt strøm.',
    },
  ];
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.t}>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * Billede af Jesper (fra den nuværende hjemmeside). Sæt hasPhoto til false for at vise initialer i stedet.
 */
const hasPhoto = true;

export function JesperPhoto() {
  return (
    <div className="person-photo">
      {hasPhoto ? (
        <Image
          src={img.jesper}
          alt="Jesper Husen, indehaver af Husen Gruppen"
          sizes="(max-width: 800px) 320px, 360px"
          style={{ objectPosition: '62% 30%' }}
        />
      ) : (
        <>
          <div className="initials" aria-hidden="true">
            JH
          </div>
          <strong>Jesper Husen</strong>
          <span>Indehaver · din faste kontaktperson</span>
        </>
      )}
    </div>
  );
}

export function MeetJesper({ withLink = true }: { withLink?: boolean }) {
  return (
    <div className="person">
      <JesperPhoto />
      <div>
        <span className="eyebrow">Mød Jesper</span>
        <h2>Du har én kontaktperson fra første opkald til service</h2>
        <p>
          Jeg hedder Jesper Husen og driver Husen Gruppen. Når du ringer, er det mig, du
          taler med, og det er også mig, der står for besigtigelsen og følger op, når anlægget kører.
        </p>
        <p className="quote">
          “Jeg vil hellere bruge en ekstra time på at finde den rigtige løsning end sælge dig en
          varmepumpe, der ikke passer til dit hus.”
        </p>
        <div className="btn-row">
          <a className="btn btn--primary" href={site.phoneHref}>
            Ring til Jesper: {site.phoneDisplay}
          </a>
          {withLink && (
            <Link className="btn btn--outline" href="/om-husen-gruppen/">
              Læs mere om os
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function SavingsCompare() {
  return (
    <>
      <div className="stat-row">
        <div className="stat">
          <strong>3–5×</strong>
          <span>mere varme end den strøm, varmepumpen bruger</span>
        </div>
        <div className="stat">
          <strong>30–60 %</strong>
          <span>lavere varmeregning ved skift fra olie eller gas*</span>
        </div>
        <div className="stat">
          <strong>3–8 år</strong>
          <span>typisk tilbagebetalingstid</span>
        </div>
      </div>
      <div className="table-wrap">
        <table className="compare">
          <thead>
            <tr>
              <th scope="col">Du varmer op med i dag</th>
              <th scope="col">Kan det betale sig at skifte?</th>
              <th scope="col">Hvad du typisk kan forvente</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Oliefyr</th>
              <td>
                <span className="tag tag--good">Næsten altid</span>
              </td>
              <td>Markant lavere driftsudgift, ingen olietank og ingen påfyldning. Ofte 30–60 % besparelse.</td>
            </tr>
            <tr>
              <th scope="row">Gasfyr</th>
              <td>
                <span className="tag tag--good">I de fleste tilfælde</span>
              </td>
              <td>Lavere varmeregning og ingen gasabonnement. Mange sparer flere tusinde kroner om året.</td>
            </tr>
            <tr>
              <th scope="row">Pillefyr / brændefyr</th>
              <td>
                <span className="tag tag--good">Ofte</span>
              </td>
              <td>Intet brændsel at fylde på og ingen aske. Mere komfort og mindre arbejde.</td>
            </tr>
            <tr>
              <th scope="row">Fjernvarme</th>
              <td>
                <span className="tag tag--mid">Det afhænger</span>
              </td>
              <td>Afhænger af den lokale fjernvarmepris. I nogle områder er besparelsen stor, i andre ikke.</td>
            </tr>
            <tr>
              <th scope="row">Elvarme / elradiatorer</th>
              <td>
                <span className="tag tag--good">Ja</span>
              </td>
              <td>En varmepumpe giver 3–5 gange så meget varme for den samme mængde strøm.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="fineprint">
        *Gælder luft/vand-varmepumper. Besparelsen afhænger af boligen, dit forbrug og energipriserne.
        Vi regner det igennem for netop din bolig, når du beder om et tilbud.
      </p>
    </>
  );
}

export function AreaSection() {
  return (
    <section className="section section--navy">
      <div className="container">
        <div className="area-grid">
        <div>
        <span className="eyebrow">Område</span>
        <h2>Vi dækker hele Sjælland</h2>
        <p className="lead">
          Vi installerer og servicerer varmepumper over hele Sjælland – fra Helsingør til Næstved
          og fra København til Kalundborg.
        </p>
        <ul className="cities">
          {mainCities.map((c) => (
            <li key={c}>{c}</li>
          ))}
          <li>… og omegn</li>
        </ul>
        <CtaButtons light />
        </div>
        <Image src={img.kortSjaelland} alt="Kort over Danmark med Sjælland markeret" className="area-map" sizes="320px" />
        </div>
      </div>
    </section>
  );
}

export function Faq({ items, withSchema = false }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <div className="faq">
      {withSchema && <JsonLd data={faqJsonLd(items)} />}
      {items.map((i) => (
        <details key={i.q}>
          <summary>{i.q}</summary>
          <p>{i.a}</p>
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
    <section className={`hero page-hero${image ? ' hero--image' : ''}`}>
      {image && <Image src={image} alt="" fill priority className="hero-bg" sizes="100vw" placeholder="blur" />}
      <div className="container">
        {crumbs && (
          <nav className="breadcrumbs" aria-label="Brødkrummer">
            <Link href="/">Forside</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                {' / '}
                {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <span className="eyebrow" style={{ color: '#7fd3dd' }}>{eyebrow}</span>}
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children ?? (
          <div style={{ marginTop: 24 }}>
            <CtaButtons light />
          </div>
        )}
      </div>
    </section>
  );
}

export function AsideOffer({ type }: { type?: string }) {
  return (
    <aside className="aside-box">
      <h3>Få et fast tilbud</h3>
      <ul>
        <li>
          <span className="check">✓</span> Svar inden for 48 timer
        </li>
        <li>
          <span className="check">✓</span> Fast pris uden ekstraregninger
        </li>
        <li>
          <span className="check">✓</span> Fast kontaktperson
        </li>
        <li>
          <span className="check">✓</span> KMO-autoriseret (ID {site.kmoId})
        </li>
      </ul>
      <div className="btn-row" style={{ flexDirection: 'column' }}>
        <Link className="btn btn--primary" href={type ? `/kontakt/?type=${type}` : '/kontakt/'}>
          Få gratis tilbud
        </Link>
        <a className="btn btn--outline" href={site.phoneHref}>
          Ring {site.phoneDisplay}
        </a>
      </div>
    </aside>
  );
}
