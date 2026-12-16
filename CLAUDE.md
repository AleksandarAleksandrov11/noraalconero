# Web de Nora Alconero & Asociados

Despacho de abogacía en Medina de Pomar (Burgos). Web estática, multipágina, en blanco, gris y negro.
El encargo completo está en `docs/ENCARGO.md` (no se sube: está en `.gitignore`). Si algo se contradice,
manda: 1) lo último que diga Aleks · 2) el encargo · 3) el criterio de quien desarrolla.

## Arrancar

```bash
npm install
npm run dev        # desarrollo en http://localhost:4321
npm run build      # compila en dist/ y saca la lista de pendientes
npm run preview    # sirve dist/ (Astro sólo deja uno a la vez)
npm run check      # tipos
npm run seo        # SEO y enlaces sobre dist/
```

Pruebas con navegador (con `npm run preview` en marcha):

```bash
node tests/axe.mjs          # accesibilidad, todas las páginas, móvil y ordenador
node tests/interaccion.mjs  # botones, menús, mapa, calendario de citas y aviso de estadísticas
node tests/capturas.mjs --url / --anchos 390,1440 --completa
```

El ordenador va justo de memoria: un solo navegador de pruebas a la vez, un solo proceso,
cerrar los servidores al acabar y temporales dentro de `.tmp/` (no se sube).

## Decisiones

- **Astro 7** con TypeScript estricto, todo estático. `trailingSlash: 'always'`: cada dirección acaba en `/`.
- **CSS propio**, sin Tailwind. Variables en `src/styles/global.css` (colores, letras, tamaños, espacios, curvas).
  Cada componente lleva su estilo con alcance. Para HTML que llega de Markdown o `set:html`, `:global()`.
- **Letras alojadas en la web** con la API de fuentes de Astro (`astro.config.ts`): Playfair Display (normal y cursiva,
  variable) y Poppins 400/500/600, sólo latín. Precarga de Playfair normal y Poppins 400.
  Las letras de respaldo con medidas ajustadas están en `src/styles/respaldos.css`: cubren Times/Arial,
  sus gemelas de Linux (Liberation, Tinos, Arimo) y las de Android (Noto Serif, Roboto), para que nada salte al cargar.
- **Logo**: el monograma sale de `src/assets/logo/trazos.json` (piezas y líneas centrales para dibujarlo), con
  `src/components/Monograma.astro`. El nombre en Houston es `src/assets/logo/nombre.svg`, en un archivo aparte que
  el navegador guarda, pintado con el color del texto mediante una máscara (`src/components/Nombre.astro`).
  No redibujar ni «mejorar» el logo.
- **Movimiento**: GSAP + ScrollTrigger en `src/scripts/movimiento.ts`. Se engancha con atributos:
  `data-anima="lineas|cortina|raya|barrido|lista|trazos|palabras|subir"`, `data-tinta` (frase que se tiñe),
  `data-filas` / `data-fila`, `data-hilo` (trazo que acompaña al scroll). Todo dentro de `gsap.matchMedia`:
  con «reducir movimiento» no se anima nada. Lo que ya se ve al cargar no se esconde nunca (`yaVisto`).
  El texto que se divide para animarlo sigue leyéndose entero con lector de pantalla (`partir()`).
- **Cambio de página** con las transiciones del navegador (`@view-transition` en CSS), sin enrutador en JavaScript.
- **Sin JavaScript** se ve todo. Lo que sólo funciona con él (filtros, botón de borrar) lleva `data-con-js`
  y se esconde con un `<noscript>` en `Base.astro`. No usar `hidden` hasta que cargue: hace saltar la página.
