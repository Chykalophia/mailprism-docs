---
sidebar_position: 1
title: How Rules Work
description: The anatomy of a MailPrism rule, the order rules run in, and how often they process your mail.
---

# How Rules Work

Rules are the engine of MailPrism. Each rule is a single idea:

> **When** an email matches my **conditions**, run my **actions**.

That's the whole model. Everything else on this page is detail — the parts of a
rule, the order they run in, and how often MailPrism processes new mail.

## Anatomy of a rule

Every rule is built from the same parts. You set them in the rule builder
(**Rules → Create Rule**) and can change them any time.

| Part | What it does |
|------|---------------|
| **Name** | How you'll recognize the rule in your list. |
| **Description** | Optional notes about what the rule is for. |
| **Conditions** | The *when* — what an email must match. Combine with AND / OR / NOT and nested groups. |
| **Actions** | The *what* — what happens when the conditions match. You can add several; they run in order. |
| **Priority** | The order rules run in when more than one could match. |
| **Stop processing** | If on, no later rules run on that email once this rule matches. |
| **Applies to** | All connected Gmail accounts, or only specific ones. |
| **Run this rule on** | **Received and sent mail**, **Received mail only**, or **Sent mail only**. Most rules only need received mail. |
| **Enabled** | A simple on/off toggle. Disabled rules are kept but never run. |

### Conditions, briefly

Conditions match on far more than just the sender. You can match on subject,
body, labels, attachments, **the time and day**, how often a sender mails you,
your **relationship** with the sender, **response-tracking state**, and **AI
signals** like urgency and category.

→ The full list: **[Conditions reference](./conditions.md)**

### Actions, briefly

When a rule matches, it can label, archive, star, mark read, forward, draft or
send a reply, unsubscribe, update response tracking, start a nudge, notify you,
and more. Actions within a rule run **in order**, top to bottom.

