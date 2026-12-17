---
slug: donde-estacionar
lang: es
order: 1
title: "¿Dónde estacionar? Una respuesta clara para una regla que depende"
summary: "Diseñé la experiencia de Boti, la asistente virtual de la Ciudad de Buenos Aires, que le dice a la persona si puede estacionar donde quiere. Salió a producción en 3 meses."
client: "Boti · Gobierno de la Ciudad de Buenos Aires"
year: 2022
role: "Conversation Designer"
team: "PM, desarrollador, analista funcional, QA y yo, más el equipo externo que proveía la API"
timeline: "3 meses hasta producción"
channel: "WhatsApp"
stack: "Árbol de decisión estructurado + integración vía API"
cover: "/assets/where-to-park/entry-menu.png"
---

## TL;DR

Estacionar en Buenos Aires depende de la calle, la vereda, el día y la hora. Un error se paga con una multa o un acarreo. Diseñé **¿Dónde estacionar?**, una integración de Boti que, a partir de una dirección o una ubicación, le dice a la persona si puede dejar el auto ahí. Salió a producción en 3 meses.

| | |
|---|---|
| **Rol** | Conversation Designer |
| **Equipo** | PM, desarrollador, analista funcional, QA y yo, más el equipo externo de la API, que también era stakeholder |
| **Tiempo** | 3 meses hasta producción (2022) |
| **Canal** | WhatsApp |
| **Tecnología** | Árbol de decisión estructurado + integración vía API |

## El problema

Las reglas de estacionamiento en la Ciudad no son de sí o no. Una misma cuadra puede estar permitida de un lado y no del otro, o solo en ciertos horarios. Para alguien que está buscando lugar, la pregunta es simple: *¿puedo dejar el auto acá?* La respuesta tenía que ser igual de simple, sin perder ninguna de esas condiciones.

## Qué hice

- Diseñé el árbol de decisión completo.
- Escribí todos los mensajes estáticos.
- Diseñé una respuesta para cada resultado posible de la API.
- Escribí los mensajes de fallback.
- Definí cuándo y cómo derivar la conversación al equipo humano.

## Cómo funciona

![Menú de entrada de ¿Dónde estacionar? en Boti](/assets/where-to-park/entry-menu.png)

1. **Entrada.** Boti ofrece buscar por ubicación actual o por dirección, ver las normas, ir a zona tarifada o cambiar de tema.
2. **Ubicación.** La persona escribe la calle y la altura, o una intersección, o comparte su ubicación.
3. **Consulta.** Boti consulta la API de estacionamiento para ese punto.
4. **Respuesta.** Hay cuatro resultados posibles: *permitido*, *permitido en horario restringido*, *permitido solo de un lado* o *no permitido*. Boti los muestra por tramo: qué cuadras, de qué lado y en qué horario.

![Árbol de decisión simplificado de ¿Dónde estacionar?](/assets/where-to-park/architecture-simple.es.svg)

## Decisiones clave

### 1. Pedir el dato con un ejemplo
Para que la dirección llegue en un formato que la API pueda resolver, Boti la pide con ejemplos concretos ("Callao 289" o "Callao y Sarmiento") y aclara que tiene que estar escrita, no en un audio. Un buen pedido de datos evita la mayoría de los errores antes de que pasen.

### 2. Un mensaje por cada respuesta de la API
Cada resultado tiene su propio mensaje, pensado para que la persona sepa qué hacer. Lo más difícil fueron las **zonas de reglas mixtas**, como *solo de un lado* o *solo en cierto horario*. Ahí el mensaje tenía que comunicar varias condiciones a la vez sin ambigüedad.

![Respuesta de Boti para una cuadra con reglas mixtas](/assets/where-to-park/mixed-zone-answer.png)

En esta respuesta real, la misma cuadra de Emilio Zola aparece dos veces: se puede estacionar del lado derecho, pero no del izquierdo. Para que se lea de un vistazo, el mensaje separa lo permitido (✅) de lo prohibido (🚫), indica cada tramo con su altura, su lado y su horario, y cierra con un recordatorio: revisar que no haya carteles ni una parada de colectivos.

### 3. Diseñar para cuando la respuesta falla
¿Qué pasa si Boti dijo que se podía estacionar y el auto fue acarreado igual? Para ese caso diseñé una derivación al equipo humano. Un servicio público tiene que hacerse cargo de sus respuestas, también cuando fallan.

## Resultado

La integración salió a producción en 3 meses y les dio a las personas una forma rápida de evitar acarreos y multas desde WhatsApp, sin tener que interpretar la cartelería ni la normativa.

## Qué aprendí

Este proyecto es anterior a los LLM, pero las preguntas que me dejó son las mismas que me hago hoy al diseñar agentes de IA:

- **Cómo pedir un dato** para que llegue bien la primera vez.
- **Cómo decir "depende"** de forma clara y útil.
- **Qué pasa cuando el sistema se equivoca**, y quién se hace cargo.

> En un servicio público, un "sí" equivocado cuesta más que un "depende" bien explicado.
