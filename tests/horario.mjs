// Horario en directo con la hora simulada, también con el ordenador en otra zona horaria.
// Uso: con `npm run preview` en marcha, `node tests/horario.mjs`.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE ?? 'http://localhost:4321';
const fallos = [];
const ok = (c, m) => (c ? console.log('  ✓ ' + m) : (fallos.push(m), console.log('  ✗ ' + m)));

// Horas de España. Diciembre: UTC+1. Junio: UTC+2.
const casos = [
  ['2026-12-14T08:59:00+01:00', 'lunes 08:59', 'Cerrado, abre hoy a las 09:00'],
  ['2026-12-14T09:00:00+01:00', 'lunes 09:00', 'Abierto ahora, hasta las 14:00'],
  ['2026-12-14T14:30:00+01:00', 'lunes 14:30', 'Cerrado, abre hoy a las 15:00'],
  ['2026-12-14T15:00:00+01:00', 'lunes 15:00', 'Abierto ahora, hasta las 18:00'],
  ['2026-12-14T18:00:00+01:00', 'lunes 18:00', 'Cerrado, abre mañana a las 09:00'],
  ['2026-12-18T13:59:00+01:00', 'viernes 13:59', 'Abierto ahora, hasta las 14:00'],
  ['2026-12-18T14:00:00+01:00', 'viernes 14:00', 'Cerrado, abre el lunes a las 09:00'],
  ['2026-12-19T11:00:00+01:00', 'sábado 11:00', 'Cerrado, abre el lunes a las 09:00'],
  ['2026-12-20T11:00:00+01:00', 'domingo 11:00', 'Cerrado, abre mañana a las 09:00'],
  ['2026-12-24T18:30:00+01:00', 'jueves 24 18:30 (el 25 es festivo)', 'Cerrado, abre el lunes a las 09:00'],
  ['2027-06-14T09:00:00+02:00', 'lunes de junio 09:00 (horario de verano)', 'Abierto ahora, hasta las 14:00'],
];
const zonas = ['Europe/Madrid', 'America/New_York', 'Asia/Tokyo', 'Atlantic/Canary'];

const b = await chromium.launch();
for (const zona of zonas) {
  console.log(`Ordenador en ${zona}`);
  const ctx = await b.newContext({ timezoneId: zona, viewport: { width: 1280, height: 900 } });
  await ctx.route(/google\./, (r) => r.abort());
  for (const [iso, nombre, esperado] of casos) {
    const p = await ctx.newPage();
    await p.clock.install({ time: new Date(iso) });
    await p.goto(BASE + '/contacto/', { waitUntil: 'load' });
    await p.clock.runFor(500);
    const estado = p.locator('[data-estado-horario]').first();
    const texto = (await estado.locator('[data-estado-texto]').textContent())?.trim();
    const visible = await estado.isVisible();
    ok(
      visible && texto === esperado,
      `${nombre}: «${texto}»${texto === esperado ? '' : ` (se esperaba «${esperado}»)`}`,
    );
    await p.close();
  }
  await ctx.close();
}
// Pasa de cerrado a abierto sin recargar
{
  const ctx = await b.newContext({ timezoneId: 'Europe/Madrid' });
  const p = await ctx.newPage();
  await p.clock.install({ time: new Date('2026-12-14T08:59:30+01:00') });
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.clock.runFor(500);
  const t = () => p.locator('[data-estado-texto]').first().textContent();
  const antes = (await t())?.trim();
  await p.clock.runFor(61_000);
  const despues = (await t())?.trim();
  ok(
    antes === 'Cerrado, abre hoy a las 09:00' && despues === 'Abierto ahora, hasta las 14:00',
    `En inicio cambia solo al dar las 09:00 («${antes}» → «${despues}»)`,
  );
  await ctx.close();
}
// Sin JavaScript no se ve un estado viejo
{
  const ctx = await b.newContext({ javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(BASE + '/contacto/');
  ok(
    !(await p.locator('[data-estado-horario]').first().isVisible()),
    'Sin JavaScript no sale el estado (sólo la tabla)',
  );
  ok((await p.locator('text=Lunes a jueves').count()) > 0, 'y la tabla del horario sí se ve');
  await ctx.close();
}
await b.close();
console.log(fallos.length ? `\n${fallos.length} FALLOS` : '\nTodo bien.');
process.exit(fallos.length ? 1 : 0);
