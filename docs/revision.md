# Revisión final (sección 16 del encargo)

Resultados reales, con lo que falló y cómo se arregló. Fecha: 13-12-2026.
Todo se ha probado sobre la versión compilada (`npm run build` + `npm run preview`) con Chromium.

## Última tanda (13-12-2026, por la noche): lo que pidió Aleks al final

Reseñas reales de Google, colegiada del censo oficial, Vercel, redes y coordenadas de la ficha de Google, reserva en línea (Setmore)
e interruptor de lanzamiento encendido. Después de esos cambios se volvió a pasar:

| Prueba | Resultado |
|---|---|
| `npm run build`, `npm run check`, Prettier | Sin errores ni avisos. Al compilar sale «Lanzamiento: ACTIVADO» |
| `noindex` | Ninguna página lo lleva salvo la 404; `robots.txt` anuncia el mapa del sitio |
| `npm run seo` | 30 páginas, 2.295 enlaces, sin fallos. Datos estructurados sin AggregateRating ni Review |
| Anchos: inicio, reseñas, contacto, privacidad, aviso legal y cookies × 12 anchos | Sin problemas |
| axe, 30 páginas × 390 y 1440 px | 0 fallos |
| Visibilidad, interacción, formulario (8 ramas) y formulario con teclado | Todo bien |
| Lighthouse móvil | Inicio 99/100/100/100; reseñas, contacto, Nora, despidos, un artículo y privacidad 100/100/100/100. Contenido principal en 1,81 s como mucho, sin saltos, 52–60 KB de JavaScript |
| Enlaces nuevos (curl) | Setmore, TikTok y Facebook responden 200; LinkedIn responde 999 a los robots (lo hace siempre). Los enlaces son los de la ficha de Google |
| Coordenadas | Código plus WGM7+M5 de la ficha, descodificado con la librería oficial: 42.93419, −3.48706 |

| Falló | Arreglo |
|---|---|
| En las reseñas cortas, un salto de línea tras una coma partía la frase en dos párrafos («Problema resuelto con eficacia, / Muy recomendable») | En las cortas, el salto es sólo un salto de línea; en las largas, un párrafo |


## El revisor aparte (13 y 14-12-2026)

Un revisor que no había hecho la web la miró entera con la lista de la sección 16. Confirmó como buenos el SEO, el nombre,
la dirección y el teléfono en todas partes, los datos estructurados, las cabeceras, más de 30 afirmaciones legales contra el BOE,
el recorrido con teclado, el mapa y la web sin JavaScript. Esto es lo que encontró y cómo quedó:

