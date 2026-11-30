import type { Metadata } from 'next';
import { AsideOffer, CtaBand, Faq, PageHero, SavingsCompare } from '@/components/Sections';
import { faqGroups } from '@/lib/faq';
import Image from 'next/image';
import { img } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Luft/vand-varmepumpe – erstat olie- og gasfyr',
  description:
    'Luft/vand-varmepumpe fra ca. 80.000 kr. inkl. installation. Erstatter olie-, gas- og pillefyr og sparer typisk 30–60 %. KMO-autoriseret, fast pris, tilbud på 48 timer.',
  alternates: { canonical: '/varmepumper/luft-vand/' },
};

export default function LuftVand() {
  return (
    <>
      <PageHero
        eyebrow="Luft/vand-varmepumpe"
        title="Luft/vand-varmepumpe – sig farvel til olie- og gasfyret"
        lead="Fra ca. 80.000 kr. inkl. installation. Varmer radiatorer, gulvvarme og brugsvand – og sparer typisk 30–60 % på varmeregningen."
        crumbs={[{ href: '/varmepumper/', label: 'Varmepumper' }, { label: 'Luft/vand' }]}
        image={img.luftVandUdedel}
      />
      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2>Sådan virker en luft/vand-varmepumpe</h2>
            <p>
              Varmepumpen henter energi fra udeluften og overfører den til vandet i dit
              centralvarmeanlæg. Den erstatter dit fyr helt og laver også varmt brugsvand. Du beholder
              typisk dine radiatorer og din gulvvarme.
            </p>
            <Image
              src={img.montoerRoer}
              alt="Montør tilslutter rør og pumpe til varmeanlægget"
              className="prose-img prose-img--tall"
              sizes="(max-width: 900px) 100vw, 700px"
            />
            <h2>Det får du</h2>
            <ul>
              <li>Erstatter olie-, gas- og pillefyr</li>
              <li>Typisk 30–60 % lavere varmeudgift end olie og gas</li>
              <li>Ingen olietank, gasabonnement, påfyldning eller aske</li>
              <li>Virker med radiatorer – bedst med gulvvarme</li>
              <li>Levetid på typisk 15–20 år med årlig service</li>
              <li>Kan kombineres med solceller</li>
            </ul>
            <h2>Pris og installation</h2>
            <p>
              En luft/vand-varmepumpe koster typisk <strong>80.000–150.000 kr. inkl. installation</strong>,
              afhængigt af husets størrelse og varmesystem. Selve installationen tager typisk 2–5
              arbejdsdage. Vi fjerner gerne det gamle fyr og fortæller dig om eventuelle
              tilskudsordninger, der gælder lige nu.
            </p>
            <h2>Hvad kan du spare?</h2>
            <SavingsCompare />
            <h2 style={{ marginTop: 40 }}>Spørgsmål og svar</h2>
            <Faq items={faqGroups[2].items} withSchema />
          </div>
          <AsideOffer type="luft-vand" />
        </div>
      </section>
      <CtaBand title="Få en fast pris på at skifte dit fyr" />
    </>
  );
}
