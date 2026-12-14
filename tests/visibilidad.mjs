// Nada se queda invisible esperando una animación.
// Cuatro situaciones: sin JavaScript, con «reducir movimiento», con el script de animación caído
// y normal tras recorrer la página. En todas, cada texto de <main> y del pie tiene que verse.
// Uso: con `npm run preview` en marcha, `node tests/visibilidad.mjs`.
import { createRequire } from 'node:module';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE ?? 'http://localhost:4321';
const fallos = [];

const rutas = [];
(function recorrer(dir, ruta) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p, `${ruta}${f}/`);
    else if (f === 'index.html') rutas.push(ruta);
  }
})('dist', '/');
rutas.sort();

const modos = [
  { nombre: 'sin JavaScript', ctx: { javaScriptEnabled: false } },
  { nombre: 'reducir movimiento', ctx: { reducedMotion: 'reduce' } },
  { nombre: 'animaciones caídas', ctx: {}, bloquear: /movimiento\.[^/]*\.js/ },
  { nombre: 'normal, tras recorrer', ctx: {} },
];

// Devuelve los textos de main y del pie que no se ven.
const invisibles = (conJs) =>
  [...document.querySelectorAll('main *, footer *')]
    .filter((e) => {
      if (e.closest('[hidden], .solo-lector, [aria-hidden="true"], dialog:not([open]), template')) return false;
      // Escondido a propósito: lo que sólo va con JavaScript, o su repuesto cuando sí lo hay.
      if (e.closest(conJs ? '[data-sin-js]' : '[data-con-js]')) return false;
      const det = e.closest('details');
      if (det && !det.open && !e.closest('summary')) return false;
      const propio = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
      if (!propio) return false;
      const r = e.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return true;
      let op = 1;
      for (let a = e; a && a !== document.documentElement; a = a.parentElement) {
        const s = getComputedStyle(a);
        op *= Number(s.opacity);
        if (s.visibility === 'hidden' || s.display === 'none') return true;
        const cp = s.clipPath;
        if (cp && cp !== 'none' && /inset\(\s*100%|inset\([^)]*100%\s*\)/.test(cp)) return true;
      }
      return op < 0.9;
    })
    .map(
      (e) =>
        `${e.tagName.toLowerCase()}.${(typeof e.className === 'string' ? e.className : '').split(' ')[0]} «${e.textContent.trim().slice(0, 40)}»`,
    );

const b = await chromium.launch();
for (const modo of modos) {
  console.log(`\n${modo.nombre}`);
  for (const [w, h] of [
    [390, 844],
    [1440, 900],
  ]) {
    const ctx = await b.newContext({ ...modo.ctx, viewport: { width: w, height: h } });
    await ctx.route(/wa\.me|google\./, (r) => r.abort());
    if (modo.bloquear) await ctx.route(modo.bloquear, (r) => r.abort());
    await ctx.addInitScript(() => localStorage.setItem('na-analitica', 'no')); // el aviso de estadísticas se prueba en interaccion.mjs
    const p = await ctx.newPage();
    let malas = 0;
    for (const ruta of rutas) {
      await p.goto(BASE + ruta, { waitUntil: 'networkidle' });
      if (modo.nombre.startsWith('normal')) {
        // Se baja despacio, como una persona, y se espera a que acabe lo que entra.
        await p.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 300) {
            scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 90));
          }
        });
        await p.waitForTimeout(1800);
      } else {
        await p.waitForTimeout(400);
      }
      const lista = await p.evaluate(invisibles, modo.ctx.javaScriptEnabled !== false);
      if (lista.length) {
        malas++;
        fallos.push(`${modo.nombre} ${w}px ${ruta}: ${lista.length}`);
        console.log(`  ✗ ${w}px ${ruta}: ${lista.length} sin verse → ${lista.slice(0, 4).join(' | ')}`);
      }
    }
    console.log(`  ${w}px: ${rutas.length - malas} de ${rutas.length} páginas con todo a la vista`);
    await ctx.close();
  }
}
await b.close();
console.log(fallos.length ? `\n${fallos.length} FALLOS` : '\nTodo bien.');
process.exit(fallos.length ? 1 : 0);
