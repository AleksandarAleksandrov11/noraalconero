/**
 * Índice de servicios. El contenido largo de cada página está en src/data/contenido/<slug>.ts.
 * Orden = orden de importancia del despacho.
 */
import { PENAL_ACTIVO, MENSAJE_WEB, whatsappCon } from '../config/despacho';

export type Grupo = 'Trabajo' | 'Extranjería' | 'Familia y patrimonio' | 'Otros';

/** Respuesta de la primera pregunta del formulario a la que lleva cada servicio. */
export type Tema = 'trabajo' | 'baja' | 'accidente' | 'papeles' | 'herencia' | 'familia' | 'dinero' | 'otra';

export interface ServicioIndice {
  slug: string;
  nombre: string;
  /** Nombre corto para menús y listas. */
  corto: string;
  grupo: Grupo;
  /** Una línea para listas. */
  linea: string;
  /** El dato clave, para el detalle que sigue al ratón en la portada. */
  clave: string;
  /** Valor de ?tema= que abre el formulario con la primera respuesta ya elegida. */
  tema: string;
  /** Texto del botón directo de WhatsApp: «Hola, me gustaría pedir cita {motivo}. Escribo desde la web.» */
  motivo: string;
  activo: boolean;
  /** Sale en portada y menú. */
  destacado: boolean;
  seo: { titulo: string; descripcion: string };
}

