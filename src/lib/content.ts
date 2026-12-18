/**
 * Lectura y parseo de los textos de `content/`.
 * Ningún texto del sitio se escribe en el código: todo sale de los Markdown.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { marked, type Token, type Tokens } from 'marked';
import type { Lang } from './i18n';

export type Ui = CollectionEntry<'ui'>['data'];

/* ───────────────────────── Markdown helpers ───────────────────────── */

marked.use({ gfm: true });

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Marca con `lang` los fragmentos en otro idioma declarados en ui.*.md. */
export function markForeign(html: string, ui: Ui): string {
  let out = html;
  for (const [lang, phrases] of Object.entries(ui.foreign ?? {})) {
    for (const phrase of phrases) {
      out = out.replace(new RegExp(escapeRe(phrase), 'g'), `<span lang="${lang}">${phrase}</span>`);
    }
  }
  return out;
}

export const inline = (md: string, ui: Ui) => markForeign(marked.parseInline(md) as string, ui);

export function blocks(tokens: Token[], ui: Ui): string {
  const list = Object.assign([...tokens], { links: {} }) as unknown as Parameters<typeof marked.parser>[0];
  return markForeign(marked.parser(list), ui);
}

const stripBold = (s: string) => s.replace(/^\*\*(.+?)\*\*$/, '$1').trim();
const boldOf = (s: string) => s.match(/\*\*(.+?)\*\*/)?.[1]?.trim() ?? '';
const cleanTokens = (tokens: Token[]) => tokens.filter((t) => t.type !== 'space' && t.type !== 'html');

interface Section {
  heading: string;
  tokens: Token[];
}

/** Divide un documento por sus encabezados `##`. */
function sectionsOf(body: string): Section[] {
  const out: Section[] = [];
  let current: Section | null = null;
  for (const t of marked.lexer(body)) {
    if (t.type === 'heading' && (t as Tokens.Heading).depth === 2) {
      current = { heading: (t as Tokens.Heading).text, tokens: [] };
      out.push(current);
    } else if (current) {
      current.tokens.push(t);
    }
  }
  return out.map((s) => ({ ...s, tokens: cleanTokens(s.tokens) }));
}

/* ───────────────────────── UI ───────────────────────── */

export async function getUi(lang: Lang): Promise<Ui> {
  const entry = await getEntry('ui', `ui.${lang}`);
  if (!entry) throw new Error(`Falta content/ui.${lang}.md`);
  return entry.data;
}

/* ───────────────────────── Home ───────────────────────── */

export interface HomeCard {
  title: string;
  meta: string;
  line: string;
  tags: string;
}

export interface Home {
  nav: { work: string; process: string; principles: string; about: string; contact: string };
  hero: { name: string; role: string; headline: string; sub: string; primary: string; secondary: string };
  work: { heading: string; intro: string; cards: HomeCard[]; cta: string };
  process: { heading: string; intro: string; steps: { title: string; text: string }[]; outro: string };
  principles: { heading: string; intro: string; items: { title: string; text: string }[]; note: string };
  about: { heading: string; paragraphs: string[]; toolsLabel: string; tools: string[] };
  writing: { heading: string; lines: string[] };
  contact: { heading: string; title: string; text: string; mail: string; linkedin: string; mailLabel: string; linkedinLabel: string; cvLabel: string; cvEs: string; cvEn: string };
  footer: string;
}

const paragraphs = (tokens: Token[]) =>
  tokens.filter((t): t is Tokens.Paragraph => t.type === 'paragraph').map((t) => t.text);
const listItems = (tokens: Token[]) =>
  tokens.filter((t): t is Tokens.List => t.type === 'list').flatMap((l) => l.items.map((i) => i.text));

