---
sidebar_position: 6
title: Analytics & Logs
description: See what your automations did, how well they worked, and your AI usage and cost.
---

# Analytics & Logs

The **Analytics** page is where you confirm your automations are pulling their
weight. It also doubles as your audit trail, alongside the **Rule Logs**.

<Screenshot
  src="/img/screens/analytics/overview.webp"
  alt="The Analytics page: right-now counts, 7, 30 and 90 day ranges, totals, rule checks and actions by type"
/>

:::tip Two sides of the same coin
**Analytics** answers *"are my rules working?"* with charts and totals. The
**[Rule Logs](./analytics/rule-logs-and-undo.md)** answer *"what exactly happened
to this email?"* line by line — and let you **undo** a rule's changes.
:::

## Right now

Four cards at the top show where things stand today. Click one of the first two to go to the
**Replies page**, or one of the others to go to your rules:

- **Needs Action** — conversations waiting on your reply.
- **Awaiting Reply** — conversations where you're waiting on someone else.
- **Rules Triggered** — how many times a rule or built-in filter matched today (UTC).
- **Active Rules** — how many rules are switched on, the built-in filters included.

The first three show the last 7 days as a small line.

## Time range

Pick a time range for the rest of the page:

- **7 Days**
- **30 Days** (the default)
- **90 Days**

**Rule Checks** also shows a **trend**: how the period compares to the one before it.

## Overview

Four headline numbers for that time:

| Metric | What it tells you |
|--------|--------------------|
| **Total Rules** | How many rules you have, with a note of how many are **active**. |
| **Rule Checks** | How many times a rule was checked against an email in the period, matched or not, with a trend. |
| **Match Rate** | The share of those checks that matched. |
| **Emails Processed** | How many emails MailPrism handled in the period. |

## Rule Checks

Each email that arrives is checked against your active rules, in order of
priority, until one with **Stop processing** matches. This card splits those checks:

- **Matched** — the email met the rule's conditions.
- **Not Matched** — it didn't, so the rule left it alone.

Each is shown as a count, a percentage and a bar, with the **Total Checks** for
the period below.

:::note A low match rate is normal
Most rules are written for a few emails, so most checks don't match.
:::

## Busiest Rules

A table of up to five of your busiest rules:

| Column | Meaning |
|--------|---------|
| **Rule Name** | The rule. |
| **Matches** | How many times an email matched it in the period. |
| **Checks** | How many times it was checked against an email. |
| **Match Rate** | The share of its checks that matched. |
| **Actions** | The last column counts the rule's actions, like a label added. |

On a phone, the table leaves out **Checks** and **Match Rate**. Click the arrow on
any row to open that rule's own
**[per-rule analytics](./analytics/per-rule-analytics.md)** for a closer look.

## Actions by type

Next to the table, a card counts your rules' actions by type, up to six, such as
labels applied, archived, forwarded or AI drafts. The line under its title says which actions it counts.

## AI usage

If your rules use AI features, this section keeps spending transparent:

| Metric | What it shows |
|--------|---------------|
| **Operations** | Total AI operations in the period. |
| **Total Cost** | The estimated cost of those operations. |
| **Tokens Used** | Total tokens consumed. |
| **Using Your Own Keys** | The share of operations that ran on **your own** API keys. |
| **Provider Distribution** | The split between providers (for example, OpenAI vs. Anthropic). |

**Using Your Own Keys** only appears once some operations run on your own keys. See
**[Bring your own key (BYOK)](./ai/byok.md)** for how to bring your own keys.

## Export & refresh

Open the **More** menu (top right) for two options:

- **Refresh** — pull the latest numbers.
- **Export Data** — download a CSV that includes the overview, busiest rules, actions,
  AI usage, and a day-by-day breakdown for the selected range.

## Rule Logs

From the header, **Rule Logs** opens the line-by-line history of every rule
execution — what matched, what didn't, the actions taken, and (for AI rules) the
reasoning behind the decision. It's also where you **undo** a rule's changes.

→ See **[Rule Logs & Undo](./analytics/rule-logs-and-undo.md)**.

:::tip Use logs to debug a rule
If a rule isn't behaving, the Rule Logs show exactly what it matched (or didn't).
That's usually faster than guessing — see
**[Troubleshooting](./help/troubleshooting.md)**.
:::
