// Pulsa todo lo que se puede pulsar y comprueba que hace lo que debe.
// Además recorre todas las páginas en móvil y ordenador buscando errores en la consola.
// Uso: con `npm run preview` en marcha, `node tests/interaccion.mjs`.
import { createRequire } from 'node:module';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const BASE = process.env.BASE ?? 'http://localhost:4321';
const fallos = [];
const ok = (c, m) => (c ? console.log('  ✓ ' + m) : (fallos.push(m), console.log('  ✗ ' + m)));

const rutas = [];
(function recorrer(dir, ruta) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p, `${ruta}${f}/`);
    else if (f === 'index.html') rutas.push(ruta);
  }
})('dist', '/');
rutas.sort();

const b = await chromium.launch();

async function contexto(movil) {
  const ctx = await b.newContext(
    movil
      ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 } },
  );
  // Nada sale a WhatsApp ni a Google.
  await ctx.route(/wa\.me|whatsapp\.com|google\./, (r) => r.abort());
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
  return ctx;
}
function vigilar(p, lista) {
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && lista.push(`[${m.type()}] ${m.text()}`));
  p.on('pageerror', (e) => lista.push(`[pageerror] ${e.message}`));
  p.on('requestfailed', (q) => {
    if (!/wa\.me|whatsapp|google\./.test(q.url())) lista.push(`[red] ${q.url()} ${q.failure()?.errorText}`);
  });
  p.on('response', (r) => {
    if (r.status() >= 400 && r.url().startsWith(BASE)) lista.push(`[${r.status()}] ${r.url()}`);
  });
}
const recorrerPagina = (p) =>
  p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 450) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    scrollTo(0, 0);
  });

/* 1. Consola limpia en todas las páginas ---------------------------------- */
console.log('\n1. Consola en todas las páginas');
for (const movil of [true, false]) {
  const ctx = await contexto(movil);
  const p = await ctx.newPage();
  for (const ruta of rutas) {
    const errores = [];
    vigilar(p, errores);
    await p.goto(BASE + ruta, { waitUntil: 'networkidle' });
    await recorrerPagina(p);
    await p.waitForTimeout(300);
    p.removeAllListeners('console');
    p.removeAllListeners('pageerror');
    p.removeAllListeners('requestfailed');
    p.removeAllListeners('response');
    ok(!errores.length, `${movil ? 'móvil' : 'ordenador'} ${ruta}${errores.length ? ': ' + errores.join(' | ') : ''}`);
  }
  await ctx.close();
}

