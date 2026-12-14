/**
 * Formulario de cita: una pregunta cada vez. Al acabar, abre WhatsApp con el mensaje escrito.
 * No se guarda ni se envía nada a ningún servidor.
 */
import { MENSAJE_WEB } from '../config/despacho';

export type TemaId = 'trabajo' | 'baja' | 'accidente' | 'papeles' | 'herencia' | 'familia' | 'dinero' | 'otra';

export interface Tema {
  id: TemaId;
  texto: string;
  /** Segunda pregunta, según la respuesta. */
  pregunta: string;
  /** Cómo aparece esa respuesta en el mensaje (en primera persona). */
  etiqueta: string;
  /** Opciones; si no hay, es un campo de texto corto. */
  opciones?: string[];
}

export const temas: Tema[] = [
  {
    id: 'trabajo',
    texto: 'Un despido o un problema en el trabajo',
    pregunta: '¿Qué ha ocurrido?',
    etiqueta: 'Qué ha ocurrido',
    opciones: [
      'Me han despedido',
      'Me quieren despedir o me presionan para que me vaya',
      'No me pagan',
      'Horario, vacaciones u horas extra',
      'Otra cosa',
    ],
  },
  {
    id: 'baja',
    texto: 'Una baja o una incapacidad',
    pregunta: '¿En qué punto estás?',
    etiqueta: 'Situación',
    opciones: ['De baja', 'Me han dado el alta y no estoy bien', 'Quiero pedir la incapacidad', 'Me la han denegado'],
  },
  {
    id: 'accidente',
    texto: 'Un accidente de trabajo',
    pregunta: '¿Cuándo fue?',
    etiqueta: 'Cuándo fue',
    opciones: ['Hace menos de un mes', 'Hace menos de un año', 'Hace más'],
  },
  {
    id: 'papeles',
    texto: 'Papeles o nacionalidad',
    pregunta: '¿Qué necesitas?',
    etiqueta: 'Qué necesito',
    opciones: ['Arraigo o primera residencia', 'Renovar', 'Nacionalidad', 'Traer a mi familia', 'Me lo han denegado'],
  },
  {
    id: 'herencia',
    texto: 'Una herencia',
    pregunta: '¿Qué necesitas?',
    etiqueta: 'Qué necesito',
    opciones: ['Aceptar o repartir', 'Los herederos no nos ponemos de acuerdo', 'Hacer testamento', 'Otra cosa'],
  },
  {
    id: 'familia',
    texto: 'Un divorcio o un tema de familia',
    pregunta: '¿En qué punto estáis?',
    etiqueta: 'Situación',
    opciones: ['Estamos de acuerdo', 'No estamos de acuerdo', 'Quiero cambiar lo que ya está firmado'],
  },
  {
    id: 'dinero',
    texto: 'Me deben dinero',
    pregunta: '¿Quién te debe?',
    etiqueta: 'Quién me debe',
    opciones: ['Mi empresa', 'Un particular', 'Otra empresa'],
  },
  {
    id: 'otra',
    texto: 'Otra cosa',
    pregunta: 'Cuéntanoslo en una frase',
    etiqueta: 'Qué ha ocurrido',
  },
];

export const carta = {
  pregunta: '¿Has recibido alguna carta, notificación o plazo?',
  si: 'Sí, hace poco',
  opciones: ['Sí, hace poco', 'No', 'No lo sé'],
  fecha: '¿Qué fecha pone?',
  sinFecha: 'No lo tengo a mano',
};

export const modo = {
  pregunta: '¿Cómo prefieres la cita?',
  opciones: ['En el despacho', 'Por teléfono', 'Por videollamada'],
};

export const cuando = {
  pregunta: '¿Cuándo te viene mejor?',
  opciones: ['Por la mañana', 'Por la tarde, de lunes a jueves', 'Me da igual'],
};

export const nombre = { pregunta: '¿Cómo te llamas?' };

export const AVISO_DESPIDO = 'Para reclamar un despido hay 20 días hábiles. Pide la cita cuanto antes.';

