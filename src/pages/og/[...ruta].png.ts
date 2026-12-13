/** Una imagen para compartir por página, generada al compilar: /og/<ruta>.png */
import type { APIRoute, GetStaticPaths } from 'astro';
import { imagenOg, type DatosOg } from '../../lib/og';
import { servicios } from '../../data/servicios';
import { contenidoDe } from '../../data/contenido';
import { articulos } from '../../lib/blog';

export const getStaticPaths = (async () => {
  const paginas: { ruta: string; datos: DatosOg }[] = [
    {
      ruta: 'inicio',
      datos: { titulo: 'Entiende tus derechos.\n*Y defiéndelos.*', antetitulo: 'Abogada en Medina de Pomar' },
    },
    {
      ruta: 'servicios',
      datos: { titulo: 'Lo que *hacemos*', antetitulo: 'Trabajo · Extranjería · Familia y patrimonio', tono: 'oscuro' },
    },
    { ruta: 'nora', datos: { titulo: 'Nora *Alconero*', antetitulo: 'Abogada en Medina de Pomar' } },
    { ruta: 'resenas', datos: { titulo: 'Lo que *cuentan*', antetitulo: 'Reseñas', tono: 'oscuro' } },
    { ruta: 'blog', datos: { titulo: 'Tus derechos, *explicados*', antetitulo: 'Blog', tono: 'oscuro' } },
    {
      ruta: 'contacto',
      datos: { titulo: 'Pide *cita.*', antetitulo: 'En el despacho, por teléfono o por videollamada', tono: 'oscuro' },
    },
    { ruta: 'aviso-legal', datos: { titulo: 'Aviso legal' } },
    { ruta: 'privacidad', datos: { titulo: 'Política de privacidad' } },
    { ruta: 'cookies', datos: { titulo: 'Política de cookies' } },
    { ruta: 'accesibilidad', datos: { titulo: 'Accesibilidad' } },
  ];
  for (const s of servicios) {
    paginas.push({
      ruta: `servicios/${s.slug}`,
      datos: { titulo: contenidoDe(s.slug).titulo, antetitulo: s.grupo === 'Otros' ? 'Servicios' : s.grupo },
    });
  }
  for (const a of await articulos()) {
    paginas.push({ ruta: `blog/${a.id}`, datos: { titulo: a.data.titulo, antetitulo: `Blog · ${a.data.area}` } });
  }
  return paginas.map((p) => ({ params: { ruta: p.ruta }, props: { datos: p.datos } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await imagenOg((props as { datos: DatosOg }).datos);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