| Encontró | Arreglo |
|---|---|
| La página de reseñas decía que el despacho ya había comprobado que eran de clientes, y no es así todavía | Cada reseña lleva `comprobada`. Mientras falte alguna, la página dice que se está comprobando y que la que no sea de un cliente se quitará |
| No se explicaba qué reseñas se enseñan ni por qué; todas con las mismas estrellas | La página dice que salen de Google, que aquí están las de cinco estrellas con texto y que todas, también las críticas, se leen en Google. Fuera las estrellas del mosaico. La primera ya no es la más floja |
| «El nombre y la inicial» no cuadraba con «Anpi XXI S.L.» ni con «Pallares G.» | «El nombre y una inicial, o el nombre de la empresa» |
| El filtro del blog dejaba títulos invisibles (las animaciones no se recalculaban) | El filtro avisa y las animaciones se recalculan. Probado con cada filtro en 390 y 1440 px: todo a la vista |
| `?tema=herencias`, Atrás y volver a elegir «Una herencia» no avanzaba | Arreglado. Prueba nueva: vuelve a avanzar, y recargar no borra lo ya contestado |
| El enlace de WhatsApp llevaba el mensaje antes de marcar la casilla de privacidad (con «abrir en otra pestaña» salía igual) | Sin la casilla, el enlace es el del despacho sin texto; el mensaje se añade al marcarla. Pruebas nuevas en las dos situaciones |
| El NIF iba en el JavaScript que descarga el navegador | El NIF sale de los datos generales. Comprobado: sólo aparece en el aviso legal y en la privacidad |
| Setmore sin país ni garantías en la privacidad | La privacidad dice lo que se sabe y cómo preguntarlo; queda en `PENDIENTE.md` pedírselo a Setmore y firmar su contrato de encargado |
| Arraigo familiar: faltaba el segundo caso (quien apoya a un familiar con discapacidad) | Añadido en extranjería, en el artículo y en `docs/fuentes-legales.md` (art. 127.e RD 1155/2024) |
| Inicio: «puedes irte con indemnización» si no te pagan | «Si es grave, un juez puede romper el contrato con indemnización: no te vayas sin más» |
| Matices legales: plazo del despido, divorcio ante notario, custodia y violencia, herencias y donaciones | Corregidos con su artículo (59.4 ET, 82 y 87 CC, 92.7 CC) |
| Aviso legal y accesibilidad no nombraban todos los enlaces externos | Nombran Setmore y las redes |
| Privacidad y cookies decían que el mapa sólo está en contacto | «En inicio y en contacto» |
| Contacto sin JavaScript hablaba de «una pregunta cada vez» | Esa frase sólo sale con JavaScript; sin él, dice cómo pedir cita |
| La etiqueta del resumen del formulario se leía dos veces con lector | Arreglado |
| El nombre del título de la página de Nora se leía «Nora Alconero , Abogada» | «Nora Alconero. Abogada en Medina de Pomar» |
| La 404 llevaba dirección canónica | Ya no: sólo `noindex` |
| «Cómo llegar» se anunciaba distinto en cada sitio | «Abre la ruta en Google Maps» en los tres |
| «Reservar día y hora» no parecía un enlace | Lleva su flecha, en la misma línea |
| El © del pie, 11 px más alto que los enlaces legales | Alineados |

Sin arreglar, por menores: el botón Adelante del navegador no avanza en el formulario (Atrás sí funciona), y al recargar el foco
no vuelve a la pregunta. El revisor también vio algo monótonas las páginas de servicio en 1440 px; es una opinión de diseño y
queda para cuando Aleks lo mire.

Después de los arreglos se volvió a pasar todo:

| Prueba | Resultado |
|---|---|
| `npm run build`, `npm run check`, Prettier | Sin errores ni avisos |
| `npm run seo` | Sin fallos |
| Formulario: 8 ramas, privacidad, tema ya elegido | 88 comprobaciones, todo bien, consola limpia |
| Formulario en móvil, teclado, copiar | Todo bien |
| Interacción (cada botón, menú, pregunta y copiar) | Todo bien |
| Visibilidad (sin JavaScript, movimiento reducido, normal) | 29 de 29 páginas con todo a la vista |
| axe, 30 páginas × 2 anchos | 0 fallos |
| Anchos: inicio, reseñas, blog, contacto, Nora, privacidad, aviso legal, extranjería, divorcios, artículo de arraigo y 404 × 12 anchos | Sin problemas |

**No se ha podido probar en WebKit (Safari) ni en Firefox.** En este ordenador sólo está Chromium y el encargo no deja instalar
nada más. Lo que más depende del navegador, y conviene mirar en un iPhone y en Firefox antes de publicar: las transiciones entre
páginas (en Firefox no hay; se cambia de página sin más), el teclado del móvil sobre el formulario y las letras de respaldo.

## Compilación y código

| Prueba | Resultado |
|---|---|
| `npm run build` | 30 páginas y 30 imágenes para compartir. 0 errores, 0 avisos |
| `npm run check` (tipos) | 0 errores, 0 avisos, 0 sugerencias |
| `npx prettier --check .` | Todo con el mismo estilo. Las plantillas `.astro` se dejan fuera: el formateador metía espacios visibles («Asociados .») |
| Consola del navegador | Vacía en las 30 páginas, en móvil y en ordenador (`tests/interaccion.mjs`) |
| Política de seguridad (CSP) con las cabeceras reales | Ninguna infracción en inicio, contacto, un servicio, un artículo y cookies |

