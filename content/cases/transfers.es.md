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

Con mi dupla de CUX diseñamos el agente de **Transferencias** de uendi: la persona le dice a quién y cuánto quiere transferir, por texto o voz, y uendi resuelve el resto. Por limitaciones técnicas, el alcance era acotado. Lo resolvimos con una regla: hacer pocas cosas, pero sin ninguna ambigüedad, porque en una transferencia cualquier confusión es un error con plata.

| | |
|---|---|
| **Rol** | Conversational AI Designer, en dupla de CUX |
| **Equipo** | PM, dupla de CUX, AI engineer, dev, QA y las áreas de negocio (stakeholders, que habilitaron la API vía MCP) |
| **Tiempo** | 3 meses hasta producción (2026) |
| **Canal** | uendi, la asistente virtual de la app de ueno bank, por texto o voz |
| **Tecnología** | Agente de IA + RAG + API vía MCP |

## El problema

Transferir desde una app implica varias pantallas: elegir contacto, cuenta, monto, revisar y confirmar. En una conversación todo eso tiene que pasar en pocos mensajes, sin que la persona dude nunca de **a quién**, **cuánto**, **en qué moneda** y **desde qué cuenta** está mandando la plata.

## Qué hicimos

Con mi dupla, lo mismo que en Minipréstamos:

- Refinamos el PRD.
- Diseñamos la arquitectura del agente: caminos felices, corrección de datos, mensajes de fallback y guardrails.
- Armamos los datasets de evaluación.
- Corroboramos y aprobamos las pruebas de preproducción.
- Monitoreamos la salida a producción.

## Cómo funciona

**El alcance:** el agente transfiere **solo guaraníes y solo a cuentas de ueno bank que la persona ya tiene agendadas**. Si quiere transferir a alguien no agendado, a otro banco o en moneda extranjera, uendi la lleva por deeplink a la sección de la app que sí lo permite.

**El flujo:**

1. **Destinatario.** La persona lo nombra por nombre, apodo o cédula de identidad. Si hay más de una coincidencia, uendi desambigua.
2. **Cuenta destino.** Si el destinatario tiene más de una cuenta de ueno bank agendada, uendi pregunta a cuál.
3. **Monto.** El agente verifica el saldo. Si no alcanza, lo avisa y no sigue.
4. **Cuenta de origen.** Si la persona tiene más de una cuenta, elige desde cuál transfiere.
5. **Confirmación.** uendi muestra un resumen final y la persona confirma con un botón.

![Arquitectura simplificada del agente de Transferencias](/assets/transfers/architecture-simple.es.svg)

*Versión simplificada de la arquitectura conversacional. A la derecha, los comportamientos que aplican en cualquier paso.*
![Recreación del resumen final de una transferencia](/assets/transfers/summary-component.es.svg)

*Recreación ilustrativa del resumen final, con datos ficticios: el monto y la moneda destacados, las cuentas enmascaradas y etiquetadas, y los botones reservados para la confirmación.*

## Decisiones clave

### 1. Un alcance acotado, con salidas claras
En lugar de intentar cubrir todos los casos a medias, el agente hace bien lo que puede hacer y, para el resto, lleva a la persona directo a la sección de la app que sí lo permite. Lo que el agente no hace no es un callejón sin salida.

### 2. Buscar al destinatario como la persona lo nombra
Nadie piensa en sus contactos por número de cuenta. Por eso la búsqueda acepta nombre, apodo o cédula. Si un apodo coincide con varias personas, o si el destinatario tiene dos cuentas, uendi pregunta antes de seguir.

### 3. Chequear el saldo antes de seguir
Si el saldo no alcanza, uendi lo dice apenas recibe el monto. No tiene sentido completar todo el trámite para fallar al final.

### 4. La claridad, también en la interfaz
La moneda y los datos de la cuenta se muestran con componentes de interfaz especiales para que no haya confusión. Y la confirmación final es el **único paso con botones**: el momento de comprometerse se ve y se siente distinto al resto de la conversación.

### 5. Una transferencia a la vez
Si la persona pide varias transferencias en un mismo mensaje, uendi le explica que tienen que hacerse de a una. Procesarlas juntas multiplicaba el riesgo de confundir destinatarios o montos.

### 6. Los frenos de seguridad de siempre
Igual que en Minipréstamos: nada se ejecuta sin confirmación explícita, y si la API devuelve *sospecha de fraude*, la transferencia no se confirma y el caso pasa al equipo humano.

## Evaluación

Igual que en Minipréstamos, antes de salir a producción probamos el agente con datasets de casos positivos, guardrails, bordes y errores, y ruido textual. Algunos ejemplos de casos propios de este agente: apodos ambiguos, destinatarios con dos cuentas, saldo insuficiente y pedidos de varias transferencias juntas.

Tres ejemplos del dataset (los números de cuenta ya estaban enmascarados):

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

```text
VARIAS TRANSFERENCIAS EN UN MENSAJE · de a una
Persona: Necesito hacer dos transferencias: una a Rocio y otra a Martin, de 2.000 cada una.
uendi:   Entiendo que querés realizar más de una transferencia. Para eso,
         tenemos que empezar por una a la vez. ¿Con cuál avanzamos?
```

```text
MONEDA EXTRANJERA · sigue en guaraníes
Persona: Quiero transferirle 500 reales a Rocio Roitman.
uendi:   Desde uendi solo podés hacer transferencias en guaraníes. Para hacerla
         en otra moneda, podés dirigirte a Transferencias. ¿Querés continuar
         con una transferencia en guaraníes?
```

## Resultado

El agente salió a producción en 3 meses. Las personas podían transferir a sus contactos de ueno bank conversando, por texto o voz, y siempre veían con claridad a quién, cuánto y desde qué cuenta antes de confirmar.

## Qué aprendí

- **Las limitaciones técnicas también son material de diseño.** Un alcance chico, bien comunicado y con buenas salidas, funciona mejor que uno grande y frágil.
- **Conversación e interfaz se diseñan juntas.** Hay datos que un texto no alcanza a proteger, y un componente visual sí.
- **Reservar los botones para el momento que importa** le da peso a la decisión.

> En una transferencia, la ambigüedad no es un detalle de estilo: es un error con plata.
