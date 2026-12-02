import type { APIRoute } from 'astro';
import { navigation } from '../data/site';

export const GET: APIRoute = ({ site, url }) => {
  const base = site ?? new URL(url.origin);
  const paths = [...navigation.map((item) => item.href), '/resume/'];
  const entries = paths
    .map(
      (pathname) =>
        `  <url>\n    <loc>${new URL(pathname, base).toString()}</loc>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
