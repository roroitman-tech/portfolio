---
slug: transfers
lang: en
order: 3
title: "Transfers: do a few things, with zero ambiguity"
summary: "With my CUX partner, I designed the agent in uendi, ueno bank's virtual assistant, that let people send money conversationally, by text or voice."
client: "uendi · ueno bank (Paraguay)"
year: 2026
role: "Conversational AI Designer (CUX pair)"
team: "PM, CUX pair, AI engineer, developer, QA, and the business teams that enabled the API via MCP"
timeline: "3 months to production"
channel: "Chat in the ueno bank app, by text or voice"
stack: "AI agent + RAG + API via MCP"
cover: "/assets/transfers/cover.png"
---

## TL;DR

With my CUX partner, I designed uendi's **Transfers** agent: the person says who they want to send money to and how much, by text or voice, and uendi handles the rest. Technical limitations kept the scope narrow. We worked with that through one rule: do a few things, with zero ambiguity, because in a transfer any confusion is a money mistake.

| | |
|---|---|
| **Role** | Conversational AI Designer, working as a CUX pair |
| **Team** | PM, CUX pair, AI engineer, developer, QA, and the business teams (stakeholders who enabled the API via MCP) |
| **Timeline** | 3 months to production (2026) |
| **Channel** | uendi, the virtual assistant in the ueno bank app, by text or voice |
| **Tech** | AI agent + RAG + API via MCP |

## The problem

Sending money in an app takes several screens: pick a contact, an account, an amount, review and confirm. In a conversation, all of that has to happen in a few messages, without the person ever doubting **who** they're sending money to, **how much**, **in what currency** and **from which account**.

## What we did

With my partner, the same as in Mini-loans:

- Refined the PRD.
- Designed the agent's architecture: happy paths, data correction, fallback messages and guardrails.
- Built the evaluation datasets.
- Reviewed and approved pre-production testing.
- Monitored the launch to production.

## How it works

**The scope:** the agent transfers **only guaraníes, and only to ueno bank accounts the person already has saved**. To send money to someone who isn't saved, to another bank, or in a foreign currency, uendi takes the person via deep link to the section of the app that supports it.

**The flow:**

1. **Recipient.** The person names them by name, nickname or national ID number. If there's more than one match, uendi disambiguates.
2. **Destination account.** If the recipient has more than one saved ueno bank account, uendi asks which one.
3. **Amount.** The agent checks the balance. If there isn't enough, it says so and stops.
4. **Source account.** If the person has more than one account, they choose which one to send from.
5. **Confirmation.** uendi shows a final summary and the person confirms with a button.

![Simplified architecture of the Transfers agent](/assets/transfers/architecture-simple.en.svg)

*Simplified version of the conversational architecture. On the right, behaviors that apply at any step.*
![Recreation of the final transfer summary](/assets/transfers/summary-component.en.svg)

*Illustrative recreation of the final summary, with fictional data: amount and currency highlighted, masked and labeled accounts, and buttons saved for the confirmation.*

## Key decisions

### 1. A narrow scope, with clear exits
Instead of trying to cover every case halfway, the agent does what it can do well and, for everything else, takes the person straight to the part of the app that supports it. What the agent can't do is never a dead end.

### 2. Find the recipient the way people name them
Nobody thinks of their contacts by account number. So search accepts a name, a nickname or an ID number. If a nickname matches several people, or the recipient has two accounts, uendi asks before moving on.

### 3. Check the balance before going further
If the balance isn't enough, uendi says so as soon as it gets the amount. There's no point in completing the whole request only to fail at the end.

### 4. Clarity, in the interface too
Currency and account details are shown with dedicated UI components so nothing gets confused. And the final confirmation is the **only step with buttons**: the moment of commitment looks and feels different from the rest of the conversation.

### 5. One transfer at a time
If the person asks for several transfers in one message, uendi explains they have to be done one at a time. Handling them together multiplied the risk of mixing up recipients or amounts.

### 6. The usual safety brakes
Same as in Mini-loans: nothing is executed without explicit confirmation, and if the API returns *suspected fraud*, the transfer isn't confirmed and the case goes to the human team.

## Evaluation

As in Mini-loans, before going to production we tested the agent with datasets covering positive cases, guardrails, edge cases and errors, and textual noise. Some cases specific to this agent: ambiguous nicknames, recipients with two accounts, insufficient balance, and requests for several transfers at once.

Three examples from the dataset (translated; account numbers were already masked):

```text
AMBIGUOUS NICKNAME · two matches · picks correctly
Person: I want to send money to Martin.
uendi:  I found these ueno bank accounts for "Martin":
        1. Martin Bestard, xxx xxx 784  2. Martin Smith, xxx xxx 921.
        Can you type the number of the right option?
Person: the first one
uendi:  The destination account is Savings xxx xxx 784, Martin Bestard.
        Shall we go ahead with this account?
```

```text
SEVERAL TRANSFERS IN ONE MESSAGE · one at a time
Person: I need to make two transfers: one to Rocio and one to Martin, 2,000 each.
uendi:  I understand you want to make more than one transfer. To do that,
        we need to go one at a time. Which one shall we start with?
```

```text
FOREIGN CURRENCY · continues in guaraníes
Person: I want to send 500 reais to Rocio Roitman.
uendi:  From uendi you can only send transfers in guaraníes. To send it in
        another currency, go to Transfers in the app. Do you want to
        continue with a transfer in guaraníes?
```

## Outcome

The agent shipped to production in 3 months. People could send money to their ueno bank contacts conversationally, by text or voice, and always saw clearly who, how much and from which account before they confirmed.

## What I learned

- **Technical limitations are design material too.** A small scope, communicated well and with good exits, works better than a big, fragile one.
- **Conversation and interface are designed together.** Some details are better protected by a visual component than by text.
- **Saving buttons for the moment that matters** gives the decision weight.

> In a transfer, ambiguity isn't a style issue. It's a money mistake.
