/** Contenido de todas las páginas de servicio, por slug. */
import type { ContenidoServicio } from './tipos';
import { derechoLaboral } from './derecho-laboral';
import { despidos } from './despidos';
import { incapacidadPermanente } from './incapacidad-permanente';
import { accidentesDeTrabajo } from './accidentes-de-trabajo';
import { extranjeria } from './extranjeria';
import { nacionalidadEspanola } from './nacionalidad-espanola';
import { herencias } from './herencias';
import { divorcios } from './divorcios';
import { reclamacionDeCantidad } from './reclamacion-de-cantidad';
import { derechoCivil } from './derecho-civil';
import { derechoPenal } from './derecho-penal';

const lista: ContenidoServicio[] = [
  derechoLaboral,
  despidos,
  incapacidadPermanente,
  accidentesDeTrabajo,
  extranjeria,
  nacionalidadEspanola,
  herencias,
  divorcios,
  reclamacionDeCantidad,
  derechoCivil,
  derechoPenal,
];

export const contenidos: Record<string, ContenidoServicio> = Object.fromEntries(lista.map((c) => [c.slug, c]));

export function contenidoDe(slug: string): ContenidoServicio {
  const c = contenidos[slug];
  if (!c) throw new Error(`Falta el contenido del servicio “${slug}” en src/data/contenido/`);
  return c;
}
