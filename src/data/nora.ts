/**
 * Textos de la página «Nora». En tercera persona y con frases cortas.
 * Pendiente: Aleks tiene que pasárselos a Nora antes de publicar (ver PENDIENTE.md).
 */

export interface Momento {
  lugar: string;
  /** Sólo cuando la fecha es segura. */
  cuando?: string;
  texto: string[];
}

export const intro = [
  'Abogada ejerciente desde 2020.',
  'Empezó en el Derecho laboral y hoy lleva también extranjería, herencias y familia.',
  'Tiene su despacho en Medina de Pomar y atiende en toda España por teléfono y videollamada.',
];

export const trayectoria: Momento[] = [
  {
    lugar: 'León',
    cuando: '2012 - 2016',
    texto: ['Estudia el Grado en Derecho en la Universidad de León.'],
  },
  {
    lugar: 'Bilbao',
    texto: ['Hace el Máster de Acceso a la Abogacía en Deusto.', 'Empieza en una asesoría, con Derecho laboral.'],
  },
  {
    lugar: 'Burgos',
    texto: [
      'En un despacho laboralista lleva juicios, despidos, reclamaciones de cantidad, Seguridad Social e incapacidades.',
      'Después dirige el equipo jurídico de Burgos y Soria de un despacho especializado en herencias.',
    ],
  },
  {
    lugar: 'Medina de Pomar',
    texto: [
      'Vuelve a sus raíces y abre su propio despacho.',
      'No volvió porque fuera faltaran oportunidades. Volvió para construir la suya aquí.',
    ],
  },
];

export const filosofia =
  'Que entiendas tu asunto, que se defienda con rigor y que te traten con implicación y respeto.';

export const comoTrabaja = [
  { verbo: 'Escucha', texto: 'Primero quiere saber qué te pasa y qué te preocupa.' },
  { verbo: 'Estudia', texto: 'Lee tu caso y tus papeles antes de opinar.' },
  { verbo: 'Explica', texto: 'Te cuenta las opciones y las dificultades, sin rodeos.' },
  { verbo: 'Informa', texto: 'Sabes en qué punto está tu asunto durante todo el proceso.' },
  { verbo: 'Negocia', texto: 'Si se puede llegar a un acuerdo, se intenta. No todo acaba en un juicio.' },
];

export const asociados = '«Asociados» es la red de profesionales con la que colabora.';

export const divulgacion = {
  seccion: 'Con todas las de la ley',
  medio: 'Merindades Digital',
  texto: [
    'Así se llama la sección que dirige en Merindades Digital.',
    'Allí explica temas legales con palabras normales. Ha hablado de despidos y de incapacidad permanente.',
    'También ha dado una charla en Medina de Pomar sobre la mujer en la abogacía.',
  ],
};