/** Pasos visibles para contar “3 de 7”. La fecha es parte del paso 3. */
export const PASOS = ['tema', 'detalle', 'carta', 'modo', 'cuando', 'nombre', 'resumen'] as const;
export type Paso = (typeof PASOS)[number] | 'fecha';

export interface Respuestas {
  tema?: TemaId;
  detalle?: string;
  carta?: string;
  /** dd/mm/aaaa, o '' si no la tiene a mano. */
  fecha?: string;
  modo?: string;
  cuando?: string;
  nombre?: string;
}

/**
 * Valores de ?tema= que abren el formulario con la primera respuesta (y a veces la segunda) ya elegida.
 * Acepta los temas de los servicios y los del propio formulario.
 */
export const alias: Record<string, { tema: TemaId; detalle?: string }> = {
  trabajo: { tema: 'trabajo' },
  laboral: { tema: 'trabajo' },
  despidos: { tema: 'trabajo', detalle: 'Me han despedido' },
  despido: { tema: 'trabajo', detalle: 'Me han despedido' },
  baja: { tema: 'baja' },
  incapacidad: { tema: 'baja' },
  accidente: { tema: 'accidente' },
  accidentes: { tema: 'accidente' },
  papeles: { tema: 'papeles' },
  extranjeria: { tema: 'papeles' },
  nacionalidad: { tema: 'papeles', detalle: 'Nacionalidad' },
  herencia: { tema: 'herencia' },
  herencias: { tema: 'herencia' },
  familia: { tema: 'familia' },
  divorcios: { tema: 'familia' },
  divorcio: { tema: 'familia' },
  dinero: { tema: 'dinero' },
  cantidad: { tema: 'dinero' },
  civil: { tema: 'otra', detalle: 'Un tema de Derecho civil' },
  penal: { tema: 'otra', detalle: 'Un tema penal' },
  otra: { tema: 'otra' },
};

export function temaPorId(id?: string): Tema | undefined {
  return temas.find((t) => t.id === id);
}

export function esDespido(r: Respuestas): boolean {
  return r.tema === 'trabajo' && r.detalle === 'Me han despedido';
}

/** Texto de la línea “Carta o plazo”. */
export function textoCarta(r: Respuestas): string | undefined {
  if (!r.carta) return undefined;
  if (r.carta !== carta.si) return r.carta;
  return r.fecha ? `Sí, con fecha ${r.fecha}` : 'Sí, no tengo la fecha a mano';
}

/** Líneas del resumen y del mensaje. Las que no tienen respuesta no salen. */
export function lineas(r: Respuestas): { paso: Paso; etiqueta: string; valor: string }[] {
  const t = temaPorId(r.tema);
  const filas: { paso: Paso; etiqueta: string; valor: string | undefined }[] = [
    { paso: 'tema', etiqueta: 'Tema', valor: t?.texto },
    { paso: 'detalle', etiqueta: t?.etiqueta ?? 'Qué ha ocurrido', valor: r.detalle },
    { paso: 'carta', etiqueta: 'Carta o plazo', valor: textoCarta(r) },
    { paso: 'modo', etiqueta: 'Cómo', valor: r.modo },
    { paso: 'cuando', etiqueta: 'Cuándo', valor: r.cuando },
    { paso: 'nombre', etiqueta: 'Nombre', valor: r.nombre },
  ];
  return filas.filter((f): f is { paso: Paso; etiqueta: string; valor: string } => Boolean(f.valor && f.valor.trim()));
}

export function mensaje(r: Respuestas): string {
  const cuerpo = lineas(r)
    .map((l) => `${l.etiqueta}: ${l.valor.trim()}`)
    .join('\n');
  return `Hola, me gustaría pedir cita con el despacho.\n\n${cuerpo}\n\n${MENSAJE_WEB}`;
}

/** Limpia lo que escribe la persona: sin saltos de línea ni caracteres de control, y con un tope. */
export function limpiar(texto: string, max: number): string {
  const limpio = texto
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Por puntos de código, para no partir un emoji (una mitad suelta rompería el enlace).
  return Array.from(limpio).slice(0, max).join('').trim();
}
