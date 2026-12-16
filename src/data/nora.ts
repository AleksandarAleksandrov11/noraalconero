/**
 * Textos de la página “Nora”. En primera persona, con las palabras de Nora que pasó Aleks el 16-12-2026.
 * Pendiente: Aleks tiene que pasárselos a Nora antes de publicar (ver PENDIENTE.md).
 */

export interface Momento {
  lugar: string;
  /** Sólo cuando la fecha es segura. */
  cuando?: string;
  texto: string[];
  /** Una frase suya, destacada al final del momento. */
  cita?: string;
}

export const intro = [
  'Soy abogada ejerciente desde 2019. Empecé especializándome en Derecho laboral y desarrollé mi carrera en distintos despachos, donde también fui abogada responsable de equipos jurídicos.',
  'Esa experiencia me llevó a otras áreas del Derecho, sobre todo a la extranjería y al Derecho civil, con especial dedicación a las herencias.',
  'Hoy trabajo desde mi propio despacho, con un asesoramiento cercano, personalizado y pensado para cada situación.',
  'Atiendo en Medina de Pomar y también por teléfono o videollamada, para que cuentes con asesoramiento estés donde estés.',
];

export const trayectoria: Momento[] = [
  {
    lugar: 'León',
    cuando: '2012 - 2016',
    texto: ['Comienzo mi formación en la Universidad de León, donde curso el Grado en Derecho.'],
  },
  {
    lugar: 'Bilbao',
    texto: [
      'Continúo en la Universidad de Deusto, donde hago el Máster de Acceso a la Abogacía.',
      'Empiezo a trabajar en una asesoría y me especializo en Derecho laboral.',
    ],
  },
  {
    lugar: 'Burgos',
    texto: [
      'Sigo en un despacho especializado en Derecho laboral: juicios, despidos e incapacidades.',
      'Después dirijo el equipo jurídico de Burgos y Soria de un despacho de herencias, y amplío mi experiencia en Derecho civil y, sobre todo, en sucesiones.',
    ],
  },
  {
    lugar: 'Medina de Pomar',
    texto: [
      'Vuelvo a mis raíces y abro mi propio despacho, para ofrecer aquí un asesoramiento cercano, independiente y personalizado.',
    ],
    cita: 'No volví porque me faltaran oportunidades. Volví para construir la mía aquí.',
  },
];

export const filosofia =
  'Quiero que entiendas tu situación, que tus intereses se defiendan con rigor y que recibas un trato cercano, implicado y respetuoso en todo momento.';

export const comoTrabaja = [
  {
    verbo: 'Escucha',
    texto:
      'Antes de actuar, necesito conocer tu situación, saber qué te preocupa y entender qué necesitas. Cada asunto tiene sus circunstancias y merece atención.',
  },
  {
    verbo: 'Estudia',
    texto:
      'Analizo cada caso con detenimiento y reviso la documentación antes de valorar las posibles vías. No creo en las respuestas precipitadas.',
  },
  {
    verbo: 'Explica',
    texto:
      'Te explico las opciones, las dificultades y los posibles escenarios con claridad y sin rodeos. Quiero que sepas qué hacemos y por qué, y que estés al tanto de cómo avanza tu asunto.',
  },
  {
    verbo: 'Negocia',
    texto:
      'Siempre que se pueda, busco soluciones hablando y negociando. No todos los conflictos tienen que acabar en un juicio, aunque cuando hace falta, también defiendo tus intereses ante los tribunales.',
  },
];

export const divulgacion = {
  bloques: [
    {
      titulo: 'En Merindades Digital',
      texto: [
        'Colaboro con Merindades Digital con mi sección “Con todas las de la ley”, donde explico cuestiones jurídicas del día a día con un lenguaje claro.',
        'Hablo de temas como los despidos o la incapacidad permanente, para que cualquier persona entienda mejor sus derechos.',
      ],
    },
    {
      titulo: 'Comprometida con mi profesión y mi entorno',
      texto: [
        'También he participado en actividades en Medina de Pomar, como una charla sobre el papel de la mujer en la abogacía.',
        'Porque la abogacía no consiste sólo en defender derechos, sino también en acercar el Derecho a la gente.',
      ],
    },
  ],
};
