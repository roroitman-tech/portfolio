# Sistema visual del portfolio

Referencias visuales:
- `screens/home.png`, `screens/como-trabajo.png` y `screens/caso.png` son capturas a 1440 px de ancho. Las capturas se generaron sin la tipografía web, así que se ven con una fuente de reemplazo. La fuente real es **Inter Tight**.
- En `screens/caso.png`, el diagrama aparece vacío. En el sitio va el SVG `content/assets/mini-loans/architecture-simple.{lang}.svg`.
- `reference/*.reference.html` es el HTML de los mockups, hecho con un motor de plantillas (`{{…}}`, `<sc-for>`, `<sc-if>`, `<x-dc>`). Usalo solo para leer medidas, colores y estructura. No copies su sintaxis: ese HTML no corre fuera de la herramienta de diseño.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#F3F2EE` | Fondo general (crema) |
| `--ink` | `#111111` | Texto principal, líneas, botón primario, secciones oscuras |
| `--muted` | `#5E5D59` | Texto secundario sobre fondo crema (5,88:1) |
| `--accent` | `#2741E8` | Acento: links, círculos, números, banda de cita (6,23:1 sobre crema) |
| `--accent-on-dark` | `#8EA0FF` | Acento sobre `--ink`. **Nunca** usar `--accent` como texto sobre fondo oscuro, porque da 2,7:1 |
| `--muted-on-dark` | `#C9C8C3` | Texto secundario sobre fondo oscuro |
| `--highlight` | `#DCE2FF` | Resaltado de texto en la conversación anotada |
| `--surface` | `#FFFFFF` | Tarjetas, cajas de transcripción |
| `--ok` | `#1E8E4F` | Punto de "Disponible" |

**Tipografía:** Inter Tight (400, 500, 600, 700, 800), servida desde el propio sitio con `@fontsource` o archivos locales, no desde servicios externos de fuentes.
- Nombre y títulos display: 800, tracking -0.04em, line-height 0.9–1. Los tamaños a 1440 px son 128–144 px (H1 de home y de caso), 96–104 px ("Hablemos.", H1 de Cómo trabajo) y 48 px (títulos del acordeón). Escalar con `clamp()` para mobile.
- Titulares: 700–800, de 28 a 40 px.
- Cuerpo: 15–17 px, line-height 1.45–1.55. Meta y etiquetas: 12–14 px.
- Ningún texto por debajo de 12 px.

**Formas:** sin esquinas redondeadas en tarjetas y cajas. Las pills usan `border-radius: 999px`. Las líneas divisorias son de 1.5px `--ink`. Margen lateral de 56 px en desktop y grilla de 12 columnas con gap de 24 px.

## Componentes

1. **Barra superior:** nombre (800, 20 px) · nav centrada (Trabajo, Cómo trabajo, Principios, Sobre mí; la página actual va en `--accent`) · selector ES/EN en pill (activo: fondo `--ink`, texto `--bg`) · botón "Contacto" negro. Tiene borde inferior de 1.5px. En la página Cómo trabajo, la barra se invierte (fondo oscuro).
2. **Hero de la home:** indicador "Disponible" con punto verde · nombre gigante · titular con la segunda mitad en `--accent` · botón primario negro y secundario con borde · a la derecha, la **conversación anotada**.
3. **Conversación anotada** (recurso firma del sitio): caja blanca tipo transcripción, con un encabezado en mayúsculas pequeñas ("TRANSCRIPCIÓN · CASO DE PRUEBA 09"). Usa estos recursos:
   - Palabras **circuladas** con un óvalo de 2 px en `--accent` (`border-radius: 50%`).
   - **Anotaciones** en `--accent` con flecha (↖) y ✓.
   - Frases **resaltadas** con fondo `--highlight`.
   - **Pills** de evaluación ("Objetivo cumplido ✓").
   - Un pie de figura en `--muted`.

   Se usa en la home y en "La confirmación" de los casos. Va en un `<figure>` con `<figcaption>`. Los ✓ y las flechas son decorativos (`aria-hidden`).
4. **Índice acordeón de la home:** 4 filas: 01 Trabajo seleccionado · 02 Cómo trabajo · 03 Principios · 04 Sobre mí. Cada fila tiene número (`--accent`, 800, 20 px), título (48 px), bajada (`--muted`, 17 px) e ícono +/−. Por defecto, solo la 01 está abierta.
   - Dentro de 01 van 4 tarjetas de casos.
   - Dentro de 02, 03 y 04 va un resumen y un link **"Ver completo →" circulado en azul** (óvalo de 2 px `--accent`, `border-radius: 50%`, padding 10px 22px) que lleva a la página completa.
5. **Tarjeta de caso:** fondo blanco, padding 20 px, min-height 180 px. Muestra "cliente · año" (`--muted`, 13 px), título (800, 22 px), una línea de bajada y la CTA "Leer el caso →".
   - Animación en `:hover` **y** `:focus-visible`: `translateY(-8px) scale(1.03)`, sombra `0 18px 32px rgba(17,17,17,.14)`, outline de 2px `--accent` y la CTA cambia a "Ver caso completo →" circulada en azul. Transición de .25s ease.
   - Con `prefers-reduced-motion: reduce`, no hay transform ni transición; se mantienen el outline y el cambio de CTA.
   - Toda la tarjeta es un único `<a>`.
6. **Página Cómo trabajo** (`screens/como-trabajo.png`): fondo `--ink`, texto `--bg`. Tiene un H1 display a la izquierda y la bajada a la derecha.
   - Grilla de 4×2 pasos. Cada paso lleva una línea superior, un número grande en `--accent-on-dark`, el título y el texto en `--muted-on-dark`.
   - Abajo, una caja crema "El sistema detrás", con chips de la librería de componentes en pill con borde.
   - Al pie: "← Volver al inicio" y "Siguiente: Principios →".
7. **Página de caso** (`screens/caso.png`), en este orden:
   - Migas ("← Trabajo / Caso 02").
   - H1 gigante y subtítulo con la segunda parte en `--accent`.
   - Ficha en 5 columnas (Rol · Equipo · Tiempo · Canal · Tecnología) como `<dl>`.
   - TL;DR grande.
   - "Cómo funciona", con 3 tarjetas (título en `--accent`) y el diagrama SVG con alt.
   - "La confirmación" o el momento clave, con la conversación anotada.
   - "Decisiones clave" en una sección **negra**, en grilla de 3 columnas con números en `--accent-on-dark`.
   - "Evaluación", con pills y un link, junto a "Qué aprendí", en dos columnas.
   - Una **banda azul** a ancho completo con la frase del caso en blanco, 800 y 56–64 px.
   - Navegación "← Caso anterior / Caso siguiente →".
8. **Contacto y footer:** "Hablemos." gigante, con mail, LinkedIn y los dos CV como links subrayados. El footer es una línea simple.

## Responsive (no está en los mockups: definirlo con este criterio)
- Por debajo de 900 px, las grillas de 4 y 5 columnas pasan a 2, y por debajo de 600 px a 1.
- Por debajo de 900 px, la conversación anotada va debajo del hero.
- La nav se colapsa en un botón "Menú" accesible (con `aria-expanded`; Esc lo cierra y devuelve el foco).
- El margen lateral baja a 20 px.
- Los títulos display escalan con `clamp()` para que "Minipréstamos" nunca desborde a 320 px de ancho.
