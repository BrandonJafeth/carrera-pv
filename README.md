# Carrera y Caminata Pueblo Viejo 2026

Sitio estático del evento (domingo 27 de diciembre de 2026, 7:00 a. m., Pueblo Viejo, Guanacaste).

Stack: Astro 7 · Tailwind CSS 4 (`@tailwindcss/vite`, tokens en `@theme`) · MapLibre GL JS (carga diferida) · sin frameworks de UI.

## Comandos

| Comando           | Qué hace                                         |
| ----------------- | ------------------------------------------------ |
| `npm install`     | Instala dependencias (Node ≥ 22.23.4)            |
| `npm run dev`     | Servidor local en `http://localhost:4321`        |
| `npm run check`   | Revisión de tipos (`astro check`)                |
| `npm run build`   | `astro check` + build estático en `dist/`        |
| `npm run preview` | Sirve `dist/` localmente                         |

## Dónde se editan los datos

Todo el contenido factual vive en `src/data/`; las páginas no repiten datos.

- `site.ts`: fecha y hora, precios, SINPE, URL del formulario, contactos, Instagram, reel, imagen del hero, estado de la ruta.
- `site.ts` → `event.finished`: `true` cuando la carrera ya se corrió. La portada muestra «Gracias, Pueblo Viejo» con fotos de la edición (`components/home/PostRaceHome.astro`), se cierran inscripciones y pagos, y el botón principal lleva a buscar fotos. Para la próxima edición: actualizar fechas y precios y ponerlo en `false` (vuelve `PreRaceHome.astro`).
- `gallery.ts`: fotos (URL de Cloudinary, `width`/`height` reales, `alt`, `edition: '2025' | '2026'`). En `/galeria` cada año es una pestaña; mientras 2026 no tenga fotos muestra «Esperando la salida» (y «Revelando las fotos» después del 27 de diciembre). `home: true` marca las 6 que salen en la portada. Las transformaciones (`f_auto,q_auto,w_…`) se agregan solas con `cld()`; pega la URL original.
- `packages.ts`: qué incluye cada paquete.
- `sponsors.ts`: patrocinadores (agrega `logo` cuando existan logos).
- `route/pois.ts`: puntos de interés del mapa (salida, hidratación, desayuno…).
- `site-url.mjs`: dominio público (canonical, sitemap, Open Graph). `public/robots.txt` también lo menciona.

## Buscar fotos con selfie

En `/galeria` cada persona puede buscar sus fotos: la selfie se compara en su teléfono (no se envía a ningún servidor) contra `public/rostros.json`.

**Cada vez que se agreguen fotos:** `npm run rostros` y sube el `rostros.json` actualizado (solo procesa las nuevas; `-- --todo` rehace todas, unos 20 min).

- Solo se reconocen caras de al menos 90 px en el original: las fotos del recorrido con corredores lejos no salen en la búsqueda.
- `rostros.json` es público y contiene rasgos faciales de quienes aparecen en las fotos. Si alguien pide salir, borra sus entradas.
- Modelos en `public/modelos/rostros/` (unos 7 MB, se descargan solo al usar el botón).
- `public/modelos/wasm/` es para navegadores sin WebGL. Si actualizas `@vladmandic/face-api`, copia de nuevo los `.wasm` de `@tensorflow/tfjs-backend-wasm` (misma versión de TensorFlow.js).

## Compartir y SEO

- Cada foto tiene su página (`/foto/<edición>-<código>/`): es el enlace que se comparte y muestra esa foto en WhatsApp y redes. Van con `noindex`.
- El sitemap declara todas las fotos en `/galeria/` para Google Imágenes. Se regenera solo en cada build.

## La ruta

El sitio publica el recorrido completo de 7 km, grabado con un reloj Garmin el 19 de diciembre de 2026. Con `route.ready: false`, `/ruta` vuelve al aviso «ruta por confirmar» y MapLibre no se descarga. **No publiques la ruta de ejemplo (`_ejemplo.gpx`).**

Para cambiar el recorrido:

1. Limpia el GPX: los archivos de Garmin o Strava traen la frecuencia cardíaca y las horas de quien lo grabó, y el archivo se puede descargar desde el sitio. Deja solo `lat`, `lon` y `ele`, con un punto cada 5 m aproximadamente (el temblor del GPS en las paradas infla la distancia y el desnivel).
2. Copia el resultado a `src/data/route/ruta-pueblo-viejo.gpx` (se procesa en build) **y** a `public/ruta-pueblo-viejo.gpx` (botón de descarga).
3. En `site.ts`: `event.start` con las coordenadas de salida y `route.terrain`. Si el trazado no es definitivo, `route.provisional: true` muestra un aviso.
4. Llena `route/pois.ts`.
5. `npm run build` y revisa `/ruta` en móvil y escritorio.

Distancia, desnivel, alturas, perfil de elevación y marcas de km salen del GPX automáticamente.

Para probar el mapa con datos sintéticos sin tocar `site.ts`:

```sh
ROUTE_DEMO=1 npm run build   # usa src/data/route/_ejemplo.gpx y muestra un aviso de demo
```

## Despliegue (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Variable de entorno: `NODE_VERSION=24` (Astro 7 pide Node ≥ 22.23.4)
- `public/_headers` define caché inmutable para `/_astro/*`, el `Content-Type` del worker `.mjs` de MapLibre y la CSP (Cloudinary, OpenFreeMap, Google Fonts, Instagram). Si agregas otro origen (p. ej. un dominio de imágenes nuevo), actualiza la CSP.

## Fuera de alcance

Sin cobros en línea ni formulario propio: la inscripción usa el Google Form (se abre en pestaña nueva) y el pago es por SINPE Móvil. Sin CMS: el contenido se edita en `src/data/`.

## Pendientes del organizador

- Tipo de terreno (`route.terrain`); ubicación de los puntos de hidratación y desayuno (no vienen en el GPX).
- QR de SINPE (`Payment.astro`), probar que escanee.
- Miniatura del reel (`site.reel.thumbnail`).
- Logos y nombres de patrocinadores.
- Validar reglamento y preguntas frecuentes; confirmar el orden pago → formulario.
- Fotos de 2026 en `gallery.ts` después del evento.

Fotos: Obregon Photo. Mapa: © OpenStreetMap contributors, OpenFreeMap.
