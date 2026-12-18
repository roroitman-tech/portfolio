---
slug: mini-loans
lang: en
order: 2
title: "Mini-loans: an agent that lends money in chat, and stops before it gets it wrong"
summary: "With my CUX partner, I designed the agent in uendi, ueno bank's virtual assistant, that let people request a small loan and receive it instantly, without leaving the conversation."
client: "uendi · ueno bank (Paraguay)"
year: 2026
role: "Conversational AI Designer (CUX pair)"
team: "PM, CUX pair, AI engineer, developer, QA, and the Loans team, who enabled the API via MCP"
timeline: "2–3 months to production"
channel: "Chat in the ueno bank app"
stack: "AI agent + RAG + API via MCP"
cover: "/assets/mini-loans/cover.png"
---

## TL;DR

With my CUX partner, I designed the **Mini-loans** agent in uendi, ueno bank's virtual assistant: people request a small loan in the chat and get the money instantly. It shipped to production in 2–3 months. The challenge wasn't getting the agent to lend money, but knowing **when to stop**.

## The problem

Getting a loan usually means forms, screens and waiting. In a conversation it can be much simpler, but an agent that moves money can't improvise: it can't promise what the bank doesn't offer or execute anything the person hasn't confirmed.

## How it works

Three pieces work together: **RAG** answers questions about loans, the **agent** collects the request step by step (amount, debit date, installments and account), and the **API via MCP** checks the offer and executes the loan.

![Simplified architecture of the Mini-loans agent](/assets/mini-loans/architecture-simple.en.svg)

## Key decisions

### 1. Nothing moves without a "yes, confirm"
Before executing, uendi shows the full breakdown, including the total to repay, and asks for explicit confirmation. If the API returns *suspected fraud*, the loan isn't confirmed and the case goes to the human team.

```text
Here are your loan details:
💰 Amount: Gs. 300,000.
🔹 Installments: 3 installments of Gs. 110,000.
📆 First debit: 07/15/2026.
🏦 Account: Savings account, 784.
In total, you repay Gs. 330,000, including interest and administrative fees.
Do you want to confirm the mini-loan?
```

### 2. Help before selling
If the person asks something, they get their answer first, and only then does the offer appear. If they ask something else mid-request, RAG answers it and the agent picks up right where it left off.

### 3. Saying no, honestly
When people asked for an installment plan that didn't exist, uendi made clear the available one was the only option. It added friction, but we preferred that to an agent promising something the bank didn't offer.

## Evaluation

Before going to production, we tested it with datasets of positive cases, guardrails, edge cases and errors, and textual noise. How I built them is in the **Evaluation datasets** case.

## What I learned

In a transactional agent, what needs the most design is **where it stops**. LLMs tend to please: business rules have to be written so the agent can't promise what the bank doesn't offer.

> When money is on the line, the person gets the last word.
