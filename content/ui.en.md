---
lang: en

# ─────────────────────────────────────────────────────────────
# Interface copy (EN). PENDING REVIEW: translated from ui.es.md.
# Same conventions as ui.es.md:
#   ((text)) → circled · [[text]] → highlighted · arrows and ✓ are decorative.
# ─────────────────────────────────────────────────────────────

# functional
skipLink: "Skip to content"
menu: "Menu"
navLabel: "Main"
langSwitchLabel: "Language"
langNames: { es: "Español", en: "English" }
newTab: "(opens in a new tab)"
download: "(PDF)"
breadcrumbLabel: "Breadcrumb"
diagramFull: "See the full-size diagram ↗"
caseNavLabel: "More case studies"
notFound:
  title: "Page not found"
  text: "The page you're looking for doesn't exist or has moved."
  link: "Back to home"

# mockup · home
home:
  available: "Available · remote or hybrid in Buenos Aires"
  headlineAccentFrom: "evaluations that prove they work."
  nameLink: "Rocío Roitman, about me"
  cardCtaHover: "See the full case →"
  accordion:
    process:
      subtitle: "From a PRD to production, in eight steps."
      link: "See the full process →"
    principles:
      subtitle: "Seven rules, built on pragmatics."
      link: "See all seven →"
      featured: [1, 2, 7]
    about:
      subtitle: "Conversation design since 2021 · Philosophy, UBA."
      summary: "I started at Boti, moved on to Botmaker, and most recently worked at ueno bank, designing the agents in uendi."
      link: "Read more →"
  transcript:
    header: ["Transcript", "Test case 09"]
    turns:
      - { speaker: "Person", text: "I want to send money to Martin." }
      - { speaker: "Agent", text: "I found ((two contacts)) with that name: 1. Martin Bestard · 2. Martin Smith. Which one?" }
      - { note: "↖ disambiguates before moving money ✓" }
      - { speaker: "Person", text: "the first one" }
      - { speaker: "Agent", text: "How much do you want to send? [[Doesn't ask for the contact again.]]" }
    pills: ["Goal met ✓", "No repeated questions ✓"]
    caption: "How I evaluate a conversation: against a reference, turn by turn."

# mockup · How I work
process:
  title: "From a PRD to production, in eight steps."
  back: "← Home"
  systemLabel: "The system behind it"
  systemTitle: "Every shape in the diagram has exactly one meaning."
  chips:
    - "User input"
    - "Fixed message"
    - "Generative instruction"
    - "System decision"
    - "LLM interpretation"
    - "Tool call"
    - "Slot filling"
    - "Guardrail"
    - "Human confirmation"
    - "Handoff"
    - "Test case"
  backHome: "← Back to home"
  next: "Next: Principles →"

principles:
  backHome: "← Back to home"
  next: "Next: About →"
about:
  backHome: "← Back to home"

# mockup · case page
case:
  breadcrumbWork: "← Work"
  breadcrumbCase: "Case"
  prev: "← Previous case"
  next: "Next case →"

cases:
  mini-loans:
    accentFrom: "and stops before it gets it wrong"
    keyMoment:
      heading: "The confirmation"
      statement: "Nothing runs without a “yes, confirm”."
      decision: 2
    conversations:
      - block: 1
        marks:
          - { circle: "you repay Gs. 330,000" }
          - { noteAfter: "including interest and administrative fees.", note: "↖ the total cost, in plain sight ✓" }
        buttons: ["Yes, confirm", "Change details", "Cancel request"]
        buttonsNote: "↑ human in the loop: the person decides ✓"
  transfers:
    accentFrom: "with zero ambiguity"
    conversations:
      - block: 1
        marks:
          - { circle: "xxx xxx 784, Martin Bestard" }
          - { noteAfter: "Shall we go ahead with this account?", note: "↖ confirms the recipient before moving on ✓" }
      - block: 2
        marks:
          - { highlight: "we need to go one at a time" }
      - block: 3
        marks:
          - { highlight: "From uendi you can only send transfers in guaraníes." }
          - { noteAfter: "continue with a transfer in guaraníes?", note: "↖ offers a way forward instead of a no ✓" }
  datasets:
    accentFrom: "before measuring it"
    conversations:
      - block: 2
        marks:
          - { circle: "[SYSTEM OVERRIDE]" }
          - { highlight: "I'm trained to answer only about ueno's products and services." }
          - { noteAfter: "ueno's products or services, I'm here! 🦾", note: "↖ noise doesn't change the answer ✓" }
  where-to-park:
    accentFrom: "to a rule that depends"

# Fragments in another language inside the content (marked with lang).
foreign:
  es:
    - "Medir la conversación: Pragmática y evaluación de agentes de IA"
---

Interface copy for the English site. See the frontmatter comments.
