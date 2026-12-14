// Lo que no cubre tests/formulario.mjs: llamar, copiar el mensaje, el aviso al volver,
// el teclado del móvil y un recorrido entero sólo con teclado. No abre WhatsApp.
// Uso: con `npm run preview` en marcha, `node tests/formulario-extra.mjs`.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE ?? 'http://localhost:4321';
const fallos = [];
const ok = (c, m) => (c ? console.log('  ✓ ' + m) : (fallos.push(m), console.log('  ✗ ' + m)));
const b = await chromium.launch();

async function nueva(opciones) {
  const ctx = await b.newContext(opciones);
  await ctx.route(/wa\.me|whatsapp\.com|google\./, (r) => r.abort());
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
  await ctx.addInitScript(() => localStorage.setItem('na-analitica', 'no')); // el aviso de estadísticas se prueba en interaccion.mjs
  const p = await ctx.newPage();
  const errores = [];
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(m.text()));
  p.on('pageerror', (e) => errores.push(e.message));
  await p.goto(`${BASE}/contacto/`, { waitUntil: 'networkidle' });
  await p.evaluate(() => sessionStorage.clear());
  await p.reload({ waitUntil: 'networkidle' });
  return { ctx, p, errores };
}
const pasoActual = (p) =>
  p.evaluate(() =>
    [...document.querySelectorAll('[data-paso]')]
      .filter((x) => !x.hidden)
      .map((x) => x.dataset.paso)
      .pop(),
  );

/* 1. Teclado de verdad: sólo Tab, Intro, espacio y escribir ------------------ */
console.log('1. Recorrido sólo con teclado (ordenador)');
{
  const { ctx, p, errores } = await nueva({ viewport: { width: 1440, height: 900 } });
  // Desde arriba del todo: Tab hasta el primer botón de la primera pregunta.
  await p.evaluate(() => document.activeElement?.blur());
  let llegado = false;
  for (let i = 0; i < 40 && !llegado; i++) {
    await p.keyboard.press('Tab');
    llegado = await p.evaluate(() => !!document.activeElement?.closest('[data-paso="tema"]'));
  }
  ok(llegado, 'Con Tab se llega a la primera pregunta');
  const pulsaHasta = async (texto) => {
    for (let i = 0; i < 15; i++) {
      const t = await p.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
      if (t.startsWith(texto)) break;
      await p.keyboard.press('Tab');
    }
    await p.keyboard.press('Enter');
    await p.waitForTimeout(900);
  };
  const focoEnPregunta = () =>
    p.evaluate(() => {
      const a = document.activeElement;
      return !!a && (a.classList.contains('cita__pregunta') || a.tagName === 'INPUT');
    });
  await pulsaHasta('Una herencia');
  ok(
    (await pasoActual(p)) === 'detalle-herencia' && (await focoEnPregunta()),
    'Intro elige y el foco va a la pregunta nueva',
  );
  await pulsaHasta('Hacer testamento');
  await pulsaHasta('No');
  ok((await pasoActual(p)) === 'modo', 'Tercera pregunta respondida');
  await pulsaHasta('Por teléfono');
  await pulsaHasta('Me da igual');
  ok((await pasoActual(p)) === 'nombre', 'Llega al nombre');
  ok(await p.evaluate(() => document.activeElement?.id === 'c-nombre'), 'El foco está en el campo del nombre');
  await p.keyboard.press('Enter');
  await p.waitForTimeout(300);
  ok(
    (await p.locator('#e-nombre').textContent())?.trim().length > 5 &&
      (await p.locator('#c-nombre').getAttribute('aria-invalid')) === 'true',
    'Sin nombre: error en texto al lado del campo',
  );
  await p.keyboard.type('José');
  await p.keyboard.press('Enter');
  await p.waitForTimeout(900);
  ok((await pasoActual(p)) === 'resumen', 'Intro en el nombre lleva al resumen');
  // Hasta la casilla de privacidad y marcarla con espacio
  let enCasilla = false;
  for (let i = 0; i < 20 && !enCasilla; i++) {
    await p.keyboard.press('Tab');
    enCasilla = await p.evaluate(() => document.activeElement?.hasAttribute('data-privacidad'));
  }
  ok(enCasilla, 'Con Tab se llega a la casilla de privacidad');
  await p.keyboard.press('Space');
  ok(await p.locator('[data-privacidad]').isChecked(), 'Espacio la marca');
  let enWa = false;
  for (let i = 0; i < 5 && !enWa; i++) {
    await p.keyboard.press('Tab');
    enWa = await p.evaluate(() => document.activeElement?.hasAttribute('data-whatsapp'));
  }
  ok(enWa, 'El siguiente Tab llega a «Abrir WhatsApp»');
  const href = await p.locator('[data-whatsapp]').getAttribute('href');
  ok(
    (await p.locator('[data-whatsapp]').getAttribute('aria-disabled')) !== 'true' &&
      href.startsWith('https://wa.me/34657199517?text='),
    'Y está listo, con su enlace (no se pulsa)',
  );
  const foco = await p.evaluate(() => {
    const s = getComputedStyle(document.activeElement);
    return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2;
  });
  ok(foco, 'El foco se ve (contorno de 2 px o más)');
  ok(!errores.length, 'Consola limpia' + (errores.length ? ': ' + errores.join(' | ') : ''));
  await ctx.close();
}

