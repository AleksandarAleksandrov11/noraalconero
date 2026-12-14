import { BOE, type ContenidoServicio } from './tipos';

export const extranjeria: ContenidoServicio = {
  slug: 'extranjeria',
  titulo: 'Abogada de *extranjería* en Burgos: arraigo y residencia',
  frase: 'Antes de presentar nada, miramos qué vía es la tuya. Una solicitud equivocada te hace perder meses.',
  suena: [
    'Llevo dos años en España y quiero tener papeles.',
    'Mi hijo es español y yo no tengo papeles.',
    'Me caduca la tarjeta y he cambiado de trabajo.',
    'Quiero traer a mi mujer y a mis hijos.',
    'Me han denegado la residencia.',
  ],
  ayudamos: [
    'Arraigos y primera residencia.',
    'Renovaciones y cambios de autorización.',
    'Reagrupación familiar.',
    'Residencia para familiares de personas españolas.',
    'Visados.',
    'Recursos si te deniegan.',
  ],
  bloque: {
    titulo: 'Los cinco *arraigos*',
    entrada: 'Los cuatro primeros piden haber vivido dos años seguidos en España. El familiar, no.',
    filas: [
      {
        nombre: 'Sociolaboral',
        texto: 'Con uno o varios contratos de trabajo que sumen al menos 20 horas a la semana.',
      },
      {
        nombre: 'Social',
        texto: 'Con familia que ya tiene residencia y medios para vivir, o con un informe de integración.',
      },
      { nombre: 'Socioformativo', texto: 'Si estás matriculado en una formación de las que admite la ley.' },
      { nombre: 'Segunda oportunidad', texto: 'Si tuviste residencia en los dos últimos años y no se renovó.' },
      {
        nombre: 'Familiar',
        texto:
          'Para padre, madre o tutor de un menor de otro país de la UE, del EEE o de Suiza, o para quien apoya a un familiar con discapacidad de esos países.',
      },
    ],
  },
  pasos: [
    { titulo: 'Estudiamos tu situación.', texto: 'Tiempo en España, familia, trabajo y antecedentes.' },
    { titulo: 'Elegimos la vía.', texto: 'La que encaja contigo, no la primera que suena.' },
    { titulo: 'Reunimos los documentos.', texto: 'Legalizados y traducidos cuando haga falta.' },
    { titulo: 'Presentamos y seguimos el expediente.', texto: 'Si piden algo más, respondemos a tiempo.' },
  ],
  ojo: {
    grande: '¿Tu hijo es español?',
    texto:
      'Entonces no te corresponde el arraigo familiar. Te corresponde la residencia de familiares de personas con nacionalidad española, que tiene sus propias reglas. Es el error más común.',
  },
  preguntas: [
    {
      pregunta: '¿Cuánto tiempo tengo que llevar en España?',
      respuesta:
        'Para cuatro de los cinco arraigos, dos años seguidos. Para el arraigo familiar no se pide un tiempo mínimo. Otras vías, como la de familiares de españoles, tienen sus propias reglas.',
    },
    {
      pregunta: '¿Puedo trabajar mientras se tramita?',
      respuesta:
        'Con un arraigo, puedes trabajar cuando te lo conceden. El socioformativo sólo permite trabajar por cuenta ajena y hasta 30 horas a la semana. Si renuevas a tiempo, tu autorización sigue valiendo mientras se resuelve.',
    },
    {
      pregunta: '¿Puedo renovar si he cambiado de trabajo?',
      respuesta:
        'Sí, en muchos casos. Cuenta que hayas trabajado al menos tres meses por año y que tengas un contrato nuevo o estés dado de alta. También si perdiste el trabajo sin culpa tuya y sigues inscrito como demandante de empleo.',
    },
    {
      pregunta: '¿Puedo traer a mi familia?',
      respuesta:
        'Sí, con la reagrupación familiar: tu pareja, tus hijos menores y, en algunos casos, tus padres. En general, tienes que llevar un año residiendo y haber pedido la autorización para otro más. También hay que acreditar ingresos y una vivienda adecuada.',
    },
    {
      pregunta: '¿Qué pasa si me deniegan la residencia?',
      respuesta:
        'Se puede recurrir. La resolución tiene que decir qué recurso cabe, ante quién y en qué plazo. Los plazos son cortos: tráenosla en cuanto la recibas.',
    },
    {
      pregunta: '¿Qué necesito para conseguir los papeles?',
      respuesta:
        'Depende de tu caso: tiempo en España, familia, trabajo o formación. Para los arraigos se piden, entre otras cosas, no tener antecedentes penales en España ni en los países donde viviste los cinco años antes de llegar. Te decimos cuál es tu vía antes de reunir nada.',
    },
  ],
  relacionados: ['nacionalidad-espanola', 'derecho-laboral'],
  revisado: '2026-12',
  fuentes: [
    {
      texto: 'Reglamento de extranjería (Real Decreto 1155/2024), arts. 65 a 68, 78, 80, 94 y 125 a 131',
      url: BOE.extranjeria,
    },
  ],
  orden: ['suena', 'ojo', 'bloque', 'pasos', 'ayudamos', 'preguntas'],
};
