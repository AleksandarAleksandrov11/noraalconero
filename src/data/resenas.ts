/**
 * Reseñas: sólo reales, con el texto literal. Nunca inventar una ni poner una «de ejemplo».
 * No se marcan como valoraciones para Google (nada de AggregateRating ni Review del propio negocio).
 */
export interface Resena {
  texto: string;
  /** Nombre o iniciales, sólo con permiso. null = sin nombre. */
  autor: string | null;
  /** slug del servicio, si se sabe */
  servicio: string | null;
  /** AAAA-MM-DD, si se sabe */
  fecha: string | null;
  estrellas: 1 | 2 | 3 | 4 | 5 | null;
  /** De dónde sale, en palabras normales. */
  fuente: string;
  /** Cómo consta el permiso para publicarla. */
  permiso: string;
}

export const resenas: Resena[] = [
  {
    texto:
      'Nora es una especialista en derecho laboral muy recomendable por su gran profesionalidad y trato cercano.',
    autor: null,
    servicio: 'derecho-laboral',
    fecha: null,
    estrellas: 5,
    fuente: 'Publicada por el despacho en su Instagram',
    permiso: 'La publicó el propio despacho, sin nombre. Pendiente de confirmar con Nora.',
  },
];

