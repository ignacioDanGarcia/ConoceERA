import { ROUTES, isIndexable } from '../config/seo.mjs';
import { site } from '../config/site.mjs';

export function GET() {
  const base = (site.url ?? 'http://localhost:4321').replace(/\/$/, '');
  const urls = ROUTES.filter(isIndexable)
    .map((r) => `  <url><loc>${base}${r.path}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
