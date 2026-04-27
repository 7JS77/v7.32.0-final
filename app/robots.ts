/**
 * app/robots.ts — v7.32
 * AUDIT FIX: Added /builder-preview and legal page Disallow rules.
 */
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://aurexon.at';
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/_next/',
          '/builder-preview',
          '/*/impressum',
          '/*/datenschutz',
          '/*/agb',
          '/*/haftungsausschluss',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
