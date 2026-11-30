import type { Metadata } from 'next';
import { AsideOffer, BrandStrip, CtaBand, Faq, PageHero } from '@/components/Sections';
import { faqGroups } from '@/lib/faq';
import { prices } from '@/lib/site';
import Image from 'next/image';
import { img } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Service og rensning af varmepumpe – alle mærker',
  description:
    'Serviceeftersyn af luft/luft-varmepumpe fra 900 kr. + moms. Totalrensning, inspektion og fejlfinding på alle mærker på Sjælland. Ring 22 80 00 22.',
  alternates: { canonical: '/service-og-rensning/' },
};

export default function Service() {
  return (
    <>
      <PageHero
        eyebrow="Service & rensning"
        title="Service og rensning af varmepumper"
        lead={`Serviceeftersyn ${prices.service}. Vi servicerer alle mærker – også selvom vi ikke selv har installeret anlægget.`}
        crumbs={[{ label: 'Service & rensning' }]}
        image={img.montoerService}
      />
      <BrandStrip />
      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <h2>Hvorfor service?</h2>
            <p>
              En varmepumpe, der ikke bliver vedligeholdt, mister effekt og bruger mere strøm. Et årligt
              eftersyn holder forbruget nede, forebygger driftsstop og forlænger anlæggets levetid.
            </p>
            <div className="grid-2" style={{ margin: '28px 0' }}>
              <div className="card">
                <h3>Serviceeftersyn</h3>
                <div className="price">{prices.service}</div>
                <ul>
                  <li>Rensning af filtre og indedel</li>
                  <li>Kontrol af udedel og afløb</li>
                  <li>Test af drift og ydeevne</li>
                  <li>Tager typisk 30–60 minutter</li>
                </ul>
              </div>
              <div className="card">
                <h3>Totalrensning</h3>
                <div className="price">Pris efter aftale</div>
                <ul>
                  <li>Grundig rensning af ventilator og varmeveksler</li>
                  <li>Fjerner sur og muggen lugt</li>
                  <li>Bedre indeklima og luftstrøm</li>
                  <li>Anbefales ved lugt eller nedsat effekt</li>
                </ul>
              </div>
              <div className="card">
                <h3>Inspektion</h3>
                <ul>
                  <li>Gennemgang af alle nøgledele</li>
                  <li>Måling af ydeevne og energieffektivitet</li>
                  <li>Ærlig vurdering af anlæggets tilstand</li>
                </ul>
              </div>
              <div className="card">
                <h3>Fejlfinding og reparation</h3>
                <ul>
                  <li>Anlægget varmer eller køler ikke</li>
                  <li>Fejlkoder, støj eller drypper</li>
                  <li>Stopper af sig selv</li>
                </ul>
              </div>
            </div>
            <Image
              src={img.montoerRoer}
              alt="Montør kontrollerer manometre og rør på et varmeanlæg"
              className="prose-img prose-img--tall"
              sizes="(max-width: 900px) 100vw, 700px"
            />
            <h2>Vi servicerer alle mærker</h2>
            <p>Daikin, Panasonic, Mitsubishi, Samsung, Toshiba, Hyundai, Gree og andre.</p>
            <h2>Spørgsmål og svar</h2>
            <Faq items={faqGroups[3].items} withSchema />
          </div>
          <AsideOffer type="service" />
        </div>
      </section>
      <CtaBand title="Book service på din varmepumpe" text="Ring til Jesper, eller udfyld formularen, så finder vi en tid." />
    </>
  );
}
