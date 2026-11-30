import type { Metadata } from 'next';
import { CtaBand, Faq, JsonLd, PageHero } from '@/components/Sections';
import { faqGroups, faqJsonLd } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'FAQ – priser og spørgsmål om varmepumper',
  description:
    'Hvad koster en varmepumpe? Hvor meget kan du spare, og hvor længe holder den? Svar på de mest stillede spørgsmål om luft/luft, luft/vand og service.',
  alternates: { canonical: '/faq/' },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqGroups.flatMap((g) => g.items))} />
      <PageHero
        eyebrow="FAQ"
        title="Spørgsmål og svar om varmepumper"
        lead="Priser, besparelser, installation og service. Finder du ikke svaret, så ring – Jesper svarer gerne."
        crumbs={[{ label: 'FAQ' }]}
      />
      <section className="section">
        <div className="container">
          <nav className="faq-nav" aria-label="Emner">
            {faqGroups.map((g) => (
              <a key={g.id} href={`#${g.id}`}>
                {g.title}
              </a>
            ))}
          </nav>
          {faqGroups.map((g) => (
            <div key={g.id} id={g.id} style={{ marginBottom: 48, scrollMarginTop: 96 }}>
              <h2>{g.title}</h2>
              <Faq items={g.items} />
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Fik du ikke svar på dit spørgsmål?" text="Ring til Jesper, eller få et uforpligtende tilbud inden for 48 timer." />
    </>
  );
}
