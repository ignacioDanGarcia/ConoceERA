import { site } from '../config/site.mjs';

export function GET() {
  const base = (site.url ?? 'http://localhost:4321').replace(/\/$/, '');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
