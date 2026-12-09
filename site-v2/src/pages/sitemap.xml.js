import { allRoutes } from '../lib/routes.js';
import { site } from '../data/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = allRoutes()
    .map((p) => `  <url><loc>${new URL(p, site.url).href}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
