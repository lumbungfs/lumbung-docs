import { site } from '#lib/language.ts';
import { pages } from '#lib/pages.ts';

export const prerender = true;

export function GET() {
  const urls = ['/', '/id', ...pages.map((p) => p.href)].map((href) => `  <url><loc>${site}${href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml' } });
}
