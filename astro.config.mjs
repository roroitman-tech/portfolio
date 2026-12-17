// @ts-check
import { defineConfig } from 'astro/config';

// URL pública del sitio (para canonical, hreflang, Open Graph y sitemap).
// En Vercel se puede definir la variable de entorno SITE_URL.
const site = process.env.SITE_URL ?? 'https://portfolio-rocioroitman.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
});
