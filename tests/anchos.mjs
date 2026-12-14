// Todas las páginas en todos los anchos de la sección 15 del encargo:
// sin scroll lateral, sin texto que se salga, sin palabras cortas huérfanas en los títulos
// y con zonas de toque de 44 px o más.
// Uso: con `npm run preview` en marcha, `node tests/anchos.mjs [ruta,ruta…]`.
import { createRequire } from 'node:module';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE ?? 'http://localhost:4321';

let rutas = [];
(function recorrer(dir, ruta) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p, `${ruta}${f}/`);
    else if (f === 'index.html') rutas.push(ruta);
  }
})('dist', '/');
rutas.push('/no-existe/');
if (process.argv[2]) rutas = process.argv[2].split(',');
rutas.sort();

const anchos = [
  [320, 568],
  [360, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [844, 390],
];

function medir() {
  const vw = document.documentElement.clientWidth;
  const problemas = [];
  if (document.documentElement.scrollWidth > vw + 1)
    problemas.push(`scroll lateral (${document.documentElement.scrollWidth} > ${vw})`);
  const nombre = (e) =>
    `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''}`;
  const oculto = (e) =>
    !!e.closest('[hidden], .solo-lector, dialog:not([open]), [aria-hidden="true"]') ||
    (e.closest('details') && !e.closest('details').open && !e.closest('summary'));
  // Texto que se sale de la pantalla o de su caja
  for (const e of document.querySelectorAll('body *')) {
    if (oculto(e)) continue;
    const propio = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!propio) continue;
    const r = e.getBoundingClientRect();
    if (!r.width) continue;
    if (r.right > vw + 1 || r.left < -1)
      problemas.push(
        `texto fuera de pantalla: ${nombre(e)} «${e.textContent.trim().slice(0, 30)}» (${Math.round(r.left)}–${Math.round(r.right)})`,
      );
    const s = getComputedStyle(e);
    if (/hidden|clip/.test(s.overflowX) && s.textOverflow !== 'ellipsis' && e.scrollWidth > e.clientWidth + 2)
      problemas.push(`texto cortado: ${nombre(e)} «${e.textContent.trim().slice(0, 30)}»`);
  }
  // Títulos con una sola palabra en la última línea
  for (const h of document.querySelectorAll('h1, h2, h3, .t-seccion, .titular')) {
    if (oculto(h)) continue;
    const palabras = [];
    const recorrer = (n) => {
      if (n.nodeType === 3) {
        const re = /\S+/g;
        let m;
        while ((m = re.exec(n.textContent))) {
          const rg = document.createRange();
          rg.setStart(n, m.index);
          rg.setEnd(n, m.index + m[0].length);
          const rr = rg.getClientRects()[0];
          if (rr) palabras.push({ w: m[0], top: Math.round(rr.top), left: rr.left });
        }
      } else if (n.nodeType === 1 && !n.matches('.solo-lector, [aria-hidden="true"]')) n.childNodes.forEach(recorrer);
    };
    recorrer(h);
    if (palabras.length < 4) continue;
    const ult = palabras.at(-1);
    const misma = palabras.filter((p) => Math.abs(p.top - ult.top) < 6);
    const lineas = new Set(palabras.map((p) => Math.round(p.top / 6))).size;
    // Fea es una palabra corta colgando sola («ley.», «casa»); una larga en un corte natural
    // («Si no hay acuerdo, / reclamamos.») se deja.
    const letras = ult.w.replace(/[^\p{L}\d]/gu, '').length;
    if (lineas > 1 && misma.length === 1 && letras > 0 && letras < 8)
      problemas.push(`palabra huérfana en título: ${nombre(h)} «…${ult.w}»`);
  }
  // Zonas de toque (sólo lo que no va dentro de una frase)
  for (const a of document.querySelectorAll('a[href], button, summary, input, select, label[for]')) {
    if (oculto(a)) continue;
    const s = getComputedStyle(a);
    if (s.display === 'inline' || s.visibility === 'hidden' || s.display === 'none') continue;
    if (a.matches('input[type="checkbox"]')) continue; // su etiqueta es la zona de toque
    const r = a.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.height < 43.5 || r.width < 43.5)
      problemas.push(
        `zona de toque pequeña: ${nombre(a)} «${(a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 30)}» ${Math.round(r.width)}×${Math.round(r.height)}`,
      );
  }
  return [...new Set(problemas)];
}

const b = await chromium.launch();
const resumen = new Map();
for (const [w, h] of anchos) {
  const movil = w < 900 || h < 500;
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: movil, hasTouch: movil });
  await ctx.route(/wa\.me|google\./, (r) => r.abort());
  await ctx.addInitScript(() => localStorage.setItem('na-analitica', 'no')); // el aviso de estadísticas se prueba en interaccion.mjs
  const p = await ctx.newPage();
  let conProblemas = 0;
  for (const ruta of rutas) {
    await p.goto(BASE + ruta, { waitUntil: 'networkidle' });
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
      scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 900));
    });
    const lista = await p.evaluate(medir);
    if (lista.length) {
      conProblemas++;
      for (const x of lista) {
        const k = x.replace(/\d+×\d+|\(\d+–\d+\)|\(\d+ > \d+\)/g, '').trim();
        if (!resumen.has(k)) resumen.set(k, new Set());
        resumen.get(k).add(`${w}${h < 500 ? 'x' + h : ''} ${ruta}`);
      }
    }
  }
  console.log(`${w}×${h}: ${rutas.length - conProblemas} de ${rutas.length} páginas sin problemas`);
  await ctx.close();
}
await b.close();
if (resumen.size) {
  console.log('\nProblemas:');
  for (const [k, donde] of resumen)
    console.log(`- ${k}\n    ${[...donde].slice(0, 6).join(' · ')}${donde.size > 6 ? ` … (${donde.size})` : ''}`);
}
console.log(resumen.size ? `\n${resumen.size} problemas distintos` : '\nTodo bien.');
process.exit(resumen.size ? 1 : 0);
