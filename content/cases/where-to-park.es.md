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

Estacionar en Buenos Aires depende de la calle, la vereda, el día y la hora, y un error se paga con una multa o un acarreo. Diseñé **¿Dónde estacionar?**, una integración de Boti que, a partir de una dirección o una ubicación, le dice a la persona si puede dejar el auto ahí. Diseñé el árbol de decisión, los mensajes para cada respuesta de la API y las derivaciones. Salió a producción en 3 meses.

## El problema

Las reglas de estacionamiento en la Ciudad no son de sí o no: una misma cuadra puede estar permitida de un lado y no del otro, o solo en ciertos horarios. La pregunta de la persona es simple, *¿puedo dejar el auto acá?*, y la respuesta tenía que ser igual de simple, sin perder ninguna de esas condiciones.

## Cómo funciona

La persona escribe una dirección o comparte su ubicación, Boti consulta la API de estacionamiento y responde por tramo: qué cuadras, de qué lado y en qué horario.

![Árbol de decisión simplificado de ¿Dónde estacionar?](/assets/where-to-park/architecture-simple.es.svg)

## Decisiones clave

### 1. Pedir el dato con un ejemplo
Para que la dirección llegue en un formato que la API pueda resolver, Boti la pide con ejemplos concretos ("Callao 289" o "Callao y Sarmiento") y aclara que tiene que estar escrita, no en un audio. Un buen pedido de datos evita la mayoría de los errores antes de que pasen.

### 2. Un mensaje por cada respuesta de la API
Lo más difícil fueron las **zonas de reglas mixtas**, como *solo de un lado* o *solo en cierto horario*. En esta respuesta real, el mensaje separa lo permitido (✅) de lo prohibido (🚫) e indica cada tramo con su altura, su lado y su horario.

![Respuesta de Boti para una cuadra con reglas mixtas](/assets/where-to-park/mixed-zone-answer.png)

### 3. Diseñar para cuando la respuesta falla
¿Qué pasa si Boti dijo que se podía estacionar y el auto fue acarreado igual? Para ese caso diseñé una derivación al equipo humano. Un servicio público tiene que hacerse cargo de sus respuestas, también cuando fallan.

## Qué aprendí

Este proyecto es anterior a los LLM, pero me dejó las preguntas que me sigo haciendo al diseñar agentes: **cómo pedir un dato** para que llegue bien la primera vez, **cómo decir "depende"** de forma clara y **quién se hace cargo** cuando el sistema se equivoca.

> En un servicio público, un "sí" equivocado cuesta más que un "depende" bien explicado.
