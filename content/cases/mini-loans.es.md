---
slug: miniprestamos
lang: es
order: 2
title: "Minipréstamos: un agente que presta plata en el chat y frena antes de equivocarse"
summary: "Con mi dupla de CUX diseñamos el agente de uendi, la asistente virtual de ueno bank, que permitía pedir un préstamo chico y recibirlo al instante, sin salir de la conversación."
client: "uendi · ueno bank (Paraguay)"
year: 2026
role: "Conversational AI Designer (dupla de CUX)"
team: "PM, dupla de CUX, AI engineer, dev, QA y el área de Préstamos, que habilitó la API vía MCP"
timeline: "2–3 meses hasta producción"
channel: "Chat en la app de ueno bank"
stack: "Agente de IA + RAG + API vía MCP"
cover: "/assets/mini-loans/cover.png"
---

## TL;DR

Con mi dupla de CUX diseñamos el agente de **Minipréstamos** de uendi, la asistente virtual de ueno bank: la persona pide un préstamo chico en el chat y recibe la plata en el momento. Salió a producción en 2–3 meses. El desafío no era que el agente prestara plata, sino que supiera **cuándo frenar**.

## El problema

Pedir un préstamo suele significar formularios, pantallas y esperas. En una conversación puede ser mucho más simple, pero un agente que mueve plata no puede improvisar: no puede prometer lo que el banco no ofrece ni ejecutar nada que la persona no haya confirmado.

## Cómo funciona

Tres piezas trabajan juntas: el **RAG** responde las dudas sobre préstamos, el **agente** guía el pedido paso a paso (monto, fecha de débito, cuotas y cuenta) y la **API vía MCP** consulta la oferta y ejecuta el préstamo.

![Arquitectura simplificada del agente de Minipréstamos](/assets/mini-loans/architecture-simple.es.svg)

## Decisiones clave

### 1. Nada se mueve sin un "sí, confirmo"
Antes de ejecutar, uendi muestra el detalle completo, con cuánto se devuelve en total, y pide una confirmación explícita. Si la API devuelve *sospecha de fraude*, el préstamo no se confirma y el caso pasa al equipo humano.

```text
Este es el detalle de tu préstamo:
💰 Monto: Gs. 300.000.
🔹 Cuotas: 3 cuotas de Gs. 110.000.
📆 Primer débito: 15/07/2026.
🏦 Cuenta: Caja de ahorro, 784.
En total, devolvés Gs. 330.000 por intereses y gastos administrativos.
¿Querés confirmar el minipréstamo?
```

### 2. Ayudar antes de vender
Si la persona pregunta algo, primero recibe su respuesta y recién después aparece la oferta. Si en pleno trámite pregunta otra cosa, la responde el RAG y el agente retoma donde había quedado.

### 3. Decir que no con honestidad
Si la persona pedía un plan de cuotas que no existía, uendi aclaraba que ese era el único disponible. Generaba fricción, pero preferimos eso a que el agente prometiera algo que el banco no ofrecía.

## Evaluación

Antes de salir a producción lo probamos con datasets de casos positivos, guardrails, bordes y errores, y ruido textual. Cómo los armé lo cuento en el caso **Datasets de evaluación**.

## Qué aprendí

En un agente transaccional, lo que más hay que diseñar es **dónde se frena**. Un LLM tiende a complacer: las reglas del negocio tienen que estar escritas para que no pueda prometer lo que el banco no ofrece.

> Cuando hay plata en juego, la última palabra la tiene la persona.
