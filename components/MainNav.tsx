'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { nav } from '@/lib/site';
import { ChevronDownIcon, MenuIcon } from './Icons';

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''));
}

export function DesktopNav() {
  const pathname = usePathname() ?? '/';
  const link = (href: string) =>
    `relative py-2 transition hover:text-ink-foreground after:absolute after:inset-x-0 after:-bottom-[23px] after:h-0.5 after:bg-ink-foreground after:transition ${
      isActive(pathname, href) ? 'text-ink-foreground after:opacity-100' : 'after:opacity-0'
    }`;
  return (
    <nav className="hidden items-center gap-8 text-sm text-ink-foreground/70 lg:flex" aria-label="Hovedmenu">
      {nav.map((item) =>
        item.children ? (
          <div key={item.href} className="group relative">
            <Link href={item.href} className={`${link(item.href)} inline-flex items-center gap-1`}>
              {item.label}
              <ChevronDownIcon size={14} className="transition group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute -left-4 top-full pt-5 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="w-72 rounded-md border border-border bg-card p-2 text-foreground shadow-xl">
                {[{ href: item.href, label: 'Alle varmepumper', desc: 'Sammenlign typer og priser' }, ...item.children].map((c) => (
                  <Link key={c.href} href={c.href} className="block rounded-sm px-3 py-2.5 hover:bg-secondary">
                    <span className="block text-sm font-semibold">{c.label}</span>
                    {'desc' in c && c.desc && <span className="block text-xs text-muted-foreground">{c.desc}</span>}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <Link key={item.href} href={item.href} className={link(item.href)}>
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  // Luk menuen, når man har valgt en side
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  return (
    <details ref={ref} className="lg:hidden">
      <summary
        className="inline-flex cursor-pointer list-none items-center gap-2 rounded-md border border-ink-foreground/25 px-4 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden"
        aria-label="Åbn menu"
      >
        <MenuIcon size={16} /> Menu
      </summary>
      <nav
        className="absolute inset-x-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-border bg-card px-6 pb-6 pt-2 text-foreground shadow-xl"
        aria-label="Mobilmenu"
      >
        {nav.map((item) => (
          <div key={item.href}>
            <Link href={item.href} className="block border-b border-border py-3.5 font-semibold">
              {item.label}
            </Link>
            {item.children?.map((c) => (
              <Link key={c.href} href={c.href} className="block border-b border-border py-3 pl-4 text-sm text-muted-foreground">
                {c.label}
              </Link>
            ))}
          </div>
        ))}
        <Link href="/kontakt/" className="block border-b border-border py-3.5 font-semibold">
          Kontakt
        </Link>
        <Link href="/kontakt/" className="mt-5 block rounded-md bg-copper py-3.5 text-center text-sm font-semibold text-ink">
          Få gratis tilbud
        </Link>
      </nav>
    </details>
  );
}
