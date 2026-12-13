import { BOE, type ContenidoServicio } from './tipos';

export const despidos: ContenidoServicio = {
  slug: 'despidos',
  titulo: 'Abogada de *despidos* en Burgos y Las Merindades',
  frase: 'Tienes 20 días hábiles para reclamar. Empieza hoy, no el último día.',
  suena: [
    'Me han dado una carta y me dicen que firme.',
    'Me han despedido estando de baja.',
    'Dicen que es disciplinario, pero no he hecho nada.',
    'Firmé la baja voluntaria porque me presionaron.',
    'Me han despedido y estoy embarazada.',
  ],
  ayudamos: [
    'Leemos tu carta: si cuenta los hechos y la fecha, o si se queda corta.',
    'Revisamos tu finiquito y tu indemnización, línea a línea.',
    'Presentamos la papeleta de conciliación, que es el primer paso obligatorio.',
    'Te defendemos en el juicio si no hay acuerdo.',
    'Estudiamos si tu despido puede ser nulo: por embarazo, por enfermedad o por otra discriminación.',
    'Si quieres irte tú porque no te pagan, lo planteamos para no perder la indemnización.',
  ],
  bloque: {
    titulo: 'Cuatro palabras que *vas a oír*',
    filas: [
      { nombre: 'Disciplinario', texto: 'La empresa dice que has incumplido. Tiene que probarlo.' },
      {
        nombre: 'Objetivo',
        texto: 'La empresa alega causas económicas, técnicas, organizativas o de producción, u otras que fija la ley.',
      },
      {
        nombre: 'Improcedente',
        texto: 'El despido no se sostiene. La empresa elige: volver a contratarte o pagarte la indemnización.',
      },
      {
        nombre: 'Nulo',
        texto:
          'El despido vulnera un derecho o una protección especial. Vuelves a tu puesto y cobras lo que dejaste de ganar.',
      },
    ],
  },
  pasos: [
    { titulo: 'Recibes la carta.', texto: 'Firma «recibí, no conforme» y la fecha. Nada más.' },
    { titulo: 'Nos la traes.', texto: 'Con el finiquito, el contrato y tus últimas nóminas.' },
    {
      titulo: 'Papeleta de conciliación.',
      texto: 'El primer intento de acuerdo. Para el plazo, pero no lo devuelve a cero.',
    },
    { titulo: 'Acuerdo o juicio.', texto: 'Si en la conciliación no hay trato, presentamos la demanda.' },
  ],
  ojo: {
    grande: '20 días hábiles',
    texto:
      'Es el plazo para reclamar un despido. No cuentan sábados, domingos ni festivos. La papeleta lo para, pero no lo pone a cero: lo que ya ha pasado no vuelve.',
  },
  preguntas: [
    {
      pregunta: '¿Qué plazo tengo para reclamar un despido?',
      respuesta:
        'Veinte días hábiles desde el día siguiente al despido. No cuentan sábados, domingos ni festivos. Si se pasa, el despido ya no se puede reclamar, aunque fuera injusto.',
    },
    {
      pregunta: '¿Me pueden despedir estando de baja?',
      respuesta:
        'Pueden despedirte, pero no por estar enfermo. Si el motivo real es tu enfermedad, el despido puede ser nulo. Eso supone volver a tu puesto y cobrar los salarios que dejaste de percibir.',
    },
    {
      pregunta: '¿Qué pasa si firmo lo que me da la empresa?',
      respuesta:
        'Firmar que has recibido la carta no es aceptar el despido. Escribe «recibí, no conforme» y la fecha. Con el finiquito, igual: si no estás de acuerdo, no firmes que lo estás.',
    },
    {
      pregunta: '¿Cuánto me corresponde si el despido es improcedente?',
      respuesta:
        '33 días de salario por año trabajado, con un máximo de 24 mensualidades. Por lo trabajado antes del 12 de febrero de 2012, 45 días por año. La cifra exacta la calculamos con tus nóminas y tus fechas.',
    },
    {
      pregunta: '¿Puedo dejar el trabajo si llevan meses sin pagarme?',
      respuesta:
        'Sí, pero no te vayas sin más: se pide al juzgado que termine el contrato. Hay causa si te deben tres meses en un año o te pagan tarde durante seis. Si te dan la razón, cobras como en un despido improcedente.',
    },
    {
      pregunta: '¿Finiquito e indemnización son lo mismo?',
      respuesta:
        'No. El finiquito es lo que ya te debían: días del mes, vacaciones sin disfrutar, pagas extra. La indemnización compensa el despido. Aunque te vayas tú, el finiquito te corresponde.',
    },
  ],
  relacionados: ['derecho-laboral', 'reclamacion-de-cantidad', 'incapacidad-permanente'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Estatuto de los Trabajadores, arts. 50, 55, 56 y 59, y disposición transitoria undécima', url: BOE.et },
    { texto: 'Ley reguladora de la jurisdicción social, arts. 63, 65 y 103', url: BOE.lrjs },
    { texto: 'Ley 15/2022, de igualdad de trato y no discriminación, art. 2', url: BOE.igualdad },
  ],
  orden: ['ojo', 'suena', 'pasos', 'bloque', 'ayudamos', 'preguntas'],
};
