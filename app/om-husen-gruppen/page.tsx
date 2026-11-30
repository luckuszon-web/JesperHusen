import type { Metadata } from 'next';
import { CtaBand, MeetJesper, PageHero } from '@/components/Sections';
import { site } from '@/lib/site';
import Image from 'next/image';
import { img } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Om Husen Gruppen – Jesper Husen, varmepumper på hele Sjælland',
  description:
    'Husen Gruppen drives af Jesper Husen. KMO-autoriseret installation og service af varmepumper på hele Sjælland med fast pris og fast kontaktperson.',
  alternates: { canonical: '/om-husen-gruppen/' },
};

const values = [
  {
    t: 'Personlig service',
    d: 'Du har én fast kontaktperson fra første opkald til service. Ingen callcenter og ingen, der ikke kender din sag.',
  },
  {
    t: 'Gennemsigtige priser',
    d: 'Du får en fast pris, før vi går i gang. Den pris, vi aftaler, er den, du betaler – uden ekstraregninger.',
  },
  {
    t: 'Høj kvalitet',
    d: 'Vi går op i detaljerne og leverer med tilfredshedsgaranti. Vi er først færdige, når du er tilfreds.',
  },
];

export default function Om() {
  return (
    <>
      <PageHero
        eyebrow="Om os"
        title="Om Husen Gruppen"
        lead="En virksomhed, der kun laver én ting: varmepumper – og laver den ordentligt."
        crumbs={[{ label: 'Om Husen Gruppen' }]}
        image={img.montoerService}
      />
      <section className="section">
        <div className="container">
          <MeetJesper withLink={false} />
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Vores værdier</span>
            <h2>Derfor vælger kunderne Husen Gruppen</h2>
          </div>
          <div className="grid-3">
            {values.map((v) => (
              <div className="card" key={v.t}>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <Image src={img.kmoLogo} alt="KMO – Kølebranchens Miljøordning" height={90} style={{ marginBottom: 16 }} />
          <h2>KMO-autoriseret</h2>
          <p>
            Husen Gruppen er autoriseret af Kølebranchens Miljøordning (KMO) med ID{' '}
            <strong>{site.kmoId}</strong>. Det betyder, at vi lovligt må arbejde med kølemidler og
            installere varmepumper efter gældende regler – og at du er sikret en korrekt og miljørigtig
            installation.
          </p>
          <h2>Firmaoplysninger</h2>
          <ul>
            <li>Husen Gruppen</li>
            <li>CVR {site.cvr}</li>
            <li>KMO ID {site.kmoId}</li>
            <li>
              Tlf. <a href={site.phoneHref}>{site.phoneDisplay}</a> ·{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
