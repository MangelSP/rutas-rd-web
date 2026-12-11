import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface RutaMapa {
  slug: string; name: string; mode: string; city: string; color: string;
  variants: { headsign: string | null; direction: string; km: number | null; line: [number, number][]; stops: [number, number, string][] }[];
}

export function crearMapa(el: HTMLElement) {
  const map = L.map(el, { zoomControl: true, scrollWheelZoom: true }).setView([18.9, -70.1], 8);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  return map;
}

/** Dibuja rutas; devuelve el grupo y una función para quitarlas. */
export function dibujar(map: L.Map, rutas: RutaMapa[], opts: { resaltar?: string; alClick?: (slug: string) => void } = {}) {
  const grupo = L.featureGroup().addTo(map);
  for (const r of rutas) {
    const activa = !opts.resaltar || opts.resaltar === r.slug;
    for (const v of r.variants) {
      if (v.line.length < 2) continue;
      const linea = L.polyline(v.line, {
        color: r.color, weight: activa ? 5 : 3, opacity: activa ? 0.9 : 0.35,
        dashArray: v.direction === 'vuelta' ? '2 8' : undefined,
      }).addTo(grupo);
      linea.bindTooltip(`${r.name}${v.headsign ? ' · ' + v.headsign : ''}`, { sticky: true });
      if (opts.alClick) linea.on('click', () => opts.alClick!(r.slug));
    }
    if (activa) {
      const vistas = new Set<string>();
      for (const v of r.variants) for (const [lat, lng, name] of v.stops) {
        const k = `${lat.toFixed(5)},${lng.toFixed(5)}`;
        if (vistas.has(k)) continue;
        vistas.add(k);
        L.circleMarker([lat, lng], { radius: 6, color: '#fff', weight: 2, fillColor: r.color, fillOpacity: 1 })
          .bindTooltip(name).addTo(grupo);
      }
    }
  }
  return grupo;
}

export function compartir(titulo: string, url: string, aviso: HTMLElement | null) {
  const msg = (t: string) => { if (aviso) { aviso.textContent = t; setTimeout(() => (aviso.textContent = ''), 2500); } };
  if (navigator.share) navigator.share({ title: titulo, url }).catch(() => {});
  else navigator.clipboard?.writeText(url).then(() => msg('Enlace copiado'), () => msg(url));
}
