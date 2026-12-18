---
slug: where-to-park
lang: en
order: 1
title: "Where can I park? A clear answer to a rule that depends"
summary: "I designed the experience for Boti, Buenos Aires City's virtual assistant, that tells people whether they can park where they want to. It shipped to production in 3 months."
client: "Boti · Buenos Aires City Government"
year: 2022
role: "Conversation Designer"
team: "PM, developer, functional analyst, QA and me, plus the external team that provided the API"
timeline: "3 months to production"
channel: "WhatsApp"
stack: "Structured decision tree + API integration"
cover: "/assets/where-to-park/entry-menu.png"
---

## TL;DR

Parking in Buenos Aires depends on the street, the side of the street, the day and the time, and getting it wrong means a fine or a tow. I designed **Where can I park?**, a Boti integration that takes an address or a location and tells the person whether they can leave their car there. I designed the decision tree, the messages for every API result and the handoffs. It shipped to production in 3 months.

## The problem

Parking rules in the City aren't a simple yes or no: the same block can allow parking on one side and not the other, or only at certain times. The person's question is simple, *can I leave my car here?*, and the answer had to be just as simple, without dropping any of those conditions.

## How it works

The person types an address or shares their location, Boti queries the parking API, and answers per stretch: which blocks, which side and what hours.

![Simplified decision tree for Where can I park?](/assets/where-to-park/architecture-simple.en.svg)

## Key decisions

### 1. Ask for the data with an example
So the address arrives in a format the API can resolve, Boti asks for it with concrete examples ("Callao 289" or "Callao y Sarmiento") and makes clear it has to be typed, not sent as a voice note. A good data request prevents most errors before they happen.

### 2. One message for every API result
The hardest part was **mixed-rule zones**, such as *one side only* or *only at certain times*. In this real answer (in Spanish), the message separates what's allowed (✅) from what isn't (🚫) and lists each stretch with its address range, side and hours.

![Boti's answer for a block with mixed rules](/assets/where-to-park/mixed-zone-answer.png)

### 3. Design for when the answer fails
What if Boti said parking was allowed and the car got towed anyway? For that case I designed a handoff to the human team. A public service has to stand behind its answers, including when they fail.

## What I learned

This project predates LLMs, but it left me with the questions I still ask when designing agents: **how to ask for data** so it arrives right the first time, **how to say "it depends"** clearly, and **who owns it** when the system is wrong.

> In a public service, a wrong "yes" costs more than a well-explained "it depends."
