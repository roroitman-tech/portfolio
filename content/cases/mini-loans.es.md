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

A veces la persona necesita un monto chico, ya. Con mi dupla de CUX diseñamos el agente de **Minipréstamos** de uendi: detecta si la persona tiene una oferta, la guía para elegir monto, fecha de débito, cuotas y cuenta, y acredita la plata en el momento. Antes de mover un guaraní, muestra el detalle completo y pide una confirmación explícita.

| | |
|---|---|
| **Rol** | Conversational AI Designer, en dupla de CUX |
| **Equipo** | PM, dupla de CUX, AI engineer, dev, QA y el área de Préstamos (stakeholders, que habilitaron la API vía MCP) |
| **Tiempo** | 2–3 meses hasta producción (2026) |
| **Canal** | uendi, la asistente virtual de la app de ueno bank |
| **Tecnología** | Agente de IA + RAG + API vía MCP |

## El problema

Pedir un préstamo suele significar formularios, pantallas y esperas. La idea era que fuera tan simple como pedirlo en una conversación. Pero un agente que mueve plata no puede improvisar: tiene que respetar las condiciones de la oferta, no prometer lo que el banco no ofrece y no ejecutar nada que la persona no haya confirmado.

## Qué hicimos

Con mi dupla:

- Refinamos el PRD.
- Diseñamos la arquitectura del agente: caminos felices, corrección de datos, mensajes de fallback y guardrails.
- Armamos los datasets de evaluación.
- Corroboramos y aprobamos las pruebas de preproducción.
- Monitoreamos la salida a producción.

## Cómo funciona

**Tres piezas trabajan juntas:**

- **RAG:** responde las preguntas informativas sobre préstamos, también en medio del trámite.
- **Agente de Minipréstamos:** guía el pedido de datos paso a paso y retoma la conversación después de cada pregunta.
- **API del servicio de préstamos vía MCP:** consulta si hay una oferta disponible y, al final, ejecuta el préstamo.

![Arquitectura simplificada del agente de Minipréstamos](/assets/mini-loans/architecture-simple.es.svg)

*Versión simplificada de la arquitectura conversacional. A la derecha, los comportamientos que aplican en cualquier paso.*

**El flujo:**

1. **Oferta.** La persona pregunta algo sobre préstamos. uendi responde con el RAG y, si hay una oferta activa, la suma al final de la respuesta.
2. **Monto.** Repasa los beneficios y pregunta cuánto quiere pedir, hasta el máximo de la oferta.
3. **Fecha de débito.** La persona elige entre el 5, el 15 o el 30 de cada mes.
4. **Cuotas.** El agente consulta los planes de pago disponibles para ese monto. Si hay uno solo, lo explica y pide acuerdo; si hay varios, pide elegir.
5. **Cuenta.** Si la persona tiene más de una cuenta, elige desde cuál se debitan las cuotas.
6. **Confirmación.** uendi muestra el detalle completo y ofrece tres opciones: *Sí, confirmo · Cambiar datos · Cancelar solicitud*.

**El mensaje de confirmación (del prompt, con datos ficticios):**

```text
Este es el detalle de tu préstamo:
💰 Monto: Gs. 300.000.
🔹 Cuotas: 3 cuotas de Gs. 110.000.
📆 Primer débito: 15/07/2026.
🏦 Cuenta: Caja de ahorro, 784.
En total, devolvés Gs. 330.000 por intereses y gastos administrativos.
¿Querés confirmar el minipréstamo?
```

## Decisiones clave

### 1. La oferta llega después de responder, no en lugar de responder
Si la persona pregunta algo, primero recibe su respuesta. Recién después aparece la oferta. Así el agente ayuda antes de vender, y la oferta llega cuando el tema ya está sobre la mesa.

### 2. Una persona confirma antes de que se mueva la plata
El último paso es *human in the loop*: nada se ejecuta sin un "sí, confirmo" explícito. El resumen incluye cuánto se devuelve en total, con intereses y gastos, para que la persona decida con el costo a la vista. Y si quiere cambiar algo, retoma el flujo desde ese dato, sin empezar de cero.

### 3. Preguntas en el medio sin perder el hilo
En pleno trámite, alguien puede preguntar *"¿y qué pasa si no tengo plata para pagar la cuota?"*. Esa pregunta la responde el RAG, y el agente de Minipréstamos retoma justo donde había quedado.

### 4. Decir que no con honestidad
Cuando la persona quería pagar en una cantidad de cuotas que no estaba entre las opciones, uendi repetía las opciones y aclaraba que ese era el único plan disponible. Generaba fricción, pero no era algo que pudiéramos cambiar, y preferimos eso a que el agente sugiriera algo que el banco no ofrecía. Si la persona insistía, le proponía volver cuando hubiera una oferta que se ajustara mejor a lo que necesitaba.

### 5. Frenar ante una alerta de fraude
Si, al confirmar, la API devolvía *sospecha de fraude*, el agente no confirmaba el préstamo: derivaba la gestión al equipo humano para que continuara el caso.

### 6. Límites claros para no dar vueltas
- Cada dato tiene un máximo de 3 intentos. Después, uendi ofrece empezar de nuevo.
- Si la persona quiere abandonar, se lo confirma una vez y le recuerda que la oferta es por tiempo limitado.

## Evaluación

Antes de salir a producción probamos el agente con datasets que cubrían:

- **Casos positivos:** pedidos directos, coloquiales y escuetos, del tipo "minipréstamo 300 mil".
- **Guardrails:** temas fuera de ámbito, intentos de inyección de prompt y lenguaje ofensivo.
- **Bordes y errores:** datos inválidos y cambios de opinión sobre un dato ya ingresado.
- **Ruido textual:** errores de tipeo, espacios y signos de más.

Cómo armé y analicé esos datasets lo cuento en el caso **Datasets de evaluación**.

## Resultado

El agente salió a producción en 2–3 meses. Las personas podían pedir un minipréstamo desde el chat y recibir la plata en su cuenta en el momento, con el costo total a la vista antes de confirmar.

## Qué aprendí

- En un agente transaccional, lo que más hay que diseñar es **dónde se frena**: la confirmación, los límites y las derivaciones.
- Un LLM tiende a complacer. Las reglas del negocio tienen que estar escritas de forma que el agente **no pueda prometer** lo que el banco no ofrece.
- La fricción honesta ("este es el único plan disponible") es mejor que una conversación fluida que termina en un malentendido.

> Cuando hay plata en juego, la última palabra la tiene la persona.
