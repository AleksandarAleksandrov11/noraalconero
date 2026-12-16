# Cómo publicar la web

Guía paso a paso, en orden.

## 1. Antes de empezar

- Mira `PENDIENTE.md`. Ya está resuelto lo que exige la ley: el número de colegiada y el colegio (del censo oficial de la
  Abogacía) y la empresa que aloja la web (Vercel). Falta que Nora lea y dé el visto bueno a su página,
  los dos casos, las reseñas y las páginas legales.
- El dominio es `noraalconeroasociados.com` (Aleks, 16-12-2026) y el correo, `info@noraalconeroasociados.com`.
  El 16-12-2026 el dominio todavía no respondía: comprueba que está comprado y que el correo funciona antes de publicar,
  porque la web ya enseña ese correo.
- La dirección que la web da a Google (canónica, mapa del sitio, datos estructurados) sale sola del **dominio principal**
  del proyecto en Vercel. Mientras no haya dominio, es la de `.vercel.app`; al poner `www.noraalconeroasociados.com`
  como principal y volver a publicar, pasa a ser ésa sin tocar código.
- **¿Ya hay una web en ese dominio?** Ábrela y apunta sus direcciones (o pide la lista a quien la hizo).
  Si las hay, hay que redirigir cada dirección antigua a la nueva que más se le parezca, para no perder
  lo que Google ya conoce. Avisa antes de seguir.

## 2. El interruptor de lanzamiento

Ya está encendido: `LANZAMIENTO = true` en `src/config/despacho.ts`. Las páginas se pueden indexar y `robots.txt`
anuncia el mapa del sitio. Al compilar (`npm run build`) sale la línea «Lanzamiento: ACTIVADO».

Si alguna vez hubiera que esconder la web de Google (por ejemplo, para rehacerla), se pone en `false`.

## 3. Publicar en Vercel

La web está preparada para Vercel con `vercel.json`: ahí van la orden de compilar, la carpeta que se publica (`dist/`),
la barra final en todas las direcciones y las cabeceras de seguridad. No hay que tocar nada en el panel.

1. **Cuenta.** Crea una cuenta en vercel.com con la cuenta de GitHub. Ojo: según sus condiciones, el plan gratuito
   (Hobby) es sólo para uso personal o no comercial. Para la web de un despacho hace falta el plan **Pro**, que es de pago.
2. **Proyecto.** «Add New» → «Project» → importa el repositorio `noraalconero` de GitHub, rama `main`.
   Vercel reconoce Astro y lee `vercel.json`. Pulsa «Deploy».
3. **Comprueba** la dirección provisional que da Vercel (acaba en `.vercel.app`): abre varias páginas y el calendario de /contacto/.
4. **Dominio.** En el proyecto: «Settings» → «Domains» → añade `www.noraalconeroasociados.com` y también
   `noraalconeroasociados.com`. Vercel ofrece que la versión sin www lleve a la de www: acéptalo.
   Después te dice qué registros DNS poner. Antes de tocarlos, lee el punto 4. Deja `www.noraalconeroasociados.com`
   como dominio principal y vuelve a publicar («Deployments» → el último → «Redeploy»): así la web se presenta a
   Google con su dominio.
5. **Estadísticas de visitas.** En el proyecto: pestaña «Analytics» → «Enable». La web ya trae el aviso: sólo cuenta
   a quien pulsa «Aceptar». Para comprobarlo, abre la web publicada, pulsa «Aceptar» y mira en «Analytics» que aparece
   la visita (tarda unos minutos). En /cookies/ se puede cambiar la elección.
6. **A partir de ahí**, cada cambio que se sube a `main` en GitHub se publica solo en un minuto.
   Lo que se sube a otras ramas crea una versión de prueba aparte, que Google no indexa.

Recomendación: el repositorio de GitHub es público. Vercel funciona igual con un repositorio privado; mejor hacerlo privado
(GitHub → el repositorio → «Settings» → «Danger Zone» → «Change visibility»).

Si algún día se cambia de alojamiento, la web sirve en cualquier hosting de páginas estáticas:
Netlify y Cloudflare Pages leen `_headers`, y un hosting con Apache lee `.htaccess` (los dos van dentro de `dist/`).
Entonces hay que cambiar `alojamiento` en `src/config/despacho.ts`, porque la política de privacidad la nombra.

## 4. Conectar el dominio sin tocar el correo

El correo `info@noraalconeroasociados.com` funciona con el mismo dominio. Si se toca lo que no es,
deja de llegar el correo. Para que no pase:

1. **Antes de cambiar nada**, entra en el panel donde se compró el dominio, ve a la zona de DNS
   y haz una captura de pantalla de todos los registros que haya.