- **Ningún script en línea**: la política de seguridad sólo deja scripts propios (`assetsInlineLimit: 0`).
- **Citas** (`src/components/Reserva.astro`, en /contacto/#reservar): el calendario de Setmore incrustado
  (`despacho.reservaEnLinea`), más WhatsApp y llamar. Sin formulario propio (Aleks lo quitó el 16-12-2026).
  Setmore pone cookies: no se carga hasta pulsar “Ver calendario”, y la elección se recuerda en `localStorage`
  (`na-reservas`). Todos los botones “Pedir cita” llevan a `/contacto/#reservar` (`URL_RESERVA`). El cierre de cada
  página (`Cierre.astro`) ofrece las tres formas: reservar, WhatsApp y llamar.
- **Mapa**: no se pide nada a Google hasta pulsar «Ver mapa». La elección se recuerda en `localStorage` (`na-mapa`).
- **Analítica**: Vercel Web Analytics (`@vercel/analytics`), sólo si se acepta el aviso (`src/components/AvisoCookies.astro`,
  `src/scripts/analitica.ts`). La elección vive en `localStorage` (`na-analitica`) y se cambia en /cookies/. «Aceptar» y
  «Rechazar» iguales. En localhost no se carga. Hay que activarla en el panel de Vercel (Analytics → Enable).
- **Cabecera** siempre fija arriba; al bajar se estrecha y coge fondo.
- **Líneas largas que acompañan al scroll** (`data-hilo`, pasos, camino de /nora/): se descubren con `clip-path`, no con
  `stroke-dashoffset`: con `vector-effect: non-scaling-stroke` el guion no funciona en Chromium.
- **Sin blog**: Aleks lo quitó el 14-12-2026 (los artículos siguen en el historial de git). Sin migas de pan visibles.
- **Páginas de servicio**: cabeza sin foto, con el título y el monograma grande al lado, que se dibuja y nunca se corta.
  Títulos encima de su contenido, sin línea al lado (`.dos-col__cabeza`). Pasos con línea de punto a punto
  (`pasosServicio()`). Sin caso del despacho, sin fuentes a la vista y sin «revisada en» (Aleks, 14-12-2026); las
  fuentes siguen en los datos y en `docs/fuentes-legales.md`.
- **Comillas**: las de arriba, “así”, en toda la web (Aleks, 14-12-2026).
- **Imágenes para compartir**: una por página, generadas al compilar con satori (`src/lib/og.ts`,
  `src/pages/og/[...ruta].png.ts`). Si se añade una página, añadirla allí.
- **Datos estructurados** en `src/lib/seo.ts`. Nunca `AggregateRating` ni `Review` del propio negocio.

## Cómo cambiar cada cosa

| Qué | Dónde |
|---|---|
| Teléfono, correo, dirección, horario, redes, colegiada, alojamiento, ficha de Google | `src/config/despacho.ts` (única fuente; nada se escribe a mano en otro sitio) |
| Días festivos cerrados | `diasCerrados` en `src/config/despacho.ts` |
| Día del lanzamiento (quitar noindex) | `LANZAMIENTO = true` en `src/config/despacho.ts` |
| Dominio | Sale solo del dominio principal del proyecto en Vercel; si no, `SITE_URL` en `src/config/despacho.ts` (noraalconeroasociados.com) |
| Quitar Derecho penal de todas partes | `PENAL_ACTIVO = false` en `src/config/despacho.ts` |
| Lista de servicios, títulos y descripciones para Google | `src/data/servicios.ts` |
| Texto de cada servicio (situaciones, pasos, «Ojo con esto», preguntas) | `src/data/contenido/<servicio>.ts` |
| «¿Qué te pasa?» de inicio | `src/data/situaciones.ts` |
| Página de Nora | `src/data/nora.ts` |
| Reseñas (sólo reales, copiadas tal cual; la ley pide que sean de clientes y sobre un servicio usado en los 30 días anteriores a escribirlas) | `src/data/resenas.ts` |
| Fotos | `src/assets/fotos/` + `src/data/fotos.ts` (texto alternativo y punto de enfoque de la cara) |
| Título y descripción de las demás páginas | en la propia página, `src/pages/*.astro` |
| Favicon e iconos | `npm run iconos` (`scripts/iconos.mjs`) |
| Cabeceras de seguridad | `vercel.json` (Vercel, donde se publica) · `public/_headers` (Netlify, Cloudflare) · `public/.htaccess` (Apache). Las tres iguales |
| Publicar | Subir a `main`: Vercel compila y publica solo. Pasos en `docs/lanzamiento.md` |
| Pendientes para publicar | `PENDIENTE.md` (cada línea `- [ ] **…**` sale por pantalla al compilar) |

Un dato que falta se pone a `null`: el bloque que lo usa no se pinta y se apunta en `PENDIENTE.md`.
En la web nunca se ve un «[PENDIENTE]», ni un icono muerto.

## Reglas de contenido (resumen del encargo)

- Sólo blanco, gris y negro; el único color es el de las fotos de Nora. Sin tópicos (balanzas, mazos, columnas…).
- De tú, frases cortas, sin jerga ni frases hechas, sin emojis ni exclamaciones. «El despacho» y «Nora».
- Nada inventado: ni reseñas, ni casos, ni cifras, ni equipo, ni años de experiencia. No se promete ganar.
- No decir que la consulta es gratis ni poner precios. WhatsApp y teléfono, sólo para citas; lo urgente, por correo.
- Cada afirmación legal con su fuente oficial en `docs/fuentes-legales.md`. Lo que no se pueda confirmar, no se publica.
- El NIF sólo en aviso legal y privacidad.

## Git

Commits pequeños en español. Se trabaja en `main` y se sube a GitHub (Aleks lo autorizó el 13-12-2026). El repositorio es público: nada de secretos.
`material/` (lo que manda Aleks) y `docs/ENCARGO.md` no se suben.
