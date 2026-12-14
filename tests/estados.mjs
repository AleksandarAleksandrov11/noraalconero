/** Capturas de estados interactivos de la cabecera, «¿Qué te pasa?» y pie. */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = 'http://localhost:4321';
const S = 'tests/salida/estados';
const browser = await chromium.launch();
const errores = [];
const nueva = async (w, h, movil) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: movil, isMobile: movil });
  await ctx.addInitScript(() => localStorage.setItem('na-analitica', 'no')); // el aviso de estadísticas se prueba en interaccion.mjs
  const p = await ctx.newPage();
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(m.text()));
  p.on('pageerror', (e) => errores.push(e.message));
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2600);
  return { ctx, p };
};
// Móvil: menú
{
  const { ctx, p } = await nueva(390, 844, true);
  await p.getByRole('button', { name: /menú/i }).click();
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${S}/menu-390.png` });
  await p.keyboard.press('Escape');
  await p.waitForTimeout(400);
  const foco = await p.evaluate(() => document.activeElement?.textContent?.trim());
  console.log('Foco tras cerrar menú:', foco);
  // Fila abierta
  await p
    .locator('.que summary, [data-que] summary')
    .first()
    .scrollIntoViewIfNeeded()
    .catch(() => {});
  const fila = p.locator('details summary').first();
  await fila.scrollIntoViewIfNeeded();
  await fila.click();
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${S}/que-390.png` });
  // Pie al final
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${S}/pie-final-390.png` });
  // Barra inferior a mitad de página
  await p.evaluate(() => window.scrollTo(0, innerHeight * 1.4));
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${S}/barra-390.png` });
  await ctx.close();
}
// Ordenador: panel de servicios, cabecera plegada, fila con ratón
{
  const { ctx, p } = await nueva(1440, 900, false);
  await p.locator('[data-servicios-boton]').hover();
  await p.locator('a[href="/servicios/"]').first().hover();
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${S}/panel-1440.png` });
  await p.mouse.move(700, 600);
  await p.waitForTimeout(500);
  await p.evaluate(() => window.scrollTo(0, innerHeight * 0.5));
  await p.waitForTimeout(1000);
  await p.screenshot({ path: `${S}/portada-mitad-1440.png` });
  const que = p.locator('details').nth(2);
  await que.scrollIntoViewIfNeeded();
  await p.evaluate(() => window.scrollBy(0, -200));
  await p.waitForTimeout(600);
  await que.locator('summary').hover();
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${S}/que-hover-1440.png` });
  // Frase a mitad
  const frase = p.locator('[data-tinta]');
  await frase.scrollIntoViewIfNeeded();
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${S}/frase-1440.png` });
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${S}/pie-final-1440.png` });
  await ctx.close();
}
await browser.close();
console.log(errores.length ? 'CONSOLA:\n' + errores.join('\n') : 'Consola limpia.');
