import Link from 'next/link';
import { ArrowRightIcon } from '@/components/Icons';
import Image from 'next/image';
import LeadForm from '@/components/LeadForm';
import Boligtjek from '@/components/Boligtjek';
import LiveTemp from '@/components/LiveTemp';
import ThermalGlow from '@/components/ThermalGlow';
import Reveal from '@/components/Reveal';
import HowItWorks, { EnergyEquation } from '@/components/HowItWorks';
import {
  AreaSection,
  BrandStrip,
  Btn,
  CtaBand,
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
        {/* Svagt baggrundsbillede af en varmepumpe */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src={img.luftLuftTraehus}
            alt=""
            fill
            priority
            sizes="100vw"
            data-no-grade
            className="object-cover object-[70%_40%] opacity-45 grayscale-[25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/30" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>
        <ThermalGlow>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-14 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] sm:text-5xl">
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
            <a
              href="#boligtjek"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-foreground/80 underline decoration-copper underline-offset-4 hover:text-ink-foreground"
            >
              Eller tag boligtjekket – se hvad der passer til dit hus på 1 minut
              <ArrowRightIcon size={15} />
            </a>
            <div className="mt-12 max-w-2xl">
              <LiveTemp />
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
        </ThermalGlow>
      </section>

      <TrustBar />

      {/* Billede med mærkebånd ovenpå */}
      <section className="relative flex min-h-72 items-end overflow-hidden lg:h-[42vh]">
        <Image
          src={img.heroVarmepumpe}
          alt="Varmepumpe i en have"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" aria-hidden="true" />
        <div className="relative w-full">
          <BrandStrip overlay />
        </div>
      </section>

      {/* Løsninger */}
      <section id="losninger" className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Hvilken varmepumpe passer til dig?</h2>
          </div>
          <p className="text-muted-foreground lg:max-w-md lg:justify-self-end">
            Er du i tvivl, så ring. Jesper hjælper dig med at vælge den løsning, der giver mest varme for
            pengene i netop din bolig.
          </p>
        </div>
        <Reveal className="mt-14">
          <SolutionCards />
        </Reveal>
        <p className="mt-10 text-center text-sm text-muted-foreground">
          Til virksomhed, skole eller institution?{' '}
          <Link
            href="/erhverv/"
            className="font-semibold text-foreground underline decoration-copper underline-offset-4"
          >
            Se vores erhvervsløsninger <ArrowRightIcon size={15} className="inline" />
          </Link>
        </p>
      </section>

      {/* Boligtjek */}
      <section id="boligtjek" className="scroll-mt-24 bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <Boligtjek />
          </Reveal>
        </div>
      </section>

      {/* Sådan virker en varmepumpe */}
      <section id="sadan-virker-det" className="bg-ink py-16 text-ink-foreground lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-6 max-w-3xl text-3xl font-bold sm:text-4xl">
            Den flytter varme, der allerede er i luften, ind i dit hus
          </h2>
          <Reveal>
            <HowItWorks />
          </Reveal>
          <Reveal>
            <EnergyEquation />
          </Reveal>
        </div>
      </section>

      {/* Proces */}
      <section id="proces" className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Fra første opkald til varme i huset</h2>
          <Reveal className="mt-16">
            <ProcessSteps />
          </Reveal>
        </div>
      </section>

      {/* Mød Jesper */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <Reveal>
          <MeetJesper />
        </Reveal>
      </section>

      {/* Sammenligning */}
      <section id="besparelse" className="bg-ink py-20 text-ink-foreground lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-14 max-w-3xl text-3xl font-bold sm:text-4xl">
            Varmepumpe sammenlignet med olie, gas og fjernvarme
          </h2>
          <Reveal>
            <SavingsCompare dark />
          </Reveal>
        </div>
      </section>

      <AreaSection />

      {/* FAQ */}
      <section id="faq" className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Det spørger folk os oftest om</h2>
            <Link
              href="/faq/"
              className="mt-6 inline-block text-sm font-semibold underline decoration-copper underline-offset-4"
            >
              Se alle spørgsmål og svar <ArrowRightIcon size={15} className="inline" />
            </Link>
          </div>
          <Reveal>
            <Faq items={topFaq} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
