/**
 * app/sitemap.ts — v7.32
 * AUDIT FIX: Added hreflang alternates per URL (x-default + all locales).
 */
import type { MetadataRoute } from 'next';
import { locales } from '@/lib/i18n';

const STATIC_ROUTES = [
  '',
  '/markets', '/commodities', '/intelligence', '/incoterms',
  '/about', '/contact', '/intermediation',
  '/impressum', '/datenschutz', '/agb', '/haftungsausschluss',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://aurexon.at';
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    const isDynamic = ['/markets', '/intelligence'].includes(route);
    const isHome    = route === '';
    const isLegal   = ['/impressum', '/datenschutz', '/agb', '/haftungsausschluss'].includes(route);

    const languages: Record<string, string> = {};
    for (const locale of locales) languages[locale] = `${baseUrl}/${locale}${route}`;
    languages['x-default'] = `${baseUrl}/de${route}`;

    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: now,
        changeFrequency: isDynamic ? 'hourly' : isLegal ? 'never' : isHome ? 'weekly' : 'monthly',
        priority: isHome ? 1.0 : isDynamic ? 0.9 : isLegal ? 0.2 : 0.7,
        alternates: { languages },
      });
    }
  }
  return entries;
}
