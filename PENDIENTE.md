# Pendiente para publicar

Lista de huecos. En la web no se ve ninguno: el bloque que depende de un dato que falta no se pinta.
La orden `npm run build` saca esta lista por pantalla al terminar.
Cada línea con `- [ ]` es un pendiente; al resolverlo, se marca `- [x]` y se cambia el dato donde dice.

## Bloquean la publicación

- [ ] **Número de colegiada y colegio.** Obligatorio por ley en el aviso legal (art. 10 LSSI). Se pone en `src/config/despacho.ts` → `colegiacion` (número, colegio y enlace a sus normas). Mientras falte, la línea no sale y la web no se puede publicar.
- [ ] **Empresa que aloja la web.** La política de privacidad tiene que nombrarla. Se pone en `src/config/despacho.ts` → `alojamiento`.
- [ ] **Interruptor de lanzamiento.** Ahora todas las páginas llevan `noindex` y robots.txt no anuncia el mapa del sitio. El día de publicar: `LANZAMIENTO = true` en `src/config/despacho.ts`. Ni antes ni olvidarlo después.
- [ ] **Nora tiene que leer y aprobar:** su página (`src/data/nora.ts`), los ocho artículos del blog (`src/content/blog/`), los dos casos (laboral e incapacidad, en `src/data/contenido/`) y las páginas legales. Cuando lea un artículo, poner `revisadoPorNora: true` en ese archivo.

## Confirmar con Aleks

- [ ] **Dominio definitivo.** Se usa `https://www.noraalconeroasociados.es` (sale de su correo). Está en una sola variable: `SITE_URL` en `src/config/despacho.ts`.
- [ ] **WhatsApp de citas.** Se usa el 657 199 517, que es el que ella publica. Al confirmarlo: `whatsapp.confirmado = true`.
- [ ] **Derecho penal.** Tiene página discreta y va la última. Para quitarlo de todas partes: `PENAL_ACTIVO = false`.
- [ ] **Ficha de Google.** Sin enlace no salen «Ver en Google» ni «Dejar una reseña». Se ponen en `despacho.google`.
- [ ] **Otras redes** (Facebook, YouTube, LinkedIn). Sólo Instagram tiene enlace. Sin enlace exacto, el icono no sale.
- [ ] **Coordenadas exactas** del despacho, comprobadas. Sin ellas no van en los datos para Google (`despacho.geo`).
- [ ] **Logo original.** Se usa el calco del monograma y el nombre en Houston calcado de la captura. Si llega el original, se sustituye en `src/assets/logo/`.
- [ ] **Fotos que faltan:** Nora en su mesa con el monograma detrás (horizontal y vertical), trabajando o escribiendo, hablando con las manos, detalle de manos y papel, la fachada con el ventanal y el despacho vacío.

## Confirmar con Nora

- [ ] **La reseña de Instagram.** Confirmar que es de una clienta o cliente real y que se puede publicar. La ley pide que la reseña trate de un servicio usado en los 30 días anteriores a escribirla (art. 20.4 de la ley de consumidores).
- [ ] **Cómo se comprueban las reseñas.** La página dice que el despacho comprueba que quien opina es o ha sido cliente y le pide permiso, y que nadie recibe nada a cambio. Tiene que ser verdad: si el proceso es otro, se cambia el texto en `src/pages/resenas.astro`.
- [ ] **Los dos casos** (categoría superior reconocida; incapacidad permanente total por accidente de trabajo). Visto bueno para publicarlos, sin nombres.
- [ ] **Fiestas y vacaciones.** El horario en directo sólo sabe las fiestas nacionales. Faltan las de Castilla y León, las locales de Medina de Pomar y sus vacaciones (`diasCerrados` en `src/config/despacho.ts`).
- [ ] **Fechas de los artículos.** Todos llevan la fecha de hoy (13-12-2026). Si se publican otro día, cambiar `fecha` en cada uno.
