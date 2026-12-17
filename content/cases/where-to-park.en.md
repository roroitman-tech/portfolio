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

Parking in Buenos Aires depends on the street, the side of the street, the day and the time. Getting it wrong means a fine or a tow. I designed **Where can I park?**, a Boti integration that takes an address or a location and tells the person whether they can leave their car there. It shipped to production in 3 months.

| | |
|---|---|
| **Role** | Conversation Designer |
| **Team** | PM, developer, functional analyst, QA and me, plus the external API team, who were also stakeholders |
| **Timeline** | 3 months to production (2022) |
| **Channel** | WhatsApp |
| **Tech** | Structured decision tree + API integration |

## The problem

Parking rules in the City aren't a simple yes or no. The same block can allow parking on one side and not the other, or only at certain times. For someone looking for a spot, the question is simple: *can I leave my car here?* The answer had to be just as simple, without dropping any of those conditions.

## What I did

- Designed the full decision tree.
- Wrote every static message.
- Designed a response for every possible API result.
- Wrote the fallback messages.
- Defined when and how to hand the conversation off to the human team.

## How it works

![Entry menu for Where can I park? in Boti](/assets/where-to-park/entry-menu.png)

1. **Entry.** Boti offers to search by current location or by address, see the rules, go to metered parking, or change topic.
2. **Location.** The person types a street and number, or an intersection, or shares their location.
3. **Lookup.** Boti queries the parking API for that spot.
4. **Answer.** There are four possible results: *allowed*, *allowed during restricted hours*, *allowed on one side only*, or *not allowed*. Boti shows them per stretch: which blocks, which side and what hours.

![Simplified decision tree for Where can I park?](/assets/where-to-park/architecture-simple.en.svg)

## Key decisions

### 1. Ask for the data with an example
So the address arrives in a format the API can resolve, Boti asks for it with concrete examples ("Callao 289" or "Callao y Sarmiento") and makes clear it has to be typed, not sent as a voice note. A good data request prevents most errors before they happen.

### 2. One message for every API result
Each result has its own message, written so the person knows what to do next. The hardest part was **mixed-rule zones**, such as *one side only* or *only at certain times*. There, the message had to get several conditions across at once, without ambiguity.

![Boti's answer for a block with mixed rules](/assets/where-to-park/mixed-zone-answer.png)

In this real answer (in Spanish), the same block of Emilio Zola street shows up twice: parking is allowed on the right side but not on the left. To make it readable at a glance, the message separates what's allowed (✅) from what isn't (🚫), lists each stretch with its address range, side and hours, and ends with a reminder: check for signs and bus stops first.

### 3. Design for when the answer fails
What if Boti said parking was allowed and the car got towed anyway? For that case I designed a handoff to the human team. A public service has to stand behind its answers, including when they fail.

## Outcome

The integration shipped to production in 3 months and gave people a fast way to avoid tows and fines from WhatsApp, without having to decode street signs or regulations.

## What I learned

This project predates LLMs, but the questions it left me with are the same ones I ask today when designing AI agents:

- **How to ask for data** so it arrives right the first time.
- **How to say "it depends"** in a way that is clear and useful.
- **What happens when the system is wrong**, and who owns it.

> In a public service, a wrong "yes" costs more than a well-explained "it depends."