export async function getHome(lang: Lang): Promise<Home> {
  const entry = await getEntry('pages', `home.${lang}`);
  if (!entry?.body) throw new Error(`Falta content/home.${lang}.md`);
  const s = sectionsOf(entry.body);
  if (s.length < 9) throw new Error(`home.${lang}.md debe tener 9 bloques ##`);
  const [navS, heroS, workS, processS, principlesS, aboutS, writingS, contactS, footerS] = s;

  // Navegación
  const navItems = listItems(navS.tokens);
  const nav = {
    work: navItems[0],
    process: navItems[1],
    principles: navItems[2],
    about: navItems[3],
    contact: navItems[4],
  };

  // Hero
  const heroParas = paragraphs(heroS.tokens);
  const [nameLine, roleLine] = heroParas[0].split('\n');
  const headline = (heroS.tokens.find((t) => t.type === 'heading') as Tokens.Heading).text;
  const buttons = listItems(heroS.tokens).map(boldOf);
  const hero = {
    name: stripBold(nameLine),
    role: roleLine.trim(),
    headline,
    sub: heroParas[1],
    primary: buttons[0],
    secondary: buttons[1],
  };

  // Trabajo seleccionado
  const workParas = paragraphs(workS.tokens);
  const cards = listItems(workS.tokens).map((text) => {
    const [head, line, tags] = text.split('\n').map((l) => l.trim());
    const parts = stripBold(head).split(' · ');
    return {
      title: parts[0],
      meta: parts.slice(1).join(' · '),
      line,
      tags: tags.replace(/^\*(.+)\*$/, '$1'),
    };
  });

  // Cómo trabajo
  const processParas = paragraphs(processS.tokens);
  const steps = listItems(processS.tokens).map((text) => {
    const m = text.match(/^\*\*(.+?)\*\*\s*([\s\S]*)$/);
    if (!m) throw new Error(`Paso sin título en negrita: ${text}`);
    return { title: m[1].replace(/\.$/, ''), text: m[2].trim() };
  });

  // Principios
  const principlesParas = paragraphs(principlesS.tokens);
  const items = listItems(principlesS.tokens).map((text) => {
    const [head, ...rest] = text.split('\n');
    return { title: stripBold(head.trim()), text: rest.join(' ').trim() };
  });

  // Sobre mí
  const aboutParas = paragraphs(aboutS.tokens);
  const toolsPara = aboutParas.at(-1)!;
  const toolsMatch = toolsPara.match(/^\*\*(.+?):\*\*\s*(.+)$/);
  if (!toolsMatch) throw new Error('Falta la línea de herramientas en Sobre mí');

  // Contacto
  const contactTitle = (contactS.tokens.find((t) => t.type === 'heading') as Tokens.Heading).text;
  const contactItems = listItems(contactS.tokens).map((t) => {
    const m = t.match(/^\*\*(.+?):\*\*\s*(.+)$/);
    if (!m) throw new Error(`Contacto mal formado: ${t}`);
    return { label: m[1], value: m[2].trim() };
  });
  const [cvEs, cvEn] = contactItems[2].value.split(' · ');

  return {
    nav,
    hero,
    work: { heading: workS.heading, intro: workParas[0], cards, cta: boldOf(workParas.at(-1)!) },
    process: { heading: processS.heading, intro: processParas[0], steps, outro: processParas[1] },
    principles: {
      heading: principlesS.heading,
      intro: principlesParas[0],
      items,
      note: principlesParas.at(-1)!.replace(/^\*(.+)\*$/, '$1'),
    },
    about: {
      heading: aboutS.heading,
      paragraphs: aboutParas.slice(0, -1),
      toolsLabel: toolsMatch[1],
      tools: toolsMatch[2].split(' · ').map((t) => t.trim()),
    },
    writing: { heading: writingS.heading, lines: paragraphs(writingS.tokens)[0].split('\n').map((l) => l.trim()) },
    contact: {
      heading: contactS.heading,
      title: contactTitle,
      text: paragraphs(contactS.tokens)[0],
      mailLabel: contactItems[0].label,
      mail: contactItems[0].value,
      linkedinLabel: contactItems[1].label,
      linkedin: contactItems[1].value,
      cvLabel: contactItems[2].label,
      cvEs,
      cvEn,
    },
    footer: paragraphs(footerS.tokens)[0],
  };
}

/* ───────────────────────── Casos ───────────────────────── */

export type SectionKind =
  | 'tldr'
  | 'how'
  | 'decisions'
  | 'steps'
  | 'evaluation'
  | 'learned'
  | 'generic';

const KINDS: Record<string, SectionKind> = {
  'tl;dr': 'tldr',
  'cómo funciona': 'how',
  'how it works': 'how',
  'decisiones clave': 'decisions',
  'key decisions': 'decisions',
  'cómo lo hice': 'steps',
  'how i did it': 'steps',
  evaluación: 'evaluation',
  evaluation: 'evaluation',
  'qué aprendí': 'learned',
  'lo que aprendí': 'learned',
  'what i learned': 'learned',
};

export interface CaseSection {
  heading: string;
  kind: SectionKind;
  tokens: Token[];
}

export interface Case {
  /** Nombre de archivo compartido por ES y EN, p. ej. `mini-loans`. */
  key: string;
  lang: Lang;
  data: CollectionEntry<'cases'>['data'];
  /** Título dividido: H1 + subtítulo (con la parte en azul). */
  h1: string;
  sub: { plain: string; accent: string };
  tldr: Token[];
  meta: { label: string; value: string }[];
  sections: CaseSection[];
  quote?: string;
  decisions: { title: string; tokens: Token[] }[];
  /** Pasos numerados (p. ej. "Cómo lo hice" en Datasets): HTML en línea de cada ítem. */
  steps: string[];
}

