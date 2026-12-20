// Dateipfad: src/content.config.ts
import { defineCollection, z } from 'astro:content';

const romane = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    createdDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    revisedDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    version: z.string().optional(),
    genre: z.string().optional(),
    description: z.string().optional(),
    status: z.string().optional(),
    order: z.number().optional(),
    erscheinungsjahr: z.number().optional(),
    saga: z.string().optional(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const philosophie = defineCollection({
  type: 'content',
  schema: z.object({}).passthrough(),
});

const sachbuecher = defineCollection({
  type: 'content',
  schema: z.object({}).passthrough(),
});

const kontrakomologie = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    createdDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    revisedDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    version: z.string().optional(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    kategorie: z.enum(['pop', 'klassik', 'jazz', 'grundlagen','literatur', 'eigenes-werk', 'neue-musik']).optional(),
    richtung: z.enum(['text-zu-musik', 'musik-zu-text']).optional(),
    kuenstler: z.string().optional(),
    werk: z.string().optional(),
    jahr: z.number().optional(),
    order: z.number().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const texte = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    createdDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    revisedDate: z.string().regex(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/).optional(),
    version: z.string().optional(),
    subtitle: z.string().optional(),
    description: z.string(),
    kategorie: z.enum([
      'mythen-maerchen-sagen',
      'gesellschaft-gegenwart',
      'musik-klang',
      'natur-wissenschaft',
      'geschichte',
      'lyrik-manifest',
      'forschung',
      'tiefenwoerter',
      'denken',
    ]),
    typ: z.string().default('Essay'),
    tags: z.array(z.string()).default([]),
    date: z.string().optional(),
    author: z.string().default('Thomas Peter Küper'),
    order: z.number().default(99),
    draft: z.boolean().default(false),
    // unlisted: Seite ist über den Link erreichbar, erscheint aber nicht in der Rubrik, ist noindex und fehlt in der Sitemap
    unlisted: z.boolean().default(false),
  }),
});

// Termine der CAMALEO ArtLounge – eine Datei pro Abend, Vorlage: src/content/artlounge/_vorlage.md
const artlounge = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    datum: z.coerce.date(),
    uhrzeit: z.string().optional(),
    art: z.enum(['Konzert', 'Lesung', 'Ausstellung', 'Gespräch', 'Abend']),
    description: z.string(),
    mitwirkende: z.string().optional(),
    bild: image().optional(),
    bildAlt: z.string().optional(),
    anmeldung: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { romane, philosophie, sachbuecher, kontrakomologie, texte, artlounge };
