import type { Metadata } from 'next';
import Boligtjek from '@/components/Boligtjek';
import { CtaBand, PageHero } from '@/components/Sections';

export const metadata: Metadata = {
  title: 'Boligtjek – hvilken varmepumpe passer til dit hus?',
  description:
    'Slå din adresse op og få på 1 minut en personlig anbefaling: luft/luft eller luft/vand, pris, besparelse og tilbagebetalingstid. Gratis og uforpligtende.',
  alternates: { canonical: '/boligtjek/' },
};

export default function BoligtjekPage() {
  return (
    <>
      <PageHero
        title="Boligtjek: Hvilken varmepumpe passer til dit hus?"
        lead="Slå din adresse op, eller svar på fire spørgsmål. Du får med det samme en personlig anbefaling med pris, besparelse og tilbagebetalingstid."
        crumbs={[{ label: 'Boligtjek' }]}
      >
        <span />
      </PageHero>
      <section className="bg-secondary py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Boligtjek />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