2. **Sólo se cambian** los registros de la web: el `A` (o `AAAA`) del dominio sin www y el `CNAME` (o `A`) de `www`.
   El alojamiento dice qué valor poner en cada uno.
3. **No se tocan nunca**:
   - los registros `MX` (son los del correo),
   - los `TXT` que ya existan (SPF, DKIM, DMARC: también son del correo),
   - `autodiscover`, `mail`, `webmail`, `smtp`, `imap` o parecidos.
4. Si el alojamiento pide cambiar los «servidores de nombres» (nameservers) en vez de registros sueltos,
   **para y pregunta**: así se mueve todo el DNS y hay que copiar antes los registros del correo.
5. Después del cambio, manda un correo de prueba a esa dirección y comprueba que llega.

Los cambios de DNS pueden tardar unas horas en verse en todas partes.

## 5. HTTPS y una sola dirección

- El alojamiento da el certificado (el candado) gratis. Espera a que esté activo antes de seguir.
- La web vive en `www`. La versión sin `www` tiene que llevar a la de `www`:
  - En Vercel se hace al añadir los dos dominios (punto 3).
  - En Netlify o Cloudflare se marca en su panel («dominio principal» o una regla de redirección).
  - En Apache, en `.htaccess` hay dos líneas comentadas con `#` bajo «Con o sin www»: se les quita el `#`.
- Las cabeceras incluyen HSTS: obliga a los navegadores a entrar siempre por HTTPS durante un año.
  Sólo afecta a la web, no a los subdominios del correo. Por eso conviene que HTTPS funcione bien antes de publicar.

## 6. Comprobar que está bien publicada

Abre en el móvil y en el ordenador:

- `https://www.noraalconeroasociados.com/` y varias páginas: se ven bien y en /contacto/ se abre el calendario de citas.
- `https://noraalconeroasociados.com/` (sin www): tiene que llevar a la de www.
- `http://www.noraalconeroasociados.com/` (sin la s): tiene que llevar a la de https.
- `https://www.noraalconeroasociados.com/robots.txt`: tiene que tener una línea `Sitemap:`.
- `https://www.noraalconeroasociados.com/sitemap-index.xml`: se abre una lista.
- `https://www.noraalconeroasociados.com/no-existe/`: sale «Aquí no hay caso.».
- En cualquier página, clic derecho → «Ver código fuente» y busca `noindex`: **no tiene que aparecer**
  (salvo en la 404, que lo lleva a propósito).
- Pega la dirección de la portada en un chat de WhatsApp: tiene que salir la imagen con el título.

## 7. Google Search Console

Es la herramienta gratuita de Google para ver cómo encuentra la web.

1. Entra en `search.google.com/search-console` con la cuenta de Google del despacho.
2. Añade una propiedad de tipo **Dominio** con `noraalconeroasociados.com`.
3. Google pide añadir un registro `TXT` en el DNS. Se **añade** uno nuevo; no se cambia ni se borra ninguno de los que ya hay.
4. Cuando lo verifique, en «Sitemaps» envía `sitemap-index.xml`.
5. En «Inspección de URLs», pega la portada y pulsa «Solicitar indexación». Haz lo mismo con Servicios y Contacto.
6. Vuelve a mirar a los pocos días: en «Páginas» se ve cuáles ha encontrado y si hay algún problema.

## 8. Ficha de Google e Instagram

En el **Perfil de Empresa de Google** del despacho (la ficha que sale en Maps) hay tres cosas que no coinciden con la web.
Google compara la ficha con la web: si no dicen lo mismo, la ficha pierde fuerza.

| En la ficha ahora | Tiene que poner |
|---|---|
| Nombre: «Abogada Nora Alconero» | «Nora Alconero & Asociados» (el nombre del despacho, como en la web, el ventanal y la reserva en línea) |
| Horario: lunes 9:00–16:00, martes a jueves 9:00–17:00, viernes 9:00–14:00 | Lunes a jueves 9:00–14:00 y 15:00–18:00, viernes 9:00–14:00, sábado y domingo cerrado (el de la web) |
| Sitio web: instagram.com | `https://www.noraalconeroasociados.com/` |

La dirección y el teléfono ya coinciden. Las fiestas cerradas se marcan en la ficha como «horario especial».

- Cuando esté, pasa el enlace exacto de la ficha y el de «escribir una reseña» para ponerlos en `google`,
  dentro de `src/config/despacho.ts`. Ahora «Ver todas en Google» abre una búsqueda en Google Maps que lleva a la ficha.
- En **Instagram, TikTok y Facebook**, pon la web en el enlace de la biografía.

## 9. Si hay que cambiar algo después

Cada cambio es: editar, comprobar con `npm run build` y subirlo a `main` en GitHub; Vercel lo publica solo. En `CLAUDE.md` está dónde se cambia cada cosa.
