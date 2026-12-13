/** Capturas para enseñar (a 2x): portada, estados y pie, en móvil y ordenador. */
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = 'http://localhost:4321';
const S = 'tests/salida/presentacion';
fs.mkdirSync(S, { recursive: true });
const browser = await chromium.launch();
const errores = [];
async function abrir(w, h, movil) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 2,
    hasTouch: movil,
    isMobile: movil,
  });
  const p = await ctx.newPage();
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(m.text()));
  p.on('pageerror', (e) => errores.push(e.message));
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(3000);
  return { ctx, p };
}
{
  const { ctx, p } = await abrir(390, 844, true);
  await p.screenshot({ path: `${S}/m1-portada.png` });
  await p.getByRole('button', { name: /menú/i }).click();
  await p.waitForTimeout(1300);
  await p.screenshot({ path: `${S}/m2-menu.png` });
  await p.keyboard.press('Escape');
  await p.waitForTimeout(400);
  await p.locator('details summary').first().click();
  await p.evaluate(() => {
    const d = document.querySelector('details');
    if (d) window.scrollTo(0, d.getBoundingClientRect().top + scrollY - 300);
  });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${S}/m3-que.png` });
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(2000);
  await p.screenshot({ path: `${S}/m4-pie.png` });
  await ctx.close();
}
{
  const { ctx, p } = await abrir(1440, 900, false);
  await p.screenshot({ path: `${S}/e1-portada.png` });
  const que = p.locator('details').nth(2);
  await que.scrollIntoViewIfNeeded();
  await p.evaluate(() => window.scrollBy(0, -260));
  await p.waitForTimeout(700);
  await que.locator('summary').hover();
  await p.waitForTimeout(1000);
  await p.screenshot({ path: `${S}/e2-que.png` });
  await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p.waitForTimeout(2000);
  await p.screenshot({ path: `${S}/e3-pie.png` });
  await ctx.close();
}
await browser.close();
console.log(errores.length ? 'CONSOLA:\n' + errores.join('\n') : 'Consola limpia.');