## Todos los anchos (`tests/anchos.mjs`)

30 páginas (con la 404) × 12 anchos: 320, 360, 390, 430, 768, 820, 1024, 1280, 1440, 1920 y 2560 px, y el móvil en horizontal (844×390).
Busca scroll lateral, texto que se sale o se corta, palabras cortas solas en la última línea de un título y zonas de toque de menos de 44 px.

| Falló | Arreglo |
|---|---|
| Enlaces del pie, migas, índices de las páginas legales y de los artículos, datos de contacto y enlace al servicio en reseñas: de 35 a 40 px de alto | Clase `toque` (44 px de alto y de ancho) con el subrayado pegado al texto |
| «Nora» y «Blog» en la cabecera de ordenador: menos de 44 px de ancho | Ancho mínimo de 44 px |
| Scroll lateral a 320 y 360 px en las páginas legales: el correo no partía de línea | Los enlaces `mailto:` parten de línea si no caben |
| Scroll lateral a 320 px en «Los 5 tipos de arraigo»: la tabla no cabía | Tablas con letra un punto menor y menos relleno por debajo de 420 px |
| Botón «Borrar lo guardado en este navegador» más ancho que la pantalla hasta 390 px | Texto del botón: «Borrar lo guardado» (la frase de encima ya dice «en este navegador») |
| «¿Qué es la incapacidad / permanente?», «Si no hay acuerdo, / reclamamos.» | Vistos en captura: son palabras largas en un corte natural, no una palabra corta colgando. La prueba sólo marca ya palabras de menos de 8 letras |

Resultado final, pasada otra vez entera después de los arreglos de esta lista y de la de capturas (y la de Nora, otra vez tras el arreglo de su retrato): **30 de 30 páginas sin problemas en los 12 anchos.**

## Capturas, miradas una a una

| Qué | Resultado |
|---|---|
| Las 30 páginas enteras, de arriba abajo, a 390, 820 y 1440 px (90 capturas) | Miradas en hojas de contacto y, donde hacía falta, a tamaño real |
| Inicio, contacto y despidos en los 12 anchos (primera pantalla) | Miradas una a una |
| Secciones con scroll a mitad de animación, a 390 y 1440 px (portada, frase, servicios, «Cómo trabajamos» al 20, 50 y 80 %, pasos de despidos, línea de vida de Nora) | Los pasos avanzan de uno en uno, la frase se tiñe, el trazo une los puntos, nada se queda a medias ni tapa a Nora |

| Falló | Arreglo |
|---|---|
| El punto «·» entre fecha y minutos de lectura, y la barra de las migas, podían empezar una línea | El punto se esconde si cae al principio de una línea; la barra va pegada al final del elemento anterior |
| El teléfono partía en dos líneas («657 199 / 517») en el pie y en contacto | El número no parte nunca |
| El correo partía por cualquier letra | Parte sólo después de la arroba (`Correo.astro`) |
| Contacto en ordenador: el formulario quedaba debajo, con media pantalla vacía al lado del título | Título a la izquierda y formulario a la derecha desde 1000 px; se ve sin bajar |
| Móvil en horizontal (844×390): el titular llenaba la pantalla y los botones quedaban debajo | En pantallas bajas el titular y los títulos encogen; los botones se ven al entrar |
| Subtítulo de la portada sobre los trazos del monograma: 4,15:1, por debajo de 4,5 | Pasa a carbón: 9,75:1 |
| Hueco blanco en «Cómo trabajamos» en las capturas enteras | No es un fallo: es el espacio que reserva la sección fija mientras pasan los pasos. Al hacer scroll de verdad no se ve |
| La barra inferior del móvil asoma al pie de las capturas enteras | Tampoco: la barra escondida está justo debajo del borde de la pantalla y la captura entera la recoge |

