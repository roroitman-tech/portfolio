/**
 * Archivos de `content/assets/` y `cv/`.
 * Los PNG pasan por astro:assets (optimizados). Los SVG se sirven tal cual, como <img>.
 */
import type { ImageMetadata } from 'astro';
import cvEs from '../../cv/cv-es.pdf?url';
import cvEn from '../../cv/cv-en.pdf?url';

export const cvUrl = { es: cvEs, en: cvEn };

const rasters = import.meta.glob<ImageMetadata>('/content/assets/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});
const svgUrls = import.meta.glob<string>('/content/assets/**/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});
const svgRaw = import.meta.glob<string>('/content/assets/**/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export type CaseImage =
  | { kind: 'raster'; meta: ImageMetadata }
  | { kind: 'svg'; src: string; width: number; height: number };

/** Resuelve una ruta del Markdown (`/assets/...`) a su archivo en `content/assets/`. */
export function resolveImage(mdPath: string): CaseImage {
  const key = `/content${mdPath}`;
  if (rasters[key]) return { kind: 'raster', meta: rasters[key] };
  if (svgUrls[key]) {
    const raw = svgRaw[key].match(/<svg[^>]*>/)?.[0] ?? '';
    const vb = raw.match(/viewBox="[\d.\s-]*?\s([\d.]+)\s+([\d.]+)"/);
    const width = Number(raw.match(/\swidth="([\d.]+)"/)?.[1] ?? vb?.[1] ?? 1200);
    const height = Number(raw.match(/\sheight="([\d.]+)"/)?.[1] ?? vb?.[2] ?? 800);
    return { kind: 'svg', src: svgUrls[key], width, height };
  }
  throw new Error(`No existe la imagen ${key}`);
}