Rules send or draft replies, forward, unsubscribe and start nudges on new mail only. If an
email was already more than a day old when it reached MailPrism, your rules still sort it,
but they don't do those, unless you run the rules on it yourself, or the rule starts when
you [add or remove a label yourself](./conditions.md#label-changes).

→ The full list: **[Actions reference](./actions.md)**

## The order rules run in

When an email arrives, MailPrism doesn't run your rules at random. It sorts them
by **priority**, then works down the list.

:::warning Lower number = higher priority
Priority is a number, and **the lowest number runs first**. A rule with priority
**0** runs before a rule with priority **10**. `0` is the highest priority you can
set on a rule of your own. MailPrism's built-in filters
[run before all of your rules](#built-in-filters-run-first).
:::

So the running order is:

1. Sort every enabled rule by priority — **lowest number first**, with the built-in
   filters ahead of your own rules.
2. Evaluate each rule's conditions against the email, in that order.
3. When a rule matches, run its actions.
4. If a matching rule has **Stop processing** turned on, stop there for this
   email. Otherwise, keep going and let other matching rules run too.

### Stop processing

By default, an email can match — and be acted on by — several rules. **Stop
processing** changes that: once the rule matches, MailPrism runs its actions and
then stops evaluating any later (lower-priority) rules for that email.

:::tip Priority + Stop processing = control
Give a high-priority "VIP sender" rule a low priority number (e.g. `0`) and turn
on **Stop processing**. Important senders are then handled before any broad
catch-all rule of yours can archive or relabel them.
:::

### Built-in filters run first

The five filters under **Rules → Built-in** run before every rule you write, whatever
its priority. So a rule of your own can't hold them back, not even with priority `0` and
**Stop processing** on: a filter may already have labeled and archived the email. Your
rule still runs on that email afterwards. Without AI, only three of the five can act:
promotions, social notifications and newsletters.

If a built-in filter files mail that you want in your inbox:

- **For one sender**, leave them out of that filter with
  **[Undo + leave sender out](../analytics/rule-logs-and-undo.md#undo--leave-sender-out)**
  in the Rule Logs. If the entry has no such button, for example because the email went to
  Spam, [leave the sender out by hand](../analytics/rule-logs-and-undo.md#leave-a-sender-out-by-hand).
- **For that whole kind of mail**, turn the filter off under **Rules → Built-in**.

What each filter catches is in **[What runs from the moment you
connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

### What "matched" means

A rule matches when its conditions evaluate to true for the email. You combine
conditions with **AND**, **OR**, and **NOT**, and you can nest them into groups
for precise logic — for example *(From contains "amazon" OR "ebay") AND Subject
contains "shipped"*. The [Conditions reference](./conditions.md) covers this in
full.

## How often rules run

New customers start by watching, unless they choose otherwise. While **MailPrism is only
watching**, your rules match new mail and list what they would do, and none of their actions
run until you press **Start sorting** at the top of the dashboard.

MailPrism reacts to your mail in two ways, working together:

- **Gmail push notifications** — Gmail tells MailPrism the moment new mail arrives,
  and MailPrism processes it right away.
- **Scheduled catch-up runs** — MailPrism also checks for mail on a schedule, to
  catch anything a notification missed.

Sorting starts when you press **Start sorting**, or when you connect your Gmail account if you
chose to sort right away. Mail from before that is sorted only if you choose to sort it. See
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

### Catch-up frequency

The **Catch-up frequency** setting is in **Settings → Rule Defaults & Safety →
Execution Settings**. It has three options: **Every scheduled run (as often as your
plan allows)**, **Scheduled catch-up at most once per hour**, and **Scheduled catch-up
at most once per day**.

:::caution What this setting changes
**Catch-up frequency** only paces MailPrism's **scheduled catch-up run**. New mail is
processed as it arrives (unless **[quiet hours](#quiet-hours)** are active), whichever
option you pick. Choosing hourly or daily does **not** hold new mail back until the
next hour or day.
:::

The same **Execution Settings** card also lets you set a **cooldown** between catch-up
runs and the most catch-up runs in an hour.

### Quiet hours

If you turn on **Quiet Hours** (**Settings → Rule Defaults & Safety → Quiet Hours**),
quiet hours pause rule processing during the window. Quiet hours use the timezone from
your **Date & Time** settings.

:::note Quiet hours hold mail
Mail that arrives during quiet hours is held, and rules and tracking process it shortly
after the window ends — within about 15 minutes. Mail held for more than 7 days is
dropped without being processed.
:::

:::note Plan limits
How much MailPrism can process each month depends on your plan. See your current
limits and usage in **Billing** rather than relying on a number here. Rules also pause at a
daily and an hourly **action limit**. See
**[Execution limits](../account/preferences.md#execution-limits)**.
:::

## Where rules run: applies to

A rule can run on **all** your connected Gmail accounts or only **specific**
ones. Set this with the **Applies to** option when you build or edit a rule —
handy when a work-only or personal-only automation shouldn't touch your other
inbox.

### Received or sent mail

**Run this rule on** (in the rule builder's advanced options) picks which messages
the rule looks at:

| Option | Runs on |
|--------|---------|
| **Received and sent mail** | Everything |
| **Received mail only** | Mail sent to you |
| **Sent mail only** | Mail you send |

Narrowing it skips work on messages the rule doesn't care about.

## Managing your rules

The **Rules** page has four tabs:

<Screenshot
  src="/img/screens/rules/hub.webp"
  srcDark="/img/screens/rules/hub-dark.webp"
  alt="The Rules page: tabs for Active, Built-in, Muted and History, and rule cards showing conditions, actions, run counts and an on/off switch"
/>

| Tab | What's in it |
|-----|--------------|
| **Active** | The rules you created. **Enable or disable** a rule with its toggle, or **edit** or **delete** it. |
| **Built-in** | MailPrism's built-in filters, grouped by purpose. Turn each one on or off. Tracking and the auto-responder link out to their own settings pages. |
| **Muted** | Senders you've muted, with a **Mute a sender** option. Unmuting gives you a few seconds to undo. |
| **All · History** | Every rule, including built-in ones, with filters for **source** and **phase**. Open a rule's **history** to see its past runs and versions. |

Also on the page:

- **Create Rule** — opens the **[AI drafter](./building-with-ai.md)**, with a switch to
  the **Rule builder**.
- **Browse Templates** — the **[Rule library](./library.md)**.
- **More → Export Rules** — download your rules as a JSON file (for backup or
  moving between accounts).
- **More → Import Rules** — bring rules in from a JSON file. They arrive turned off.
  See **[Import & export rules](./import-export.md)**.

Built-in rules can be turned off, but not deleted.

### Pre-filter rules (advanced)

**Settings → Pre-Filter Rules** tunes which email **categories** MailPrism keeps out
of your action queue before tracking and rules look at them. It has two cards:

| Card | Who can edit | Applies to |
|------|--------------|------------|
| **Workspace overrides** | Workspace owners and admins (others see it read-only) | Everyone in the workspace |
| **Per-account overrides** | You | One of your connected Gmail accounts (pick it from the **Account** list) |

In each card you can:

- **Categories kept out of the action queue** — check more categories to filter, or
  uncheck a default to let it surface again.
- **Always treat as urgent** — add categories whose automated emails can still need action.
  The locked ones can't be removed. This doesn't override a
  [sender rule](../tracking/exemptions.md#the-four-modes) set to **Mute** or
  **Skip automated**.
- **Pre-filter enabled** — **Inherit (default)**, **On**, or **Off**.

Click **Save overrides** to apply. The most specific setting wins:
**account override → workspace override → system default**. An empty override simply
inherits the layer below it.

→ See **[Analytics & logs](../analytics.md)** for the audit trail and the undo
grace period.

## What's next

- **[Conditions reference](./conditions.md)** — every field and operator.
- **[Actions reference](./actions.md)** — every action and its options.
- **[Rule library](./library.md)** — start from a ready-made template.
- **[Best practices](./best-practices.md)** — keep rules reliable as they grow.
