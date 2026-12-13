import { BOE, type ContenidoServicio } from './tipos';

export const incapacidadPermanente: ContenidoServicio = {
  slug: 'incapacidad-permanente',
  titulo: 'Abogada de *incapacidad permanente* en Burgos',
  frase: 'Si tu salud ya no te deja trabajar como antes, estudiamos tus informes y te decimos qué puedes pedir.',
  suena: [
    'Me han denegado la incapacidad y no entiendo por qué.',
    'Me han dado el alta y no estoy bien.',
    'Llevo casi un año de baja y no sé qué viene después.',
    'Me citan del tribunal médico y no sé qué llevar.',
  ],
  ayudamos: [
    'Revisamos tus informes médicos antes de pedir nada.',
    'Preparamos la solicitud y te contamos qué esperar del tribunal médico.',
    'Presentamos la reclamación previa si te la deniegan o te dan un grado menor.',
    'Te defendemos en el juicio, con los informes que hagan falta.',
    'Impugnamos el alta cuando no estás en condiciones de volver.',
  ],
  bloque: {
    titulo: 'Los cuatro *grados*',
    entrada: 'Dependen de cuánto te afectan las lesiones en tu trabajo habitual.',
    filas: [
      {
        nombre: 'Parcial',
        texto: 'Rindes al menos un 33 % menos en tu profesión, pero puedes seguir con lo fundamental.',
      },
      { nombre: 'Total', texto: 'Ya no puedes hacer tu profesión, pero sí otra distinta.' },
      { nombre: 'Absoluta', texto: 'No puedes hacer ningún trabajo.' },
      {
        nombre: 'Gran incapacidad',
        texto: 'Además, necesitas a otra persona para lo esencial: vestirte, comer, moverte.',
      },
    ],
  },
  pasos: [
    { titulo: 'Solicitud.', texto: 'Se pide al INSS con tus informes médicos.' },
    { titulo: 'Tribunal médico.', texto: 'El equipo de valoración te examina y hace su informe.' },
    { titulo: 'Resolución.', texto: 'Te reconocen un grado, uno menor o ninguno.' },
    { titulo: 'Reclamación previa.', texto: 'Si no estás de acuerdo, 30 días para reclamar al INSS.' },
    { titulo: 'Juicio.', texto: 'Si el INSS no rectifica, 30 días para ir al juzgado de lo social.' },
  ],
  ojo: {
    grande: '30 días',
    texto:
      'Es lo que tienes para la reclamación previa si te deniegan la incapacidad. Si el INSS no contesta en 45 días, la respuesta es no, y empiezan otros 30 para demandar.',
  },
  caso: 'Un trabajador con secuelas de un accidente laboral obtuvo la incapacidad permanente total.',
  preguntas: [
    {
      pregunta: '¿Me dan la incapacidad por llevar mucho tiempo de baja?',
      respuesta:
        'No es automática. Cuenta cómo te han quedado las lesiones y cómo afectan a tu profesión. La baja dura como máximo 545 días; al agotarla, el INSS valora si hay incapacidad.',
    },
    {
      pregunta: '¿Y si me la deniegan?',
      respuesta:
        'Tienes 30 días para presentar una reclamación previa al INSS. Si no contesta en 45 días, se entiende denegada. Después hay 30 días para demandar en el juzgado de lo social.',
    },
    {
      pregunta: '¿Qué hago si me dan el alta pasados los 365 días?',
      respuesta:
        'Puedes mostrar tu disconformidad en 4 días naturales ante la inspección médica de tu servicio de salud. Naturales quiere decir que cuentan sábados, domingos y festivos. Pide cita ese mismo día.',
    },
    {
      pregunta: '¿Y si el alta me la dan antes?',
      respuesta:
        'También se puede reclamar, con otro plazo: 11 días. Es corto, así que no esperes a ver si mejoras. Trae el alta y tus últimos informes.',
    },
    {
      pregunta: '¿Baja e incapacidad permanente son lo mismo?',
      respuesta:
        'No. La baja es temporal: estás en tratamiento y se espera que vuelvas. La incapacidad permanente llega cuando las lesiones no van a mejorar lo suficiente. Tienen trámites y prestaciones distintos.',
    },
  ],
  relacionados: ['accidentes-de-trabajo', 'despidos', 'derecho-laboral'],
  revisado: '2026-12',
  fuentes: [
    {
      texto: 'Ley General de la Seguridad Social, arts. 169, 170, 174 y 194, y disposición transitoria vigesimosexta',
      url: BOE.lgss,
    },
    { texto: 'Ley reguladora de la jurisdicción social, art. 71', url: BOE.lrjs },
  ],
  orden: ['suena', 'bloque', 'pasos', 'ojo', 'ayudamos', 'caso', 'preguntas'],
};
