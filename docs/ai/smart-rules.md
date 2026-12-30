---
sidebar_position: 4
title: "Smart Rules: Automate Email Actions with AI"
sidebar_label: Smart Rules
description: "Automate email actions with smart rules: use AI urgency, category and sentiment as conditions, then star, label, archive or notify. With examples to copy."
---

# Smart Rules

A **smart rule** is just a normal rule that uses one or more **AI signals** as
conditions. It lets you automate things keywords can't express — like *"is this
actually urgent?"* or *"is this a cold sales pitch?"*

:::info Turn on AI first
Smart rules need AI features enabled. See **[AI, Explained](./overview.md)** and
**[AI privacy & consent](./privacy-and-consent.md)**.
:::

## The AI fields you can match on

Every signal MailPrism detects is available as a condition. The values are the same
ones listed in **[Classification signals](./classification.md)** and the
**[Conditions reference](../rules/conditions.md#ai-signals)**:

| Field | Values |
|-------|--------|
| **AI Category** | Personal · Work · Financial/Billing · Newsletter · Promotional · Cold Email · Spam · Social · Notification · Transactional · System · FYI · Authentication · Other |
| **AI Urgency** | <span class="mp-pill mp-pill--red">High</span> <span class="mp-pill mp-pill--amber">Medium</span> <span class="mp-pill mp-pill--green">Low</span> |
| **AI Sentiment** | <span class="mp-pill mp-pill--green">Positive</span> <span class="mp-pill mp-pill--gray">Neutral</span> <span class="mp-pill mp-pill--red">Negative</span> |
| **AI: Is Automated Email** | true / false |

Spam and cold outreach are matched through **AI Category**: pick **Spam** or **Cold Email**.
**Cold Email** comes from the AI's cold-outreach detector.

There's no **Urgent** or **Important** category: the AI never gives an email either
one, so the list doesn't offer them. For time-sensitive mail, use **AI Urgency** ·
*equals* · **High**. A rule saved earlier on Urgent or Important still shows it, marked
*(the AI doesn't assign this)*, and doesn't match. (On Pro and up, an Urgent or
Important definition you've edited in **Settings → AI Categories** works like a
category of your own: it's listed with them, and can match.) See
**[How the rule builder's list differs](./classification.md#how-the-rule-builders-list-differs)**.

## Building one

It works exactly like any rule — you just pick an AI field as the condition:

1. **Rules → Create Rule**, then choose **Rule builder**.
2. Add a condition and choose an AI field — **AI Category**, **AI Urgency**,
   **AI Sentiment**, **AI: Is Automated Email**, and more.
3. Add your actions.
4. Save and enable.

<WatchingNote />

## Examples worth copying

**Surface urgent mail**

> **When** AI Urgency is <span class="mp-pill mp-pill--red">High</span>
> **then** Star · Mark important · Notify me by email

**Quiet the cold pitches**

> **When** AI Category is <span class="mp-pill mp-pill--amber">Cold Email</span> **AND**
> Sender History is <span class="mp-pill mp-pill--gray">First-time sender</span>
> **then** Apply label `Cold outreach` · Archive

**Catch unhappy customers fast**

> **When** AI Sentiment is <span class="mp-pill mp-pill--red">Negative</span> **AND**
> AI Category is <span class="mp-pill mp-pill--gray">Work</span>
> **then** Star · Track response needed

**Tidy the noise**

> **When** AI: Is Automated Email is `true` **AND** AI Category is
> <span class="mp-pill mp-pill--gray">Notification</span>
> **then** Apply label `Notifications` · Mark read · Archive

## Make smart rules dependable

- **Pair AI with a plain condition.** Combining urgency with sender relationship is
  more reliable than urgency alone.
- **Start with safe actions** — label, star, notify — before letting a smart rule
  archive or reply.
- **Use confidence where it helps.** Turn on **AI confidence cutoff** in
  **Settings → Rule Defaults & Safety** so AI conditions only match when the AI is
  sure enough. It starts off. See **[Conditions reference](../rules/conditions.md#ai-signals)**.
- **Tune the signals themselves.** If a category or urgency call feels consistently
  off, adjust how MailPrism reads your mail in
  **[Preferences & tuning](./preferences-tuning.md)**.

:::tip Check your work
After enabling a smart rule, review the **Rule Logs** to see what it matched — the
log captures the AI's reasoning, so you can tell *why* it fired.
:::

→ Next: **[Preferences & tuning](./preferences-tuning.md)**
