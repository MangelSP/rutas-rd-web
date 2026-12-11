/** Datos del sitio compartidos por todas las páginas. */
export const SITE = {
  name: 'Rutas RD',
  tagline: 'El transporte público dominicano, claro y al día.',
  url: 'https://rutas.corewavesolutionstech.lat',
  company: 'CoreWave Solutions',
  email: 'corewave.solutions.tech@gmail.com',
  country: 'República Dominicana',
  /** Fecha de la última revisión de los textos legales. */
  legalUpdated: '8 de diciembre de 2026',
  /** Se rellenan cuando la app esté publicada en las tiendas. */
  appStoreUrl: '',
  playStoreUrl: '',
  /** Video de demostración (MP4 en public/ o URL). Vacío = se muestra "Próximamente". */
  demoVideoUrl: '/videos/rutasrd-demo-16x9.mp4',
  /** App web (Flutter Web, sin iniciar sesión). Mientras esté vacío, «Probar» lleva a la prueba ligera (/prueba). */
  webAppUrl: 'https://app-rutas.corewavesolutionstech.lat',
  demoPosterUrl: '/videos/rutasrd-demo-poster.jpg',
};

/** Destino del botón «Probar en la web». */
export const WEB_APP_HREF = SITE.webAppUrl || '/prueba';
