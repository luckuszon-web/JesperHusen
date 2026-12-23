import Link from 'next/link';
import Image from 'next/image';
import { img } from '@/lib/images';
import { site, mainCities } from '@/lib/site';
import { DesktopNav, MobileNav } from './MainNav';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, ShieldIcon } from './Icons';

export function Header() {
  return (
    <>
      {/* Infobjælke (kun desktop) */}
      <div className="hidden border-b border-ink-foreground/10 bg-ink text-xs text-ink-foreground/60 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2">
          <ul className="flex items-center gap-6">
            <li className="inline-flex items-center gap-2">
              <ShieldIcon size={14} className="text-ink-foreground/50" /> KMO-autoriseret · ID {site.kmoId}
            </li>
            <li className="inline-flex items-center gap-2">
              <ClockIcon size={14} className="text-ink-foreground/50" /> Uforpligtende tilbud inden for 48 timer
            </li>
            <li className="hidden items-center gap-2 lg:inline-flex">
              <MapPinIcon size={14} className="text-ink-foreground/50" /> Installation og service på hele Sjælland
            </li>
          </ul>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-ink-foreground">
            <MailIcon size={14} /> {site.email}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-ink-foreground/10 bg-ink/95 text-ink-foreground backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Husen Gruppen – til forsiden">
            <Image src={img.logoHvid} alt="Husen Gruppen" height={48} className="h-12 w-auto" priority />
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-md border border-ink-foreground/20 px-4 py-2.5 text-sm font-medium transition hover:border-ink-foreground/40 hover:bg-ink-foreground/5 sm:inline-flex"
            >
              <PhoneIcon size={15} />
              <span className="tabular-nums">{site.phoneDisplay}</span>
            </a>
            <Link
              href="/kontakt/"
              className="hidden rounded-md bg-copper px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110 xl:inline-flex"
            >
              Få gratis tilbud
            </Link>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-28 text-sm text-ink-foreground/70 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src={img.logoHvid} alt="Husen Gruppen" height={80} className="mb-5 h-20 w-auto" />
          <p>Salg, installation og service af varmepumper til private og erhverv på hele Sjælland.</p>
          <a
            href="https://kmo.dk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`KMO-autoriseret, ID ${site.kmoId} – åbner kmo.dk i en ny fane`}
            className="mt-5 inline-flex items-center gap-3 rounded-md border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-2 transition hover:border-ink-foreground/40 hover:bg-ink-foreground/10"
          >
            <Image src={img.kmoLogo} alt="" height={36} className="h-9 w-auto rounded-sm" />
            <span className="font-semibold text-ink-foreground">KMO-autoriseret · ID {site.kmoId}</span>
          </a>
        </div>
        <div>
          <p className="mb-4 font-semibold text-ink-foreground">Kontakt</p>
          <ul className="space-y-2">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-ink-foreground">
                <PhoneIcon size={14} /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink-foreground">
                {site.email}
              </a>
            </li>
            {site.streetAddress && (
              <li>
                {site.streetAddress}, {site.postalCode} {site.city}
              </li>
            )}
            <li>CVR {site.cvr}</li>
          </ul>
        </div>
        <div>
          <p className="mb-4 font-semibold text-ink-foreground">Ydelser</p>
          <ul className="space-y-2">
            {[
              ['/varmepumper/luft-luft/', 'Luft/luft-varmepumpe'],
              ['/varmepumper/luft-vand/', 'Luft/vand-varmepumpe'],
              ['/service-og-rensning/', 'Service & rensning'],
              ['/erhverv/', 'Erhverv & institutioner'],
              ['/om-husen-gruppen/', 'Om Husen Gruppen'],
              ['/faq/', 'FAQ'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-ink-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 font-semibold text-ink-foreground">Område</p>
          <p>{mainCities.join(', ')} og resten af Sjælland.</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs">
          <span>
            © {new Date().getFullYear()} Husen Gruppen · CVR {site.cvr} · KMO ID {site.kmoId} · Hele Sjælland
          </span>
          <Link href="/privatlivspolitik/" className="hover:text-ink-foreground">
            Privatlivspolitik
          </Link>
        </div>
      </div>
    </footer>
  );
}

/** Fast bjælke i bunden på mobil, så det altid er ét tryk at ringe. */
export function CallBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-card/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden"
      role="region"
      aria-label="Hurtig kontakt"
    >
      <a href={site.phoneHref} className="rounded-md border border-border py-3 text-center text-sm font-semibold">
        <span className="inline-flex items-center gap-2">
          <PhoneIcon size={16} /> Ring nu
        </span>
      </a>
      <Link href="/kontakt/" className="rounded-md bg-copper py-3 text-center text-sm font-semibold text-ink">
        Få tilbud
      </Link>
    </div>
  );
}