/* 2. Cabecera en ordenador -------------------------------------------------- */
console.log('\n2. Cabecera en ordenador');
{
  const ctx = await contexto(false);
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const panel = p.locator('[data-servicios-panel]');
  const boton = p.locator('[data-servicios-boton]');
  // Ratón
  await p.locator('[data-servicios]').hover();
  await p.waitForTimeout(400);
  ok(await panel.isVisible(), 'Servicios: el panel se abre al pasar el ratón');
  await p.mouse.move(700, 600);
  await p.waitForTimeout(700);
  ok(!(await panel.isVisible()), 'Servicios: se cierra al apartar el ratón');
  // Clic en la flecha
  await boton.click();
  ok(
    (await boton.getAttribute('aria-expanded')) === 'true' && (await panel.isVisible()),
    'Servicios: la flecha lo abre',
  );
  await p.mouse.click(700, 700);
  await p.waitForTimeout(300);
  ok(!(await panel.isVisible()), 'Servicios: un clic fuera lo cierra');
  // Teclado
  await boton.focus();
  await p.keyboard.press('Enter');
  await p.waitForTimeout(200);
  ok(await panel.isVisible(), 'Servicios: Intro lo abre');
  await p.keyboard.press('Tab');
  const dentro = await p.evaluate(() => !!document.activeElement?.closest('[data-servicios-panel]'));
  ok(dentro, 'Servicios: Tab entra en el panel');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(200);
  const foco = await p.evaluate(() => document.activeElement?.hasAttribute('data-servicios-boton'));
  ok(!(await panel.isVisible()) && foco, 'Servicios: Escape lo cierra y devuelve el foco a la flecha');
  // «Servicios» también es un enlace
  await p.locator('.cabecera__enlace', { hasText: 'Servicios' }).click();
  await p.waitForURL('**/servicios/');
  ok(p.url().endsWith('/servicios/'), '«Servicios» lleva a /servicios/');
  ok(
    (await p.locator('.cabecera__enlace[aria-current="page"]').textContent())?.trim() === 'Servicios',
    'El enlace activo queda marcado',
  );
  // Enlaces del panel
  await boton.click();
  await p.locator('.panel__enlace', { hasText: 'Herencias' }).click();
  await p.waitForURL('**/servicios/herencias/');
  ok(p.url().endsWith('/servicios/herencias/'), 'Un área del panel lleva a su página');
  // Se pliega, se esconde al bajar y vuelve al subir
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.mouse.wheel(0, 300);
  await p.waitForTimeout(500);
  ok(await p.locator('[data-cabecera]').evaluate((e) => e.classList.contains('is-plegada')), 'Al bajar se estrecha');
  for (let i = 0; i < 8; i++) await p.mouse.wheel(0, 400);
  await p.waitForTimeout(600);
  ok(
    await p.locator('[data-cabecera]').evaluate((e) => e.classList.contains('is-oculta')),
    'Al seguir bajando se esconde',
  );
  await p.mouse.wheel(0, -300);
  await p.waitForTimeout(600);
  ok(!(await p.locator('[data-cabecera]').evaluate((e) => e.classList.contains('is-oculta'))), 'Al subir vuelve');
  const progreso = await p.locator('[data-progreso]').evaluate((e) => getComputedStyle(e).transform);
  ok(progreso !== 'none' && progreso !== 'matrix(0, 0, 0, 1, 0, 0)', 'La línea de progreso avanza');
  // Saltar al contenido
  await p.goto(BASE + '/servicios/', { waitUntil: 'networkidle' });
  await p.keyboard.press('Tab');
  const salto = p.locator('a[href="#contenido"]');
  ok(await salto.isVisible(), 'Con Tab aparece «Saltar al contenido»');
  await p.keyboard.press('Enter');
  ok(await p.evaluate(() => document.activeElement?.id === 'contenido'), 'Lleva el foco al contenido');
  await ctx.close();
}

