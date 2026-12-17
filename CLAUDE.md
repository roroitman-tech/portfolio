# Portfolio de Rocío Roitman — reglas permanentes

Sitio estático en Astro, bilingüe (ES en la raíz, EN en `/en/`), publicado en Vercel.

## Contenido: solo desde `content/`
- Todo el texto visible sale de `content/`: `home.{es,en}.md`, `cases/*.{es,en}.md` y `ui.{es,en}.md` (textos de interfaz, de los mockups y funcionales).
- No inventar, completar, reescribir ni "mejorar" el copy. Si un mockup y el Markdown no coinciden, gana el Markdown.
- Si el diseño necesita un texto que no existe, se agrega en `content/ui.{es,en}.md` y se avisa a Ro; nunca se escribe en un componente.
- Se ignora el campo `cover` del frontmatter.
- Los diagramas van como `<img>` del SVG del idioma de la página, con el alt del Markdown. Los PNG pasan por `astro:assets`.
- Las conversaciones anotadas usan solo diálogos del Markdown del caso; las marcas (círculos, resaltados, notas) se configuran en `ui.*.md`, máximo 2–3 por conversación.

## Diseño: tokens de `design/DESIGN.md`
- Colores, tipografía y medidas salen de los tokens de `src/styles/tokens.css` (copia de DESIGN.md). No agregar colores sueltos.
- Inter Tight servida con `@fontsource`, nunca desde servicios externos de fuentes. CSS propio, sin Tailwind ni frameworks de UI.
- JavaScript mínimo, en `<script>` de Astro y con mejora progresiva: sin JS, todo el contenido es accesible y los paneles se ven abiertos.
- Acordeón de la home: con JS, las 4 filas empiezan cerradas (también 01 "Trabajo seleccionado"). El botón "Ver mi trabajo", los links a `#trabajo` y entrar con `#trabajo` en la URL abren la fila 01 (`aria-expanded="true"`) y bajan hasta ella.

## Accesibilidad: WCAG 2.2 AA, obligatorio
- `<header>`, `<nav>`, `<main>` y `<footer>` en cada página; link "Saltar al contenido" como primer elemento enfocable.
- Un solo H1 por página y jerarquía de encabezados sin saltos. `lang` correcto en `<html>` y en fragmentos en otro idioma.
- Lo que pasa en `:hover` pasa también en `:focus-visible`. Foco siempre visible: 2px `--accent`, o `--accent-on-dark` sobre fondo oscuro. Nunca `--accent` como texto sobre fondo oscuro.
- Contraste mínimo 4,5:1 en texto y 3:1 en componentes. Objetivos táctiles de al menos 24×24 px.
- Animaciones desactivadas con `prefers-reduced-motion`. Decorativos con `alt=""` o `aria-hidden`.
- Links externos avisan que abren en otra pestaña. El menú mobile se cierra con Esc y devuelve el foco al botón.
- **Selector ES/EN siempre visible**, en todas las páginas y en todos los tamaños: en mobile va en la barra superior, entre el nombre y el botón "Menú" (nunca dentro del menú desplegable). Tiene que entrar sin desbordar a 320 px, con cada opción de al menos 24×24 px. El activo se marca con `aria-current` y no solo con color.
- En las anotaciones de las conversaciones, el ✓ nunca queda solo en una línea (espacio de no separación antes).

## Tests obligatorios
- `npm test` corre axe (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, `best-practice`) en todas las páginas ES y EN a 1440 y 375 px, más el recorrido con teclado. Tiene que pasar antes de cada push; el CI lo corre en cada push.
- Al cambiar la interfaz, comparar screenshots a 1440 px contra `design/screens/`.
- Lighthouse mobile ≥ 95 en las cuatro categorías (Accessibility: 100).