## Fotos

Cada foto de Nora recortada con su margen en los 12 anchos, en inicio y en su página (48 recortes, `.tmp/fotos-anchos/`), ya terminada
la animación. Cada una tiene su punto de enfoque en `src/data/fotos.ts`. Ningún papel ni pantalla se lee.

| Falló | Arreglo |
|---|---|
| Página de Nora con el móvil en horizontal (844×390): el retrato iba a todo el ancho, una franja de 844×328 que le cortaba la parte de arriba de la cabeza | En pantallas bajas el retrato va al lado del título, como en ordenador. Se ve entera y en la primera pantalla |

En el resto de anchos ningún texto ni línea pisa la cara o el pelo y ninguna cabeza queda cortada. Sólo hay tres fotos, así que la página
de Nora repite dos parecidas (la del espejo y la de los brazos cruzados); con más fotos se cambia en un minuto.

## Enlaces y botones

| Prueba | Resultado |
|---|---|
| Enlaces internos y anclas (`npm run seo`) | 30 páginas, 2.195 enlaces, ninguno roto. Se probó también con una copia rota a propósito: encontró el H1 doble y el enlace roto |
| Enlaces externos (curl, uno por uno) | 36 direcciones distintas: todas responden 200. Instagram responde 429 a los robots (frena las comprobaciones automáticas); el enlace es el que da el encargo. WhatsApp no se ha abierto: sólo se comprueba la dirección |
| Anclas de los enlaces al BOE | **Fallaban 34 de 85**: el BOE no usa el mismo formato en todas las leyes (en el Código Civil es `#art1003`, no `#a1003`; en la LOPDGDD el art. 88 es `#a8-10`). Corregidas y comprobadas una a una: las 85 llevan a su artículo |
| Botones, menús, preguntas y filtros (`tests/interaccion.mjs`) | Panel de Servicios con ratón, toque y teclado (y Escape); cabecera que se estrecha, se esconde y vuelve; línea de progreso; «Saltar al contenido»; menú del móvil (bloquea el scroll, Escape, devuelve el foco); barra inferior; «¿Qué te pasa?» 8 de 8 con ratón, toque y teclado; 55 de 55 preguntas frecuentes; 3 botones de copiar. Todo bien |

## Formulario

| Prueba | Resultado |
|---|---|
| Las ocho ramas enteras (`tests/formulario.mjs`) | 68 de 68 comprobaciones. Mensaje final exacto letra a letra, con tildes, eñes, emojis y saltos de línea, y bien codificado en la dirección de WhatsApp. No se abre WhatsApp |
| Atrás, recarga, tema ya elegido (`?tema=`), privacidad sin marcar, correo | Dentro de la misma prueba. Bien |
| Sólo con teclado hasta pedir cita, llamar, copiar el mensaje (`tests/formulario-extra.mjs`) | Bien |
| Aviso al volver | **Fallaba**: decía siempre «en WhatsApp», también si se había salido por correo. Ahora nombra el canal por el que se salió |
| Teclado del móvil abierto (390, 360 y 320 px) | **Fallaba** a 360 y 320: el botón «Seguir» quedaba debajo del teclado. Ahora la página sube lo justo y el botón queda encima |
| Barra inferior del móvil | **Fallaba**: no se escondía ante la primera pregunta del formulario en inicio y servicios. Arreglado |

## Horario en directo (`tests/horario.mjs`)

Lunes 08:59, 09:00, 14:30, 15:00 y 18:00; viernes 13:59 y 14:00; sábado; domingo; el jueves 24 de diciembre por la tarde (el 25
es festivo) y un lunes de junio (horario de verano). Cada uno con el ordenador en Madrid, Canarias, Nueva York y Tokio: la hora que
cuenta es siempre la de la península. Cambio en directo a las 09:00 sin recargar.
Sin JavaScript se ve el horario fijo. **47 de 47.**

