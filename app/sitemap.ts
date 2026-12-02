import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ['/', 1],
    ['/varmepumper/', 0.9],
    ['/varmepumper/luft-luft/', 0.9],
    ['/varmepumper/luft-vand/', 0.9],
    ['/boligtjek/', 0.8],
    ['/service-og-rensning/', 0.8],
    ['/erhverv/', 0.8],
    ['/kontakt/', 0.8],
    ['/faq/', 0.7],
    ['/om-husen-gruppen/', 0.6],
    ['/privatlivspolitik/', 0.2],
  ] as const;
  return paths.map(([p, priority]) => ({ url: `${site.url}${p}`, priority, lastModified: new Date() }));
}