const upperFirst = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);

function splitTitle(title: string, accentFrom: string, file: string) {
  const m = title.match(/^(.+?)(?::\s+|(\?)\s+)(.+)$/);
  if (!m) throw new Error(`${file}: el título debe tener la forma "Nombre: subtítulo" o "¿Pregunta? Subtítulo"`);
  const h1 = m[1] + (m[2] ?? '');
  const sub = upperFirst(m[3]);
  const i = sub.toLocaleLowerCase().indexOf(accentFrom.toLocaleLowerCase());
  if (i < 0) throw new Error(`${file}: accentFrom "${accentFrom}" no aparece en el subtítulo "${sub}"`);
  return { h1, sub: { plain: sub.slice(0, i), accent: sub.slice(i) } };
}

export async function getCases(lang: Lang): Promise<Case[]> {
  const ui = await getUi(lang);
  const entries = (await getCollection('cases')).filter((e) => e.data.lang === lang);
  const cases = entries.map((e) => {
    const key = e.id.replace(/\.(es|en)$/, '');
    const file = `content/cases/${e.id}.md`;
    const cfg = ui.cases[e.data.slug];
    if (!cfg) throw new Error(`Falta cases.${e.data.slug} en content/ui.${lang}.md`);
    const { h1, sub } = splitTitle(e.data.title, cfg.accentFrom, file);

    const raw = sectionsOf(e.body ?? '');
    // Numerar los bloques de código en orden de aparición (1, 2, 3…).
    let codeIndex = 0;
    for (const s of raw) for (const t of s.tokens) if (t.type === 'code') (t as Tokens.Code & { index?: number }).index = ++codeIndex;

    const sections: CaseSection[] = raw.map((s) => ({
      heading: s.heading,
      kind: KINDS[s.heading.toLocaleLowerCase()] ?? 'generic',
      tokens: s.tokens,
    }));

    // TL;DR: solo el texto. La ficha sale del frontmatter, con las etiquetas de ui.*.md.
    const tldr = sections.find((s) => s.kind === 'tldr')?.tokens ?? [];
    const metaKeys = ['role', 'team', 'timeline', 'channel', 'stack'] as const;
    const meta = metaKeys
      .filter((k) => e.data[k])
      .map((k) => ({ label: ui.case.meta[k], value: String(e.data[k]) }));

    // Pasos numerados: la lista ordenada de la sección "Cómo lo hice".
    const stepsSection = sections.find((s) => s.kind === 'steps');
    const stepsList = stepsSection?.tokens.find((t): t is Tokens.List => t.type === 'list' && (t as Tokens.List).ordered);
    const steps = (stepsList?.items ?? []).map((it) => inline(it.text, ui));
    if (stepsSection && !steps.length) throw new Error(`${file}: "${stepsSection.heading}" tiene que ser una lista numerada`);

    // Frase final (blockquote) → banda azul.
    let quote: string | undefined;
    const last = sections.at(-1);
    const lastToken = last?.tokens.at(-1);
    if (last && lastToken?.type === 'blockquote') {
      quote = (lastToken as Tokens.Blockquote).text.trim();
      last.tokens = last.tokens.slice(0, -1);
    }

    // Decisiones clave → ítems por ###.
    const decisions: Case['decisions'] = [];
    const decisionsSection = sections.find((s) => s.kind === 'decisions');
    for (const t of decisionsSection?.tokens ?? []) {
      if (t.type === 'heading' && (t as Tokens.Heading).depth === 3) {
        decisions.push({ title: (t as Tokens.Heading).text.replace(/^\d+\.\s*/, ''), tokens: [] });
      } else if (decisions.length) {
        decisions.at(-1)!.tokens.push(t);
      }
    }

    return {
      key,
      lang,
      data: e.data,
      h1,
      sub,
      tldr,
      meta,
      sections: sections.filter((s) => s.kind !== 'tldr'),
      quote,
      decisions,
      steps,
    } satisfies Case;
  });
  return cases.sort((a, b) => a.data.order - b.data.order);
}

/** Slug del mismo caso en el otro idioma. */
export async function caseSlugIn(key: string, lang: Lang): Promise<string> {
  const c = (await getCases(lang)).find((x) => x.key === key);
  if (!c) throw new Error(`No existe ${key}.${lang}.md`);
  return c.data.slug;
}