## Mapa

Antes de pulsar «Ver mapa»: 0 peticiones a Google. Después: carga el iframe, en grises, y el punto cae en la calle Velázquez, 3.
La elección se recuerda y se borra desde la página de cookies.

## Sin JavaScript, movimiento reducido y conexión lenta

| Prueba | Resultado |
|---|---|
| Nada invisible esperando una animación (`tests/visibilidad.mjs`) | 29 de 29 páginas en cuatro modos (sin JavaScript, movimiento reducido, script de movimiento bloqueado y normal tras recorrerla), a 390 y 1440 px |
| Sin JavaScript | Se ven los botones normales de WhatsApp, llamar y correo en lugar del formulario; los filtros y los botones de copiar no salen |
| Conexión lenta (400 kbps, 400 ms, procesador 4 veces más lento) | Primer contenido en 1,6–1,8 s, contenido principal en 2,3 s como mucho, sin saltos |

## Accesibilidad

| Prueba | Resultado |
|---|---|
| axe (WCAG 2.2 AA y buenas prácticas), 30 páginas × 390 y 1440 px | **Fallaba**: párrafos animados con `aria-label` (no se permite en `<p>`), regiones repetidas en el pie y una cabecera de tabla vacía. Arreglado: 0 fallos |
| Titulares animados | Se leen enteros y una sola vez con lector de pantalla (comprobado en el árbol de accesibilidad) |

## Velocidad (Lighthouse móvil, con el interruptor de lanzamiento puesto, en local)

29 páginas: 100 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas, SEO). La 404 saca 66 en SEO porque no debe indexarse.
Contenido principal: inicio 1,88 s, Nora 1,73 s, el resto unos 0,9 s. Saltos (CLS): 0,000–0,001. JavaScript inicial: 52–59 KB comprimido.

| Falló | Arreglo |
|---|---|
| Saltos de 0,19–0,23 en el blog: las letras de respaldo sólo existían en Windows y Mac, no en Android ni Linux | Respaldos con medidas para Liberation, Tinos, Arimo, Noto Serif y Roboto (`src/styles/respaldos.css`) |
| El filtro del blog aparecía tarde y empujaba la lista | Se esconde con `<noscript>`, no con `hidden` hasta que carga JavaScript |
| El índice del artículo venía abierto y se cerraba en el móvil | Se abre con JavaScript sólo en pantallas anchas |
| 226 KB de HTML por página por el nombre en Houston | El nombre va en un archivo aparte que el navegador guarda: 75 KB por página |

## SEO

Títulos y descripciones únicos y sin cortarse, un solo H1, canónica con barra final, datos estructurados (LegalService, Person, WebSite,
BreadcrumbList, Service, BlogPosting, FAQPage) sin AggregateRating ni Review, imagen de compartir en cada página, mapa del sitio con
todas las páginas (y sin penal si se apaga), 404 de verdad y ninguna página huérfana: `npm run seo` sin fallos.

## Textos

| Prueba | Resultado |
|---|---|
| Palabras de cada servicio (450–800) | Entre 465 (penal) y 795 (laboral). Penal tenía 430: se añadió «¿Y si no hablo bien español?», comprobada en la LECrim |
| Palabras de cada artículo (600–1.000) | Entre 676 y 817 |
| Frases prohibidas, emojis, exclamaciones | Ninguna |
| NIF | Sólo en aviso legal y privacidad |
| Teléfono, WhatsApp, correo, dirección, Instagram | Iguales en todas partes y letra a letra como en el encargo (tel:+34657199517 ×95, wa.me/34657199517 ×74, correo ×40, Instagram ×30) |
| Afirmaciones legales | Cada una con su artículo, enlace y fecha en `docs/fuentes-legales.md` |