/* 3. Menú del móvil y barra inferior --------------------------------------- */
console.log('\n3. Menú del móvil y barra inferior');
{
  const ctx = await contexto(true);
  const p = await ctx.newPage();
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const abrir = p.locator('[data-menu-abrir]');
  const menu = p.locator('[data-menu]');
  await abrir.tap();
  await p.waitForTimeout(900);
  ok(await menu.isVisible(), 'El menú se abre');
  ok(
    await p.evaluate(() => document.documentElement.classList.contains('menu-abierto')),
    'Bloquea el scroll de detrás',
  );
  ok((await menu.getByRole('link', { name: /657 199 517|Llamar/ }).count()) > 0, 'Abajo están el teléfono y WhatsApp');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(500);
  ok(!(await menu.isVisible()), 'Escape lo cierra');
  ok(await p.evaluate(() => document.activeElement?.hasAttribute('data-menu-abrir')), 'Devuelve el foco al botón');
  await abrir.tap();
  await p.waitForTimeout(700);
  await p.locator('[data-menu-cerrar]').tap();
  await p.waitForTimeout(500);
  ok(!(await menu.isVisible()), 'La X lo cierra');
  await abrir.tap();
  await p.waitForTimeout(700);
  await menu.getByRole('link', { name: 'Nora', exact: true }).tap();
  await p.waitForURL('**/nora/');
  ok(p.url().endsWith('/nora/'), 'Al elegir un enlace navega');
  ok(!(await p.evaluate(() => document.documentElement.classList.contains('menu-abierto'))), 'y el scroll vuelve');
  // Barra inferior
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const barra = p.locator('[data-barra-movil]');
  const visibleBarra = () => barra.evaluate((e) => e.classList.contains('is-visible'));
  ok(!(await visibleBarra()), 'Barra inferior: escondida en la portada');
  await p.evaluate(() => scrollTo(0, innerHeight * 1.6));
  await p.waitForTimeout(700);
  ok(await visibleBarra(), 'Barra inferior: aparece pasada la portada');
  await p.locator('[data-cita-portada]').first().scrollIntoViewIfNeeded();
  await p.waitForTimeout(700);
  ok(!(await visibleBarra()), 'Barra inferior: se esconde al ver el formulario');
  await p.locator('[data-pie]').scrollIntoViewIfNeeded();
  await p.waitForTimeout(700);
  ok(!(await visibleBarra()), 'Barra inferior: se esconde al ver el pie');
  await p.goto(BASE + '/contacto/', { waitUntil: 'networkidle' });
  await p.evaluate(() => scrollTo(0, innerHeight * 1.6));
  await p.waitForTimeout(700);
  ok((await barra.count()) === 0 || !(await visibleBarra()), 'Barra inferior: no sale en /contacto/');
  const hrefs = await p
    .goto(BASE + '/servicios/', { waitUntil: 'networkidle' })
    .then(() => barra.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href'))));
  ok(
    hrefs.includes('tel:+34657199517') && hrefs.some((h) => h.startsWith('/contacto/')),
    `Barra inferior: Llamar y Pedir cita (${hrefs.join(', ')})`,
  );
  await ctx.close();
}

/* 4. «¿Qué te pasa?», preguntas plegadas y copiar ------------------------- */
console.log('\n4. «¿Qué te pasa?», preguntas y copiar');
{
  for (const movil of [false, true]) {
    const ctx = await contexto(movil);
    const p = await ctx.newPage();
    await p.goto(BASE + '/', { waitUntil: 'networkidle' });
    const filas = p.locator('[data-qtp-fila]');
    const n = await filas.count();
    let abiertas = 0;
    for (let i = 0; i < n; i++) {
      const f = filas.nth(i);
      await f.locator('summary').scrollIntoViewIfNeeded();
      if (movil) await f.locator('summary').tap();
      else await f.locator('summary').hover();
      await p.waitForTimeout(450);
      if ((await f.evaluate((d) => d.open)) && (await f.locator('.qtp__enlace').isVisible())) abiertas++;
    }
    ok(abiertas === n, `¿Qué te pasa? (${movil ? 'tocar' : 'ratón'}): ${abiertas} de ${n} se abren con su enlace`);
    if (!movil) {
      // El ratón fuera de la lista: si no, al desplazarse abre la fila que queda debajo.
      await p.mouse.move(5, 5);
      await filas.first().locator('summary').scrollIntoViewIfNeeded();
      await p.waitForTimeout(300);
      await filas.first().locator('summary').focus();
      await p.keyboard.press('Enter');
      await p.waitForTimeout(300);
      ok(await filas.first().evaluate((d) => d.open), '¿Qué te pasa? con teclado');
    }
    await ctx.close();
  }
  const ctx = await contexto(false);
  const p = await ctx.newPage();
  let total = 0;
  let bien = 0;
  for (const ruta of rutas.filter((r) => r.startsWith('/servicios/') && r !== '/servicios/')) {
    await p.goto(BASE + ruta, { waitUntil: 'networkidle' });
    const preguntas = p.locator('main details:not([data-indice]) > summary');
    const n = await preguntas.count();
    for (let i = 0; i < n; i++) {
      total++;
      const s = preguntas.nth(i);
      await s.scrollIntoViewIfNeeded();
      await s.click();
      await p.waitForTimeout(120);
      const abierta = await s.evaluate((x) => x.parentElement.open);
      await s.click();
      await p.waitForTimeout(80);
      const cerrada = await s.evaluate((x) => !x.parentElement.open);
      if (abierta && cerrada) bien++;
    }
  }
  ok(total > 0 && bien === total, `Preguntas plegadas de los servicios: ${bien} de ${total} abren y cierran`);
  await p.goto(BASE + '/contacto/', { waitUntil: 'networkidle' });
  const copiar = p.locator('button[data-copiar-texto]');
  const nc = await copiar.count();
  for (let i = 0; i < nc; i++) {
    const c = copiar.nth(i);
    const esperado = await c.getAttribute('data-copiar-texto');
    await c.scrollIntoViewIfNeeded();
    await c.click();
    await p.waitForTimeout(200);
    const pegado = await p.evaluate(() => navigator.clipboard.readText());
    ok(pegado === esperado, `Copiar: «${esperado}»`);
  }
  await ctx.close();
}

await b.close();
console.log(fallos.length ? `\n${fallos.length} FALLOS` : '\nTodo bien.');
process.exit(fallos.length ? 1 : 0);
