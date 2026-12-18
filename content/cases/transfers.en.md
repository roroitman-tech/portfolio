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

With my CUX partner, I designed uendi's **Transfers** agent: the person says who they want to send money to and how much, by text or voice, and uendi handles the rest. It shipped to production in 3 months. Technical limitations kept the scope narrow, and we worked with that through one rule: do a few things, with zero ambiguity.

## The problem

Sending money in an app takes several screens: pick a contact, an account, an amount, review and confirm. In a conversation, all of that has to happen in a few messages, without the person ever doubting **who** they're sending money to, **how much**, **in what currency** and **from which account**.

## How it works

The agent transfers **only guaraníes, and only to ueno bank accounts the person already has saved**. The flow asks for the recipient, destination account, amount (checking the balance) and source account, and ends with a summary confirmed with a button. As in Mini-loans, if the API returns *suspected fraud*, the case goes to the human team.

![Simplified architecture of the Transfers agent](/assets/transfers/architecture-simple.en.svg)

## Key decisions

### 1. Find the recipient the way people name them
Nobody thinks of their contacts by account number. So search accepts a name, a nickname or an ID number. If a nickname matches several people, uendi asks before moving on.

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

### 2. A narrow scope, with clear exits
Instead of covering every case halfway, the agent does what it can do well. To send money to someone who isn't saved, to another bank, or in a foreign currency, it takes the person via deep link to the section of the app that supports it. What the agent can't do is never a dead end.

### 3. Clarity, in the interface too
Currency and accounts are shown with dedicated components, and the final confirmation is the **only step with buttons**: the moment of commitment looks and feels different from the rest of the conversation.

![Illustrative recreation of the final transfer summary: amount and currency highlighted, accounts masked and labeled, and buttons only at confirmation](/assets/transfers/summary-component.en.svg)

## Evaluation

We tested it with the same kinds of datasets as Mini-loans, plus cases specific to this agent: ambiguous nicknames, recipients with two accounts, insufficient balance, and several transfers in one message. How I built them is in the **Evaluation datasets** case.

## What I learned

**Technical limitations are design material too:** a small scope, communicated well and with good exits, works better than a big, fragile one. And conversation and interface are designed together: saving buttons for the confirmation gives the decision weight.

> In a transfer, ambiguity isn't a style issue. It's a money mistake.
