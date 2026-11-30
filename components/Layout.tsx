import Link from 'next/link';
import Image from 'next/image';
import { img } from '@/lib/images';
import { nav, site, mainCities } from '@/lib/site';

export function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo" aria-label="Husen Gruppen – til forsiden">
          <Image src={img.logoGroen} alt="Husen Gruppen" height={54} priority className="logo-img" />
          <span className="logo-text">Varmepumper på hele Sjælland</span>
        </Link>

        <nav className="main-nav" aria-label="Hovedmenu">
          {nav.map((item) =>
            item.children ? (
              <div className="nav-item" key={item.href}>
                <Link href={item.href}>{item.label} ▾</Link>
                <div className="nav-sub">
                  <Link href={item.href}>Alle varmepumper</Link>
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="header-cta">
          <a className="header-phone" href={site.phoneHref}>
            ☎ {site.phoneDisplay}
          </a>
          <Link className="btn btn--primary" href="/kontakt/">
            Få gratis tilbud
          </Link>
          <details className="mobile-menu">
            <summary>Menu</summary>
            <nav aria-label="Mobilmenu">
              {nav.map((item) => (
                <div key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                  {item.children?.map((c) => (
                    <Link key={c.href} href={c.href} className="sub">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/kontakt/">Kontakt</Link>
              <Link className="btn btn--primary" href="/kontakt/">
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
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Image src={img.logoHvid} alt="Husen Gruppen" height={90} className="footer-logo" />
            <p>
              Salg, installation og service af varmepumper til private og erhverv. Vi kører ud til opgaver på hele Sjælland.
            </p>
            <div className="kmo-badge">
              <Image src={img.kmoLogo} alt="KMO – Kølebranchens Miljøordning" height={40} />
              KMO-autoriseret · ID {site.kmoId}
            </div>
          </div>
          <div>
            <h3>Kontakt</h3>
            <ul>
              <li>
                <a href={site.phoneHref}>Tlf. {site.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {site.streetAddress ? (
                <li>
                  {site.streetAddress}, {site.postalCode} {site.city}
                </li>
              ) : null}
              <li>CVR {site.cvr}</li>
            </ul>
          </div>
          <div>
            <h3>Ydelser</h3>
            <ul>
              <li>
                <Link href="/varmepumper/luft-luft/">Luft/luft-varmepumpe</Link>
              </li>
              <li>
                <Link href="/varmepumper/luft-vand/">Luft/vand-varmepumpe</Link>
              </li>
              <li>
                <Link href="/service-og-rensning/">Service &amp; rensning</Link>
              </li>
              <li>
                <Link href="/erhverv/">Erhverv &amp; institutioner</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Område</h3>
            <p>{mainCities.slice(0, 8).join(', ')} og resten af Sjælland.</p>
            <ul>
              <li>
                <Link href="/om-husen-gruppen/">Om Husen Gruppen</Link>
              </li>
              <li>
                <Link href="/faq/">FAQ</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Husen Gruppen · CVR {site.cvr} · KMO ID {site.kmoId}
          </span>
          <Link href="/privatlivspolitik/">Privatlivspolitik</Link>
        </div>
      </div>
    </footer>
  );
}

/** Fast bjælke i bunden på mobil, så det altid er ét tryk at ringe. */
export function CallBar() {
  return (
    <div className="call-bar" role="region" aria-label="Hurtig kontakt">
      <a className="btn btn--call" href={site.phoneHref}>
        ☎ Ring nu
      </a>
      <Link className="btn btn--primary" href="/kontakt/">
        Få tilbud
      </Link>
    </div>
  );
}
