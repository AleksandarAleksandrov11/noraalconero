// Saca por pantalla lo que falta para publicar (PENDIENTE.md) y el estado del interruptor de lanzamiento.
// Se ejecuta solo después de `npm run build`.
import { readFileSync } from 'node:fs';

const texto = readFileSync(new URL('../PENDIENTE.md', import.meta.url), 'utf8');
const config = readFileSync(new URL('../src/config/despacho.ts', import.meta.url), 'utf8');

let seccion = '';
const grupos = new Map();
for (const linea of texto.split('\n')) {
  if (linea.startsWith('## ')) seccion = linea.slice(3).trim();
  const m = linea.match(/^- \[ \] \*\*(.+?)\*\*/);
  if (m) {
    if (!grupos.has(seccion)) grupos.set(seccion, []);
    grupos.get(seccion).push(m[1].replace(/[.:]$/, ''));
  }
}

const lanzado = /export const LANZAMIENTO = true/.test(config);
const total = [...grupos.values()].reduce((n, l) => n + l.length, 0);

console.log('');
console.log('──────────────────────────────────────────────');
console.log(` Pendiente para publicar: ${total}  (detalle en PENDIENTE.md)`);
console.log('──────────────────────────────────────────────');
for (const [s, lista] of grupos) {
  console.log(`\n ${s}`);
  for (const p of lista) console.log(`  · ${p}`);
}
console.log('');
console.log(
  lanzado
    ? ' Lanzamiento: ACTIVADO. Las páginas se pueden indexar en Google.'
    : ' Lanzamiento: desactivado. Todas las páginas llevan noindex (LANZAMIENTO = false).',
);
console.log('');
