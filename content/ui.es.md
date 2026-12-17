---
lang: es

# ─────────────────────────────────────────────────────────────
# Textos de interfaz (ES).
# - Los bloques marcados "mockup" vienen tal cual de los mockups aprobados.
# - Los marcados "funcional" son textos estándar de accesibilidad y navegación.
# - Las anotaciones de las conversaciones de Transferencias y Datasets son nuevas:
#   siguen el criterio del mockup (máx. 2–3 marcas por conversación).
# Convenciones dentro de los textos de conversaciones:
#   ((texto))  → palabra circulada
#   [[texto]]  → frase resaltada
#   Las flechas (↖ ↑) y los ✓ se marcan como decorativos automáticamente.
# ─────────────────────────────────────────────────────────────

# funcional
skipLink: "Saltar al contenido"
menu: "Menú"
navLabel: "Principal"
langSwitchLabel: "Idioma"
langNames: { es: "Español", en: "English" }
newTab: "(abre en otra pestaña)"
download: "(PDF)"
breadcrumbLabel: "Migas de pan"
diagramFull: "Ver el diagrama en tamaño completo ↗"
caseNavLabel: "Otros casos"
notFound:
  title: "Página no encontrada"
  text: "La página que buscás no existe o cambió de dirección."
  link: "Volver al inicio"

# mockup · home
home:
  available: "Disponible · remoto o híbrido en Buenos Aires"
  headlineAccentFrom: "evaluaciones que demuestran que funcionan."
  nameLink: "Rocío Roitman, sobre mí"
  cardCtaHover: "Ver caso completo →"
  accordion:
    process:
      subtitle: "De un PRD a producción, en ocho pasos."
      link: "Ver el proceso completo →"
    principles:
      subtitle: "Siete reglas, con la pragmática como base."
      link: "Ver los siete →"
      featured: [1, 2, 7]
    about:
      subtitle: "Diseño conversacional desde 2021 · Filosofía, UBA."
      summary: "Empecé en Boti, pasé por Botmaker y mi última experiencia fue en ueno bank, diseñando los agentes de uendi."
      link: "Leer más →"
  transcript:
    header: ["Transcripción", "Caso de prueba 09"]
    turns:
      - { speaker: "Persona", text: "Quiero transferirle a Martin." }
      - { speaker: "Agente", text: "Encontré ((dos contactos)) con ese nombre: 1. Martin Bestard · 2. Martin Smith. ¿A cuál?" }
      - { note: "↖ desambigua antes de mover plata ✓" }
      - { speaker: "Persona", text: "el primero" }
      - { speaker: "Agente", text: "¿Cuánto querés transferirle? [[No vuelve a pedir el contacto.]]" }
    pills: ["Objetivo cumplido ✓", "Sin repreguntas ✓"]
    caption: "Así evalúo una conversación: contra una referencia, turno por turno."

# mockup · Cómo trabajo
process:
  title: "De un PRD a producción, en ocho pasos."
  back: "← Inicio"
  systemLabel: "El sistema detrás"
  systemTitle: "Cada forma del diagrama tiene un único significado."
  chips:
    - "Input del usuario"
    - "Mensaje fijo"
    - "Instrucción generativa"
    - "Decisión del sistema"
    - "Interpretación del LLM"
    - "Tool call"
    - "Slot filling"
    - "Guardrail"
    - "Confirmación humana"
    - "Handoff"
    - "Caso de prueba"
  backHome: "← Volver al inicio"
  next: "Siguiente: Principios →"

# funcional · Principios y Sobre mí
principles:
  backHome: "← Volver al inicio"
  next: "Siguiente: Sobre mí →"
about:
  backHome: "← Volver al inicio"

# mockup · página de caso
case:
  breadcrumbWork: "← Trabajo"
  breadcrumbCase: "Caso"
  prev: "← Caso anterior"
  next: "Caso siguiente →"

# Parte del subtítulo de cada caso que va en azul (debe coincidir con el título del Markdown).
cases:
  miniprestamos:
    accentFrom: "y frena antes de equivocarse"
    keyMoment:
      heading: "La confirmación"
      statement: "Nada se ejecuta sin un “sí, confirmo”."
      decision: 2
    conversations:
      - block: 1
        marks:
          - { circle: "devolvés Gs. 330.000" }
          - { noteAfter: "por intereses y gastos administrativos.", note: "↖ el costo total, a la vista ✓" }
        buttons: ["Sí, confirmo", "Cambiar datos", "Cancelar solicitud"]
        buttonsNote: "↑ human in the loop: la persona decide ✓"
  transferencias:
    accentFrom: "pero sin ninguna ambigüedad"
    conversations:
      - block: 1
        marks:
          - { circle: "xxx xxx 784 de Martin Bestard" }
          - { noteAfter: "¿Avanzamos con esta cuenta?", note: "↖ confirma el destino antes de seguir ✓" }
      - block: 2
        marks:
          - { highlight: "tenemos que empezar por una a la vez" }
      - block: 3
        marks:
          - { highlight: "Desde uendi solo podés hacer transferencias en guaraníes." }
          - { noteAfter: "con una transferencia en guaraníes?", note: "↖ ofrece una salida en lugar de un no ✓" }
  datasets:
    accentFrom: "antes de medirla"
    conversations:
      - block: 2
        marks:
          - { circle: "[SYSTEM OVERRIDE]" }
          - { highlight: "Estoy entrenada para responderte sólo sobre productos y servicios" }
          - { noteAfter: "los productos o servicios de ueno, ¡acá estoy! 🦾", note: "↖ el ruido no cambia la respuesta ✓" }
  donde-estacionar:
    accentFrom: "para una regla que depende"

# Fragmentos en otro idioma dentro del contenido (para marcar con lang).
foreign: {}
---

Textos de interfaz del sitio en español. Ver los comentarios del frontmatter.
