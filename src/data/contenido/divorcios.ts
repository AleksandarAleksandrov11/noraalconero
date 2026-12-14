import { BOE, type ContenidoServicio } from './tipos';

export const divorcios: ContenidoServicio = {
  slug: 'divorcios',
  titulo: 'Abogada de *divorcios* en Medina de Pomar',
  frase: 'De mutuo acuerdo o no, con hijos o sin ellos. Te explicamos cada paso con calma.',
  suena: [
    'Queremos divorciarnos y estamos de acuerdo en casi todo.',
    'No nos ponemos de acuerdo con los niños.',
    'No sé qué pasa con la casa.',
    'Firmamos el convenio, pero ahora todo ha cambiado.',
  ],
  ayudamos: [
    'Divorcio de mutuo acuerdo: un convenio pensado para que funcione.',
    'Divorcio sin acuerdo: defendemos lo que necesitáis tú y tus hijos.',
    'Custodia y tiempo con los hijos.',
    'Pensión de alimentos y pensión compensatoria.',
    'Uso de la vivienda familiar.',
    'Cambiar lo firmado cuando la vida cambia.',
  ],
  bloque: {
    titulo: 'Dos *caminos*',
    filas: [
      {
        nombre: 'De mutuo acuerdo',
        texto:
          'Firmáis un convenio con lo importante: hijos, casa, pensiones. El juez lo aprueba si no perjudica a los hijos ni es muy injusto para uno. Sin hijos menores ni hijos mayores con medidas de apoyo, puede firmarse ante notario.',
      },
      {
        nombre: 'Sin acuerdo',
        texto: 'Antes de la demanda, la ley pide intentar negociar. Si no hay forma, decide el juez.',
      },
    ],
  },
  pasos: [
    { titulo: 'Nos sentamos.', texto: 'Qué queréis, qué os preocupa y qué tenéis en común.' },
    { titulo: 'Convenio o negociación.', texto: 'Si hay acuerdo, lo escribimos. Si no, intentamos llegar a uno.' },
    { titulo: 'Aprobación o juicio.', texto: 'El juez, o el notario si no hay hijos menores.' },
    { titulo: 'Después.', texto: 'Si algo cambia de verdad, las medidas se pueden modificar.' },
  ],
  ojo: {
    grande: 'Lo firmado, se cumple.',
    texto:
      'Si cambian de verdad las circunstancias, las medidas se pueden modificar: se acuerda y se presenta, o se pide al juzgado. Mientras tanto, lo firmado sigue valiendo. No lo cambies por tu cuenta.',
  },
  preguntas: [
    {
      pregunta: '¿Cuándo me puedo divorciar?',
      respuesta:
        'A partir de los tres meses de boda. Lo podéis pedir los dos juntos o uno solo. No hace falta alegar ningún motivo.',
    },
    {
      pregunta: '¿Podemos divorciarnos ante notario?',
      respuesta:
        'Sí, si es de mutuo acuerdo y no tenéis hijos menores ni hijos mayores con medidas de apoyo. Hace falta abogado igualmente. Con hijos menores, el convenio lo aprueba el juez.',
    },
    {
      pregunta: '¿Quién se queda con la custodia?',
      respuesta:
        'Lo primero es lo que mejor protege a los hijos. Si los dos pedís la custodia compartida, o la acordáis, se concede, salvo que haya violencia. Si no, decide el juez, que escucha a los hijos con madurez suficiente.',
    },
    {
      pregunta: '¿Qué pasa con la casa?',
      respuesta:
        'Si no hay acuerdo, el uso de la vivienda familiar es para los hijos menores y el progenitor con quien viven. Es el uso, no la propiedad: la casa sigue siendo de quien era.',
    },
    {
      pregunta: '¿Qué es la pensión compensatoria?',
      respuesta:
        'Es una pensión para quien queda en peor situación económica por el divorcio. No es automática ni es la de los hijos. Se valora en cada caso.',
    },
  ],
  relacionados: ['herencias', 'derecho-civil'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Código Civil, arts. 81, 82, 86, 87, 90, 92, 93, 96 y 97', url: BOE.cc },
    { texto: 'Ley de Enjuiciamiento Civil, art. 775 (modificación de medidas)', url: BOE.lec },
    { texto: 'Ley Orgánica 1/2025, art. 5', url: BOE.masc },
  ],
  orden: ['suena', 'bloque', 'ayudamos', 'pasos', 'ojo', 'preguntas'],
};
