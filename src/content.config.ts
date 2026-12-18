import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['es', 'en']);

/** id = nombre de archivo sin extensión, p. ej. `mini-loans.es`. */
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

/** Los 4 casos. `cover` se acepta pero no se usa (las tarjetas no llevan imagen). */
const cases = defineCollection({
  loader: glob({ pattern: '*.{es,en}.md', base: './content/cases', generateId }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    lang,
    order: z.number().int().positive(),
    title: z.string().min(1),
    summary: z.string().min(1),
    client: z.string().min(1),
    year: z.number().int(),
    role: z.string().min(1),
    team: z.string().min(1),
    timeline: z.string().optional(),
    channel: z.string().min(1),
    stack: z.string().min(1),
    cover: z.string().optional(),
  }),
});

/** Textos de la home (bloques `##` en orden). */
const pages = defineCollection({
  loader: glob({ pattern: 'home.{es,en}.md', base: './content', generateId }),
  schema: z.object({ lang, page: z.literal('home') }),
});

const conversationMark = z.union([
  z.object({ circle: z.string(), in: z.string().optional() }),
  z.object({ highlight: z.string(), in: z.string().optional() }),
  z.object({ noteAfter: z.string(), note: z.string() }),
]);

/** Textos de interfaz (mockups y textos funcionales). */
const ui = defineCollection({
  loader: glob({ pattern: 'ui.{es,en}.md', base: './content', generateId }),
  schema: z.object({
    lang,
    skipLink: z.string(),
    menu: z.string(),
    navLabel: z.string(),
    langSwitchLabel: z.string(),
    langNames: z.object({ es: z.string(), en: z.string() }),
    newTab: z.string(),
    download: z.string(),
    breadcrumbLabel: z.string(),
    caseNavLabel: z.string(),
    diagramFull: z.string(),
    summaryFull: z.string(),
    notFound: z.object({ title: z.string(), text: z.string(), link: z.string() }),
    home: z.object({
      available: z.string(),
      headlineAccentFrom: z.string(),
      nameLink: z.string(),
      cardCtaHover: z.string(),
      accordion: z.object({
        process: z.object({ subtitle: z.string(), link: z.string() }),
        principles: z.object({
          subtitle: z.string(),
          link: z.string(),
          featured: z.array(z.number().int().positive()),
        }),
        about: z.object({ subtitle: z.string(), summary: z.string(), link: z.string() }),
      }),
      transcript: z.object({
        header: z.tuple([z.string(), z.string()]),
        turns: z.array(
          z.union([z.object({ speaker: z.string(), text: z.string() }), z.object({ note: z.string() })]),
        ),
        pills: z.array(z.string()),
        caption: z.string(),
      }),
    }),
    process: z.object({
      title: z.string(),
      back: z.string(),
      systemLabel: z.string(),
      systemTitle: z.string(),
      chips: z.array(z.string()),
      backHome: z.string(),
      next: z.string(),
    }),
    principles: z.object({ backHome: z.string(), next: z.string() }),
    about: z.object({ backHome: z.string() }),
    case: z.object({
      breadcrumbWork: z.string(),
      breadcrumbCase: z.string(),
      prev: z.string(),
      next: z.string(),
      meta: z.object({
        role: z.string(),
        team: z.string(),
        timeline: z.string(),
        channel: z.string(),
        stack: z.string(),
      }),
    }),
    cases: z.record(
      z.string(),
      z.object({
        accentFrom: z.string(),
        conversations: z
          .array(
            z.object({
              block: z.number().int().positive(),
              marks: z.array(conversationMark),
              buttons: z.array(z.string()).optional(),
              buttonsNote: z.string().optional(),
            }),
          )
          .optional(),
      }),
    ),
    foreign: z.record(z.string(), z.array(z.string())).default({}),
  }),
});

export const collections = { cases, pages, ui };
