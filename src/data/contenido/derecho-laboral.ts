import { BOE, type ContenidoServicio } from './tipos';

export const derechoLaboral: ContenidoServicio = {
  slug: 'derecho-laboral',
  titulo: 'Abogada *laboralista* en Medina de Pomar y Burgos',
  frase: 'Lo que pasa en tu trabajo tiene reglas. Te las explicamos y hacemos que se cumplan.',
  suena: [
    'Me cambian el horario cada semana.',
    'Hago horas extra y nadie me las paga.',
    'Hago el trabajo de un puesto superior y cobro el de abajo.',
    'Me han puesto una sanción que no entiendo.',
    'Pedí adaptar mi jornada para cuidar a mis hijos y me dijeron que no.',
  ],
  ayudamos: [
    'Sanciones: si los hechos se sostienen y si te la han comunicado bien.',
    'Horario, vacaciones y horas extra: lo que tu empresa puede decidir sola y lo que no.',
    'Categoría y sueldo: si haces funciones de un puesto superior, cobras las de ese puesto.',
    'Contratos: si el tuyo encaja con lo que haces de verdad.',
    'Acoso: cómo dejarlo por escrito y cómo pararlo.',
    'Conciliación: pedir que tu jornada se adapte a tu familia.',
    'ERE y despidos colectivos: qué te ofrecen y qué se puede negociar.',
  ],
  bloque: {
    titulo: 'Una sanción *no es la última palabra*',
    filas: [
      {
        nombre: 'Por escrito',
        texto: 'Si es grave o muy grave, te la tienen que dar por escrito, con la fecha y los hechos.',
      },
      {
        nombre: 'Con límites',
        texto: 'No pueden sancionarte quitándote vacaciones o descanso, ni con una multa en la nómina.',
      },
      { nombre: 'Con plazo', texto: 'Para impugnarla tienes 20 días hábiles, como en un despido.' },
      { nombre: 'Con pruebas', texto: 'En el juicio, es la empresa la que tiene que probar lo que dice.' },
    ],
  },
  pasos: [
    { titulo: 'Nos cuentas qué pasa.', texto: 'Con tu contrato, tus nóminas y lo que tengas por escrito.' },
    { titulo: 'Leemos tu convenio.', texto: 'Muchas respuestas están ahí, no sólo en la ley.' },
    { titulo: 'Intentamos arreglarlo hablando.', texto: 'Una carta bien escrita resuelve más de lo que parece.' },
    {
      titulo: 'Si no hay acuerdo, reclamamos.',
      texto: 'Primero la conciliación, que es obligatoria. Después, el juzgado.',
    },
  ],
  ojo: {
    grande: 'Apúntalo todo.',
    texto:
      'Horas, cambios, mensajes, quién estaba delante. Tu empresa tiene que registrar tu jornada cada día y guardar ese registro cuatro años. Puedes pedirlo: es tu mejor prueba.',
  },
  caso: 'Un trabajador hacía las tareas de una categoría superior a la suya. Se le reconoció esa categoría y se le pagaron las diferencias de sueldo.',
  preguntas: [
    {
      pregunta: '¿Qué hago si mi empresa no me paga?',
      respuesta:
        'Reclamarlo pronto: tienes un año desde el día en que debías cobrar cada mes. Lo que te deben suma un 10 % de interés por el retraso. Si el impago es grave o se repite, puedes pedir irte con la indemnización de un despido improcedente.',
    },
    {
      pregunta: '¿Me pueden obligar a hacer horas extra?',
      respuesta:
        'No, salvo que lo pactaras en tu contrato o lo diga tu convenio. La excepción es una urgencia: evitar o reparar un accidente o un daño grave. Las que hagas se pagan, nunca por debajo de una hora normal, o se compensan con descanso.',
    },
    {
      pregunta: '¿Pueden cambiarme las vacaciones?',
      respuesta:
        'No por su cuenta. Las fechas se acuerdan entre los dos, y tienes que saberlas al menos dos meses antes. Si no hay acuerdo, las fija el juzgado de lo social.',
    },
    {
      pregunta: '¿Me pueden cambiar el horario de un día para otro?',
      respuesta:
        'Depende del cambio. En una distribución irregular de la jornada, tienen que avisarte con cinco días como mínimo. Si es un cambio sustancial, con quince. Lo miramos con tu contrato y tu convenio.',
    },
    {
      pregunta: '¿Hago funciones de otro puesto: me lo tienen que pagar?',
      respuesta:
        'Sí. Cobras lo que corresponde a las funciones que haces de verdad. Si duran más de seis meses en un año, u ocho en dos, puedes reclamar además el ascenso.',
    },
  ],
  relacionados: ['despidos', 'incapacidad-permanente', 'accidentes-de-trabajo', 'reclamacion-de-cantidad'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Estatuto de los Trabajadores, arts. 29, 34, 35, 38, 39, 41, 50, 58 y 59', url: BOE.et },
    { texto: 'Ley reguladora de la jurisdicción social, arts. 63, 103 y 114', url: BOE.lrjs },
  ],
  orden: ['suena', 'ayudamos', 'ojo', 'bloque', 'pasos', 'caso', 'preguntas'],
};
