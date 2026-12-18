/**
 * Conversación anotada: arma la transcripción a partir de un diálogo del Markdown
 * (o de ui.*.md en la home) y le aplica las marcas: círculos, resaltados y notas.
 * Las flechas y los ✓ se marcan como decorativos (aria-hidden).
 */

/** `in`: texto de la intervención donde va la marca, si el fragmento aparece en más de una. */
export type Mark = { circle: string; in?: string } | { highlight: string; in?: string } | { noteAfter: string; note: string };

export type Row =
  | { type: 'turn'; speaker?: string; html: string }
  | { type: 'note'; html: string }
  | { type: 'label'; text: string };

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const DECOR = /([↖↑↗←→✓])/g;

/** Envuelve flechas y ✓ en spans decorativos. Recibe HTML ya escapado. */
export const decorate = (html: string) =>
  html
    // El ✓ nunca queda solo en una línea: espacio de no separación antes.
    .replace(/\s+✓/g, '\u00a0✓')
    .replace(DECOR, '<span aria-hidden="true">$1</span>');

/** Convierte ((círculo)) y [[resaltado]] de ui.*.md en HTML. */
export function inlineMarks(text: string): string {
  return esc(text)
    .replace(/\(\((.+?)\)\)/g, '<span class="circled">$1</span>')
    .replace(/\[\[(.+?)\]\]/g, '<mark class="hl">$1</mark>');
}

const SPEAKER = /^(Persona|Person|Usuario|User|Agente|Agent|uendi):\s+(.*)$/;

function isLabel(line: string) {
  if (/^\s/.test(line) || SPEAKER.test(line)) return false;
  const head = line.split(' · ')[0];
  return head === head.toLocaleUpperCase() && /\p{Lu}/u.test(head);
}

/**
 * Parsea un bloque de código del Markdown.
 * - Con hablantes ("Persona:", "uendi:") → turnos; las líneas con sangría continúan el turno.
 * - Líneas en MAYÚSCULAS → etiqueta de escenario.
 * - Sin hablantes → un solo mensaje, línea por línea.
 */
export function parseDialog(code: string): { rows: { type: 'turn' | 'label'; speaker?: string; text: string }[]; isMessage: boolean } {
  const lines = code.split('\n');
  const isMessage = !lines.some((l) => SPEAKER.test(l));
  const rows: { type: 'turn' | 'label'; speaker?: string; text: string }[] = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    if (isMessage) {
      rows.push({ type: 'turn', text: line.trim() });
      continue;
    }
    const m = line.match(SPEAKER);
    if (m) rows.push({ type: 'turn', speaker: m[1], text: m[2].trim() });
    else if (isLabel(line)) rows.push({ type: 'label', text: line.trim() });
    else if (rows.length) rows[rows.length - 1].text += ' ' + line.trim();
  }
  return { rows, isMessage };
}

/** Aplica las marcas configuradas en ui.*.md. Falla el build si alguna no coincide con el texto. */
export function applyMarks(
  parsed: ReturnType<typeof parseDialog>,
  marks: Mark[],
  where: string,
): Row[] {
  const rows: Row[] = parsed.rows.map((r) =>
    r.type === 'label' ? { type: 'label', text: r.text } : { type: 'turn', speaker: r.speaker, html: esc(r.text) },
  );
  for (const mark of marks) {
    if ('circle' in mark || 'highlight' in mark) {
      const needle = esc('circle' in mark ? mark.circle : mark.highlight);
      // Un óvalo no se parte en dos líneas y abarca como máximo 4 palabras.
      if ('circle' in mark && mark.circle.trim().split(/\s+/).length > 4)
        throw new Error(`${where}: el círculo "${mark.circle}" tiene más de 4 palabras`);
      const within = mark.in ? esc(mark.in) : '';
      const row = rows.find((r) => r.type === 'turn' && r.html.includes(needle) && r.html.includes(within)) as
        | Extract<Row, { type: 'turn' }>
        | undefined;
      if (!row) throw new Error(`${where}: no encuentro "${needle}"${within ? ` en la intervención con "${within}"` : ''}`);
      row.html = row.html.replace(
        needle,
        'circle' in mark ? `<span class="circled">${needle}</span>` : `<mark class="hl">${needle}</mark>`,
      );
    } else {
      const needle = esc(mark.noteAfter);
      const i = rows.findIndex((r) => r.type === 'turn' && r.html.replace(/<[^>]+>/g, '').includes(needle));
      if (i < 0) throw new Error(`${where}: no encuentro "${needle}" para la nota`);
      rows.splice(i + 1, 0, { type: 'note', html: decorate(esc(mark.note)) });
    }
  }
  return rows;
}
