import type { Metadata } from 'next';
import { AsideOffer, CtaBand, Faq, PageHero } from '@/components/Sections';
import { faqGroups } from '@/lib/faq';
import Image from 'next/image';
import { img } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Luft/luft-varmepumpe – pris og installation på Sjælland',
  description:
    'Luft/luft-varmepumpe fra ca. 10.000 kr. inkl. standardinstallation. Varme og køling til hus og sommerhus. KMO-autoriseret, fast pris, tilbud inden for 48 timer.',
  alternates: { canonical: '/varmepumper/luft-luft/' },
};

export default function LuftLuft() {
  return (
    <>
      <PageHero
        eyebrow="Luft/luft-varmepumpe"
        title="Luft/luft-varmepumpe – billig varme og køling"
        lead="Fra ca. 10.000 kr. inkl. standardinstallation. Perfekt til huse med elvarme eller brændeovn og til sommerhuse, der skal holdes frostfri."
        crumbs={[{ href: '/varmepumper/', label: 'Varmepumper' }, { label: 'Luft/luft' }]}
        image={img.luftLuftUdedel}
      />
      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2>Sådan virker en luft/luft-varmepumpe</h2>
            <p>
              Udedelen henter varme fra udeluften – også når det fryser – og indedelen blæser den
              varme luft ind i boligen. For hver kWh strøm får du 3–5 kWh varme. Om sommeren kan
              samme anlæg køle.
            </p>
            <Image
              src={img.luftLuftTraehus}
              alt="Udedel til luft/luft-varmepumpe monteret på et træhus"
              className="prose-img"
              sizes="(max-width: 900px) 100vw, 700px"
            />
            <h2>Fordele</h2>
            <ul>
              <li>Lav investering og hurtig installation – ofte klaret på én dag</li>
              <li>Varmer typisk 60–180 m² pr. indedel, afhængigt af planløsning</li>
              <li>Virker ned til ca. -20 til -25 grader</li>
              <li>Frostsikring på 8–10 grader – ideelt til sommerhuse</li>
              <li>Køling om sommeren og filtrering af støv og pollen</li>
              <li>Styring via fjernbetjening eller app</li>
            </ul>
            <h2>Pris</h2>
            <p>
              En luft/luft-varmepumpe koster typisk <strong>10.000–25.000 kr. inkl. standardinstallation</strong>.
              Prisen afhænger af model, størrelse og rørføring. Du får en fast pris efter besigtigelsen
              – den pris, vi aftaler, er den, du betaler.
            </p>
            <h2>Mærker</h2>
            <p>
              Vi arbejder med kendte kvalitetsmærker som Daikin, Panasonic, Mitsubishi, Samsung og Gree
              og anbefaler den model, der passer til dit hus og dit budget.
            </p>
            <h2>Spørgsmål og svar</h2>
            <Faq items={faqGroups[1].items} withSchema />
          </div>
          <AsideOffer type="luft-luft" />
        </div>
      </section>
      <CtaBand title="Klar til billigere varme?" />
    </>
  );
}
