/** Utilidades de texto para los datos escritos a mano. */

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export function escapar(t: string): string {
  return t.replace(/[&<>"]/g, (c) => ESCAPES[c] ?? c);
}

/**
 * Convierte *palabra* en <em>palabra</em> (HTML seguro).
 * `nombreTransicion` se pone en la cursiva para que viaje entre páginas.
 */
export function cursiva(t: string, nombreTransicion?: string): string {
  const estilo = nombreTransicion ? ` style="view-transition-name: ${escapar(nombreTransicion)}"` : '';
  return escapar(t).replace(/\*([^*]+)\*/g, `<em${estilo}>$1</em>`);
}

/** Quita las marcas de cursiva (para títulos de página y datos para Google). */
export function sinMarcas(t: string): string {
  return t.replace(/\*/g, '');
}

const MESES = [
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

/** '2026-12' → 'diciembre de 2026' */
export function mesTexto(aaaamm: string): string {
  const [a, m] = aaaamm.split('-').map(Number);
  return `${MESES[(m ?? 1) - 1]} de ${a}`;
}
