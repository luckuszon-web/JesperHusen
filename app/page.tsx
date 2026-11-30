import Link from 'next/link';
import Image from 'next/image';
import { img } from '@/lib/images';
import LeadForm from '@/components/LeadForm';
import {
  AreaSection,
  CtaButtons,
  Faq,
  MeetJesper,
  ProcessSteps,
  SavingsCompare,
  SolutionCards,
  TrustBar,
} from '@/components/Sections';
import { topFaq } from '@/lib/faq';
import { site } from '@/lib/site';

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero hero--image">
        <Image
          src={img.heroVarmepumpe}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="hero-bg"
        />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow" style={{ color: '#7fd3dd' }}>
              Husen Gruppen · hele Sjælland
            </span>
            <h1>Varmepumper til private og erhverv på Sjælland</h1>
            <p className="lead">
              Vi sælger, installerer og servicerer luft/luft- og luft/vand-varmepumper. Du får en fast
              pris og et uforpligtende tilbud inden for 48 timer.
            </p>
            <ul className="hero-points">
              <li>
                <span className="check">✓</span> Fast pris – ingen ekstraregninger
              </li>
              <li>
                <span className="check">✓</span> Tilbud inden for 48 timer
              </li>
              <li>
                <span className="check">✓</span> KMO-autoriseret (ID {site.kmoId})
              </li>
            </ul>
            <CtaButtons light />
          </div>
          <div className="hero-card">
            <h2>Få et gratis tilbud</h2>
            <LeadForm id="hero-tilbud" />
          </div>
        </div>
      </section>

      {/* 2. Tillidsbjælke */}
      <TrustBar />

      {/* 3. Vælg din løsning */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Vælg din løsning</span>
            <h2>Hvilken varmepumpe passer til dig?</h2>
            <p className="lead">
              Er du i tvivl, så ring. Jesper hjælper dig med at vælge den løsning, der giver mest
              varme for pengene i netop din bolig.
            </p>
          </div>
          <SolutionCards />
          <p style={{ textAlign: 'center', marginTop: 28 }}>
            Til virksomhed, skole eller institution?{' '}
            <Link href="/erhverv/">
              <strong>Se vores erhvervsløsninger →</strong>
            </Link>
          </p>
        </div>
      </section>

      {/* 4. Sådan foregår det */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sådan foregår det</span>
            <h2>Fra første opkald til varme i huset</h2>
          </div>
          <ProcessSteps />
          <div style={{ marginTop: 32 }}>
            <CtaButtons />
          </div>
        </div>
      </section>

      {/* 5. Mød Jesper */}
      <section className="section">
        <div className="container">
          <MeetJesper />
        </div>
      </section>

      {/* 6. Hvad kan du spare? */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Hvad kan du spare?</span>
            <h2>Varmepumpe sammenlignet med olie, gas og fjernvarme</h2>
            <p className="lead">
              En varmepumpe henter gratis varme fra udeluften. Derfor bruger den langt mindre energi
              end et traditionelt fyr.
            </p>
          </div>
          <SavingsCompare />
          <div style={{ marginTop: 28 }}>
            <CtaButtons />
          </div>
        </div>
      </section>

      {/* 7. Område */}
      <AreaSection />

      {/* 8. Top 6 FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Ofte stillede spørgsmål</span>
            <h2>Det spørger folk os oftest om</h2>
          </div>
          <Faq items={topFaq} />
          <p style={{ marginTop: 24 }}>
            <Link href="/faq/">
              <strong>Se alle spørgsmål og svar →</strong>
            </Link>
          </p>
        </div>
      </section>

      {/* 9. Afsluttende tilbudsformular */}
      <section className="section section--navy" id="tilbud-bund">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Uforpligtende tilbud</span>
            <h2>Få en fast pris inden for 48 timer</h2>
            <p className="lead">
              Svar på fire korte spørgsmål, så ringer Jesper dig op. Hellere tale med det samme? Ring{' '}
              <a href={site.phoneHref} style={{ color: '#fff', fontWeight: 700 }}>
                {site.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <div className="form-wrap">
            <LeadForm id="bund-tilbud" />
          </div>
        </div>
      </section>
    </>
  );
}
