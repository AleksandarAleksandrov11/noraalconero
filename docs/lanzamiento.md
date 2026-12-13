# Cómo publicar la web

Guía paso a paso, en orden. Nada de esto se hace sin que Aleks lo diga.

## 1. Antes de empezar

- Mira `PENDIENTE.md`. Lo del apartado «Bloquean la publicación» tiene que estar resuelto:
  el número de colegiada y el colegio (los exige la ley en el aviso legal), la empresa donde se aloja
  la web (sale en la política de privacidad) y que Nora haya leído y dado el visto bueno a su página,
  los artículos, los dos casos y las páginas legales.
- Confirma el dominio. Ahora la web está preparada para `https://www.noraalconeroasociados.es`.
  Si fuera otro, se cambia en `SITE_URL`, dentro de `src/config/despacho.ts`.
- **¿Ya hay una web en ese dominio?** Ábrela y apunta sus direcciones (o pide la lista a quien la hizo).
  Si las hay, hay que redirigir cada dirección antigua a la nueva que más se le parezca, para no perder
  lo que Google ya conoce. Avisa antes de seguir.

## 2. Encender el interruptor y compilar

1. En `src/config/despacho.ts`, cambia `LANZAMIENTO = false` por `LANZAMIENTO = true`.
   Esto quita el «no indexar» de todas las páginas y añade el mapa del sitio a `robots.txt`.
2. Compila:

```bash
npm run build
```

3. Al final sale la lista de pendientes y la línea «Lanzamiento: ACTIVADO». Si dice «desactivado», el interruptor no está puesto.
4. Lo que se sube es la carpeta `dist/` entera, tal cual.

Mientras la web no esté publicada, el interruptor tiene que estar en `false`.
Si se publica con `false`, Google no la mostrará nunca: es lo primero que hay que mirar si no aparece.

## 3. Dónde alojarla

La web es una carpeta de archivos. Sirve cualquier alojamiento de páginas estáticas.

| Alojamiento | Qué archivo usa para las cabeceras de seguridad |
|---|---|
| Netlify o Cloudflare Pages | `_headers` (ya va dentro de `dist/`) |
| Un hosting con Apache (lo habitual en los hostings de toda la vida) | `.htaccess` (ya va dentro de `dist/`) |
| Otro (Nginx, Vercel…) | Hay que copiar las mismas cabeceras en su formato. Pedirlo antes de publicar |

El nombre de la empresa elegida se pone en `alojamiento`, en `src/config/despacho.ts`,
y entonces aparece solo en la política de privacidad.

La página de error (`404.html`) tiene que devolver un código 404 de verdad.
Netlify y Cloudflare lo hacen solos; en Apache lo hace `.htaccess`.

## 4. Conectar el dominio sin tocar el correo

El correo `administracion@noraalconeroasociados.es` funciona con el mismo dominio. Si se toca lo que no es,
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
  - En Netlify o Cloudflare se marca en su panel («dominio principal» o una regla de redirección).
  - En Apache, en `.htaccess` hay dos líneas comentadas con `#` bajo «Con o sin www»: se les quita el `#`.
- Las cabeceras incluyen HSTS: obliga a los navegadores a entrar siempre por HTTPS durante un año.
  Sólo afecta a la web, no a los subdominios del correo. Por eso conviene que HTTPS funcione bien antes de publicar.

## 6. Comprobar que está bien publicada

Abre en el móvil y en el ordenador:

- `https://www.noraalconeroasociados.es/` y varias páginas: se ven bien y el formulario abre WhatsApp.
- `https://noraalconeroasociados.es/` (sin www): tiene que llevar a la de www.
- `http://www.noraalconeroasociados.es/` (sin la s): tiene que llevar a la de https.
- `https://www.noraalconeroasociados.es/robots.txt`: tiene que tener una línea `Sitemap:`.
- `https://www.noraalconeroasociados.es/sitemap-index.xml`: se abre una lista.
- `https://www.noraalconeroasociados.es/no-existe/`: sale «Aquí no hay caso.».
- En cualquier página, clic derecho → «Ver código fuente» y busca `noindex`: **no tiene que aparecer**
  (salvo en la 404, que lo lleva a propósito).
- Pega la dirección de la portada en un chat de WhatsApp: tiene que salir la imagen con el título.

## 7. Google Search Console

Es la herramienta gratuita de Google para ver cómo encuentra la web.

1. Entra en `search.google.com/search-console` con la cuenta de Google del despacho.
2. Añade una propiedad de tipo **Dominio** con `noraalconeroasociados.es`.
3. Google pide añadir un registro `TXT` en el DNS. Se **añade** uno nuevo; no se cambia ni se borra ninguno de los que ya hay.
4. Cuando lo verifique, en «Sitemaps» envía `sitemap-index.xml`.
5. En «Inspección de URLs», pega la portada y pulsa «Solicitar indexación». Haz lo mismo con Servicios y Contacto.
6. Vuelve a mirar a los pocos días: en «Páginas» se ve cuáles ha encontrado y si hay algún problema.

## 8. Ficha de Google e Instagram

- En el **Perfil de Empresa de Google** del despacho (la ficha que sale en Maps), pon la web
  `https://www.noraalconeroasociados.es/`. El nombre, la dirección y el teléfono tienen que estar escritos
  exactamente igual que en la web: «Nora Alconero & Asociados», «Calle Velázquez, 3, bajo · 09500 Medina de Pomar (Burgos)»,
  «657 199 517».
- Cuando esté, pasa el enlace de la ficha (y el de «escribir una reseña») para ponerlo en `google`,
  dentro de `src/config/despacho.ts`: así salen los botones en la página de reseñas.
- En **Instagram**, pon la web en el enlace de la biografía.

## 9. Si hay que cambiar algo después

Cada cambio es: editar, `npm run build` y volver a subir `dist/`. En `CLAUDE.md` está dónde se cambia cada cosa.
