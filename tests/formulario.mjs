/**
 * Prueba del formulario de cita: las ocho ramas enteras, con el mensaje final exacto.
 * No abre WhatsApp: sólo lee la dirección del enlace.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE ?? 'http://localhost:4321';
const fallos = [];
const ok = (c, m) => (c ? console.log('  ✓ ' + m) : (fallos.push(m), console.log('  ✗ ' + m)));

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
// Bloquea cualquier petición a WhatsApp, por si acaso.
await ctx.route(/wa\.me|whatsapp\.com/, (r) => r.abort());
await ctx.addInitScript(() => localStorage.setItem('na-analitica', 'no')); // el aviso de estadísticas se prueba en interaccion.mjs
const page = await ctx.newPage();
const errores = [];
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(m.text()));
page.on('pageerror', (e) => errores.push(e.message));

const visible = () => page.locator('[data-paso]:not([hidden])').last();
async function elegir(texto) {
  await visible().getByRole('button', { name: texto, exact: true }).click();
  await page.waitForTimeout(800);
}
async function escribir(texto) {
  const input = visible().locator('input');
  await input.fill(texto);
  await input.press('Enter');
  await page.waitForTimeout(800);
}
async function pasoActual() {
  return page.evaluate(() =>
    [...document.querySelectorAll('[data-paso]')]
      .filter((p) => !p.hidden)
      .map((p) => p.dataset.paso)
      .pop(),
  );
}
async function enlaceWa() {
  return page.locator('[data-whatsapp]').getAttribute('href');
}
const texto = (href) => decodeURIComponent(new URL(href).searchParams.get('text') ?? '');

async function empezar(q = '') {
  await page.goto(`${BASE}/contacto/${q}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => sessionStorage.clear());
  await page.goto(`${BASE}/contacto/${q}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
}

const ramas = [
  { tema: 'Un despido o un problema en el trabajo', det: 'Me han despedido', et: 'Qué ha ocurrido' },
  { tema: 'Una baja o una incapacidad', det: 'Me la han denegado', et: 'Situación' },
  { tema: 'Un accidente de trabajo', det: 'Hace menos de un año', et: 'Cuándo fue' },
  { tema: 'Papeles o nacionalidad', det: 'Traer a mi familia', et: 'Qué necesito' },
  { tema: 'Una herencia', det: 'Los herederos no nos ponemos de acuerdo', et: 'Qué necesito' },
  { tema: 'Un divorcio o un tema de familia', det: 'Quiero cambiar lo que ya está firmado', et: 'Situación' },
  { tema: 'Me deben dinero', det: 'Otra empresa', et: 'Quién me debe' },
  { tema: 'Otra cosa', libre: 'Una señal rara 🙂 en mi año, ¿qué hago?', et: 'Qué ha ocurrido' },
];

for (const [i, r] of ramas.entries()) {
  console.log(`Rama ${i + 1}: ${r.tema}`);
  await empezar();
  await elegir(r.tema);
  if (r.libre) await escribir(r.libre);
  else await elegir(r.det);
  if (i === 0) {
    ok(
      await page.locator('[data-paso="carta"] [data-aviso-despido]').isVisible(),
      'aviso de 20 días hábiles en despido',
    );
  }
  // Carta: rama 1 con fecha; rama 2 sin fecha a mano; resto «No» o «No lo sé»
  if (i === 0) {
    await elegir('Sí, hace poco');
    ok((await pasoActual()) === 'fecha', 'pregunta la fecha');
    await visible().locator('input').fill('2026-12-10');
    await visible().locator('input').press('Enter');
    await page.waitForTimeout(800);
  } else if (i === 1) {
    await elegir('Sí, hace poco');
    await visible().getByRole('button', { name: 'No lo tengo a mano' }).click();
    await page.waitForTimeout(800);
  } else {
    await elegir(i % 2 ? 'No lo sé' : 'No');
  }
  await elegir(['Por videollamada', 'En el despacho', 'Por teléfono'][i % 3]);
  await elegir(['Por la mañana', 'Por la tarde, de lunes a jueves', 'Me da igual'][i % 3]);
  // Nombre con tilde, eñe y emoji
  await escribir(i === 0 ? 'Laura' : 'Begoña Ñúñez 🌿');
  ok((await pasoActual()) === 'resumen', 'llega al resumen');
  // Privacidad sin marcar: no deja salir y los enlaces no llevan el mensaje
  ok((await page.locator('[data-privacidad]').isChecked()) === false, 'privacidad sin marcar');
  ok(
    (await page.locator('[data-whatsapp]').getAttribute('aria-disabled')) === 'true',
    'botón desactivado sin privacidad',
  );
  ok(!(await enlaceWa()).includes('text='), 'sin la casilla, el enlace no lleva el mensaje');
  if (i === 0) {
    ok(
      !(await page.locator('[data-correo]').getAttribute('href')).includes('body='),
      'sin la casilla, el correo no lleva el mensaje',
    );
    let abierta = false;
    page.once('popup', () => (abierta = true));
    await page.locator('[data-whatsapp]').click({ force: true });
    await page.waitForTimeout(500);
    ok(!abierta, 'no abre WhatsApp sin la casilla');
    ok(
      (await page.locator('[data-error-privacidad]').textContent()).includes('Marca la casilla'),
      'error de privacidad en texto',
    );
  }
  await page.locator('[data-privacidad]').check();
  ok((await page.locator('[data-whatsapp]').getAttribute('aria-disabled')) !== 'true', 'botón activo con la casilla');
  const href = await enlaceWa();
  ok(href.startsWith('https://wa.me/34657199517?text='), 'enlace a wa.me del despacho');
  const t = texto(href);
  const cartaEsperada =
    i === 0 ? 'Sí, con fecha 10/12/2026' : i === 1 ? 'Sí, no tengo la fecha a mano' : i % 2 ? 'No lo sé' : 'No';
  const esperado =
    'Hola, me gustaría pedir cita con el despacho.\n\n' +
    `Tema: ${r.tema}\n` +
    `${r.et}: ${r.libre ?? r.det}\n` +
    `Carta o plazo: ${cartaEsperada}\n` +
    `Cómo: ${['Por videollamada', 'En el despacho', 'Por teléfono'][i % 3]}\n` +
    `Cuándo: ${['Por la mañana', 'Por la tarde, de lunes a jueves', 'Me da igual'][i % 3]}\n` +
    `Nombre: ${i === 0 ? 'Laura' : 'Begoña Ñúñez 🌿'}\n\n` +
    'Escribo desde la web.';
  ok(t === esperado, 'mensaje exacto');
  if (t !== esperado) console.log(JSON.stringify(t), '\n', JSON.stringify(esperado));
  // El enlace codifica saltos de línea como %0A
  ok(href.includes('%0A'), 'saltos de línea codificados');
  if (i === 0) {
    // Correo
    const correo = await page.locator('[data-correo]').getAttribute('href');
    ok(correo.startsWith('mailto:administracion@noraalconeroasociados.es?subject='), 'correo con asunto');
    ok(decodeURIComponent(correo.split('body=')[1]) === esperado, 'correo con el mismo cuerpo');
    // Atrás desde el resumen y cambiar una respuesta
    await page.locator('[data-resumen] button', { hasText: 'Por la mañana' }).click();
    await page.waitForTimeout(800);
    ok((await pasoActual()) === 'cuando', 'editar lleva a la pregunta');
    await elegir('Me da igual');
    ok((await pasoActual()) === 'resumen', 'tras editar vuelve al resumen');
    ok(texto(await enlaceWa()).includes('Cuándo: Me da igual'), 'el mensaje recoge el cambio');
    // Recarga: sigue donde estaba
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    ok((await pasoActual()) === 'resumen', 'tras recargar sigue en el resumen');
    // Atrás del navegador
    await page.goBack();
    await page.waitForTimeout(800);
    ok((await pasoActual()) === 'cuando', 'el Atrás del navegador vuelve a la pregunta anterior');
    await page.goForward();
    await page.waitForTimeout(500);
    // Botón Atrás de la web
    const antes = await pasoActual();
    await page.locator('[data-cita-atras]').click();
    await page.waitForTimeout(800);
    const despues = await pasoActual();
    ok(antes !== despues, `botón Atrás (${antes} → ${despues})`);
  }
}

console.log('Tema ya elegido');
await empezar('?tema=herencias');
ok((await pasoActual()) === 'detalle-herencia', '?tema=herencias entra en la segunda pregunta');
await page.locator('[data-cita-atras]').click();
await page.waitForTimeout(800);
ok(
  (await pasoActual()) === 'tema' && page.url().includes('/contacto/'),
  'Atrás desde ahí vuelve a la primera sin salir de la página',
);
ok(
  (await page.locator('[data-paso="tema"] [aria-pressed="true"]').textContent())?.trim() === 'Una herencia',
  'la primera respuesta queda marcada',
);
await elegir('Una herencia');
ok((await pasoActual()) === 'detalle-herencia', 'volver a elegir el mismo tema avanza');
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(500);
ok((await pasoActual()) === 'detalle-herencia', 'tras recargar con ?tema sigue en la segunda');
await elegir('Hacer testamento');
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(500);
ok((await pasoActual()) === 'carta', 'recargar con ?tema no borra lo que ya ha contestado');
await empezar('?tema=despidos');
ok((await pasoActual()) === 'carta', '?tema=despidos entra en la tercera pregunta');
await empezar('?tema=civil');
ok((await pasoActual()) === 'detalle-otra', '?tema=civil entra en el campo libre');
ok((await visible().locator('input').inputValue()) === 'Un tema de Derecho civil', 'con el texto ya escrito');

console.log('Errores de campo');
await empezar();
await elegir('Otra cosa');
await visible().locator('input').press('Enter');
await page.waitForTimeout(300);
ok((await visible().locator('[data-error]').textContent()).length > 5, 'campo vacío: error en texto');
ok((await visible().locator('input').getAttribute('aria-invalid')) === 'true', 'aria-invalid');

console.log(errores.length ? 'CONSOLA:\n' + errores.join('\n') : 'Consola limpia.');
await browser.close();
console.log(fallos.length ? `\nFALLOS (${fallos.length}):\n- ${fallos.join('\n- ')}` : '\nTodo bien.');
fs.mkdirSync('tests/salida', { recursive: true });
fs.writeFileSync('tests/salida/formulario.txt', fallos.length ? fallos.join('\n') : 'ok');
process.exit(fallos.length ? 1 : 0);
