import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privatlivspolitik',
  alternates: { canonical: '/privatlivspolitik/' },
};

export default function Privatliv() {
  return (
    <section className="section">
      <div className="container prose">
        <h1>Privatlivspolitik</h1>
        <p>
          Husen Gruppen (CVR {site.cvr}) er dataansvarlig for de oplysninger, du sender til os via
          hjemmesiden.
        </p>
        <h2>Hvilke oplysninger vi indsamler</h2>
        <p>
          Når du beder om et tilbud, modtager vi navn, telefonnummer, postnummer og eventuelt e-mail,
          virksomhedsnavn og de oplysninger om din bolig eller bygning, du selv skriver.
        </p>
        <h2>Hvad vi bruger dem til</h2>
        <p>
          Vi bruger oplysningerne til at kontakte dig og udarbejde et tilbud. Grundlaget er dit samtykke
          og vores mulighed for at gennemføre en aftale, du har bedt om. Vi sælger eller videregiver
          ikke dine oplysninger til andre.
        </p>
        <h2>Hvor længe vi gemmer dem</h2>
        <p>
          Henvendelser, der ikke fører til en aftale, slettes senest 12 måneder efter. Bliver du kunde,
          opbevarer vi oplysningerne så længe, det er nødvendigt for aftalen og efter bogføringsloven.
        </p>
        <h2>Dine rettigheder</h2>
        <p>
          Du kan altid få indsigt i, rette eller få slettet dine oplysninger og trække dit samtykke
          tilbage. Skriv til <a href={`mailto:${site.email}`}>{site.email}</a>. Du kan klage til
          Datatilsynet.
        </p>
        <h2>Cookies</h2>
        <p>Hjemmesiden bruger ikke cookies til sporing eller markedsføring.</p>
      </div>
    </section>
  );
}
