import type { ImageMetadata } from 'astro';
import brazos from '../assets/fotos/nora-brazos-cruzados.webp';
import espejo from '../assets/fotos/nora-espejo-redondo.webp';
import gafas from '../assets/fotos/nora-gafas-espejo.webp';

export interface FotoDatos {
  src: ImageMetadata;
  alt: string;
  /** Punto de enfoque (object-position) para que ningún recorte corte la cabeza. */
  foco: string;
}

export const fotos = {
  brazos: {
    src: brazos,
    alt: 'Nora Alconero sonríe a cámara con los brazos cruzados y camisa azul, junto a un espejo de su despacho.',
    foco: '62% 26%',
  },
  espejo: {
    src: espejo,
    alt: 'Nora Alconero, de pie y sonriente, delante del espejo redondo de su despacho en Medina de Pomar.',
    foco: '50% 26%',
  },
  gafas: {
    src: gafas,
    alt: 'Nora Alconero, con gafas de pasta negra, sonríe junto al espejo de marco negro de su despacho.',
    foco: '60% 38%',
  },
} satisfies Record<string, FotoDatos>;
