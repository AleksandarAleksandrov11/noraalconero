# Pendiente para publicar

Lista de huecos. En la web no se ve ninguno: el bloque que depende de un dato que falta no se pinta.
La orden `npm run build` saca esta lista por pantalla al terminar.
Cada línea con `- [ ]` es un pendiente; al resolverlo, se marca `- [x]` y se cambia el dato donde dice.

## Antes de publicar

- [x] **Número de colegiada y colegio.** N.º 9142 del Ilustre Colegio de la Abogacía de Bizkaia, ejerciente desde el 13-10-2020. Sacado del censo oficial del Consejo General de la Abogacía el 13-12-2026 (`src/config/despacho.ts` → `colegiacion`). Que Nora lo confirme.
- [x] **Empresa que aloja la web.** Vercel Inc. (Estados Unidos), con `vercel.json` preparado. Sale en la política de privacidad.
- [x] **Interruptor de lanzamiento.** Encendido (`LANZAMIENTO = true`): las páginas se pueden indexar y robots.txt anuncia el mapa del sitio.
- [ ] **Nora tiene que leer y aprobar:** su página (`src/data/nora.ts`), los ocho artículos del blog (`src/content/blog/`), los dos casos (laboral e incapacidad, en `src/data/contenido/`), las reseñas y las páginas legales. Cuando lea un artículo, poner `revisadoPorNora: true` en ese archivo.
- [ ] **Reseñas: Nora tiene que poder respaldar cada una.** Son 16 reseñas de cinco estrellas copiadas de Google. La ley (art. 20.4 de la ley de consumidores, tal y como quedó en diciembre de 2025) pide dos cosas, y la prueba le toca al despacho: que quien escribe haya sido cliente, y que la reseña trate de un servicio usado en los 30 días anteriores a escribirla. La que no cumpla, se quita de `src/data/resenas.ts` (una entrada por reseña). Ojo con dos que llevan sus apellidos (Hector R., de apellido Alconero, y Yolanda C., de apellido Cuadrado): dos reseñas negativas de la ficha acusan precisamente de reseñas de familiares y amigos.
- [ ] **Plan de Vercel.** El plan gratuito (Hobby) es sólo para uso no comercial, según sus condiciones. La web del despacho necesita el plan Pro.
- [ ] **Activar Web Analytics en Vercel.** En el proyecto: Analytics → Enable. Sin eso, aunque alguien acepte el aviso, no se cuenta nada. Comprobar después, en la web publicada, que tras «Aceptar» se carga `/_vercel/insights/script.js` y que tras «Rechazar» no.
- [ ] **Analítica: plazo y contrato.** Vercel no publica cuánto guarda las estadísticas. Confirmarlo en el panel (depende del plan) y aceptar su acuerdo de tratamiento de datos (DPA), que está en sus condiciones. Si cambia algo, ajustar los apartados «Estadísticas de visitas» de `/cookies/` y `/privacidad/`.

## Confirmar con Aleks

- [ ] **Dominio definitivo.** Se usa `https://www.noraalconeroasociados.es` (sale de su correo). Está en una sola variable: `SITE_URL` en `src/config/despacho.ts`.
- [ ] **WhatsApp de citas.** Se usa el 657 199 517, que es el que ella publica. Al confirmarlo: `whatsapp.confirmado = true`.
- [ ] **Derecho penal.** Tiene página discreta y va la última. Para quitarlo de todas partes: `PENAL_ACTIVO = false`.
- [ ] **Ficha de Google.** Cambiar el nombre a «Nora Alconero & Asociados», el horario al de la web y el sitio web a la nueva dirección (ver `docs/lanzamiento.md`, punto 8). Pasar el enlace exacto de la ficha y el de «escribir una reseña» (`despacho.google`).
- [ ] **Logo original.** Se usa el calco del monograma y el nombre en Houston calcado de la captura. Si llega el original, se sustituye en `src/assets/logo/`.
- [ ] **Fotos que faltan:** Nora en su mesa con el monograma detrás (horizontal y vertical), trabajando o escribiendo, hablando con las manos, detalle de manos y papel, la fachada con el ventanal y el despacho vacío.
- [ ] **Repositorio privado.** El de GitHub es público. Vercel funciona igual con uno privado.
- [x] **Redes.** Instagram, TikTok, Facebook y LinkedIn (este, el perfil personal de Nora), sacadas de la ficha de Google.
- [x] **Coordenadas.** 42.93419, -3.48706, del código plus de la ficha de Google (WGM7+M5).
- [x] **Reserva en línea.** Setmore (`noraalconero.setmore.com`), como una opción más en contacto y al final del formulario.

## Confirmar con Nora

- [ ] **Cómo se comprueban las reseñas.** Aleks pidió quitar de /resenas/ el apartado «De dónde salen». Ojo: la ley de consumidores obliga a quien publica reseñas a decir si comprueba que son de clientes y cómo. Sin esa línea la página puede incumplirla. Lo recomendable es volver a poner una sola frase corta al pie (por ejemplo: «Copiadas de Google. El despacho comprueba que cada una es de un cliente.»), y sólo si es verdad. Cuando Nora confirme una, `comprobada: true` en `src/data/resenas.ts`.
- [ ] **Los dos casos** (categoría superior reconocida; incapacidad permanente total por accidente de trabajo). Visto bueno para publicarlos, sin nombres.
- [ ] **Fiestas y vacaciones.** El horario en directo sólo sabe las fiestas nacionales. Faltan las de Castilla y León, las locales de Medina de Pomar y sus vacaciones (`diasCerrados` en `src/config/despacho.ts`).
- [ ] **Fechas de los artículos.** Todos llevan la fecha de hoy (13-12-2026). Si se publican otro día, cambiar `fecha` en cada uno.
- [ ] **Setmore.** Su política no dice en qué país guarda los datos ni con qué garantía (lo pide el art. 13.1.f del RGPD). Preguntárselo a Setmore, firmar con ellos el contrato de encargado de tratamiento y completar el apartado «Reserva en línea» de `src/pages/privacidad.astro`. Mientras, la página dice que se puede pedir el detalle por correo.
