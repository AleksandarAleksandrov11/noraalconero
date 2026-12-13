import trazos from '../assets/logo/trazos.json';

export const VIEWBOX = trazos.viewBox;
export const ANCHO = 2874;
export const ALTO = 1825;

export interface Pieza {
  nombre: string;
  relleno: string;
  linea: string;
  ancho: number;
  /** Retraso y duración del dibujo, en segundos, en orden de escritura. */
  retraso: number;
  duracion: number;
}

/** Ritmo de la pluma: cada pieza empieza antes de que acabe la anterior. */
const RITMO: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.55], // N1
  [0.25, 0.95], // trazo N fino
  [0.5, 1.0], // trazo N grueso
  [0.85, 0.5], // N2
  [1.0, 1.25], // cola
  [1.2, 1.15], // cuenco
  [1.45, 0.8], // A1
  [1.75, 0.5], // A2
];

export const piezas: Pieza[] = trazos.relleno.map((relleno, i) => ({
  nombre: trazos.nombres[i] ?? `pieza ${i + 1}`,
  relleno,
  linea: trazos.lineas[i] ?? '',
  ancho: trazos.ancho[i] ?? 100,
  retraso: RITMO[i]?.[0] ?? i * 0.2,
  duracion: RITMO[i]?.[1] ?? 0.8,
}));

/** Todas las piezas en un solo trazado, para la versión quieta. */
export const trazadoCompleto = trazos.relleno.join('');

/** Versión simplificada para iconos pequeños: la N y la A sin el trazo fino, la cola ni el cuenco. */
export const piezasIcono = [0, 2, 3, 6, 7].map((i) => trazos.relleno[i] ?? '');
