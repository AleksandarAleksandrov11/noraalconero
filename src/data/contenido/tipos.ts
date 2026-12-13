/**
 * Forma del contenido de cada página de servicio.
 * Las palabras entre *asteriscos* salen en cursiva (sólo una por titular).
 * Cada dato legal tiene su fuente en docs/fuentes-legales.md y en `fuentes`.
 */

export interface Paso {
  titulo: string;
  texto: string;
}

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export interface Fuente {
  texto: string;
  url: string;
}

/** Bloque propio de cada página: lo que la hace distinta de las demás. */
export interface Bloque {
  titulo: string;
  entrada?: string;
  /** Filas «nombre — explicación». */
  filas?: { nombre: string; texto: string }[];
  /** Cierre del bloque, en grande. */
  remate?: string;
}

/** Piezas que se pueden reordenar para que las páginas no parezcan copias. */
export type Pieza = 'suena' | 'ayudamos' | 'bloque' | 'pasos' | 'ojo' | 'caso' | 'preguntas';

export interface ContenidoServicio {
  slug: string;
  /** H1 con las palabras que la gente busca. */
  titulo: string;
  frase: string;
  suena: string[];
  ayudamos: string[];
  bloque?: Bloque;
  pasos: Paso[];
  ojo: { grande: string; texto: string };
  /** Resultado anterior, anónimo. Lleva siempre la advertencia. Pendiente del visto bueno de Nora. */
  caso?: string;
  preguntas: Pregunta[];
  relacionados: string[];
  /** Mes de la última revisión, AAAA-MM. */
  revisado: string;
  fuentes: Fuente[];
  /** Orden de las piezas. Si falta, el de siempre. */
  orden?: Pieza[];
}

export const ORDEN_BASE: Pieza[] = ['suena', 'ayudamos', 'bloque', 'pasos', 'ojo', 'caso', 'preguntas'];

export const BOE = {
  et: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430',
  lrjs: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-15936',
  lgss: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724',
  rdIt: 'https://www.boe.es/buscar/act.php?id=BOE-A-2009-15442',
  extranjeria: 'https://www.boe.es/buscar/act.php?id=BOE-A-2024-24099',
  cc: 'https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763',
  nacionalidadRd: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-12047',
  nacionalidadLey: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-7851',
  lec: 'https://www.boe.es/buscar/act.php?id=BOE-A-2000-323',
  lau: 'https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003',
  lecrim: 'https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036',
  masc: 'https://www.boe.es/buscar/act.php?id=BOE-A-2025-76',
  sucesiones: 'https://www.boe.es/buscar/act.php?id=BOE-A-1991-27678',
  sucesionesCyl: 'https://www.boe.es/buscar/act.php?id=BOCL-h-2013-90254',
  igualdad: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589',
} as const;
