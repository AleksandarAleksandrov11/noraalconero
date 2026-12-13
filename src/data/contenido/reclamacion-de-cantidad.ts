import { BOE, type ContenidoServicio } from './tipos';

export const reclamacionDeCantidad: ContenidoServicio = {
  slug: 'reclamacion-de-cantidad',
  titulo: 'Abogada para *reclamar* salarios y deudas',
  frase: 'Si tu empresa no te paga o alguien te debe dinero, te decimos cómo reclamarlo y qué necesitas.',
  suena: [
    'Llevo tres meses sin cobrar la nómina.',
    'No me han pagado el finiquito.',
    'Presté dinero a un conocido y no me lo devuelve.',
    'Un cliente no me paga las facturas.',
  ],
  ayudamos: [
    'Salarios, pagas extra y finiquitos sin pagar.',
    'El FOGASA, si la empresa no puede pagar.',
    'Deudas entre particulares.',
    'Facturas sin cobrar entre empresas y autónomos.',
    'El proceso monitorio, si tienes un papel que pruebe la deuda.',
  ],
  bloque: {
    titulo: '¿Quién te *debe?*',
    filas: [
      {
        nombre: 'Tu empresa',
        texto:
          'Primero, la conciliación; si no paga, demanda en el juzgado de lo social. Lo que te deben suma un 10 % de interés por el retraso. Si la empresa es insolvente, el FOGASA paga, con límites.',
      },
      {
        nombre: 'Un particular u otra empresa',
        texto:
          'Antes de demandar, la ley pide intentar un acuerdo. Con un documento de la deuda, el monitorio: el juzgado le da 20 días para pagar o explicar por qué no.',
      },
    ],
  },
  pasos: [
    { titulo: 'Reunimos las pruebas.', texto: 'Nóminas, contratos, facturas, mensajes y transferencias.' },
    { titulo: 'Reclamación por escrito.', texto: 'A veces basta con eso.' },
    { titulo: 'Intento de acuerdo.', texto: 'Conciliación o negociación, según quién te deba.' },
    { titulo: 'Juzgado.', texto: 'Demanda o monitorio, con lo que tengamos.' },
  ],
  ojo: {
    grande: '1 año',
    texto:
      'Es el plazo para reclamar un salario, contado desde el día en que debías cobrarlo. Cada mes que pasa, otro mes se queda fuera. No esperes a que se acumule.',
  },
  preguntas: [
    {
      pregunta: '¿Cómo reclamo un dinero que me deben?',
      respuesta:
        'Primero, por escrito y con las pruebas que tengas. Si no paga, hay que intentar un acuerdo antes de ir al juzgado. Con un documento que pruebe la deuda, el monitorio es la vía más directa.',
    },
    {
      pregunta: '¿Necesito abogado para un monitorio?',
      respuesta:
        'Para presentar la petición, no hace falta abogado ni procurador. Si el deudor se opone, se pasa a un juicio, y según la cantidad sí puede hacer falta. Te ayudamos a prepararlo bien desde el principio.',
    },
    {
      pregunta: '¿Qué pasa si la empresa ha cerrado?',
      respuesta:
        'Si es insolvente o está en concurso, el FOGASA paga salarios e indemnizaciones pendientes, con unos límites. Para las indemnizaciones, tienen que estar reconocidas en una sentencia, una conciliación o una resolución.',
    },
    {
      pregunta: '¿Cuánto tiempo tengo para reclamar una deuda?',
      respuesta:
        'Depende de la deuda. Un salario, un año. Entre particulares, si no hay un plazo especial, cinco años. Algunas deudas tienen plazos más cortos: lo miramos en tu caso.',
    },
  ],
  relacionados: ['despidos', 'derecho-laboral', 'derecho-civil'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Estatuto de los Trabajadores, arts. 29.3, 33 y 59', url: BOE.et },
    { texto: 'Ley de Enjuiciamiento Civil, arts. 812, 814, 815 y 818', url: BOE.lec },
    { texto: 'Código Civil, art. 1964', url: BOE.cc },
    { texto: 'Ley Orgánica 1/2025, art. 5', url: BOE.masc },
  ],
  orden: ['suena', 'bloque', 'ojo', 'pasos', 'ayudamos', 'preguntas'],
};
