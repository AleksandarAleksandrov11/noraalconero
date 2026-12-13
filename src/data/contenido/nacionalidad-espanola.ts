import { BOE, type ContenidoServicio } from './tipos';

export const nacionalidadEspanola: ContenidoServicio = {
  slug: 'nacionalidad-espanola',
  titulo: 'Abogada para la *nacionalidad española* por residencia',
  frase: 'Te acompañamos desde los requisitos hasta la jura, vivas donde vivas en España.',
  suena: [
    'Llevo años aquí y no sé si ya puedo pedirla.',
    'Soy de Colombia: ¿me bastan dos años?',
    'No sé qué exámenes me tocan.',
    'Me piden documentos legalizados y no sé cómo se hace.',
  ],
  ayudamos: [
    'Calcular si ya cumples el tiempo de residencia.',
    'Saber qué exámenes te tocan: el CCSE y, si hace falta, el DELE A2.',
    'Reunir los documentos, legalizados y traducidos.',
    'Presentar la solicitud y seguirla.',
    'Recurrir si la deniegan o no contestan.',
  ],
  bloque: {
    titulo: '¿Cuántos años *necesitas?*',
    entrada: 'La residencia tiene que ser legal, seguida y justo antes de pedirla.',
    filas: [
      { nombre: '10 años', texto: 'Lo general.' },
      { nombre: '5 años', texto: 'Si tienes reconocido el estatuto de refugiado.' },
      {
        nombre: '2 años',
        texto: 'Si eres de un país iberoamericano, de Andorra, Filipinas, Guinea Ecuatorial o Portugal, o sefardí.',
      },
      {
        nombre: '1 año',
        texto: 'En casos como haber nacido en España o llevar un año casado con una persona española.',
      },
    ],
  },
  pasos: [
    { titulo: 'Comprobamos el tiempo.', texto: 'Con tus tarjetas de residencia en la mano.' },
    { titulo: 'Exámenes.', texto: 'El CCSE y, si no vienes de un país hispanohablante, el DELE A2.' },
    { titulo: 'Documentos y solicitud.', texto: 'Certificados legalizados y traducidos si hace falta.' },
    { titulo: 'Resolución.', texto: 'Hay un año para resolver. Sin respuesta, se entiende denegada.' },
    { titulo: 'Jura.', texto: 'Juras o prometes y se inscribe en el Registro Civil.' },
  ],
  ojo: {
    grande: '180 días',
    texto:
      'Cuando te conceden la nacionalidad, tienes 180 días desde que te lo notifican para jurar o prometer. Si se pasa el plazo, la concesión caduca.',
  },
  preguntas: [
    {
      pregunta: '¿Cuándo puedo pedir la nacionalidad?',
      respuesta:
        'Cuando lleves el tiempo de residencia legal que te toca: 10 años en general y menos en algunos casos. Tiene que ser seguida y justo antes de la solicitud. Te lo calculamos con tus tarjetas.',
    },
    {
      pregunta: '¿Qué exámenes tengo que hacer?',
      respuesta:
        'El CCSE, sobre la Constitución y la sociedad española, y el DELE A2 de español. Quien viene de un país donde el español es oficial no hace el DELE. Los menores de 18 años no hacen ninguno.',
    },
    {
      pregunta: '¿Cuánto tarda?',
      respuesta:
        'La Administración tiene un año para resolver. Si no contesta, se entiende denegada y se puede recurrir. Por eso conviene presentarlo todo completo desde el principio.',
    },
    {
      pregunta: '¿Tengo que renunciar a mi nacionalidad?',
      respuesta:
        'En general, sí: al jurar declaras que renuncias a la anterior. No tienen que hacerlo las personas de países iberoamericanos, Andorra, Filipinas, Guinea Ecuatorial y Portugal, ni los sefardíes.',
    },
    {
      pregunta: '¿Y si me la deniegan?',
      respuesta:
        'Se puede recurrir ante los tribunales, en la vía contencioso-administrativa. Antes, revisamos el motivo: a veces es un documento que falta o un tiempo mal contado.',
    },
  ],
  relacionados: ['extranjeria'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Código Civil, arts. 21, 22, 23 y 24', url: BOE.cc },
    { texto: 'Ley 19/2015, disposición final séptima (exámenes)', url: BOE.nacionalidadLey },
    { texto: 'Real Decreto 1004/2015, arts. 6 y 11', url: BOE.nacionalidadRd },
  ],
  orden: ['suena', 'bloque', 'pasos', 'ojo', 'ayudamos', 'preguntas'],
};
