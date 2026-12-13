/**
 * Genera favicon.svg, favicon.ico (16/32/48), apple-touch-icon (180), iconos 192/512, maskable y webmanifest.
 * Uso: npm run iconos
 */
import fs from 'node:fs';
import sharp from 'sharp';

const trazos = JSON.parse(fs.readFileSync('src/assets/logo/trazos.json', 'utf8'));
const TINTA = '#101113';
const BLANCO = '#ffffff';
// N1, trazo grueso, N2, A1, A2 (sin el trazo fino, la cola ni el cuenco)
const piezas = [0, 2, 3, 6, 7].map((i) => trazos.relleno[i]).join('');
// Caja de las letras (unidades del monograma), recortada en cuadrado.
// Letras: x 382–2003, y 267–1271. Cuadrado centrado y recorte en la línea base.
const X0 = 362,
  LADO = 1660,
  Y0 = 769 - LADO / 2;
const vb = `${X0} ${Y0} ${LADO} ${LADO}`;
const clip = `<clipPath id="c"><rect x="${X0}" y="230" width="${LADO}" height="1062"/></clipPath>`;

// Para tamaños pequeños, un contorno del mismo color engorda los trazos finos y se lee mejor.
function svg({ color = TINTA, fondo = null, grosor = 0, margen = 0, oscuroAuto = false }) {
  const m = LADO * margen;
  const vbm = `${X0 - m} ${Y0 - m} ${LADO + 2 * m} ${LADO + 2 * m}`;
  const estilo = oscuroAuto
    ? `<style>path{fill:${TINTA};stroke:${TINTA}}@media (prefers-color-scheme:dark){path{fill:${BLANCO};stroke:${BLANCO}}}</style>`
    : '';
  const bg = fondo
    ? `<rect x="${X0 - m}" y="${Y0 - m}" width="${LADO + 2 * m}" height="${LADO + 2 * m}" fill="${fondo}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vbm}">${estilo}<defs>${clip}</defs>${bg}<g clip-path="url(#c)"><path d="${piezas}" fill="${color}" stroke="${color}" stroke-width="${grosor}" stroke-linejoin="round"/></g></svg>`;
}

fs.mkdirSync('public', { recursive: true });

// favicon.svg: cambia a claro en pestañas oscuras
fs.writeFileSync('public/favicon.svg', svg({ grosor: 26, oscuroAuto: true }) + '\n');

async function png(svgText, size, file) {
  const grande = svgText.replace('<svg ', `<svg width="${size * 4}" height="${size * 4}" `);
  const buf = await sharp(Buffer.from(grande)).resize(size, size).png().toBuffer();
  if (file) fs.writeFileSync(file, buf);
  return buf;
}

// ICO con PNG dentro (16, 32, 48)
const tam = [16, 32, 48];
const pngs = await Promise.all(
  tam.map((s) => png(svg({ grosor: s === 16 ? 84 : s === 32 ? 50 : 34, fondo: BLANCO, margen: 0.04 }), s)),
);
const cab = Buffer.alloc(6);
cab.writeUInt16LE(0, 0);
cab.writeUInt16LE(1, 2);
cab.writeUInt16LE(tam.length, 4);
let offset = 6 + 16 * tam.length;
const entradas = [];
tam.forEach((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  entradas.push(e);
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([cab, ...entradas, ...pngs]));

// apple-touch-icon con fondo blanco y aire
await png(svg({ grosor: 14, fondo: BLANCO, margen: 0.14 }), 180, 'public/apple-touch-icon.png');
await png(svg({ grosor: 10, fondo: BLANCO, margen: 0.1 }), 192, 'public/icono-192.png');
await png(svg({ grosor: 6, fondo: BLANCO, margen: 0.1 }), 512, 'public/icono-512.png');
// maskable: zona segura del 80 %, fondo tinta y monograma blanco
await png(svg({ color: BLANCO, grosor: 6, fondo: TINTA, margen: 0.3 }), 512, 'public/icono-maskable-512.png');

fs.writeFileSync(
  'public/site.webmanifest',
  JSON.stringify(
    {
      name: 'Nora Alconero & Asociados',
      short_name: 'Nora Alconero',
      lang: 'es-ES',
      start_url: '/',
      display: 'browser',
      background_color: BLANCO,
      theme_color: BLANCO,
      icons: [
        { src: '/icono-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icono-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icono-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
);

// Vista de comprobación a tamaño real (sólo para revisar, no se publica)
fs.mkdirSync('.tmp', { recursive: true });
const muestras = await Promise.all([16, 32, 48].map((s, i) => sharp(pngs[i]).png().toBuffer()));
const lienzo = sharp({ create: { width: 140, height: 60, channels: 4, background: '#ffffff' } });
await lienzo
  .composite([
    { input: muestras[0], left: 10, top: 22 },
    { input: muestras[1], left: 40, top: 14 },
    { input: muestras[2], left: 85, top: 6 },
  ])
  .png()
  .toFile('.tmp/favicon-real.png');
await sharp('.tmp/favicon-real.png').resize(560, 240, { kernel: 'nearest' }).toFile('.tmp/favicon-zoom.png');
console.log('Iconos generados en public/');
