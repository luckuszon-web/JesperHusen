import Link from 'next/link';
import { site } from '@/lib/site';

export default function NotFound() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center lg:py-32">
        <p className="text-[clamp(5rem,16vw,9rem)] font-bold leading-none tracking-[-0.05em] text-cold">404</p>
        <div className="mx-auto mt-6 h-1.5 w-32 rounded-sm bg-thermal" />
        <h1 className="mt-8 text-3xl font-bold sm:text-4xl">Siden findes ikke (længere)</h1>
        <p className="mx-auto mt-4 max-w-lg text-ink-foreground/70">
          Vi har fået ny hjemmeside, så siden er måske flyttet. Prøv en af disse – eller ring direkte på{' '}
          <a href={site.phoneHref} className="font-semibold text-ink-foreground underline decoration-ink-foreground/50 underline-offset-4">
            {site.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          {[
            ['/', 'Forside'],
            ['/varmepumper/', 'Varmepumper'],
            ['/service-og-rensning/', 'Service & rensning'],
            ['/kontakt/', 'Få et tilbud'],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md border border-ink-foreground/20 px-5 py-3 hover:border-ink-foreground hover:bg-ink-foreground/5"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
