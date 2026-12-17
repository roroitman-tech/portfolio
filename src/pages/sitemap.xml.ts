import type { APIRoute } from 'astro';
import { getCases } from '../lib/content';
import { casePath, pagePath, type Lang, type PageKey } from '../lib/i18n';

/** sitemap.xml con alternativas hreflang ES/EN para cada página. */
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const pairs: Record<Lang, string>[] = (['home', 'process', 'principles', 'about'] as PageKey[]).map((k) => ({
    es: pagePath(k, 'es'),
    en: pagePath(k, 'en'),
  }));
  const [es, en] = await Promise.all([getCases('es'), getCases('en')]);
  for (const c of es) {
    const other = en.find((x) => x.key === c.key)!;
    pairs.push({ es: casePath('es', c.data.slug), en: casePath('en', other.data.slug) });
  }
  const urls = pairs.flatMap((pair) =>
    (['es', 'en'] as Lang[]).map(
      (lang) => `  <url>
    <loc>${abs(pair[lang])}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${abs(pair.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(pair.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pair.es)}"/>
  </url>`,
    ),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
