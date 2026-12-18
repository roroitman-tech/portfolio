# Portfolio · Rocío Roitman

Sitio estático en [Astro](https://astro.build), bilingüe (español en `/`, inglés en `/en/`), accesible según WCAG 2.2 AA. Se publica en Vercel.

## Correrlo

Requiere Node 22.23 o más nuevo.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/
```

## Editar los textos

Todo el texto del sitio está en `content/`. No hace falta tocar código.

| Archivo | Qué tiene |
|---|---|
| `content/home.es.md` / `home.en.md` | Navegación, hero, resúmenes de la home, Cómo trabajo, Principios, Sobre mí, contacto y footer. Cada bloque `##` es una sección, **en orden**: no cambies el orden ni borres bloques. |
| `content/cases/*.es.md` / `*.en.md` | Los 4 casos. El frontmatter define slug, orden, título, resumen y ficha. Los encabezados `##` del cuerpo se convierten en las secciones de la página. |
| `content/ui.es.md` / `ui.en.md` | Textos de interfaz: botones, etiquetas, la conversación de la home, las anotaciones de las conversaciones de los casos y los textos de accesibilidad. |
| `content/assets/` | Diagramas SVG (uno por idioma) y capturas PNG. |
| `cv/` | `cv-es.pdf` y `cv-en.pdf`. Reemplazalos con el mismo nombre. |

Algunas reglas del formato:
- El título de un caso tiene la forma `Nombre: subtítulo` (o `¿Pregunta? Subtítulo`). La parte del subtítulo que va en azul se define en `ui.*.md` → `cases.<slug>.accentFrom`.
- La frase final de un caso va como cita (`> …`) y se muestra en la banda azul.
- Las marcas de las conversaciones (`circle`, `highlight`, `noteAfter`) tienen que coincidir con el texto del diálogo: si cambiás el diálogo, el build avisa qué marca dejó de coincidir. Un círculo abarca como máximo 4 palabras; si el fragmento aparece más de una vez, `in` indica en qué intervención va.
- El build valida el frontmatter con zod: si falta un campo, falla y dice cuál.

## Tests

```bash
npx playwright install chromium   # solo la primera vez
npm test
```

`npm test` compila el sitio y corre con Playwright:
- **axe** (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, `best-practice`) en todas las páginas ES y EN, a 1440 px y 375 px, con los paneles y el menú cerrados y abiertos;
- un **recorrido con teclado** de cada página (foco visible, orden, objetivos de 24×24 px, acordeón, menú mobile con Esc, y el sitio sin JavaScript).

Falla si hay cualquier violación. GitHub Actions lo corre en cada push (`.github/workflows/ci.yml`).

## Publicación

Vercel detecta Astro solo: build `npm run build`, salida `dist/`. El sitio está en https://rocioroitman.vercel.app. Esa dirección está en `astro.config.mjs` (`site`) y la usan el sitemap, los canonical y Open Graph; si cambia, se actualiza ahí o con la variable de entorno `SITE_URL`. `vercel.json` hace que las direcciones inexistentes bajo `/en/` muestren la página 404 en inglés.
