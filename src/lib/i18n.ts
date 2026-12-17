export type Lang = 'es' | 'en';
export const LANGS: Lang[] = ['es', 'en'];
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export type PageKey = 'home' | 'process' | 'principles' | 'about' | '404';

const PATHS: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  process: { es: '/como-trabajo', en: '/en/how-i-work' },
  principles: { es: '/principios', en: '/en/principles' },
  about: { es: '/sobre-mi', en: '/en/about' },
  '404': { es: '/404', en: '/en/404' },
};

export const pagePath = (key: PageKey, lang: Lang) => PATHS[key][lang];

export const casePath = (lang: Lang, slug: string) =>
  lang === 'es' ? `/trabajo/${slug}` : `/en/work/${slug}`;

/** Ancla de la sección "Trabajo" en la home. */
export const workAnchor = (lang: Lang) => `${pagePath('home', lang)}#trabajo`;

export const ogLocale = (lang: Lang) => (lang === 'es' ? 'es_AR' : 'en_US');
