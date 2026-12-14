/**
 * Capturas de pantalla.
 * Uso: node tests/capturas.mjs --url / --anchos 390,1440 [--completa] [--scroll 0.5] [--salida tests/salida/capturas] [--alto 900] [--reduce] [--sinjs] [--esperar 2500]
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium, webkit, firefox } = require('playwright');

const arg = (n, d) => {
  const i = process.argv.indexOf(`--${n}`);
  return i > -1 ? process.argv[i + 1] : d;
};
const flag = (n) => process.argv.includes(`--${n}`);
const BASE = arg('base', 'http://localhost:4321');
const urls = arg('url', '/').split(',');
const anchos = arg('anchos', '390,1440').split(',').map(Number);
const salida = arg('salida', 'tests/salida/capturas');
const alto = Number(arg('alto', 0));
const esperar = Number(arg('esperar', 2600));
const scrolls = arg('scroll', '').split(',').filter(Boolean).map(Number);
const motor = { chromium, webkit, firefox }[arg('motor', 'chromium')];
fs.mkdirSync(salida, { recursive: true });

const browser = await motor.launch();
const errores = [];
for (const url of urls) {
  for (const w of anchos) {
    const h = alto || (w < 600 ? 844 : w < 1100 ? 1180 : 900);
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
      reducedMotion: flag('reduce') ? 'reduce' : 'no-preference',
      javaScriptEnabled: !flag('sinjs'),
      hasTouch: w < 900,
      isMobile: w < 900 && arg('motor', 'chromium') !== 'firefox',
    });
    if (!flag('aviso')) await ctx.addInitScript(() => localStorage.setItem('na-analitica', 'no')); // --aviso para verlo
    const page = await ctx.newPage();
    page.on('console', (m) => {
      if (['error', 'warning'].includes(m.type())) errores.push(`${url} @${w}: [${m.type()}] ${m.text()}`);
    });
    page.on('pageerror', (e) => errores.push(`${url} @${w}: [pageerror] ${e.message}`));
    await page.goto(BASE + url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(esperar);
    const nombre = (url.replace(/[\/?#=&]+/g, '_').replace(/^_|_$/g, '') || 'inicio') + `-${w}`;
    if (flag('completa')) {
      // Recorre la página para disparar lo que aparece con el scroll
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.round(h * 0.6)) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(260);
      }
      await page.waitForTimeout(900);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${salida}/${nombre}-completa.png`, fullPage: true });
    } else if (scrolls.length) {
      for (const s of scrolls) {
        await page.evaluate((f) => window.scrollTo(0, f * (document.documentElement.scrollHeight - innerHeight)), s);
        await page.waitForTimeout(900);
        await page.screenshot({ path: `${salida}/${nombre}-s${String(s).replace('.', '')}.png` });
      }
    } else {
      await page.screenshot({ path: `${salida}/${nombre}.png` });
    }
    await ctx.close();
  }
}
await browser.close();
if (errores.length) {
  console.log('CONSOLA:\n' + errores.join('\n'));
} else console.log('Consola limpia.');
