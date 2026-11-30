import Link from 'next/link';
import Image from 'next/image';
import LeadForm from '@/components/LeadForm';
import Calculator from '@/components/Calculator';
import {
  AreaSection,
  Btn,
  CtaBand,
  Eyebrow,
  Faq,
  MeetJesper,
  ProcessSteps,
  SavingsCompare,
  SolutionCards,
  TrustBar,
} from '@/components/Sections';
import { img } from '@/lib/images';
import { topFaq } from '@/lib/faq';
import { site } from '@/lib/site';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-14 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-7">
            <div className="flex items-end gap-6" aria-hidden="true">
              <div className="leading-none">
                <p className="text-sm text-ink-foreground/50">Ude</p>
                <p className="text-[clamp(4rem,11vw,9rem)] font-bold tracking-[-0.05em] text-cold">−4°</p>
              </div>
              <div className="mb-6 h-1.5 flex-1 rounded-sm bg-thermal" />
              <div className="text-right leading-none">
                <p className="text-sm text-ink-foreground/50">Inde</p>
                <p className="text-[clamp(4rem,11vw,9rem)] font-bold tracking-[-0.05em] text-copper">21°</p>
              </div>
            </div>
            <h1 className="mt-10 max-w-2xl text-4xl font-bold leading-[1.08] sm:text-5xl">
              Varmepumper til private og erhverv på Sjælland
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-foreground/70">
              En varmepumpe henter varme fra udeluften – også når det fryser. Vi sælger, installerer og
              servicerer den, til fast pris og med tilbud inden for 48 timer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="#tilbud">Få gratis tilbud</Btn>
              <Btn href={site.phoneHref} variant="ghost">
                Ring {site.phoneDisplay}
              </Btn>
            </div>
            <div className="mt-12 grid max-w-2xl grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-t border-ink-foreground/15 pt-8">
              <Image
                src={img.jesper}
                alt="Jesper Husen"
                width={64}
                height={64}
                className="h-16 w-16 rounded-md object-cover"
                style={{ objectPosition: '62% 30%' }}
              />
              <p className="min-w-0 text-sm text-ink-foreground/75">
                “Når du ringer, er det mig du taler med – og mig der kommer ud og kigger.”
                <span className="block pt-1 font-semibold text-ink-foreground">Jesper Husen, indehaver</span>
              </p>
            </div>
          </div>
          <div id="tilbud" className="scroll-mt-24 lg:col-span-5 lg:pt-6">
            <div className="rounded-md border border-border bg-card p-6 text-card-foreground shadow-lg sm:p-8">
              <LeadForm id="hero-tilbud" />
            </div>
          </div>
        </div>
        <div className="relative h-[38vh] min-h-64 w-full">
          <Image
            src={img.heroVarmepumpe}
            alt="Varmepumpe i en have"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <TrustBar />

      {/* Løsninger */}
      <section id="losninger" className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>Vælg din løsning</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">Hvilken varmepumpe passer til dig?</h2>
          </div>
          <p className="text-muted-foreground lg:max-w-md lg:justify-self-end">
            Er du i tvivl, så ring. Jesper hjælper dig med at vælge den løsning, der giver mest varme for
            pengene i netop din bolig.
          </p>
        </div>
        <div className="mt-14">
          <SolutionCards />
        </div>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Til virksomhed, skole eller institution?{' '}
          <Link
            href="/erhverv/"
            className="font-semibold text-foreground underline decoration-copper underline-offset-4"
          >
            Se vores erhvervsløsninger →
          </Link>
        </p>
      </section>

      {/* Proces */}
      <section id="proces" className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Sådan foregår det</Eyebrow>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Fra første opkald til varme i huset</h2>
          <div className="mt-16">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* Mød Jesper */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <MeetJesper />
      </section>

      {/* Beregner */}
      <section id="beregner" className="mx-auto max-w-7xl px-6 pb-20 lg:pb-28">
        <Calculator />
      </section>

      {/* Sammenligning */}
      <section id="besparelse" className="bg-ink py-20 text-ink-foreground lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Hvad kan du spare?</Eyebrow>
          <h2 className="mb-14 max-w-3xl text-3xl font-bold sm:text-4xl">
            Varmepumpe sammenlignet med olie, gas og fjernvarme
          </h2>
          <SavingsCompare dark />
        </div>
      </section>

      <AreaSection />

      {/* FAQ */}
      <section id="faq" className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Ofte stillede spørgsmål</Eyebrow>
            <h2 className="text-3xl font-bold sm:text-4xl">Det spørger folk os oftest om</h2>
            <Link
              href="/faq/"
              className="mt-6 inline-block text-sm font-semibold underline decoration-copper underline-offset-4"
            >
              Se alle spørgsmål og svar →
            </Link>
          </div>
          <Faq items={topFaq} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
