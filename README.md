# Rutas RD · sitio web

Landing page y páginas legales de **Rutas RD**, la app de transporte público dominicano: conchos, guaguas, OMSA, Metro, motoconchos e interurbanas. El sitio es estático y está hecho con [Astro](https://astro.build).

| Página | Ruta | Para qué |
|---|---|---|
| Inicio | `/` | Landing: funciones, comunidad, descarga y preguntas frecuentes |
| Privacidad | `/privacidad` | Política de privacidad (App Store, Google Play, Google OAuth) |
| Términos | `/terminos` | Términos de uso |
| Soporte | `/soporte` | Preguntas frecuentes y contacto |
| Eliminar cuenta | `/eliminar-cuenta` | URL de borrado de cuenta que pide Google Play |

Los datos compartidos (nombre, correo de contacto, fecha de los textos legales, enlaces a las tiendas) están en [`src/site.ts`](src/site.ts). Cuando la app se publique, rellena `appStoreUrl` y `playStoreUrl` y los botones de "Próximamente" se convierten en enlaces.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview
```

## Despliegue en Coolify

El `Dockerfile` compila el sitio y lo sirve con nginx en el puerto 80.

1. En Coolify, crea un recurso **Public Repository** con `https://github.com/MangelSP/rutas-rd-web`, rama `main` y Build Pack **Dockerfile**.
2. Ponle el dominio `http://rutas.corewavesolutionstech.lat` con el puerto `80`. Va con `http`, como las demás apps del homelab, porque el TLS lo pone Cloudflare.
3. En Cloudflare, añade al túnel `homelab-tunnel` la ruta `rutas.corewavesolutionstech.lat` → `http://10.0.0.90`.

## URLs para las consolas

Una vez desplegado:

- **Google Auth Platform → Información de la marca**
  - Página principal: `https://rutas.corewavesolutionstech.lat`
  - Política de privacidad: `https://rutas.corewavesolutionstech.lat/privacidad`
  - Condiciones del servicio: `https://rutas.corewavesolutionstech.lat/terminos`
  - Dominio autorizado: `corewavesolutionstech.lat`
- **App Store Connect**
  - Privacy Policy URL: `/privacidad`
  - Support URL: `/soporte`
  - Marketing URL: `/`
- **Google Play Console**
  - Política de privacidad: `/privacidad`
  - Eliminación de cuenta (Seguridad de los datos): `/eliminar-cuenta`

Si la app empieza a recoger un dato nuevo, actualiza la política de privacidad y `legalUpdated` en `src/site.ts`.
