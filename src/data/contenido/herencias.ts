import { BOE, type ContenidoServicio } from './tipos';

export const herencias: ContenidoServicio = {
  slug: 'herencias',
  titulo: 'Abogada de *herencias* en Medina de Pomar y Burgos',
  frase: 'Aceptar, repartir o desbloquear una herencia. También cuando en la familia no hay acuerdo.',
  suena: [
    'Mi hermano no quiere repartir la herencia.',
    'No sé si mi padre tenía deudas.',
    'Heredamos una casa entre cuatro y nadie se pone de acuerdo.',
    'No sé si había testamento.',
    'Quiero dejarlo todo claro para mis hijos.',
  ],
  ayudamos: [
    'Averiguar si hay testamento y qué dice.',
    'Decidir si aceptar, aceptar a beneficio de inventario o renunciar.',
    'Preparar el reparto y acompañarte al notario.',
    'Desbloquear la herencia cuando los herederos no se entienden.',
    'Vender o dividir la casa heredada.',
    'El Impuesto de Sucesiones, dentro de plazo.',
    'Pensar en vida qué quieres dejar y cómo.',
  ],
  pasos: [
    { titulo: 'Qué hay y quién hereda.', texto: 'Certificados, testamento o, si no hay, lo que dice la ley.' },
    { titulo: 'Inventario.', texto: 'Bienes y deudas, todo sobre la mesa.' },
    { titulo: 'Aceptar o renunciar.', texto: 'Con calma y con los números delante.' },
    { titulo: 'Reparto.', texto: 'De acuerdo ante notario. Si no hay manera, en el juzgado.' },
  ],
  ojo: {
    grande: '6 meses',
    texto:
      'Es el plazo del Impuesto de Sucesiones, desde el fallecimiento. En Castilla y León, entre padres, hijos y cónyuge hay una bonificación del 99 %, pero hay que presentarlo igual. Si la persona fallecida vivía en Bizkaia u otro territorio con normas propias, las reglas pueden ser otras: lo comprobamos.',
  },
  preguntas: [
    {
      pregunta: '¿Puedo renunciar a una herencia?',
      respuesta:
        'Sí. Se hace ante notario y es todo o nada: no puedes quedarte con una parte y renunciar al resto. Antes de decidir, conviene saber si hay deudas.',
    },
    {
      pregunta: '¿Heredo también las deudas?',
      respuesta:
        'Si aceptas sin más, sí: respondes de ellas incluso con tus propios bienes. Para evitarlo existe la aceptación a beneficio de inventario. Con ella, las deudas sólo se pagan hasta donde llegan los bienes de la herencia.',
    },
    {
      pregunta: '¿Qué pasa si un heredero no quiere repartir?',
      respuesta:
        'Nadie está obligado a seguir en una herencia sin repartir. Antes de ir al juzgado, la ley pide intentar un acuerdo. Si no lo hay, se pide al juzgado que haga la división.',
    },
    {
      pregunta: '¿Puedo obligar a vender una casa compartida?',
      respuesta:
        'Sí, si no se puede dividir y no os ponéis de acuerdo. Puede quedársela uno pagando a los demás su parte. Si no, se vende y se reparte el dinero.',
    },
    {
      pregunta: '¿Hace falta hacer testamento?',
      respuesta:
        'No es obligatorio, pero evita problemas. Sin testamento, la ley decide quién hereda y hay que hacer un trámite más. Con él, tu voluntad queda clara.',
    },
  ],
  relacionados: ['derecho-civil', 'divorcios'],
  revisado: '2026-12',
  fuentes: [
    { texto: 'Código Civil, arts. 400, 404, 658, 990, 1003, 1008, 1010, 1023 y 1051', url: BOE.cc },
    { texto: 'Ley Orgánica 1/2025, art. 5 (intento de acuerdo antes de demandar)', url: BOE.masc },
    { texto: 'Reglamento del Impuesto sobre Sucesiones, art. 67', url: BOE.sucesiones },
    { texto: 'Decreto Legislativo 1/2013 de Castilla y León (tributos cedidos)', url: BOE.sucesionesCyl },
  ],
  orden: ['suena', 'ayudamos', 'pasos', 'ojo', 'preguntas'],
};
