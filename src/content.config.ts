/**
 * Blog: cada artículo es un archivo Markdown en src/content/blog/.
 * El esquema se comprueba al compilar: si falta un campo o sobra texto en la descripción, falla.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = [
  'derecho-laboral',
  'despidos',
  'incapacidad-permanente',
  'accidentes-de-trabajo',
  'extranjeria',
  'nacionalidad-espanola',
  'herencias',
  'divorcios',
  'reclamacion-de-cantidad',
  'derecho-civil',
] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string().max(90),
    /** Título para Google, si el de la página es largo (máx. 60). */
    seoTitulo: z.string().max(60).optional(),
    descripcion: z.string().min(70).max(158),
    area: z.enum(['Trabajo', 'Extranjería', 'Familia y patrimonio']),
    servicio: z.enum(servicios),
    fecha: z.coerce.date(),
    revisado: z.coerce.date(),
    /** Sólo true cuando Nora lo haya leído de verdad. */
    revisadoPorNora: z.boolean().default(false),
    relacionados: z.array(z.string()).default([]),
    fuentes: z.array(z.object({ texto: z.string(), url: z.url() })).min(1),
    borrador: z.boolean().default(false),
    /** Desempate entre artículos con la misma fecha: menor, antes. */
    orden: z.number().int().default(0),
  }),
});

export const collections = { blog };
