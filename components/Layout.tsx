import Link from 'next/link';
import Image from 'next/image';
import { img } from '@/lib/images';
import { nav, site, mainCities } from '@/lib/site';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-foreground/10 bg-ink/95 text-ink-foreground backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Husen Gruppen – til forsiden">
          <Image src={img.logoHvid} alt="Husen Gruppen" height={48} className="h-12 w-auto" priority />
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-ink-foreground/80 lg:flex" aria-label="Hovedmenu">
          {nav.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className="hover:text-ink-foreground">
                  {item.label} <span className="text-xs">▾</span>
                </Link>
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="min-w-56 rounded-md border border-border bg-card p-2 text-foreground shadow-lg">
                    <Link href={item.href} className="block rounded-sm px-3 py-2 hover:bg-secondary">
                      Alle varmepumper
                    </Link>
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-sm px-3 py-2 hover:bg-secondary">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="hover:text-ink-foreground">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden rounded-md border border-ink-foreground/25 px-5 py-2.5 text-sm font-medium hover:bg-ink-foreground/10 sm:inline-flex"
          >
            ☎ {site.phoneDisplay}
          </a>
          <Link
            href="/kontakt/"
            className="hidden rounded-md bg-copper px-5 py-2.5 text-sm font-semibold text-ink hover:brightness-110 xl:inline-flex"
          >
            Få gratis tilbud
          </Link>
          <details className="group lg:hidden">
            <summary className="cursor-pointer list-none rounded-md border border-ink-foreground/25 px-4 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav
              className="absolute inset-x-0 top-full border-b border-border bg-card px-6 pb-6 pt-2 text-foreground shadow-lg"
              aria-label="Mobilmenu"
            >
              {nav.map((item) => (
                <div key={item.href}>
                  <Link href={item.href} className="block border-b border-border py-3 font-semibold">
                    {item.label}
                  </Link>
                  {item.children?.map((c) => (
                    <Link key={c.href} href={c.href} className="block border-b border-border py-3 pl-4 text-sm">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/kontakt/" className="block border-b border-border py-3 font-semibold">
                Kontakt
              </Link>
              <Link
                href="/kontakt/"
                className="mt-4 block rounded-md bg-copper py-3 text-center text-sm font-semibold text-ink"
              >
                Få gratis tilbud
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-28 text-sm text-ink-foreground/70 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src={img.logoHvid} alt="Husen Gruppen" height={80} className="mb-5 h-20 w-auto" />
          <p>Salg, installation og service af varmepumper til private og erhverv på hele Sjælland.</p>
          <div className="mt-5 inline-flex items-center gap-3 rounded-md border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-2">
            <Image src={img.kmoLogo} alt="KMO – Kølebranchens Miljøordning" height={36} className="h-9 w-auto rounded-sm" />
            <span className="font-semibold text-ink-foreground">KMO-autoriseret · ID {site.kmoId}</span>
          </div>
        </div>
        <div>
          <p className="mb-4 font-semibold text-ink-foreground">Kontakt</p>
          <ul className="space-y-2">
            <li>
              <a href={site.phoneHref} className="hover:text-ink-foreground">
                ☎ {site.phoneDisplay}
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
        ☎ Ring nu
      </a>
      <Link href="/kontakt/" className="rounded-md bg-copper py-3 text-center text-sm font-semibold text-ink">
        Få tilbud
      </Link>
    </div>
  );
}
