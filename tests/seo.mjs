// Revisión de SEO y enlaces sobre la web compilada (dist/).
// Uso: npm run build && node tests/seo.mjs
// Comprueba: un H1, títulos y descripciones únicos y con buen largo, canónica con barra final,
// imagen para compartir que existe, datos estructurados que se leen, mapa del sitio completo,
// enlaces internos y anclas que existen, y ninguna página huérfana.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = process.env.DIST ?? 'dist';
const SITIO = readFileSync('src/config/despacho.ts', 'utf8').match(/SITE_URL = '([^']+)'/)[1];
const fallos = [];
const avisos = [];
const falla = (m) => fallos.push(m);

function html(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? html(p) : p.endsWith('.html') ? [p] : [];
  });
}

const archivos = html(DIST);
const ruta = (f) =>
  '/' +
  relative(DIST, f)
    .replace(/index\.html$/, '')
    .replace(/\\/g, '/');
const paginas = new Map();
const titulos = new Map();
const descripciones = new Map();
const tipos = new Map();

const decodificar = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

for (const f of archivos) {
  const r = ruta(f);
  const s = readFileSync(f, 'utf8');
  const es404 = r === '/404.html';
  paginas.set(r, s);

  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) falla(`${r}: ${h1} H1 (debe haber uno)`);

  const titulo = decodificar(s.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  if (!titulo) falla(`${r}: sin <title>`);
  if (titulo.length > 62) avisos.push(`${r}: título de ${titulo.length} caracteres (puede cortarse): «${titulo}»`);
  if (titulos.has(titulo)) falla(`${r}: título repetido con ${titulos.get(titulo)}`);
  titulos.set(titulo, r);

  const desc = decodificar(s.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (!desc) falla(`${r}: sin descripción`);
  if (desc.length > 160 || desc.length < 70) avisos.push(`${r}: descripción de ${desc.length} caracteres`);
  if (descripciones.has(desc)) falla(`${r}: descripción repetida con ${descripciones.get(desc)}`);
  descripciones.set(desc, r);

  const canon = s.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!es404) {
    if (!canon) falla(`${r}: sin canónica`);
    else if (canon !== SITIO + r) falla(`${r}: canónica ${canon} no coincide con ${SITIO + r}`);
  }

  if (!/<html lang="es-ES"/.test(s)) falla(`${r}: falta lang="es-ES"`);

  const og = s.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!og) falla(`${r}: sin og:image`);
  else {
    const local = join(DIST, og.replace(SITIO, ''));
    if (!existsSync(local)) falla(`${r}: la imagen para compartir ${og} no existe`);
  }
  if (!/twitter:card/.test(s)) falla(`${r}: sin tarjeta de X`);

  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const datos = JSON.parse(m[1]);
      const nodos = datos['@graph'] ?? [datos];
      const t = nodos.map((n) => n['@type']);
      tipos.set(r, t);
      for (const n of nodos) {
        if (['AggregateRating', 'Review'].includes(n['@type'])) falla(`${r}: datos de reseñas para Google (prohibido)`);
        if (n['@type'] === 'BreadcrumbList') {
          n.itemListElement.forEach((e, i) => {
            if (e.position !== i + 1 || !e.name || !e.item) falla(`${r}: miga ${i + 1} incompleta`);
          });
        }
        if (n['@type'] === 'FAQPage') {
          const visibles = (s.match(/<summary/g) || []).length;
          if (n.mainEntity.length !== visibles)
            falla(`${r}: FAQPage con ${n.mainEntity.length} preguntas y ${visibles} visibles`);
        }
        if (n['@type'] === 'LegalService') {
          for (const k of ['name', 'address', 'telephone', 'email', 'openingHoursSpecification', 'areaServed']) {
            if (!n[k]) falla(`${r}: LegalService sin ${k}`);
          }
        }
        if (n['@type'] === 'BlogPosting') {
          for (const k of ['headline', 'datePublished', 'author', 'image'])
            if (!n[k]) falla(`${r}: BlogPosting sin ${k}`);
        }
      }
    } catch (e) {
      falla(`${r}: JSON-LD que no se lee (${e.message})`);
    }
  }
}

// Mapa del sitio: todas las páginas menos la 404.
const mapa = readdirSync(DIST)
  .filter((n) => /^sitemap-\d+\.xml$/.test(n))
  .map((n) => readFileSync(join(DIST, n), 'utf8'))
  .join('');
const enMapa = new Set([...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITIO, '')));
for (const r of paginas.keys()) {
  if (r === '/404.html') continue;
  if (!enMapa.has(r)) falla(`mapa del sitio: falta ${r}`);
}
for (const r of enMapa) if (!paginas.has(r)) falla(`mapa del sitio: ${r} no existe`);

// Enlaces internos y anclas; páginas huérfanas.
const enlazadas = new Set(['/']);
let revisados = 0;
for (const [r, s] of paginas) {
  const ids = new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of s.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    const href = decodificar(m[1]);
    revisados++;
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      if (href.startsWith(SITIO)) avisos.push(`${r}: enlace absoluto a la propia web ${href}`);
      continue;
    }
    const [camino, ancla] = href.split('#');
    const destino = camino.split('?')[0] || r;
    if (camino) {
      const archivo = destino.endsWith('/') ? join(DIST, destino, 'index.html') : join(DIST, destino);
      if (!existsSync(archivo)) {
        falla(`${r}: enlace roto ${href}`);
        continue;
      }
      if (destino !== r) enlazadas.add(destino);
      if (destino.endsWith('/') === false && !/\.\w+$/.test(destino)) falla(`${r}: enlace sin barra final ${href}`);
    }
    if (ancla) {
      const otra = paginas.get(destino);
      const idsDestino = destino === r ? ids : new Set([...(otra ?? '').matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]));
      if (!idsDestino.has(decodeURIComponent(ancla))) falla(`${r}: ancla rota ${href}`);
    }
  }
}
for (const r of paginas.keys()) if (r !== '/404.html' && !enlazadas.has(r)) falla(`página huérfana: ${r}`);

console.log(`Páginas revisadas: ${paginas.size} · enlaces revisados: ${revisados}`);
console.log('\nDatos estructurados por página:');
for (const [r, t] of tipos) console.log(`  ${r.padEnd(52)} ${t.join(', ')}`);
if (avisos.length) console.log(`\nAvisos (${avisos.length}):\n  ` + avisos.join('\n  '));
if (fallos.length) {
  console.log(`\nFALLOS (${fallos.length}):\n  ` + fallos.join('\n  '));
  process.exit(1);
}
console.log('\nSin fallos.');
