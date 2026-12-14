/**
 * Reseñas: sólo reales, con el texto literal. Nunca inventar una ni poner una “de ejemplo”.
 * No se marcan como valoraciones para Google (nada de AggregateRating ni Review del propio negocio).
 *
 * Copiadas de la ficha de Google del despacho el 13-12-2026: las de cinco estrellas que tienen texto.
 * Se publica el nombre y la inicial del apellido, no el nombre completo. Los saltos de línea separan párrafos.
 * Antes de publicar, Nora confirma cada una y la marca con `comprobada: true` (ver PENDIENTE.md).
 * El orden es el de la página: en ordenador se leen por columnas, de arriba abajo.
 */
export interface Resena {
  texto: string;
  /** Nombre e inicial del apellido. null = sin nombre. */
  autor: string | null;
  /** slug del servicio, sólo si la reseña lo dice */
  servicio: string | null;
  /** AAAA-MM-DD, si se sabe con exactitud (Google sólo da “hace 3 meses”) */
  fecha: string | null;
  estrellas: 1 | 2 | 3 | 4 | 5 | null;
  /** De dónde sale, en palabras normales. */
  fuente: string;
  /** Cómo consta el permiso para publicarla. */
  permiso: string;
  /**
   * `true` cuando Nora confirma que quien la escribió ha sido cliente y que habla de un servicio usado en los
   * 30 días anteriores a la reseña (art. 20.4 de la ley de consumidores). Mientras haya alguna en `false`,
   * la página no dice que el despacho las ha comprobado.
   */
  comprobada: boolean;
  /** La que sale, muy grande, en inicio. */
  destacada?: boolean;
}

/** Día en que se copiaron de Google. */
export const COPIADAS_EL = '2026-12-13';

const GOOGLE = 'Google';
const PUBLICA = 'Reseña pública en Google. Pendiente de que Nora confirme que es de una clienta o cliente.';

