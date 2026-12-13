// Cuenta las palabras visibles dentro de <main> de cada página compilada (preguntas plegadas incluidas).
// Uso: node scripts/palabras.mjs [carpeta]   (por defecto dist/servicios)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const raiz = process.argv[2] ?? 'dist/servicios';
const paginas = [];
(function recorrer(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (f === 'index.html') paginas.push(p);
  }
})(raiz);

for (const p of paginas.sort()) {
  const html = readFileSync(p, 'utf8');
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  const texto = main
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');
  const n = texto.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  console.log(String(n).padStart(5), p.replace(/\/index\.html$/, '/'));
}
