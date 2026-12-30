---
sidebar_position: 1
title: Response Tracking Overview
description: What response tracking is, the states a conversation moves through, the Replies view, and how emails get tracked.
---

# Response Tracking Overview

Some emails aren't chores to file — they're conversations that need to *move*.
**Response tracking** watches your threads and tells you whose turn it is, so nothing
important goes quiet without you noticing.

:::note It tracks *conversations*, not opens
Response tracking is about the **state of a thread** — whether it's waiting on you,
waiting on them, or done. It does **not** track whether someone opened or read your
email. There are no read receipts or open/click pixels.
:::

## The states a thread can be in

Every tracked conversation carries one state at a time. As people reply, MailPrism
moves the thread between these states for you.

| State | What it means |
|-------|---------------|
| <span class="mp-pill mp-pill--red">Needs Action</span> | The thread is waiting on **you** — a reply or an action. |
| <span class="mp-pill mp-pill--amber">Awaiting Reply</span> | You've responded; now you're waiting on **someone else**. |
| <span class="mp-pill mp-pill--blue">Pending</span> | In progress — neither side is clearly blocked right now. |
| <span class="mp-pill mp-pill--green">Resolved</span> | Handled and closed out. |
| <span class="mp-pill mp-pill--gray">Snoozed</span> | Set aside until later, so it's out of your way for now. |

You can match on a thread's state in your automations — see
**[Conditions reference](../rules/conditions.md#response-tracking)**.

## The Replies view

Open **Replies** in the sidebar for a quick list of what needs you and what you're
waiting on. It's the inbox narrowed to tracked conversations, with the same rows,
chips and actions. See **[Inbox overview](../inbox/overview.md#views)**.

For the full tracking workspace, with state filters, sources, holds and analytics,
open the **Replies page**: click a reply card on the dashboard, or press **G** then
**R**. It's a split view, with tracked threads on the left and the selected
conversation on the right.

<Screenshot
  src="/img/screens/tracking/replies.webp"
  srcDark="/img/screens/tracking/replies-dark.webp"
  alt="The Replies view: tracked conversations filtered to Needs Action on the left, and the open conversation with a Why this needs your action note"
/>

A row of tabs across the top, each with a **live count**, filters the list by state —
plus an **Untracked** queue, which isn't a state (see below):

<span class="mp-pill mp-pill--gray">All</span>
<span class="mp-pill mp-pill--red">Needs Action</span>
<span class="mp-pill mp-pill--amber">Awaiting Reply</span>
<span class="mp-pill mp-pill--blue">Pending</span>
<span class="mp-pill mp-pill--green">Resolved</span>
<span class="mp-pill mp-pill--violet">Untracked</span>

**Untracked** lists emails that need something from you, but that MailPrism didn't track
because you've never written to the sender. It isn't a list of everything that was left out:
a first email that only asks for a reply, for example, just stays in your inbox. For each one you can **Track & trust sender** (track it, and
add the sender to your trusted contacts) or **Dismiss** it.

The **Needs Action** count is the one that follows you around — it's the badge you'll
see elsewhere in the app, because it's the work that's genuinely waiting on you.

From a tracked thread you can do the same things you'd do in the inbox — reply, archive,
label, nudge — plus **Resolve** it once the conversation is done. If you've connected
more than one Gmail account, the account filter and search work here too.

→ More on the split view and per-email actions: **[Inbox overview](../inbox/overview.md)**

## How emails enter tracking

A conversation can start being tracked in several ways:

| Path in | What triggers it |
|---------|------------------|
| **A rule** | A rule you built runs a tracking action (for example, *Track response needed*). |
| **Manually** | You mark a thread yourself from the inbox or Replies view. |
| **Label import** | You sync a Gmail label you already use into MailPrism's tracking. |
| **AI** | When AI is on and your plan includes it, MailPrism reads a new thread and decides whether it needs you. It adds mail from people you've written to before or marked **Trusted**. Otherwise, you, a rule, or a linked Gmail label adds it to tracking. |

A first email from someone new stays in your inbox, and AI usually doesn't track it. If it
needs an answer, press **Track**, or make a rule with *Track response needed* for such mail,
like messages from your website's form.

Without AI, an incoming email isn't tracked by itself. Once a thread is tracked, your
replies and theirs move it between states whatever your plan. See
**[Tracking modes](./modes.md)** for what each plan gets.

:::note When AI is used
The AI parts of tracking — reading a thread to judge its state, or filtering out
newsletters and notifications — only run while AI is on and your plan includes it. To
judge a thread, MailPrism sends each message's sender, recipients, date, and text, plus
your own address. With AI off, new threads are tracked only by your rules, your Gmail
labels and manual actions, and tracked threads still move on as you and they reply. The Free plan has no AI, unless you're a
member of a team workspace whose owner is on a paid plan, which uses the team's AI
allowance.
:::

## Resolving and auto-resolution

A thread leaves your active lists when it's **resolved**. You can resolve a
conversation by hand at any time — but MailPrism can also do it for you:

- **When you reply**, the thread can move on automatically (it's no longer waiting on
  you).
- **After a quiet stretch**, an old conversation can resolve itself so stale items
  don't pile up.

These auto-resolution rules, plus what happens when a tracked email is deleted, are
controlled in your tracking settings — see **[Tracking modes](./modes.md)**.

### Teammates and alerts

When AI judges a thread's state, a few situations are handled specially:

- **A teammate wrote last.** If someone from your organisation sent the latest message
  to someone outside it, and nothing in the thread is put to you by name, the thread
  stays <span class="mp-pill mp-pill--amber">Awaiting Reply</span> — it's waiting on the
  other side, not on you (unless it's a closing note, below).
- **A teammate closed it out.** If that teammate's message is a short closing note
  ("thanks, all set") with nothing left open, the thread is
  <span class="mp-pill mp-pill--green">Resolved</span>. This is an automatic resolve,
  so a later reply from the other side reopens it even with **Reopen on reply** off
  (that setting only covers conversations you resolved yourself).
- **Alerts and notices that need you.** A **CRITICAL** alert from a sender you know,
  and an automated notice that needs action from you (for example, "sign in to view a
  message"), stay in <span class="mp-pill mp-pill--red">Needs Action</span> instead of
  being resolved as routine notifications.

## Related

- **[Tracking modes](./modes.md)** — Basic vs Advanced.
- **[Tracking profiles](./profiles.md)** — fine-tune what counts as needing a response.
- **[Tracking labels & sync](./labels-and-sync.md)** — link tracking states to Gmail labels.
- **[Tracking exemptions](./exemptions.md)** — skip routine, FYI mail.
- **[Nudges & reminders](./nudges-and-reminders.md)** — follow up on stalled threads.
- **[Auto-responders](./auto-responders.md)** — vacation and after-hours replies.
- **[Actions reference](../rules/actions.md#response-tracking)** — the tracking actions a rule can run.
