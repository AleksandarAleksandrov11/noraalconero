// Pasa axe (WCAG 2.2 AA) por todas las páginas compiladas, en móvil y en ordenador.
// Uso: con `npm run preview` en marcha, `node tests/axe.mjs`.
import { createRequire } from 'node:module';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { AxeBuilder } = await import('@axe-core/playwright');

const BASE = process.env.BASE ?? 'http://localhost:4321';
const rutas = [];
(function recorrer(dir, ruta) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p, `${ruta}${f}/`);
    else if (f === 'index.html') rutas.push(ruta);
  }
})('dist', '/');
rutas.push('/404.html');

const b = await chromium.launch();
let total = 0;
for (const [ancho, alto, movil] of [
  [390, 844, true],
  [1440, 900, false],
]) {
  const ctx = await b.newContext({ viewport: { width: ancho, height: alto }, isMobile: movil, hasTouch: movil });
  await ctx.route(/wa\.me|google\./, (r) => r.abort());
  const p = await ctx.newPage();
  for (const ruta of rutas.sort()) {
    await p.goto(BASE + ruta, { waitUntil: 'networkidle' });
    // Recorre la página para que todo lo animado quede en su sitio final.
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 1200));
    });
    const r = await new AxeBuilder({ page: p })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    for (const v of r.violations) {
      total++;
      console.log(`${ancho}px ${ruta} · ${v.id} (${v.impact}): ${v.help}`);
      for (const n of v.nodes.slice(0, 3))
        console.log(`    ${n.target.join(' ')} — ${n.failureSummary.split('\n')[1]?.trim() ?? ''}`);
    }
  }
  await ctx.close();
}
await b.close();
console.log(`\n${rutas.length} páginas × 2 anchos · ${total ? total + ' fallos' : 'sin fallos'}`);
process.exit(total ? 1 : 0);
