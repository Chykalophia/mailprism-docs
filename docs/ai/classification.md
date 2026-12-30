---
sidebar_position: 2
title: Classification Signals
description: Every signal MailPrism's AI produces for an email — category, urgency, sentiment, and the yes/no flags — with what each one means.
---

# Classification Signals

When [AI is turned on](./overview.md), MailPrism reads each email and produces a set of
**signals**. This page explains every signal, the values it can take, and what each
value means. All of these are available as rule
[conditions](../rules/conditions.md#ai-signals).

:::info Requires AI
These signals only exist when AI features are enabled. See
**[AI, Explained](./overview.md)** and **[AI privacy & consent](./privacy-and-consent.md)**.
:::

## Category

The category is MailPrism's best guess at *what kind* of email this is. The AI gives
each email exactly one category. These are the built-in ones:

<span class="mp-pill mp-pill--gray">personal</span>
<span class="mp-pill mp-pill--gray">work</span>
<span class="mp-pill mp-pill--gray">financial</span>
<span class="mp-pill mp-pill--gray">newsletter</span>
<span class="mp-pill mp-pill--amber">promotional</span>
<span class="mp-pill mp-pill--blue">social</span>
<span class="mp-pill mp-pill--gray">notification</span>
<span class="mp-pill mp-pill--gray">transactional</span>
<span class="mp-pill mp-pill--gray">system</span>
<span class="mp-pill mp-pill--gray">fyi</span>
<span class="mp-pill mp-pill--gray">authentication</span>
<span class="mp-pill mp-pill--amber">cold_outreach</span>
<span class="mp-pill mp-pill--red">spam</span>
<span class="mp-pill mp-pill--gray">other</span>

| Category | Meaning | In the rule builder's **AI Category** list |
|----------|---------|---------------------------------------------|
| **personal** | Friends, family, and private mail | **Personal** |
| **work** | Business and project mail, meetings, tasks assigned to you, review requests | **Work** |
| **financial** | Invoices, payments, billing, statements, banking | **Financial/Billing** |
| **newsletter** | Digests, roundups, and subscriptions you signed up for | **Newsletter** |
| **promotional** | Marketing, sales, deals, and offers | **Promotional** |
| **social** | Social networks, communities, mentions, and follows | **Social** |
| **notification** | App and service activity, alerts, automated status updates | **Notification** |
| **transactional** | Orders, receipts, shipping, confirmations, bookings | **Transactional** |
| **system** | Service, maintenance, outage, and administrative notices | **System** |
| **fyi** | Updates and heads-ups that ask nothing of you | **FYI** |
| **authentication** | Sign-in codes, two-step codes, password resets, security notices | **Authentication** |
| **cold_outreach** | Unsolicited pitches, sales prospecting, solicitations | **Cold Email** (see below) |
| **spam** | Junk and phishing | **Spam** (see below) |
| **other** | Anything that doesn't fit the categories above | **Other** |

If you've made [categories of your own](./custom-categories.md) (Pro and up), the AI
can give an email one of those too. They're listed first under **AI Category** in the
rule builder.

### How the rule builder's list differs

The **AI Category** list in the rule builder offers every category above, with two
differences in how they match:

- **Cold Email** and **Spam** don't read the category. They match when the AI's
  cold-outreach or spam check says yes, whatever the category is: a cold pitch can
  still be filed as **work**. Neither matches mail you sent yourself.
- There's no **Urgent** or **Important** category. The AI never gives an email either
  one, so the list doesn't offer them; for time-sensitive mail, use
  **AI Urgency** · *equals* · **High**. A rule saved earlier on Urgent or Important
  still shows it, marked *(the AI doesn't assign this)*, and never matches. The one
  exception: on Pro and up, if you've edited the built-in Urgent or Important
  definition in **Settings → AI Categories**, the AI treats your edited version like
  a category of your own and can give it to an email. It's listed with your own
  categories.

:::tip You can add your own
Categories aren't fixed. On Pro and above you can create **custom categories** and even
edit the built-in ones. See **[Custom categories](./custom-categories.md)**.
:::

## Urgency

How time-sensitive the email is.

| Value | Meaning |
|-------|---------|
| <span class="mp-pill mp-pill--red">high</span> | Act soon |
| <span class="mp-pill mp-pill--amber">medium</span> | Worth attention, not pressing |
| <span class="mp-pill mp-pill--green">low</span> | No rush |

## Sentiment

The emotional tone the AI reads in the message.

| Value | Meaning |
|-------|---------|
| <span class="mp-pill mp-pill--green">positive</span> | Friendly, appreciative, upbeat |
| <span class="mp-pill mp-pill--gray">neutral</span> | Matter-of-fact |
| <span class="mp-pill mp-pill--red">negative</span> | Frustrated, unhappy, or critical |

Great for spotting an unhappy customer before it escalates.

## Yes / No signals

These are simple true/false flags. **Is automated** and the three *detected* signals are
usable as rule conditions with an *is true* / *is false* operator. **Is spam** and **Is
cold outreach** aren't true/false conditions in the rule builder — match them with
**AI Category** = Spam or **AI Category** = Cold Email instead (see the table at the
bottom of this page).

| Signal | Means it's `true` when… |
|--------|--------------------------|
| **Is spam** | The email looks like junk or unwanted mail |
| **Is automated** | The email is machine-generated with no human sender (receipts, notifications, system alerts) |
| **Is cold outreach** | The email is an unsolicited sales pitch or cold outreach |
| **Needs response (detected)** | The email looks like it needs a reply from you |
| **Requires action (detected)** | The email needs an action *outside* email — sign in, approve, update payment, etc. |
| **Sender expects reply (detected)** | The sender appears to be waiting on a response from you |

:::note Cold outreach vs. needs-response
An email can't be both "cold outreach" and "needs a response" at the same time — by
design, flagging something as cold outreach keeps it out of your needs-action queue.
:::

The last three signals — **needs response**, **requires action**, and **expects
reply** — also feed [response tracking](../tracking/overview.md), which decides a
whole thread's state rather than judging a single message.

## Confidence

Every classification carries a **confidence** score from `0.0` to `1.0` — how sure the
AI is about its answer. You can use this to keep automations conservative: turn on
**AI confidence cutoff** (**Settings → Rule Defaults & Safety → AI Configuration**), and an
AI condition matches only when the AI is at least that sure, from 50% to 100%. It starts
off. While it's off, AI conditions match whatever the confidence.

Two related, optional values may also be present:

- **Alternative category** — the AI's runner-up guess, when it was torn between two.
- **Category confidence** — confidence specific to the category choice.

:::tip Combine AI with a plain condition
For anything destructive (archive, delete, forward), pair an AI signal with a concrete
condition like sender relationship, and require high confidence. See
**[Best practices](../rules/best-practices.md#combine-ai-with-plain-conditions)**.
:::

## Where these appear

| Signal | As a rule condition |
|--------|---------------------|
| Category | **AI Category** |
| Urgency | **AI Urgency** |
| Sentiment | **AI Sentiment** |
| Is spam | **AI Category** = Spam |
| Is automated | **AI: Is Automated Email** |
| Is cold outreach | **AI Category** = Cold Email |
| Needs response | **AI: Email Needs Response** |
| Requires action | **AI: Requires External Action** |
| Sender expects reply | **AI: Sender Expects Reply** |

See the full **[Conditions reference](../rules/conditions.md#ai-signals)**.

→ Next: **[Custom categories](./custom-categories.md)** · **[Smart rules](./smart-rules.md)**
