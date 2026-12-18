---
slug: transferencias
lang: es
order: 3
title: "Transferencias: hacer pocas cosas, pero sin ninguna ambigüedad"
summary: "Con mi dupla de CUX diseñamos el agente de uendi, la asistente virtual de ueno bank, que permitía transferir plata conversando, por texto o voz."
client: "uendi · ueno bank (Paraguay)"
year: 2026
role: "Conversational AI Designer (dupla de CUX)"
team: "PM, dupla de CUX, AI engineer, dev, QA y las áreas de negocio que habilitaron la API vía MCP"
timeline: "3 meses hasta producción"
channel: "Chat en la app de ueno bank, por texto o voz"
stack: "Agente de IA + RAG + API vía MCP"
cover: "/assets/transfers/cover.png"
---

## TL;DR

Con mi dupla de CUX diseñamos el agente de **Transferencias** de uendi: la persona dice a quién y cuánto quiere transferir, por texto o voz, y uendi resuelve el resto. Salió a producción en 3 meses. Por limitaciones técnicas el alcance era acotado, y lo resolvimos con una regla: hacer pocas cosas, pero sin ninguna ambigüedad.

## El problema

Transferir desde una app implica varias pantallas: elegir contacto, cuenta, monto, revisar y confirmar. En una conversación todo eso tiene que pasar en pocos mensajes, sin que la persona dude nunca de **a quién**, **cuánto**, **en qué moneda** y **desde qué cuenta** está mandando la plata.

## Cómo funciona

El agente transfiere **solo guaraníes y solo a cuentas de ueno bank que la persona ya tiene agendadas**. El flujo pide destinatario, cuenta destino, monto (verificando el saldo) y cuenta de origen, y termina en un resumen que se confirma con un botón. Como en Minipréstamos, si la API devuelve *sospecha de fraude*, el caso pasa al equipo humano.

![Arquitectura simplificada del agente de Transferencias](/assets/transfers/architecture-simple.es.svg)

## Decisiones clave

### 1. Buscar al destinatario como la persona lo nombra
Nadie piensa en sus contactos por número de cuenta. Por eso la búsqueda acepta nombre, apodo o cédula. Si un apodo coincide con varias personas, uendi pregunta antes de seguir.

```text
APODO AMBIGUO · dos coincidencias · elige correctamente
Persona: Quiero transferirle a Martin.
uendi:   Encontré estas cuentas ueno bank para "Martin":
         1. Martin Bestard, xxx xxx 784  2. Martin Smith, xxx xxx 921.
         ¿Escribís el número de la opción que corresponde?
Persona: el primero
uendi:   La cuenta destino es Caja de Ahorro xxx xxx 784 de Martin Bestard.
         ¿Avanzamos con esta cuenta?
```

### 2. Un alcance acotado, con salidas claras
En lugar de cubrir todos los casos a medias, el agente hace bien lo que puede hacer. Para transferir a alguien no agendado, a otro banco o en moneda extranjera, lleva a la persona por deeplink a la sección de la app que sí lo permite. Lo que el agente no hace no es un callejón sin salida.

### 3. La claridad, también en la interfaz
La moneda y las cuentas se muestran con componentes especiales, y la confirmación final es el **único paso con botones**: el momento de comprometerse se ve y se siente distinto al resto de la conversación.

![Recreación ilustrativa del resumen final de una transferencia: monto y moneda destacados, cuentas enmascaradas y etiquetadas, y botones solo en la confirmación](/assets/transfers/summary-component.es.svg)

## Evaluación

Lo probamos con los mismos tipos de datasets que Minipréstamos, más casos propios de este agente: apodos ambiguos, destinatarios con dos cuentas, saldo insuficiente y varias transferencias en un mismo mensaje. Cómo los armé lo cuento en el caso **Datasets de evaluación**.

## Qué aprendí

**Las limitaciones técnicas también son material de diseño:** un alcance chico, bien comunicado y con buenas salidas, funciona mejor que uno grande y frágil. Y conversación e interfaz se diseñan juntas: reservar los botones para la confirmación le da peso a la decisión.

> En una transferencia, la ambigüedad no es un detalle de estilo: es un error con plata.
