---
sidebar_position: 3
title: Actions Reference
description: Every action a rule can take when it matches — plus the delay and cancel-if-replied options you can set in the builder.
---

# Actions Reference

When a rule's conditions match, it runs its **actions** — in order, top to bottom.
A single rule can run several actions together (for example: *apply a label*, then
*archive*, then *notify me*).

<WatchingNote />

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
| **Archive** | Remove the whole conversation from the inbox (kept in All Mail). With a delay, only the email that matched leaves it |
| **Move to Trash** | Move the email that matched to Trash. The rest of the conversation stays |
| **Move to Spam** | Move the email to Gmail Spam, which also feeds Gmail's spam filter. MailPrism can't undo this; rescue an email with **Not spam** in Gmail |

## Email state

| Action | What it does |
|--------|---------------|
| **Mark as Read** / **Mark as Unread** | Change the read state |
| **Mark as Important** / **Mark as Not Important** | Change Gmail importance |
| **Add Star** / **Remove Star** | Toggle the star |

:::note Whole conversation or one email
**Apply Label**, **Remove Label**, **Archive**, and the read and importance actions
act on the whole Gmail conversation the email is in, newer replies included.
**Move to Trash**, **Move to Spam**, **Add Star**, **Remove Star** and **Forward
Email** act on the one email.

An action with a **delay** acts only on the email that matched, not on the rest of its
conversation. The rule's other actions still act as above.

**Move to Trash** never takes a draft, or an email you sent, unless you sent it to
yourself and it's in your inbox. The Rule Logs say when it left one alone.
:::

## Replies & sending

:::caution These actions send mail from your account
Anything that forwards, sends, or replies goes out **from your Gmail**, only because
a rule told it to. If you give other people in your workspace **Read & Write** or **Full
Control**, or **Write** or **Control** under **Individual Access**, it can be one of their
rules too. **Create Draft Reply**
is the safest choice —
nothing leaves until you send it. Test the rule first (see **[Testing rules](./testing.md)**).
:::

| Action | What it does |
|--------|---------------|
| **Forward Email** | Forward the email to another address — see **[Forward options](#forward-options)** |
| **Create Draft Reply** | Create a reply **draft** — nothing is sent; you review and send |
| **Send Auto-Reply** | Send a reply automatically |
| **Unsubscribe from Sender** | Attempt to unsubscribe from the sender |

**Create Draft Reply** and **Send Auto-Reply** use a quick reply or an AI template from
**Settings → Email Templates**. With **AI Generated (no template)**, the AI writes each
reply itself.

**Send Auto-Reply** needs a plan with AI, yours or your team's, and AI processing allowed
in **Settings → Privacy → AI Data Processing**, even with a quick reply: the AI first checks that the
email should get an automatic reply. **Create Draft Reply** with a quick reply works on
every plan.

- **If AI advises against a Send Auto-Reply,** nothing is sent and no draft is saved. You get a
  notification with the reason, and the rule doesn't try that email again.
- **Where the reply goes.** Some emails ask for answers at another address than the one they
  came from, as many website contact forms do. A draft is addressed to that person. A reply
  that would be sent by itself waits in your Gmail drafts instead, and you get a notification,
  because anyone can write any address there. Check the address, then send it.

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
| **Start Nudge Flow** | Begin a nudge flow (a gentle follow-up sequence) on an email you sent |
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

Actions without a delay control run **right away**, when the rule matches.

Some actions run on new mail only: **Forward Email**, **Create Draft Reply**, **Send
Auto-Reply**, **Unsubscribe from Sender** and **Start Nudge Flow** skip an email that was
already more than a day old when it reached MailPrism. The rule's other actions still run.
There are two exceptions: when you run your rules on an email yourself, for example with
**Reprocess**, and when a rule starts because you added or removed a label yourself: see
**[Label changes](./conditions.md#label-changes)**.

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
forwarding addresses**.

### Choosing a destination

| You set up… | …in |
|-------------|-----|
| **Email addresses** | Your forwarding-address settings (each must be verified before it appears in the dropdown) |

So the destination is configured **once** in settings, then selected on the Forward
action.

:::note Slack isn't available yet
There's no Slack destination today — Slack is
**[coming soon](../integrations/overview.md#coming-soon)**.
:::

### Cleaning up what's forwarded

Once you pick a destination, the Forward action shows cleaning presets and a live
preview of the text that will be sent:

| Preset | What's forwarded |
|--------|------------------|
| **Just the new message** (recommended) | The latest reply only — signatures and quoted history removed. |
| **Trim signatures only** | The quoted thread stays for context; the signature goes. |
| **Full email (no cleaning)** | The whole message, with nothing removed. If the email also has a plain-text version, that's the one that is sent, so it can look plainer than the original. |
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
**[Time-based fields](./conditions.md#time-based-fields)**. This works for mail that
reached MailPrism within a day of arriving in Gmail. To choose yourself when an
email goes out, use a rule that forwards each email you put a label on: see
**[A label that forwards](../integrations/forward-multiple-emails-gmail.md#way-2-a-label-that-forwards-in-mailprism)**.

---

→ Next: **[Import & export rules](./import-export.md)** · **[Rule Library](./library.md)** ·
**[Best practices](./best-practices.md)**
