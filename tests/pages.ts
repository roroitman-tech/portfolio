import { readFileSync, existsSync } from 'node:fs';

/**
 * Todas las páginas del sitio, ES y EN: las del sitemap del build más las 404.
 * (El sitemap se genera desde content/, así que una página nueva entra sola en los tests.)
 */
export function allPages(): string[] {
  const file = 'dist/sitemap.xml';
  if (!existsSync(file)) throw new Error('Falta dist/sitemap.xml: corré `npm run build` primero.');
  const locs = [...readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  return [...locs, '/404', '/en/404'];
}
