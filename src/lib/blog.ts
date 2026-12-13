import { getCollection, type CollectionEntry } from 'astro:content';

export type Articulo = CollectionEntry<'blog'>;

export async function articulos(): Promise<Articulo[]> {
  const todos = await getCollection('blog', ({ data }) => !data.borrador);
  return todos.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime() || a.data.orden - b.data.orden);
}

export function urlArticulo(a: Articulo): string {
  return `/blog/${a.id}/`;
}

/** Minutos de lectura (unas 200 palabras por minuto). */
export function minutos(a: Articulo): number {
  const palabras = (a.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

const meses = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export function fechaLarga(d: Date): string {
  return `${d.getUTCDate()} de ${meses[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}

export function mesAnio(d: Date): string {
  return `${meses[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}

export function fechaIso(d: Date): string {
  return d.toISOString().slice(0, 10);
}
