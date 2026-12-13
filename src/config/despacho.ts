/**
 * Datos del despacho. ÚNICA fuente de verdad.
 * Cabecera, pie, contacto, páginas legales, datos para Google y enlaces leen de aquí.
 * Si un dato es `null`, el bloque que lo usa no se pinta y aparece en la lista de pendientes.
 */

/* ------------------------------------------------------------------ */
/* Interruptores                                                       */
/* ------------------------------------------------------------------ */

/**
 * Día del lanzamiento: cambiar a `true`.
 * Con `false` todas las páginas llevan noindex y robots.txt no anuncia el mapa del sitio.
 */
export const LANZAMIENTO = false;

/** Dirección definitiva de la web (sin barra final). Pendiente de confirmar por Aleks. */
export const SITE_URL = 'https://www.noraalconeroasociados.es';

/** Derecho penal: `false` lo quita de todas partes (lista, enlaces, mapa del sitio y su página). */
export const PENAL_ACTIVO = true;

/* ------------------------------------------------------------------ */
/* Identidad                                                           */
/* ------------------------------------------------------------------ */

export const despacho = {
  nombre: 'Nora Alconero & Asociados',
  nombreCorto: 'Nora Alconero',
  titular: 'Nora Alconero Cuadrado',
  /** Sólo en aviso legal y privacidad. Nunca en pie ni en contacto. */
  nif: '13171984E',

  direccion: {
    calle: 'Calle Velázquez, 3, bajo',
    cp: '09500',
    localidad: 'Medina de Pomar',
    provincia: 'Burgos',
    comunidad: 'Castilla y León',
    pais: 'España',
    paisCodigo: 'ES',
  },

  telefono: {
    visible: '657 199 517',
    e164: '+34657199517',
    href: 'tel:+34657199517',
  },

  whatsapp: {
    numero: '34657199517',
    url: 'https://wa.me/34657199517',
    /** Pendiente: Aleks tiene que confirmar que es también el WhatsApp de citas. */
    confirmado: false,
  },

  correo: 'administracion@noraalconeroasociados.es',

  /** Redes. Si no hay enlace exacto, `null`: el icono no sale. */
  redes: {
    instagram: 'https://www.instagram.com/noraalconeroabogada/',
    facebook: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
  },

  zona: 'Medina de Pomar y Las Merindades, provincia de Burgos, y toda España en remoto',
  zonaCorta: 'Medina de Pomar, Las Merindades y toda España',

  /** Colegiación. Obligatoria en el aviso legal: bloquea la publicación mientras sea `null`. */
  colegiacion: {
    numero: null as string | null,
    colegio: null as string | null,
    colegioUrl: null as string | null,
    desde: '2020',
  },

  titulacion: {
    titulo: 'Grado en Derecho',
    universidad: 'Universidad de León',
    pais: 'España',
    master: 'Máster de Acceso a la Abogacía, Universidad de Deusto',
  },

  /** Empresa que aloja la web. La política de privacidad tiene que nombrarla. */
  alojamiento: null as null | { empresa: string; pais: string; url: string },

  /** Ficha de Google. Sin enlace, no salen los botones «Ver en Google» ni «Dejar una reseña». */
  google: {
    ficha: null as string | null,
    dejarResena: null as string | null,
  },

  /** Coordenadas exactas: no se inventan. Si no están comprobadas, no van en los datos para Google. */
  geo: null as null | { lat: number; lng: number },
} as const;

/* ------------------------------------------------------------------ */
/* Horario (hora de España peninsular)                                 */
/* ------------------------------------------------------------------ */

export type Tramo = readonly [string, string];

/** 0 = domingo … 6 = sábado */
export const horario: Readonly<Record<number, readonly Tramo[]>> = {
  0: [],
  1: [
    ['09:00', '14:00'],
    ['15:00', '18:00'],
  ],
  2: [
    ['09:00', '14:00'],
    ['15:00', '18:00'],
  ],
  3: [
    ['09:00', '14:00'],
    ['15:00', '18:00'],
  ],
  4: [
    ['09:00', '14:00'],
    ['15:00', '18:00'],
  ],
  5: [['09:00', '14:00']],
  6: [],
};

/** Horario para mostrar, en filas. */
export const horarioFilas = [
  { dias: 'Lunes a jueves', manana: '09:00 - 14:00', tarde: '15:00 - 18:00' },
  { dias: 'Viernes', manana: '09:00 - 14:00', tarde: 'Cerrado' },
  { dias: 'Sábado y domingo', manana: 'Cerrado', tarde: 'Cerrado' },
] as const;

export const ZONA_HORARIA = 'Europe/Madrid';

/**
 * Días cerrados fuera del horario normal (AAAA-MM-DD).
 * Ahora sólo están las fiestas nacionales de fecha fija y el Viernes Santo.
 * Pendiente: añadir fiestas de Castilla y León, locales de Medina de Pomar y vacaciones.
 */
export const diasCerrados: readonly string[] = [
  '2026-12-25',
  '2027-01-01',
  '2027-01-06',
  '2027-03-26',
  '2027-05-01',
  '2027-08-15',
  '2027-10-12',
  '2027-11-01',
  '2027-12-06',
  '2027-12-08',
  '2027-12-25',
];

/* ------------------------------------------------------------------ */
/* Derivados (no tocar)                                                */
/* ------------------------------------------------------------------ */

const d = despacho.direccion;
export const direccionLinea = `${d.calle} · ${d.cp} ${d.localidad} (${d.provincia})`;
export const direccionCompleta = `${d.calle}, ${d.cp} ${d.localidad} (${d.provincia}), ${d.pais}`;

const destino = encodeURIComponent(`Calle Velázquez 3, ${d.cp} ${d.localidad}, ${d.provincia}`);
export const mapa = {
  embed: `https://www.google.com/maps?q=${destino}&z=16&output=embed`,
  comoLlegar: `https://www.google.com/maps/dir/?api=1&destination=${destino}`,
  comoLlegarApple: `https://maps.apple.com/?daddr=${destino}&dirflg=d`,
  ver: `https://www.google.com/maps/search/?api=1&query=${destino}`,
};

export const correoHref = `mailto:${despacho.correo}`;

/** Mensaje corto para el botón directo de WhatsApp. */
export function whatsappCon(texto: string): string {
  return `${despacho.whatsapp.url}?text=${encodeURIComponent(texto)}`;
}

export const MENSAJE_WEB = 'Escribo desde la web.';
