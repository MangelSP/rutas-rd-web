import data from '../data/network.json';

export interface Parada { name: string; lat: number; lng: number; kind: string; seq: number }
export interface Variante { id: string; headsign: string | null; direction: string; length_m: number | null; stops: Parada[]; geometry: { type: 'LineString'; coordinates: [number, number][] } | null }
export interface Ruta {
  id: string; slug: string; name: string; popular_name: string | null; mode: string; scope: string; city: string;
  color: string | null; fares: { amount?: number; label?: string }[]; frequency_min: number | null; service_hours: string | null;
  operator: string | null; variants: Variante[];
}

export const MODOS: Record<string, { label: string; color: string; icon: string }> = {
  concho: { label: 'Carro público', color: '#1d5fb8', icon: '🚗' },
  guagua: { label: 'Guagua', color: '#e07b00', icon: '🚌' },
  interurbana: { label: 'Interurbana', color: '#0f8b6d', icon: '🛣️' },
  metro: { label: 'Metro', color: '#7a4ee6', icon: '🚇' },
  teleferico: { label: 'Teleférico', color: '#d8561c', icon: '🚡' },
  omsa: { label: 'OMSA', color: '#c0262d', icon: '🚍' },
};
export const modo = (m: string) => MODOS[m] ?? { label: m, color: '#1d5fb8', icon: '🚏' };

const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const RUTAS: Ruta[] = (data.routes as unknown as Omit<Ruta, 'slug'>[]).map((r) => ({
  ...r,
  slug: `${slugify(r.name)}-${r.id.slice(0, 6)}`,
}));
export const GENERADO: string = data.generated;

/** Datos ligeros que la página de prueba lleva al navegador. */
export function paraMapa(rutas: Ruta[]) {
  return rutas.map((r) => ({
    slug: r.slug, name: r.name, mode: r.mode, city: r.city, color: modo(r.mode).color,
    variants: r.variants.map((v) => ({
      headsign: v.headsign, direction: v.direction, km: v.length_m ? Math.round(v.length_m / 100) / 10 : null,
      line: (v.geometry?.coordinates ?? []).map(([lng, lat]) => [lat, lng]),
      stops: v.stops.map((s) => [s.lat, s.lng, s.name]),
    })),
  }));
}