export const resenas: Resena[] = [
  // Orden pensado para que, en tres columnas, las tres acaben a la misma altura (medido a 1440 px).
  // Hace 3 meses
  {
    texto:
      'He quedado encantada con Nora. Es una gran profesional, cercana, clara y muy atenta. Desde el primer momento me transmitió mucha confianza y se preocupó por entender perfectamente mi situación. Me explicó todo de forma sencilla, resolvió todas mis dudas y me asesoró siempre buscando la mejor solución.\nSin duda, una abogada laboralista totalmente recomendable. Estoy muy agradecida por su trato y profesionalidad. ¡Una gran profesional!',
    autor: 'Beatriz M.',
    servicio: 'derecho-laboral',
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto: 'Problema resuelto con eficacia,\nMuy recomendable',
    autor: 'Javier V.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Una experiencia absolutamente excepcional. Desde el primer momento, este despacho transmite algo esencial cuando confías un asunto importante a una abogada: profesionalidad, preparación e implicación total.\nDestaca su capacidad para analizar cada caso con rigor, explicar con absoluta claridad las opciones disponibles y generar una sensación constante de seguridad. No se limita a responder: estudia, diseña la mejor estrategia y acompaña en todo el proceso con criterio y firmeza.\nA ello se suma una preparación jurídica impecable y un trato cercano y humano, que marcan una diferencia real en momentos especialmente delicados.\nSe percibe de inmediato cuando estás ante una profesional que ejerce con auténtica vocación y exigencia. Una abogada que inspira confianza desde el primer minuto y cuya recomendación es, sin duda, rotunda.',
    autor: 'Yolanda C.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 semanas
  {
    texto: 'Muy contenta con sus servicios!',
    autor: 'Leticia G.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Quiero destacar el trato y la profesionalidad de Nora. Acudí a ella por un problema laboral con mi empresa y desde el primer momento me transmitió mucha tranquilidad y confianza. Se implicó completamente en mi caso, me explicó todo con claridad las partes positivas como las posibles negativas y consiguió resolver el problema de forma muy satisfactoria.\nEstoy especialmente agradecido por su cercanía, rapidez y por cómo defendió mis intereses durante todo el proceso. Una gran profesional, seria, atenta y totalmente recomendable. Sin duda volvería a contar con ella si volviera a necesitar asesoramiento legal.',
    autor: 'Hector R.',
    servicio: 'derecho-laboral',
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace un año
  {
    texto:
      'Solo tengo palabras de agradecimiento para Nora. Desde el primer momento nos trató con una cercanía y una empatía increíbles. Se nota que le apasiona su trabajo y que realmente se implica en ayudar. Nos escuchó con atención, nos explicó todo con claridad y nos transmitió mucha tranquilidad en un momento complicado.\nAdemás, las oficinas están impecables: modernas, limpias y con un ambiente muy agradable. Sin duda, la recomiendo al 100 %. ¡Una gran profesional y una gran persona!',
    autor: 'Xabier C.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto: 'Eficiencia y Eficacia!! Grandes profesionales!!',
    autor: 'Anpi XXI S.L.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Servicio excepcional, rigurosidad y tranquilidad absoluta\nContratar los servicios de Nora ha sido una de las mejores decisiones que he tomado ante una situación legal compleja. Desde la primera consulta, demostró un profesionalismo impecable, escuchando minuciosamente cada detalle de mi caso y trazando una estrategia clara, realista y efectiva.\nLo que marca la diferencia es que me explicaron conceptos jurídicos complicados en un lenguaje accesible, manteniéndome informado en todo momento sobre el avance del proceso.\nNo me sentí como un número más de expediente; el trato humano, la empatía y la disponibilidad para resolver dudas fueron constantes.\nSu preparación impecable en cada etapa procesal y el profundo dominio de su especialidad se tradujeron en un resultado totalmente favorable.\nLa firmeza y destreza técnica con la que defendieron mis intereses me brindaron una tranquilidad incalculable durante un momento de gran incertidumbre. Recomiendo totalmente a este equipo a cualquiera que busque un asesoramiento legal de primer nivel, altamente eficiente y con una ética impecable.',
    autor: 'Pedro S.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Estoy muy satisfecho con el trato recibido y con su forma de trabajar. Sin duda, una abogada totalmente recomendable y en la que se puede confiar.',
    autor: 'Aaron V.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Excelente abogada, ha resuelto exitosamente todos mis casos con mucha profesionalidad y amabilidad. Totalmente recomendable y de confianza.',
    autor: 'Itziar C.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Excelente profesional y mejor persona. Nora nos acompañó durante todo el proceso legal con una empatía y claridad admirables. Desde la primera consulta transmitió una tranquilidad enorme, explicando cada paso sin tecnicismos confusos y con total transparencia. Su dedicación, rapidez en las gestiones y preparación del caso fueron impecables. Gracias a su trabajo logramos el mejor resultado posible. Sin duda, la recomendaría al 100% a cualquiera que busque una abogada rigurosa, honesta y comprometida',
    autor: 'Enrique V.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 años. El despacho también la publicó, sin nombre, en su Instagram.
  {
    texto: 'Nora es una especialista en derecho laboral muy recomendable por su gran profesionalidad y trato cercano.',
    autor: 'Patricia T.',
    servicio: 'derecho-laboral',
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
    destacada: true,
  },
  // Hace 3 meses
  {
    texto:
      'Quiero agradecer a Nora por el trato y la profesionalidad que ha tenido conmigo. Me ayudó con varios problemas laborales y desde el primer momento me explicó todo de forma clara, estuvo pendiente del caso y buscó la mejor solución posible. Estoy muy satisfecho con el resultado y, sobre todo, con la tranquilidad que me dio durante todo el proceso. Sin duda, una gran profesional y una abogada totalmente recomendable. ¡Muchas gracias por todo, Nora!',
    autor: 'Alain S.',
    servicio: 'derecho-laboral',
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Excelente profesional y trato excelente!\nMuy resolutiva y eficaz!\nNo dudaría en volver a contratar los servicios de este despacho\nCercana y atenta en todo momento\nUn diez de diez',
    autor: 'Pallares G.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 3 meses
  {
    texto:
      'Muy contento con Nora, trato cercano y profesional desde el primer momento. Me ayudó con todo y estuvo pendiente en todo momento. Sin duda, una gran profesional.\n100% recomendable.',
    autor: 'Guillermo U.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
  // Hace 2 años
  {
    texto: 'Trato bueno y cercano, conocedora a la perfección los temas de minusvalías etc, una buenísima profesional.',
    autor: 'Juan Manuel M.',
    servicio: null,
    fecha: null,
    estrellas: 5,
    fuente: GOOGLE,
    permiso: PUBLICA,
    comprobada: false,
  },
];

/** Si todas las publicadas están comprobadas, la página lo puede decir. */
export const todasComprobadas = resenas.length > 0 && resenas.every((r) => r.comprobada);

/** La de inicio. */
export const resenaDestacada = resenas.find((r) => r.destacada) ?? resenas[0];

/** Párrafos de una reseña. */
export const parrafos = (texto: string) =>
  texto
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
