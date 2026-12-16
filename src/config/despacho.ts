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
export const LANZAMIENTO = true;

/**
 * Dirección de la web (sin barra final), para la canónica, el mapa del sitio y los datos para Google.
 * En Vercel sale sola del dominio principal del proyecto (VERCEL_PROJECT_PRODUCTION_URL): hoy, la dirección
 * .vercel.app; en cuanto se conecte noraalconeroasociados.com como dominio principal, ése, sin tocar nada.
 * Se puede forzar con la variable SITE_URL. Fuera de Vercel, el dominio definitivo.
 */
const entorno = typeof process === 'undefined' ? {} : process.env;
const dominioVercel = entorno.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  entorno.SITE_URL || (dominioVercel ? `https://${dominioVercel}` : 'https://www.noraalconeroasociados.com')
).replace(/\/+$/, '');

/** Derecho penal: `false` lo quita de todas partes (lista, enlaces, mapa del sitio y su página). */
export const PENAL_ACTIVO = true;

/* ------------------------------------------------------------------ */
/* Identidad                                                           */
/* ------------------------------------------------------------------ */

/**
 * NIF: sólo en aviso legal y privacidad. Nunca en pie ni en contacto.
 * Va fuera de `despacho` para que no acabe en el JavaScript que descarga el navegador (algún script del navegador usa `despacho`).
 */
export const NIF = '13171984E';

export const despacho = {
  nombre: 'Nora Alconero & Asociados',
  nombreCorto: 'Nora Alconero',
  titular: 'Nora Alconero Cuadrado',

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

  correo: 'info@noraalconeroasociados.com',

  /** Redes. Si no hay enlace exacto, `null`: el icono no sale. */
  redes: {
    instagram: 'https://www.instagram.com/noraalconeroabogada/',
    tiktok: 'https://www.tiktok.com/@noraalconeroabogada' as string | null,
    facebook: 'https://www.facebook.com/p/Nora-Alconero-Abogada-100090274118540/' as string | null,
    youtube: null as string | null,
    /** Perfil personal de Nora: va con ella (Person), no con el despacho. */
    linkedin: 'https://www.linkedin.com/in/nora-alconero-8796a3159/' as string | null,
  },

  /** Reserva de citas en línea (Setmore). Es una opción más: lo principal sigue siendo WhatsApp. */
  reservaEnLinea: 'https://noraalconero.setmore.com/' as string | null,

  zona: 'Medina de Pomar y Las Merindades, provincia de Burgos, y toda España en remoto',
  zonaCorta: 'Medina de Pomar, Las Merindades y toda España',

  /**
   * Colegiación. Obligatoria en el aviso legal (art. 10 LSSI).
   * Del censo oficial del Consejo General de la Abogacía, consultado el 13-12-2026:
   * Nora Alconero Cuadrado, n.º 9142, Colegio de Bizkaia, ejerciente, alta el 13-10-2020.
   */
  colegiacion: {
    numero: '9142' as string | null,
    colegio: 'Ilustre Colegio de la Abogacía de Bizkaia' as string | null,
    colegioUrl: 'https://www.icabizkaia.eus/' as string | null,
    censoUrl: 'https://www.abogacia.es/servicios-abogacia/censo-de-letrados/',
    desde: '2020',
  },

  titulacion: {
    titulo: 'Grado en Derecho',
    universidad: 'Universidad de León',
    pais: 'España',
    master: 'Máster de Acceso a la Abogacía, Universidad de Deusto',
  },

  /** Empresa que aloja la web. La política de privacidad tiene que nombrarla. */
  alojamiento: {
    empresa: 'Vercel Inc.',
    pais: 'Estados Unidos',
    url: 'https://vercel.com/legal/privacy-policy',
    /** Adherida al Marco de Privacidad de Datos UE-EE. UU. (lo dice su política, comprobado el 13-12-2026). */
    marcoPrivacidad: true,
  } as null | { empresa: string; pais: string; url: string; marcoPrivacidad: boolean },

  /** Ficha de Google. Sin enlace, no salen los botones “Ver en Google” ni “Dejar una reseña”. */
  google: {
    /** Búsqueda en Google Maps que abre la ficha (“Abogada Nora Alconero”). Si llega el enlace exacto, se cambia aquí. */
    ficha: 'https://www.google.com/maps/search/?api=1&query=Abogada%20Nora%20Alconero%2C%20Medina%20de%20Pomar' as
      string | null,
    dejarResena: null as string | null,
  },

  /** Coordenadas exactas: no se inventan. Si no están comprobadas, no van en los datos para Google. */
  /** Del código plus de su ficha de Google (WGM7+M5 Medina de Pomar = 8CJRWGM7+M5), descodificado con la librería oficial. */
  geo: { lat: 42.93419, lng: -3.48706 } as null | { lat: number; lng: number },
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
