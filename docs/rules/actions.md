---
sidebar_position: 3
title: Actions Reference
description: Every action a rule can take when it matches — plus the delay and cancel-if-replied options you can set in the builder.
---

# Actions Reference

When a rule's conditions match, it runs its **actions** — in order, top to bottom.
A single rule can run several actions together (for example: *apply a label*, then
*archive*, then *notify me*).

This page is the complete list of actions and the **options** you can set on each
action in the rule builder (a **delay** and **cancel if replied**, on actions that can
be scheduled).

:::tip How to read this page
Pick a group below, find the action you want, then check **[Action options](#action-options)**
for the controls that make it safer — a **delay** and **cancel if replied**.
:::

## Labels & organization

| Action | What it does |
|--------|---------------|
| **Apply Label** | Add a Gmail label |
| **Remove Label** | Remove a Gmail label |
| **Assign Tracking Label** | Apply a MailPrism response-tracking label |
| **Archive** | Remove the whole conversation from the inbox (kept in All Mail) |
| **Move to Trash** | Move the whole conversation to Trash, newer replies included |
| **Move to Spam** | Move the email to Gmail Spam, which also feeds Gmail's spam filter. MailPrism can't undo this; rescue an email with **Not spam** in Gmail |

## Email state

| Action | What it does |
|--------|---------------|
| **Mark as Read** / **Mark as Unread** | Change the read state |
| **Mark as Important** / **Mark as Not Important** | Change Gmail importance |
| **Add Star** / **Remove Star** | Toggle the star |

:::note Whole conversation or one email
**Apply Label**, **Remove Label**, **Archive**, **Move to Trash**, and the read and
importance actions act on the whole Gmail conversation the email is in, newer
replies included. **Add Star**, **Remove Star**, **Forward Email** and **Move to
Spam** act on the one email.
:::

## Replies & sending

:::caution These actions send mail from your account
Anything that forwards, sends, or replies goes out **from your Gmail**, only because
a rule you built told it to. **Create Draft Reply** is the safest choice — nothing
leaves until you send it. Test the rule first (see **[Testing rules](./testing.md)**).
:::

| Action | What it does |
|--------|---------------|
| **Forward Email** | Forward the email to another address — see **[Forward options](#forward-options)** |
| **Create Draft Reply** | Create a reply **draft** — nothing is sent; you review and send |
| **Send Auto-Reply** | Send a reply automatically |
| **Unsubscribe from Sender** | Attempt to unsubscribe from the sender |

**Create Draft Reply** and **Send Auto-Reply** use a **template** —
either a canned response or an AI-generated template. Build your templates in settings
before using these actions.

## Response tracking

Keep conversations organized automatically. See
**[Response tracking](../tracking/overview.md)**.

| Action | What it does |
|--------|---------------|
| **Track Response Needed** | Flag the thread as needing your response |
| **Mark Awaiting Reply** | Flag that you're waiting on someone else |
| **Resolve Conversation** | Mark the thread as handled |
| **Update Response State** | Set the thread state directly — **Needs Response** (the same state shown elsewhere as **Needs Action**), **Awaiting Reply**, **Pending**, **Resolved**, or **Snoozed** |
| **Reactivate Tracking** | Resume tracking a resolved thread |

:::note When a tracking action is skipped
**Track Response Needed**, **Mark Awaiting Reply** and **Resolve Conversation** are
skipped for an email when MailPrism's analysis of that same email has just moved
the thread to a different state. When the analysis leaves the thread where it
was, the rule's action runs. Your own manual
tracking-label changes outrank both. The rule's other actions still run.
:::

## Smart follow-ups

These start a follow-up flow on the email. See
**[Nudges & reminders](../tracking/nudges-and-reminders.md)** for how the flows work.

| Action | What it does |
|--------|---------------|
| **Start Nudge Flow** | Begin a nudge flow (a gentle follow-up sequence) |
| **Start Reminder Flow** | Begin a reminder flow |

## Notify

| Action | What it does |
|--------|---------------|
| **Send Me a Notification Email** | Email an alert about the match to the owner of the mailbox that holds the email: you, for mail in your own mailbox |

---

## Action options

Some action rows in the rule builder have a **delay** option. You'll find it on the
clock icon at the end of the action row.

### Which actions can be delayed

Only actions MailPrism can schedule show the clock icon:

| Can be delayed | No delay control |
|----------------|------------------|
| Apply Label · Remove Label · Mark as Read / Unread · Mark as Important / Not Important · Archive · Move to Trash · Add Star / Remove Star | Forward Email · Create Draft Reply · Send Auto-Reply · Send Me a Notification Email · Unsubscribe from Sender · all **Response tracking** actions · Assign Tracking Label · Start Nudge Flow · Start Reminder Flow · Move to Spam |

Actions without a delay control always run **right away**, when the rule matches.

### Delay

Wait a set time before the action runs. Choose an **amount** and a **unit** — all five
units save:

<span class="mp-pill mp-pill--gray">Minutes</span>
<span class="mp-pill mp-pill--gray">Hours</span>
<span class="mp-pill mp-pill--gray">Days</span>
<span class="mp-pill mp-pill--gray">Weeks</span>
<span class="mp-pill mp-pill--gray">Months</span>

A delayed action is **scheduled** — it runs later, not at match time.

### Cancel if replied

When an action is delayed, you can tell MailPrism to skip it if a reply lands first:

| Setting | Behavior |
|---------|----------|
| **Don't cancel** | Always run, even if someone replied |
| **Cancel if anyone replies** | Skip if *any* reply arrives |
| **Cancel if I reply** | Skip if *you* reply |
| **Cancel if sender replies** | Skip if the *sender* replies |

:::tip Following up when a conversation goes quiet
Open the email you sent and press **Nudge** on it. To be reminded yourself instead,
choose **Remind Me** from the arrow next to **Nudge**. Both wait between steps and
**stop by themselves when the other person replies** — see
**[Nudges & reminders](../tracking/nudges-and-reminders.md)**.

For delayed housekeeping, put a **delay** *and* **cancel if replied** on a schedulable
action — for example, **Apply Label** "Follow up" after 3 days, cancelled if the sender
replies.
:::

---

## Forward options

The **Forward Email** action forwards a matching email to a destination you've already
set up. In the rule builder you pick it from a dropdown that lists your **verified
forwarding addresses** and, if one has been set up for your account, your **ClickUp**
destination.

### Choosing a destination

| You set up… | …in |
|-------------|-----|
| **Email addresses** | Your forwarding-address settings (each must be verified before it appears in the dropdown) |
| **ClickUp channels** | A ClickUp destination set up for your account also appears in the same dropdown — see **[ClickUp](../integrations/overview.md#clickup)** (limited availability) |

So the destination is configured **once** in settings, then selected on the Forward
action.

:::note Slack isn't available yet
There's no Slack destination today — Slack is
**[coming soon](../integrations/overview.md#coming-soon)**.
:::

### Cleaning up what's forwarded

Once you pick a destination, the Forward action shows cleaning presets and a live
preview of exactly what will be sent:

| Preset | What's forwarded |
|--------|------------------|
| **Just the new message** (recommended) | The latest reply only — signatures and quoted history removed. |
| **Trim signatures only** | The quoted thread stays for context; the signature goes. |
| **Full email (no cleaning)** | The message exactly as received. |
| **Custom…** | Opens **Advanced cleaning**: remove signatures, remove quoted text (or keep 1–3 prior replies), and clean the subject line. |

None of these presets uses AI. AI cleaning, summaries and action items for forwarded
emails are switched off right now. Rules that use them still forward, without the AI. See
**[Billing → AI email cleanup](../account/billing.md#ai-email-cleanup)**.

### Attachments

When a rule forwards to an email address, the email's attachments go along. That's the
default, also for rules you made before this switch was added. To send only the text, turn
off **Include attachments**, below the cleaning presets.

- **Up to 25 MB.** That's the most Gmail sends, and it counts the text, files and pictures
  together. A file that doesn't fit is left out. The rest is still sent.
- **You can see what's missing.** The forward lists each file that was left out, above the
  email's text. The rule's entry in **[Rule Logs](../analytics/rule-logs-and-undo.md)** says
  so too.
- **Cleaning removes pictures in the text.** If you remove signatures or quoted text,
  attached files still go along, but pictures shown inside the text don't.

### Sending it later

The **Forward Email** action has no delay option. To forward an email some time after it
arrives, add an **Email Age** condition with **greater than** to the rule: see
**[Time-based fields](./conditions.md#time-based-fields)**. To choose yourself when an
email goes out, use a rule that forwards each email you put a label on: see
**[A label that forwards](../integrations/forward-multiple-emails-gmail.md#way-2-a-label-that-forwards-in-mailprism)**.

---

→ Next: **[Import & export rules](./import-export.md)** · **[Rule Library](./library.md)** ·
**[Best practices](./best-practices.md)**
