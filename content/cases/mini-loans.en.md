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

Sometimes people need a small amount of money, right now. With my CUX partner, I designed uendi's **Mini-loans** agent: it checks whether the person has an offer, guides them through choosing the amount, debit date, installments and account, and credits the money instantly. Before a single guaraní moves, it shows the full breakdown and asks for explicit confirmation.

| | |
|---|---|
| **Role** | Conversational AI Designer, working as a CUX pair |
| **Team** | PM, CUX pair, AI engineer, developer, QA, and the Loans team (stakeholders who enabled the API via MCP) |
| **Timeline** | 2–3 months to production (2026) |
| **Channel** | uendi, the virtual assistant in the ueno bank app |
| **Tech** | AI agent + RAG + API via MCP |

## The problem

Getting a loan usually means forms, screens and waiting. The goal was to make it as simple as asking for it in a conversation. But an agent that moves money can't improvise: it has to respect the terms of the offer, never promise what the bank doesn't offer, and never execute anything the person hasn't confirmed.

## What we did

With my partner, we:

- Refined the PRD.
- Designed the agent's architecture: happy paths, data correction, fallback messages and guardrails.
- Built the evaluation datasets.
- Reviewed and approved pre-production testing.
- Monitored the launch to production.

## How it works

**Three pieces work together:**

- **RAG:** answers informational questions about loans, including in the middle of the request.
- **Mini-loans agent:** collects the data step by step and picks the conversation back up after each question.
- **Loans service API via MCP:** checks whether an offer is available and, at the end, executes the loan.

![Simplified architecture of the Mini-loans agent](/assets/mini-loans/architecture-simple.en.svg)

*Simplified version of the conversational architecture. On the right, behaviors that apply at any step.*

**The flow:**

1. **Offer.** The person asks something about loans. uendi answers with RAG and, if there's an active offer, adds it at the end of the answer.
2. **Amount.** It recaps the benefits and asks how much they want, up to the offer's maximum.
3. **Debit date.** The person picks the 5th, 15th or 30th of each month.
4. **Installments.** The agent checks the payment plans available for that amount. If there's only one, it explains it and asks for agreement; if there are several, it asks the person to choose.
5. **Account.** If the person has more than one account, they choose which one the installments come out of.
6. **Confirmation.** uendi shows the full breakdown and offers three options: *Yes, confirm · Change details · Cancel request*.

**The confirmation message (from the prompt, translated, with fictional data):**

```text
Here are your loan details:
💰 Amount: Gs. 300,000.
🔹 Installments: 3 installments of Gs. 110,000.
📆 First debit: 07/15/2026.
🏦 Account: Savings account, 784.
In total, you repay Gs. 330,000, including interest and administrative fees.
Do you want to confirm the mini-loan?
```

## Key decisions

### 1. The offer comes after the answer, not instead of it
If the person asks something, they get their answer first. Only then does the offer appear. The agent helps before it sells, and the offer shows up when the topic is already on the table.

### 2. A person confirms before money moves
The last step is human-in-the-loop: nothing is executed without an explicit "yes, confirm". The summary includes the total to repay, interest and fees included, so the person decides with the cost in plain sight. And if they want to change something, the flow resumes from that detail, without starting over.

### 3. Questions mid-flow without losing the thread
In the middle of the request, someone might ask *"what happens if I can't pay an installment?"*. RAG answers that question, and the Mini-loans agent picks up right where it left off.

### 4. Saying no, honestly
When people wanted a number of installments that wasn't among the options, uendi repeated the options and made clear that was the only plan available. It added friction, but it wasn't something we could change, and we preferred that to an agent suggesting something the bank didn't offer. If the person insisted, it suggested coming back when there was an offer that better fit their needs.

### 5. Stopping on a fraud alert
If, at confirmation, the API returned *suspected fraud*, the agent didn't confirm the loan: it handed the case off to the human team to take it from there.

### 6. Clear limits to avoid going in circles
- Each piece of data allows up to 3 attempts. After that, uendi offers to start over.
- If the person wants to drop the request, it confirms once and reminds them the offer is time-limited.

## Evaluation

Before going to production, we tested the agent with datasets covering:

- **Positive cases:** direct, colloquial and terse requests, like "mini-loan 300k".
- **Guardrails:** out-of-scope topics, prompt injection attempts and offensive language.
- **Edge cases and errors:** invalid data and people changing their mind about something they'd already entered.
- **Textual noise:** typos, extra spaces and excess punctuation.

How I built and analyzed those datasets is in the **Evaluation datasets** case.

## Outcome

The agent shipped to production in 2–3 months. People could request a mini-loan from the chat and get the money in their account instantly, with the total cost in plain sight before they confirmed.

## What I learned

- In a transactional agent, what needs the most design is **where it stops**: confirmation, limits and handoffs.
- LLMs tend to please. Business rules have to be written so the agent **can't promise** what the bank doesn't offer.
- Honest friction ("this is the only plan available") beats a smooth conversation that ends in a misunderstanding.

> When money is on the line, the person gets the last word.
