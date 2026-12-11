// Descarga una captura de la red publicada (rutas, paradas y geometría) para la prueba web estática.
// Uso: node scripts/fetch-network.mjs   (usa la API de producción con una sesión de invitado)
import { writeFile } from 'node:fs/promises';

const API = process.env.RUTAS_API ?? 'https://api-rutas.corewavesolutionstech.lat/v1';
const g = await (await fetch(`${API}/guest`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ device_hash: 'web-landing-build-0001' }),
})).json();
const H = { 'X-Guest-Token': g.guest_token };
const get = async (p) => {
  const r = await fetch(`${API}${p}`, { headers: H });
  if (!r.ok) throw new Error(`${p}: ${r.status}`);
  return r.json();
};

const items = [];
for (let page = 1; ; page++) {
  const r = await get(`/routes?limit=50&page=${page}`);
  items.push(...r.items);
  if (!r.has_more) break;
}
const network = await get('/routes/network');
const routes = [];
for (const it of items) {
  const d = await get(`/routes/${it.id}`);
  routes.push({
    id: d.id, name: d.name, popular_name: d.popular_name, mode: d.mode, scope: d.scope, city: it.city,
    color: d.color, fares: d.fares, frequency_min: d.frequency_min, service_hours: d.service_hours,
    operator: d.operator?.name ?? null,
    variants: d.variants.map((v) => ({ ...v, stops: v.stops.map(({ name, lat, lng, kind, seq }) => ({ name, lat, lng, kind, seq })) })),
  });
}
await writeFile(new URL('../src/data/network.json', import.meta.url), JSON.stringify({ generated: new Date().toISOString(), routes, network }) + '\n');
console.log(`${routes.length} rutas, ${network.features.length} trazados`);
