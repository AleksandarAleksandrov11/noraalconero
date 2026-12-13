import { BOE, type ContenidoServicio } from './tipos';

export const derechoPenal: ContenidoServicio = {
  slug: 'derecho-penal',
  titulo: 'Abogada *penal* en Medina de Pomar',
  frase: 'Asistencia en denuncias, citaciones y juicios por delitos leves.',
  suena: [
    'Me han citado a declarar como investigado.',
    'Quiero poner una denuncia y no sé cómo.',
    'Tengo un juicio por un delito leve.',
  ],
  ayudamos: [
    'Te asistimos si te citan a declarar o te detienen.',
    'Preparamos tu denuncia.',
    'Te defendemos o te acompañamos en juicios por delitos leves.',
  ],
  bloque: {
    titulo: 'Una denuncia, *bien hecha*',
    filas: [
      { nombre: 'Quién eres', texto: 'Tus datos de identificación.' },
      { nombre: 'Qué pasó', texto: 'Los hechos con detalle: cuándo, dónde y cómo.' },
      { nombre: 'Quién estaba', texto: 'Si lo sabes, quién lo hizo y quién lo vio.' },
      { nombre: 'Qué hay', texto: 'Todo lo que ayude a aclararlo: mensajes, fotos, informes.' },
    ],
  },
  pasos: [
    { titulo: 'Nos cuentas qué ha pasado.', texto: 'Con la citación o los papeles que tengas.' },
    { titulo: 'Te explicamos en qué punto está.', texto: 'Y qué puede pasar a partir de ahí.' },
    { titulo: 'Te acompañamos.', texto: 'En cada declaración y en el juicio.' },
  ],
  ojo: {
    grande: 'Tienes derecho a un abogado.',
    texto:
      'Si te atribuyen un delito o te detienen, puedes elegir abogado y hablar con él en privado antes de declarar. También puedes no declarar.',
  },
  preguntas: [
    {
      pregunta: '¿Tengo que declarar si me citan como investigado?',
      respuesta:
        'No estás obligado a declarar ni a contestar todas las preguntas. Tampoco a declarar contra ti. Ve con abogado y cuéntale todo antes.',
    },
    {
      pregunta: '¿Puedo elegir abogado si me detienen?',
      respuesta:
        'Sí. Tienes derecho a elegir abogado y a que te asista sin demora. Si no lo eliges, te asignan uno de oficio.',
    },
    {
      pregunta: '¿Lo que hablo con mi abogado es confidencial?',
      respuesta: 'Sí. Las comunicaciones entre la persona investigada y su abogado son confidenciales.',
    },
    {
      pregunta: '¿Y si no hablo bien español?',
      respuesta:
        'Tienes derecho a intérprete y a traducción gratis durante el proceso. Si te detienen, también a que te expliquen tus derechos por escrito y en una lengua que entiendas.',
    },
    {
      pregunta: '¿Dónde pongo una denuncia?',
      respuesta:
        'En el juzgado, en la fiscalía o en la policía, por escrito o de palabra. No tienes que probar los hechos para denunciarlos. Aun así, lleva lo que tengas.',
    },
    {
      pregunta: '¿Qué hago si me llega una citación?',
      respuesta:
        'Léela entera: dice el juzgado, el día y en calidad de qué te citan. Pide cita cuanto antes con esa citación delante.',
    },
  ],
  relacionados: [],
  revisado: '2026-12',
  fuentes: [{ texto: 'Ley de Enjuiciamiento Criminal, arts. 118, 264, 265 y 520', url: BOE.lecrim }],
  orden: ['suena', 'ojo', 'ayudamos', 'bloque', 'pasos', 'preguntas'],
};
