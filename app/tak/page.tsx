import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tak for din henvendelse',
  robots: { index: false },
};

export default function Tak() {
  return (
    <section className="section">
      <div className="container prose" style={{ textAlign: 'center', margin: '0 auto' }}>
        <div className="check" style={{ width: 64, height: 64, fontSize: 30, margin: '0 auto 20px' }}>✓</div>
        <h1>Tak – vi har modtaget din forespørgsel</h1>
        <p className="lead" style={{ margin: '0 auto 24px' }}>
          Jesper kontakter dig inden for 48 timer, som regel samme dag. Har det travlt, er du altid
          velkommen til at ringe på <a href={site.phoneHref}>{site.phoneDisplay}</a>.
        </p>
        <Link className="btn btn--outline" href="/faq/">Læs svar på de mest stillede spørgsmål</Link>
      </div>
    </section>
  );
}
