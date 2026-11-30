import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import Image from 'next/image';
import { img } from '@/lib/images';
import { CtaButtons, PageHero, ProcessSteps } from '@/components/Sections';

export const metadata: Metadata = {
  title: 'Varmepumper til erhverv, skoler, institutioner og kontorer',
  description:
    'Varmepumper til virksomheder, kontorer, skoler og institutioner på Sjælland. Lavere driftsudgifter, bedre indeklima og fast serviceaftale. KMO-autoriseret.',
  alternates: { canonical: '/erhverv/' },
};

const segments = [
  {
    t: 'Kontorer',
    image: img.kontorbygning,
    alt: 'Moderne kontorbygning i glas',
    d: 'Et behageligt arbejdsmiljø året rundt – varme om vinteren og køling om sommeren, i små og store kontorer.',
  },
  {
    t: 'Skoler',
    image: img.skole,
    alt: 'Luftfoto af en skole med skolegård og sportsplads',
    d: 'Bedre indeklima for elever og ansatte og lavere energiudgifter til driften, i både nye og ældre bygninger.',
  },
  {
    t: 'Institutioner',
    image: img.institution,
    alt: 'Luftfoto af en institution med have og gårdmiljø',
    d: 'Driftssikre anlæg til daginstitutioner, plejehjem og lignende, hvor komfort og stabil drift er afgørende.',
  },
  {
    t: 'Virksomheder & butikker',
    image: img.raekkehuse,
    alt: 'Række af nyere bygninger med græsplæne',
    d: 'Lavere driftsomkostninger og komfortable rammer for medarbejdere og kunder – fra værksted til butik.',
  },
];

export default function Erhverv() {
  return (
    <>
      <PageHero
        eyebrow="Erhverv"
        title="Varmepumper til virksomheder, skoler og institutioner"
        lead="Lavere energiudgifter og et bedre indeklima. Vi rådgiver, installerer og står for den løbende service – med én fast kontaktperson."
        crumbs={[{ label: 'Erhverv' }]}
        image={img.skole}
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Løsninger til alle typer bygninger</h2>
          </div>
          <div className="grid-4">
            {segments.map((s) => (
              <div className="card card--media" key={s.t}>
                <Image src={s.image} alt={s.alt} className="card-img" sizes="(max-width: 640px) 100vw, 280px" />
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2>Derfor vælger erhvervskunder Husen Gruppen</h2>
              <ul className="hero-points" style={{ color: 'var(--ink)' }}>
                <li><span className="check">✓</span> Én fast kontaktperson gennem hele projektet</li>
                <li><span className="check">✓</span> Fast pris – nemt at budgettere</li>
                <li><span className="check">✓</span> Installation planlagt, så driften forstyrres mindst muligt</li>
                <li><span className="check">✓</span> Serviceaftaler, der forebygger driftsstop</li>
                <li><span className="check">✓</span> KMO-autoriseret (ID 11614)</li>
              </ul>
              <CtaButtons />
            </div>
            <div className="form-wrap" style={{ boxShadow: 'var(--shadow)' }}>
              <h3>Få et erhvervstilbud</h3>
              <LeadForm id="erhverv-tilbud" initialSegment="erhverv" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Sådan foregår det</h2>
          </div>
          <ProcessSteps />
        </div>
      </section>
    </>
  );
}
