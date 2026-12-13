import { BOE, type ContenidoServicio } from './tipos';

export const accidentesDeTrabajo: ContenidoServicio = {
  slug: 'accidentes-de-trabajo',
  titulo: 'Abogada de *accidentes de trabajo* en Burgos',
  frase: 'Si te has lesionado trabajando, o de camino al trabajo, tienes derechos que no siempre te cuentan.',
  suena: [
    'Me caí trabajando y la mutua dice que es enfermedad común.',
    'Tuve el accidente yendo al trabajo.',
    'En la obra no había protecciones.',
    'Me han quedado secuelas y no sé si me corresponde algo.',
  ],
  ayudamos: [
    'Que tu baja se reconozca como accidente de trabajo, si lo es.',
    'Pedir el cambio de contingencia cuando te la dan como enfermedad común.',
    'Reclamar el recargo si faltaban medidas de seguridad.',
    'Valorar una indemnización por los daños, si la empresa tuvo responsabilidad.',
    'Enfermedades profesionales: si la tuya está en la lista oficial o se puede probar.',
    'La incapacidad permanente, si quedan secuelas.',
  ],
  bloque: {
    titulo: 'Por qué importa *cómo se llame*',
    entrada:
      'Una baja por accidente de trabajo y otra por enfermedad común no tienen las mismas reglas. Por accidente, por ejemplo, no se exige haber cotizado un tiempo mínimo.',
    filas: [
      {
        nombre: 'Accidente de trabajo',
        texto:
          'Una lesión con ocasión o por consecuencia de tu trabajo. Si ocurre en tu horario y en tu puesto, se presume.',
      },
      { nombre: 'In itinere', texto: 'El accidente al ir o al volver del trabajo. También cuenta.' },
      {
        nombre: 'Enfermedad profesional',
        texto: 'La que aparece en la lista oficial, por la actividad que la provoca.',
      },
    ],
  },
  pasos: [
    { titulo: 'Que quede constancia.', texto: 'En urgencias, di que fue trabajando. Pide copia de lo que se firme.' },
    { titulo: 'Revisamos cómo lo han calificado.', texto: 'Accidente de trabajo o enfermedad común: no es lo mismo.' },
    { titulo: 'Si está mal, se pide que se revise.', texto: 'Al INSS, con los informes y las pruebas.' },
    { titulo: 'Recargo e indemnización.', texto: 'Si faltaban medidas de seguridad, lo reclamamos.' },
  ],
  ojo: {
    grande: 'Del 30 al 50 %',
    texto:
      'Es el recargo que se suma a tus prestaciones si el accidente se debió a la falta de medidas de seguridad. Lo paga la empresa de su bolsillo: no lo puede cubrir con un seguro.',
  },
  preguntas: [
    {
      pregunta: '¿Me corresponde una indemnización por un accidente laboral?',
      respuesta:
        'Depende de lo que pasó y de las secuelas. Si faltaban medidas de seguridad, hay un recargo de entre el 30 y el 50 % en tus prestaciones. Además, la empresa puede tener que pagar los daños. Lo valoramos con los informes médicos y los hechos.',
    },
    {
      pregunta: '¿Un accidente yendo al trabajo cuenta?',
      respuesta:
        'Sí. Si ocurre en el camino de ida o de vuelta, es accidente de trabajo. Conviene que quede constancia de la hora y del trayecto.',
    },
    {
      pregunta: '¿Qué es el cambio de contingencia?',
      respuesta:
        'Es pedir al INSS que decida si tu baja viene del trabajo o de una enfermedad común. Lo puedes pedir tú desde el día de la baja. Si se reconoce que fue el trabajo, te abonan la diferencia.',
    },
    {
      pregunta: '¿Y si mi enfermedad no está en la lista oficial?',
      respuesta:
        'Puede ser accidente de trabajo igualmente. Hace falta probar que la única causa fue tu trabajo. Para eso, los informes médicos son la clave.',
    },
    {
      pregunta: '¿Qué papel tiene la mutua?',
      respuesta:
        'Muchas empresas cubren los accidentes de trabajo con una mutua. Te atiende y paga la prestación. Pero no tiene la última palabra: lo que decide se puede revisar.',
    },
  ],
  relacionados: ['incapacidad-permanente', 'derecho-laboral', 'despidos'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Ley General de la Seguridad Social, arts. 156, 157, 164 y 165', url: BOE.lgss },
    { texto: 'Real Decreto 1430/2009, art. 6 (determinación de la contingencia)', url: BOE.rdIt },
  ],
  orden: ['suena', 'bloque', 'ayudamos', 'ojo', 'pasos', 'preguntas'],
};
