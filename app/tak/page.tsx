import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { CheckIcon, PhoneIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Tak for din henvendelse',
  robots: { index: false },
};

export default function Tak() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center lg:py-32">
        <div className="mx-auto mb-8 grid h-16 w-16 place-items-center rounded-md bg-copper text-ink">
          <CheckIcon size={30} strokeWidth={2.5} />
        </div>
        <h1 className="text-4xl font-bold sm:text-5xl">Tak – vi har modtaget din forespørgsel</h1>
        <div className="mx-auto mt-6 h-1.5 w-32 rounded-sm bg-thermal" />
        <p className="mx-auto mt-6 max-w-lg text-lg text-ink-foreground/70">
          Jesper kontakter dig inden for 48 timer, som regel samme dag. Har du travlt, er du altid velkommen til at ringe.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-ink hover:brightness-110"
          >
            <PhoneIcon size={16} /> Ring {site.phoneDisplay}
          </a>
          <Link
            href="/faq/"
            className="inline-flex items-center rounded-md border border-ink-foreground/25 px-6 py-3.5 text-sm font-semibold hover:bg-ink-foreground/5"
          >
            Læs svar på de mest stillede spørgsmål
          </Link>
        </div>
      </div>
    </section>
  );
}
