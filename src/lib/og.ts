/**
 * Imágenes para compartir (1200 × 630), generadas al compilar con satori y resvg.
 * Fondo blanco o tinta, el título en Playfair, el monograma y el nombre del despacho.
 * Se leen bien en la miniatura de WhatsApp: título grande y poco más.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const raiz = process.cwd();
const fuente = (ruta: string) => readFileSync(join(raiz, 'node_modules', ruta));
const fuentes = [
  {
    name: 'Playfair',
    data: fuente('@fontsource/playfair-display/files/playfair-display-latin-400-normal.woff'),
    weight: 400 as const,
    style: 'normal' as const,
  },
  {
    name: 'Playfair',
    data: fuente('@fontsource/playfair-display/files/playfair-display-latin-400-italic.woff'),
    weight: 400 as const,
    style: 'italic' as const,
  },
  {
    name: 'Poppins',
    data: fuente('@fontsource/poppins/files/poppins-latin-400-normal.woff'),
    weight: 400 as const,
    style: 'normal' as const,
  },
];

const svg = (archivo: string) => readFileSync(join(raiz, 'src/assets/logo', archivo), 'utf8');
const monograma = svg('monograma-negro.svg');
const nombre = svg('nombre.svg');
const dataUri = (s: string) => `data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}`;
const pintar = (s: string, color: string) => s.replace(/fill="#(?:000000|101113)"/g, `fill="${color}"`);

export type Tono = 'claro' | 'oscuro';

export interface DatosOg {
  /** Título; *palabra* va en cursiva. */
  titulo: string;
  /** Una línea pequeña encima del título (área, sección). */
  antetitulo?: string;
  tono?: Tono;
}

type Nodo = { type: string; props: Record<string, unknown> };
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Nodo => ({
  type,
  props: { style, children, ...extra },
});

/** Parte el título en palabras, cada una con su estilo, para que corte bien de línea. */
function trozos(titulo: string) {
  return titulo
    .replace(/\n/g, ' ¶ ')
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((t) => {
      const cursiva = t.startsWith('*');
      const texto = cursiva ? t.slice(1, -1) : t;
      return texto
        .split(/\s+/)
        .filter(Boolean)
        .map((palabra) =>
          palabra === '¶'
            ? h('div', { width: '100%', height: 0 })
            : h('span', { fontStyle: cursiva ? 'italic' : 'normal', marginRight: '0.24em' }, palabra),
        );
    });
}

export async function imagenOg({ titulo, antetitulo, tono = 'claro' }: DatosOg): Promise<Buffer> {
  const oscuro = tono === 'oscuro';
  const fondo = oscuro ? '#101113' : '#FFFFFF';
  const tinta = oscuro ? '#FFFFFF' : '#101113';
  const suave = oscuro ? '#D5D9DD' : '#5F656C';
  const pared = oscuro ? '#1F2125' : '#EEF0F2';
  const largo = titulo.replace(/\*/g, '').length;
  const tam = largo > 60 ? 64 : largo > 34 ? 76 : 92;

  // El monograma enorme y tenue va de fondo, como en la pared del despacho (siempre por debajo del texto).
  const arbol = h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      backgroundColor: fondo,
      backgroundImage: `url(${dataUri(pintar(monograma, pared))})`,
      backgroundSize: '980px 622px',
      backgroundPosition: '390px 40px',
      backgroundRepeat: 'no-repeat',
    },
    [
      h(
        'div',
        // satori suma el relleno al tamaño: 1040 + 2 × 80 = 1200 y 506 + 64 + 60 = 630.
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 1040,
          height: 506,
          padding: '64px 80px 60px',
        },
        [
          h('img', { width: 118, height: 75 }, undefined, {
            src: dataUri(pintar(monograma, tinta)),
            width: 118,
            height: 75,
          }),
          h('div', { display: 'flex', flexDirection: 'column', maxWidth: 900 }, [
            ...(antetitulo
              ? [
                  h(
                    'div',
                    { display: 'flex', fontFamily: 'Poppins', fontSize: 26, color: suave, marginBottom: 18 },
                    antetitulo,
                  ),
                ]
              : []),
            h(
              'div',
              {
                display: 'flex',
                flexWrap: 'wrap',
                fontFamily: 'Playfair',
                fontSize: tam,
                lineHeight: 1.06,
                letterSpacing: -1,
                color: tinta,
              },
              trozos(titulo),
            ),
          ]),
          h('div', { display: 'flex', alignItems: 'center' }, [
            h('img', { width: 440, height: 40 }, undefined, {
              src: dataUri(pintar(nombre, tinta)),
              width: 440,
              height: 40,
            }),
          ]),
        ],
      ),
    ],
  );

  const svgOg = await satori(arbol as never, { width: 1200, height: 630, fonts: fuentes });
  return new Resvg(svgOg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
