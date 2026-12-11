import type { APIRoute } from 'astro';
import { RUTAS } from '../lib/red';

const paths = ['/', '/prueba', '/rutas', ...RUTAS.filter((r) => r.variants.some((v) => (v.geometry?.coordinates.length ?? 0) > 1)).map((r) => `/rutas/${r.slug}`), '/privacidad', '/terminos', '/soporte', '/eliminar-cuenta'];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
