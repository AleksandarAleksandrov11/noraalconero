import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articulos, urlArticulo } from '../lib/blog';
import { despacho, SITE_URL } from '../config/despacho';

export async function GET(context: APIContext) {
  const lista = await articulos();
  return rss({
    title: `Blog de ${despacho.nombre}`,
    description: 'Despidos, bajas, papeles y herencias explicados con palabras normales.',
    site: context.site ?? SITE_URL,
    items: lista.map((a) => ({
      title: a.data.titulo,
      description: a.data.descripcion,
      pubDate: a.data.fecha,
      link: urlArticulo(a),
      categories: [a.data.area],
    })),
    customData: '<language>es-ES</language>',
  });
}
