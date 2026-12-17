/**
 * Convierte los tokens de una sección de caso en bloques renderizables:
 * HTML común, figuras (imagen + pie), bloques de código y listas de tarjetas o pills.
 */
import type { Token, Tokens } from 'marked';
import { blocks as renderBlocks, inline, type Ui } from './content';

export type Block =
  | { kind: 'html'; html: string; tag: string }
  | { kind: 'figure'; src: string; alt: string; caption?: string }
  | { kind: 'code'; index: number; code: string; caption?: string }
  | { kind: 'terms'; intro?: string; items: { term: string; html: string }[] };

type CodeToken = Tokens.Code & { index: number };

const isStrongOnly = (t: Token): t is Tokens.Paragraph =>
  t.type === 'paragraph' &&
  (t as Tokens.Paragraph).tokens.length === 1 &&
  (t as Tokens.Paragraph).tokens[0].type === 'strong';

const isEmOnly = (t: Token): t is Tokens.Paragraph =>
  t.type === 'paragraph' && /^\*[^*][\s\S]*\*$/.test((t as Tokens.Paragraph).raw.trim());

/** Ítems "**Término:** texto". */
const termOf = (item: Tokens.ListItem) => item.text.match(/^\*\*(.+?):\*\*\s*([\s\S]*)$/);

export function toBlocks(tokens: Token[], ui: Ui, opts: { terms?: boolean } = {}): Block[] {
  const out: Block[] = [];
  const lastFigure = () => {
    const b = out.at(-1);
    return b?.kind === 'figure' && !b.caption ? b : undefined;
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const next = tokens[i + 1];

    // Párrafo con imágenes (posiblemente con el pie de la figura anterior pegado).
    if (t.type === 'paragraph' && (t as Tokens.Paragraph).tokens.some((c) => c.type === 'image')) {
      for (const c of (t as Tokens.Paragraph).tokens) {
        if (c.type === 'image') {
          const img = c as Tokens.Image;
          out.push({ kind: 'figure', src: img.href, alt: img.text });
        } else if (c.type === 'em' && lastFigure()) {
          lastFigure()!.caption = inline((c as Tokens.Em).text, ui);
        }
      }
      continue;
    }

    // Pie de figura en cursiva justo después de una imagen.
    if (isEmOnly(t) && lastFigure()) {
      lastFigure()!.caption = inline((t as Tokens.Paragraph).text.replace(/^\*|\*$/g, ''), ui);
      continue;
    }

    // Párrafo en negrita terminado en ":" seguido de un bloque de código → su pie.
    if (isStrongOnly(t) && next?.type === 'code' && /:\s*$/.test((t as Tokens.Paragraph).text.replace(/\*\*/g, ''))) {
      const code = next as CodeToken;
      out.push({
        kind: 'code',
        index: code.index,
        code: code.text,
        caption: inline(((t as Tokens.Paragraph).tokens[0] as Tokens.Strong).text.replace(/:\s*$/, ''), ui),
      });
      i++;
      continue;
    }

    if (t.type === 'code') {
      const code = t as CodeToken;
      out.push({ kind: 'code', index: code.index, code: code.text });
      continue;
    }

    // Listas "**Término:** texto" → tarjetas o pills (según la sección).
    if (opts.terms && t.type === 'list') {
      const items = (t as Tokens.List).items.map(termOf);
      if (items.every(Boolean)) {
        const prev = out.at(-1);
        let intro: string | undefined;
        if (prev?.kind === 'html' && prev.tag === 'p-strong') {
          out.pop();
          intro = prev.html;
        }
        out.push({
          kind: 'terms',
          intro,
          items: items.map((m) => ({ term: m![1], html: inline(m![2].trim(), ui) })),
        });
        continue;
      }
    }

    out.push({ kind: 'html', html: renderBlocks([t], ui), tag: isStrongOnly(t) ? 'p-strong' : t.type });
  }
  return out;
}
