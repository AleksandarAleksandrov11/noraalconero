/**
 * robots.txt. Antes del lanzamiento no se anuncia el mapa del sitio (y cada página lleva noindex).
 * Se deja rastrear igualmente: si se bloqueara, Google no vería el noindex.
 */
import type { APIRoute } from 'astro';
import { LANZAMIENTO, SITE_URL } from '../config/despacho';

export const GET: APIRoute = () => {
  const lineas = ['User-agent: *', 'Allow: /', ''];
  if (LANZAMIENTO) lineas.push(`Sitemap: ${SITE_URL}/sitemap-index.xml`, '');
  return new Response(lineas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
