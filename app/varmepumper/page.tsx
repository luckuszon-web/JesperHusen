import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@/components/Icons';
import { img } from '@/lib/images';
import { CtaBand, Faq, PageHero, ProcessSteps, SavingsCompare, SolutionCards } from '@/components/Sections';
import { faqGroups } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Varmepumper – luft/luft og luft/vand på Sjælland',
  description:
    'Sammenlign luft/luft- og luft/vand-varmepumper. Priser, besparelse og rådgivning fra KMO-autoriseret installatør på hele Sjælland. Tilbud inden for 48 timer.',
  alternates: { canonical: '/varmepumper/' },
};

export default function Varmepumper() {
  return (
    <>
      <PageHero
        eyebrow="Varmepumper"
        title="Varmepumper til hus, sommerhus og virksomhed"
        lead="Vi hjælper dig med at vælge, installerer anlægget og servicerer det bagefter. Rådgivningen er gratis og en fast del af dit tilbud."
        crumbs={[{ label: 'Varmepumper' }]}
        image={img.raekkehuse}
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Luft/luft eller luft/vand?</h2>
            <p className="lead">Kort fortalt: Luft/luft supplerer eller erstatter elvarme og brændeovn. Luft/vand erstatter dit fyr.</p>
          </div>
          <div className="grid-2" style={{ marginBottom: 40 }}>
            <div className="card">
              <h3>Vælg luft/luft, hvis du …</h3>
              <ul>
                <li>har elvarme, brændeovn eller et sommerhus</li>
                <li>vil have billig varme i de største rum</li>
                <li>også vil kunne køle om sommeren</li>
                <li>ønsker en lav investering (typisk 10.000–25.000 kr.)</li>
              </ul>
              <div className="card-actions">
                <Link className="link inline-flex items-center gap-2 font-semibold" href="/varmepumper/luft-luft/">Læs om luft/luft <ArrowRightIcon size={15} /></Link>
              </div>
            </div>
            <div className="card">
              <h3>Vælg luft/vand, hvis du …</h3>
              <ul>
                <li>har olie-, gas- eller pillefyr i dag</li>
                <li>har radiatorer eller gulvvarme</li>
                <li>også skal have varmt brugsvand</li>
                <li>vil spare mest muligt på sigt (typisk 30–60 %)</li>
              </ul>
              <div className="card-actions">
                <Link className="link inline-flex items-center gap-2 font-semibold" href="/varmepumper/luft-vand/">Læs om luft/vand <ArrowRightIcon size={15} /></Link>
              </div>
            </div>
          </div>
          <SolutionCards />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Gratis rådgivning</span>
            <h2>Vi finder den rigtige størrelse og placering</h2>
            <p className="lead">
              En for lille varmepumpe kører hårdt og slides hurtigt. En for stor koster unødigt. Ved
              besigtigelsen ser vi på boligens størrelse, isolering, nuværende varmekilde og hvor ude-
              og indedel kan placeres, så de hverken larmer eller generer naboerne.
            </p>
          </div>
          <ProcessSteps />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Hvad kan du spare?</h2>
          </div>
          <SavingsCompare />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <h2>Spørgsmål om priser</h2>
          </div>
          <Faq items={faqGroups[0].items} withSchema />
        </div>
      </section>

      <div style={{ paddingTop: 72 }}>
        <CtaBand />
      </div>
    </>
  );
}
