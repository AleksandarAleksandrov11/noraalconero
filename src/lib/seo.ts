import { SITE_URL, despacho, horario, direccionCompleta, mapa } from '../config/despacho';
import { servicios, urlServicio } from '../data/servicios';

export const URL_DESPACHO = `${SITE_URL}/#despacho`;
export const URL_NORA = `${SITE_URL}/nora/#nora`;
export const URL_WEB = `${SITE_URL}/#web`;

export function absoluta(ruta: string): string {
  if (/^https?:/.test(ruta)) return ruta;
  return new URL(ruta, SITE_URL + '/').toString();
}

const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

function horarioSchema() {
  // Agrupa días con el mismo tramo.
  const grupos = new Map<string, string[]>();
  for (const [dia, tramos] of Object.entries(horario)) {
    for (const [abre, cierra] of tramos) {
      const k = `${abre}-${cierra}`;
      const lista = grupos.get(k) ?? [];
      lista.push(`https://schema.org/${DIAS[Number(dia)]}`);
      grupos.set(k, lista);
    }
  }
  return [...grupos.entries()].map(([k, dias]) => {
    const [opens, closes] = k.split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: dias, opens, closes };
  });
}

const r = despacho.redes;
/** Las del despacho. LinkedIn es el perfil personal de Nora: va en Person. */
const redes = [r.instagram, r.tiktok, r.facebook, r.youtube].filter((u): u is string => Boolean(u));
const redesNora = [r.instagram, r.linkedin].filter((u): u is string => Boolean(u));

export function legalService() {
  const d = despacho.direccion;
  return {
    '@type': 'LegalService',
    '@id': URL_DESPACHO,
    name: despacho.nombre,
    url: `${SITE_URL}/`,
    logo: absoluta('/icono-512.png'),
    image: absoluta('/og/inicio.png'),
    telephone: despacho.telefono.e164,
    email: despacho.correo,
    address: {
      '@type': 'PostalAddress',
      streetAddress: d.calle,
      postalCode: d.cp,
      addressLocality: d.localidad,
      addressRegion: d.provincia,
      addressCountry: d.paisCodigo,
    },
    ...(despacho.geo
      ? { geo: { '@type': 'GeoCoordinates', latitude: despacho.geo.lat, longitude: despacho.geo.lng } }
      : {}),
    openingHoursSpecification: horarioSchema(),
    areaServed: [
      { '@type': 'City', name: 'Medina de Pomar' },
      { '@type': 'AdministrativeArea', name: 'Las Merindades' },
      { '@type': 'AdministrativeArea', name: 'Provincia de Burgos' },
      { '@type': 'Country', name: 'España' },
    ],
    knowsLanguage: 'es',
    knowsAbout: servicios.map((s) => s.nombre),
    hasMap: mapa.ver,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios jurídicos',
      itemListElement: servicios.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.nombre, url: absoluta(urlServicio(s.slug)) },
      })),
    },
    ...(despacho.reservaEnLinea
      ? {
          potentialAction: {
            '@type': 'ReserveAction',
            name: 'Pedir cita',
            target: { '@type': 'EntryPoint', urlTemplate: despacho.reservaEnLinea },
          },
        }
      : {}),
    founder: { '@id': URL_NORA },
    ...(redes.length ? { sameAs: redes } : {}),
  };
}

export function persona(foto?: string) {
  return {
    '@type': 'Person',
    '@id': URL_NORA,
    name: despacho.titular,
    jobTitle: 'Abogada',
    url: absoluta('/nora/'),
    ...(foto ? { image: absoluta(foto) } : {}),
    worksFor: { '@id': URL_DESPACHO },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Universidad de León' },
      { '@type': 'CollegeOrUniversity', name: 'Universidad de Deusto' },
    ],
    knowsAbout: [
      'Derecho laboral',
      'Seguridad Social',
      'Incapacidad permanente',
      'Extranjería',
      'Nacionalidad española',
      'Herencias',
      'Derecho de familia',
    ],
    workLocation: { '@type': 'Place', address: direccionCompleta },
    ...(despacho.colegiacion.colegio
      ? {
          memberOf: {
            '@type': 'Organization',
            name: despacho.colegiacion.colegio,
            ...(despacho.colegiacion.colegioUrl ? { url: despacho.colegiacion.colegioUrl } : {}),
          },
        }
      : {}),
    ...(redesNora.length ? { sameAs: redesNora } : {}),
  };
}

export function sitioWeb() {
  return {
    '@type': 'WebSite',
    '@id': URL_WEB,
    url: `${SITE_URL}/`,
    name: despacho.nombre,
    inLanguage: 'es-ES',
    publisher: { '@id': URL_DESPACHO },
  };
}

export interface Miga {
  nombre: string;
  url: string;
}

export function migas(items: Miga[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: m.nombre,
      item: absoluta(m.url),
    })),
  };
}

export function servicioSchema(nombre: string, descripcion: string, url: string) {
  return {
    '@type': 'Service',
    name: nombre,
    description: descripcion,
    url: absoluta(url),
    serviceType: nombre,
    provider: { '@id': URL_DESPACHO },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Las Merindades' },
      { '@type': 'Country', name: 'España' },
    ],
  };
}

export function preguntasSchema(preguntas: { pregunta: string; respuesta: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: preguntas.map((p) => ({
      '@type': 'Question',
      name: p.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: p.respuesta },
    })),
  };
}

/** Envuelve una lista de nodos en un único @graph. */
export function grafo(nodos: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodos };
}