const todos: ServicioIndice[] = [
  {
    slug: 'derecho-laboral',
    nombre: 'Derecho laboral',
    corto: 'Laboral',
    grupo: 'Trabajo',
    linea: 'Horarios, vacaciones, sanciones, salarios y todo lo que pasa en tu trabajo.',
    clave: 'El registro diario de jornada es obligatorio.',
    tema: 'laboral',
    motivo: 'por un tema laboral',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada laboralista en Medina de Pomar y Burgos',
      descripcion:
        'Horarios, sanciones, horas extra, salarios o despidos. Defendemos tus derechos en el trabajo. Pide cita.',
    },
  },
  {
    slug: 'despidos',
    nombre: 'Despidos',
    corto: 'Despidos',
    grupo: 'Trabajo',
    linea: 'Revisamos tu carta, tu finiquito y tu indemnización, y reclamamos a tiempo.',
    clave: 'Hay 20 días hábiles para reclamar.',
    tema: 'despidos',
    motivo: 'por un despido',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de despidos en Burgos · Nora Alconero',
      descripcion:
        '¿Te han despedido? Tienes 20 días hábiles para reclamar. Revisamos tu carta, tu finiquito y tu indemnización.',
    },
  },
  {
    slug: 'incapacidad-permanente',
    nombre: 'Incapacidad permanente',
    corto: 'Incapacidad',
    grupo: 'Trabajo',
    linea: 'Solicitud, tribunal médico, denegaciones y altas que no entiendes.',
    clave: 'Si te la deniegan, hay 30 días para reclamar.',
    tema: 'incapacidad',
    motivo: 'por una incapacidad permanente',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de incapacidad permanente en Burgos',
      descripcion:
        'Solicitud, denegación del INSS o alta médica. Estudiamos tus informes y te decimos qué opciones tienes.',
    },
  },
  {
    slug: 'accidentes-de-trabajo',
    nombre: 'Accidentes de trabajo',
    corto: 'Accidentes',
    grupo: 'Trabajo',
    linea: 'Prestaciones, recargo e indemnización cuando te lesionas trabajando.',
    clave: 'Sin medidas de seguridad, recargo del 30 al 50 %.',
    tema: 'accidentes',
    motivo: 'por un accidente de trabajo',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de accidentes de trabajo en Burgos',
      descripcion:
        'Accidente laboral o enfermedad profesional: prestaciones, recargo e indemnización. Cuéntanos qué pasó.',
    },
  },
  {
    slug: 'extranjeria',
    nombre: 'Extranjería',
    corto: 'Extranjería',
    grupo: 'Extranjería',
    linea: 'Arraigo, residencia, renovaciones y reagrupación familiar.',
    clave: 'Cinco arraigos. Cuatro piden dos años en España.',
    tema: 'extranjeria',
    motivo: 'por un tema de extranjería',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de extranjería en Burgos · Arraigo y residencia',
      descripcion:
        'Arraigo, residencia, renovaciones, reagrupación y recursos. Miramos qué vía es la tuya antes de presentar nada.',
    },
  },
  {
    slug: 'nacionalidad-espanola',
    nombre: 'Nacionalidad española',
    corto: 'Nacionalidad',
    grupo: 'Extranjería',
    linea: 'Requisitos, exámenes y solicitud, hasta el día de la jura.',
    clave: 'Concedida, tienes 180 días para jurar.',
    tema: 'nacionalidad',
    motivo: 'por la nacionalidad española',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Nacionalidad española por residencia · Abogada',
      descripcion:
        'Requisitos, exámenes, documentos y solicitud. Te acompañamos hasta la jura, estés donde estés en España.',
    },
  },
  {
    slug: 'herencias',
    nombre: 'Herencias',
    corto: 'Herencias',
    grupo: 'Familia y patrimonio',
    linea: 'Aceptar, repartir o desbloquear una herencia, también cuando no hay acuerdo.',
    clave: 'Seis meses para el Impuesto de Sucesiones.',
    tema: 'herencias',
    motivo: 'por un tema de herencias',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de herencias en Medina de Pomar y Burgos',
      descripcion:
        'Aceptar, repartir o desbloquear una herencia. También cuando los herederos no se ponen de acuerdo.',
    },
  },
  {
    slug: 'derecho-civil',
    nombre: 'Derecho civil',
    corto: 'Civil',
    grupo: 'Familia y patrimonio',
    linea: 'Contratos, alquileres, propiedades compartidas y daños.',
    clave: 'Nadie está obligado a seguir en una copropiedad.',
    tema: 'civil',
    motivo: 'por un tema de Derecho civil',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de Derecho civil en Medina de Pomar',
      descripcion:
        'Contratos, alquileres, propiedades compartidas y reclamaciones de daños. Pide cita con el despacho.',
    },
  },
  {
    slug: 'divorcios',
    nombre: 'Divorcios',
    corto: 'Divorcios',
    grupo: 'Familia y patrimonio',
    linea: 'De mutuo acuerdo o no. Hijos, vivienda y pensiones, con calma.',
    clave: 'Se puede pedir a partir de los tres meses de boda.',
    tema: 'divorcios',
    motivo: 'por un divorcio',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Abogada de divorcios en Medina de Pomar',
      descripcion:
        'De mutuo acuerdo o no, con hijos o sin ellos. Te explicamos los pasos con calma y claridad.',
    },
  },
  {
    slug: 'reclamacion-de-cantidad',
    nombre: 'Reclamación de cantidad',
    corto: 'Reclamaciones',
    grupo: 'Familia y patrimonio',
    linea: 'Salarios sin pagar, deudas y facturas que no te abonan.',
    clave: 'Un año para reclamar salarios.',
    tema: 'cantidad',
    motivo: 'para reclamar un dinero que me deben',
    activo: true,
    destacado: true,
    seo: {
      titulo: 'Reclamar salarios y deudas · Abogada en Burgos',
      descripcion:
        'Tu empresa no te paga o alguien te debe dinero. Te decimos cómo reclamarlo y qué necesitas.',
    },
  },
  {
    slug: 'derecho-penal',
    nombre: 'Derecho penal',
    corto: 'Penal',
    grupo: 'Otros',
    linea: 'Asistencia en denuncias y juicios por delitos leves.',
    clave: 'Si te detienen, tienes derecho a un abogado.',
    tema: 'penal',
    motivo: 'por un tema penal',
    activo: PENAL_ACTIVO,
    destacado: false,
    seo: {
      titulo: 'Abogada penal en Medina de Pomar · Nora Alconero',
      descripcion:
        'Asistencia jurídica en denuncias y procedimientos penales. Contacta con el despacho para pedir cita.',
    },
  },
];

/** Servicios publicados (penal sólo si está activo). */
export const servicios = todos.filter((s) => s.activo);

/** Los que salen en portada y menú (penal nunca). */
export const serviciosDestacados = servicios.filter((s) => s.destacado);

export const grupos: Grupo[] = ['Trabajo', 'Extranjería', 'Familia y patrimonio'];

export function servicioPorSlug(slug: string): ServicioIndice | undefined {
  return servicios.find((s) => s.slug === slug);
}

export function urlServicio(slug: string): string {
  return `/servicios/${slug}/`;
}

export function urlCita(tema?: string): string {
  return tema ? `/contacto/?tema=${tema}#cita` : '/contacto/#cita';
}

export function whatsappServicio(s: ServicioIndice): string {
  return whatsappCon(`Hola, me gustaría pedir cita ${s.motivo}. ${MENSAJE_WEB}`);
}