/* 2. Llamar, copiar, correo y aviso al volver ------------------------------- */
console.log('2. Llamar, copiar y el aviso al volver');
{
  const { ctx, p } = await nueva({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const elegir = async (t) => {
    await p.locator('[data-paso]:not([hidden])').last().getByRole('button', { name: t, exact: true }).tap();
    await p.waitForTimeout(800);
  };
  await elegir('Me deben dinero');
  await elegir('Un particular');
  await elegir('No lo sé');
  await elegir('En el despacho');
  await elegir('Por la mañana');
  await p.locator('#c-nombre').fill('Ana');
  await p.locator('#c-nombre').press('Enter');
  await p.waitForTimeout(800);
  const llamar = p.locator('[data-paso="resumen"] a[href^="tel:"]');
  ok((await llamar.getAttribute('href')) === 'tel:+34657199517', 'Llamar: tel:+34657199517');
  await p.locator('[data-privacidad]').check();
  const mensaje = decodeURIComponent(
    new URL(await p.locator('[data-whatsapp]').getAttribute('href')).searchParams.get('text'),
  );
  await p.locator('[data-copiar]').tap();
  await p.waitForTimeout(300);
  ok(
    (await p.evaluate(() => navigator.clipboard.readText())) === mensaje,
    'Copiar el mensaje: copia lo mismo que va a WhatsApp',
  );
  ok((await p.locator('[data-copiado]').textContent())?.includes('copiado'), 'y lo dice');
  // WhatsApp con la casilla marcada: se impide la navegación para no abrir nada.
  await p.locator('[data-privacidad]').check();
  await p.evaluate(() =>
    document.addEventListener(
      'click',
      (e) => e.target.closest?.('[data-whatsapp], [data-correo]') && e.preventDefault(),
    ),
  );
  await p.locator('[data-whatsapp]').tap();
  ok(
    (await p.evaluate(() => sessionStorage.getItem('na-cita-v1'))) === null,
    'Al salir a WhatsApp se borra lo guardado',
  );
  const volver = () =>
    p.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
  await volver();
  const aviso = (await p.locator('[data-vuelta]').textContent())?.trim();
  ok(aviso === 'Sólo falta que pulses enviar en WhatsApp.', `Al volver: «${aviso}»`);
  ok(!/confirmad|recibid|ha llegado/i.test(aviso), 'No dice que la cita esté confirmada ni que haya llegado');
  await p.locator('[data-correo]').tap();
  await volver();
  ok(
    (await p.locator('[data-vuelta]').textContent())?.trim() === 'Sólo falta que pulses enviar en tu correo.',
    'Si sale por correo, el aviso habla del correo',
  );
  await ctx.close();
}

/* 3. Teclado del móvil ------------------------------------------------------ */
console.log('3. Teclado del móvil');
for (const [w, h, teclado] of [
  [390, 844, 340],
  [360, 640, 280],
  [320, 568, 260],
]) {
  const { ctx, p } = await nueva({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
  await p.locator('[data-paso]:not([hidden])').last().getByRole('button', { name: 'Otra cosa', exact: true }).tap();
  await p.waitForTimeout(1200);
  const campo = p.locator('[data-paso]:not([hidden]) input').last();
  const boton = p.locator('[data-paso]:not([hidden]) .cita__seguir').last();
  const attrs = await campo.evaluate((i) => ({ type: i.type, enter: i.getAttribute('enterkeyhint') }));
  // Se simula el teclado encogiendo la zona visible, con el campo enfocado.
  await campo.focus();
  const libre = h - teclado;
  await p.setViewportSize({ width: w, height: libre });
  await p.waitForTimeout(600);
  const cb = await boton.boundingBox();
  const ci = await campo.boundingBox();
  ok(
    ci.y >= 0 && cb.y + cb.height <= libre,
    `${w}×${h}, con ${teclado} px de teclado: campo y botón a la vista (botón acaba en ${Math.round(cb.y + cb.height)} de ${libre})`,
  );
  ok(
    attrs.type === 'text' && attrs.enter === 'next',
    `Campo libre: teclado de texto con «Siguiente» (${attrs.type}, ${attrs.enter})`,
  );
  await ctx.close();
}
{
  const { ctx, p } = await nueva({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const tipos = await p.evaluate(() =>
    [...document.querySelectorAll('[data-paso] input')].map((i) => `${i.name}:${i.type}:${i.autocomplete || '-'}`),
  );
  ok(
    tipos.includes('fecha:date:-') && tipos.includes('nombre:text:given-name'),
    `Fecha con calendario del móvil y nombre con autocompletar (${tipos.join(', ')})`,
  );
  await ctx.close();
}

await b.close();
console.log(fallos.length ? `\n${fallos.length} FALLOS` : '\nTodo bien.');
process.exit(fallos.length ? 1 : 0);
