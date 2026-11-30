import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { PageHero } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontakt / Få et gratis tilbud på varmepumpe',
  description:
    'Få et uforpligtende tilbud på en varmepumpe inden for 48 timer. Ring til Jesper på 22 80 00 22 eller udfyld formularen. Fast pris, KMO-autoriseret.',
  alternates: { canonical: '/kontakt/' },
};

export default function Kontakt() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Få et gratis tilbud inden for 48 timer"
        lead="Svar på fire korte spørgsmål, så kontakter Jesper dig. Det er helt uforpligtende."
        crumbs={[{ label: 'Kontakt' }]}
      >
        <span />
      </PageHero>
      <section className="section section--soft">
        <div className="container two-col">
          <div className="form-wrap" style={{ margin: 0, boxShadow: 'var(--shadow)' }}>
            <LeadForm id="kontakt-tilbud" />
          </div>
          <aside className="aside-box">
            <h3>Hellere tale med det samme?</h3>
            <p>
              <a className="btn btn--primary" href={site.phoneHref} style={{ width: '100%' }}>
                Ring {site.phoneDisplay}
              </a>
            </p>
            <ul>
              <li><span className="check">✓</span> Du taler direkte med Jesper</li>
              <li><span className="check">✓</span> Fast pris – ingen ekstraregninger</li>
              <li><span className="check">✓</span> Tilfredshedsgaranti</li>
            </ul>
            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '18px 0' }} />
            <p style={{ margin: 0 }}>
              <strong>Husen Gruppen</strong>
              <br />
              {site.streetAddress ? (
                <>
                  {site.streetAddress}, {site.postalCode} {site.city}
                  <br />
                </>
              ) : null}
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              CVR {site.cvr}
              <br />
              <strong>KMO-autoriseret · ID {site.kmoId}</strong>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
