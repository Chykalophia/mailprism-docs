---
sidebar_position: 2
title: Tracking Modes
description: Basic mode (zero-config, automatic) vs Advanced mode (custom labels and rules) — and how to switch between them.
---

# Tracking Modes

Response tracking runs in one of two modes. **Basic** is automatic and needs no setup;
**Advanced** trades that simplicity for full control. You choose under
**Settings → Tracking Labels → Tracking Mode**, and you can switch any time.

<Screenshot
  src="/img/screens/tracking/settings.webp"
  alt="Settings → Tracking Labels: Basic Mode and Advanced Mode cards, AI-powered filtering and label exclusivity switches"
/>

The two modes are **mutually exclusive** — turning one on turns the other off.

## Basic mode

Zero configuration. MailPrism tracks threads automatically based on **who sent the
last message**:

- **Incoming emails** become <span class="mp-pill mp-pill--red">Needs Action</span>.
- **When you reply**, the thread moves to <span class="mp-pill mp-pill--amber">Awaiting Reply</span>.
- **When they respond**, it returns to <span class="mp-pill mp-pill--red">Needs Action</span>.
- **Resolve** a thread when the conversation is complete.

This uses MailPrism's built-in **system labels** for the core states — you don't
create or manage any labels yourself.

### AI noise filtering

Basic mode includes an optional **AI-powered filtering** toggle (recommended). With it
on, MailPrism skips newsletters, notifications, and promotional mail that don't need a
response, so your **Needs Action** list stays meaningful instead of filling up with
noise. A CRITICAL alert from a sender you know, or an automated notice that needs
action from you, isn't treated as routine: once it's in **Needs Action** it stays
there — see
**[Teammates and alerts](./overview.md#teammates-and-alerts)**.

:::note AI filtering needs AI on
This toggle only does anything while AI is on and your plan includes it. With AI off, Basic
mode still tracks threads by direction — it just won't filter out the noise.
:::

→ See **[Response tracking overview](./overview.md)** for what each state means.

## Advanced mode

Full control. Instead of automatic direction-based tracking, you build your own
workflow:

- **Create custom tracking labels** for your specific needs.
- **Link them to Gmail labels** for two-way sync.
- **Use rules** to assign tracking labels automatically when emails match your
  conditions.

The built-in **system labels** for the core states are still available — in Advanced
mode you can map each one to a Gmail label of your choice.

→ Build the rules that drive Advanced mode with the
**[Actions reference](../rules/actions.md#response-tracking)**, and manage labels in
**[Tracking labels & sync](./labels-and-sync.md)**.

## Settings that apply to both modes

A few tracking settings work the same regardless of mode.

### Enforce label exclusivity

On by default. This prevents a single thread from carrying **both** a *Resolved* label
and an active tracking label in Gmail at the same time — so a conversation can't look
"done" and "still open" at once.

### When tracked emails are deleted

Choose what happens to tracking when a tracked email is trashed or deleted in Gmail:

| Option | What happens |
|--------|---------------|
| **Auto-resolve** *(default)* | The thread leaves active tracking immediately. |
| **Notify then resolve** | You get a notification first, then it resolves. |
| **Keep tracking** | Deletion doesn't change the tracking state. |

### Reopen on reply, After you reply, and AI label assignment

Three cards on the same page save **as soon as you flip them** — no Save button needed:

| Card | What it does |
|------|--------------|
| **Reopen on reply** | Brings a resolved conversation back when someone replies. Off by default. |
| **After you reply** | One toggle, **Keep it simple: any reply means Awaiting Reply**. Off (the default, recommended): if your reply asks them something, it waits on them; if you also promised them something by a date, it comes back to you once that date passes. On: every reply moves the conversation to <span class="mp-pill mp-pill--amber">Awaiting Reply</span>, nothing else. |
| **AI label assignment** | Lets AI pick a tracking label when none of your rules match (one AI call per such email). Your rules always run first. Only takes effect while AI is on and your plan includes AI analysis (Personal and up). |

:::tip Save your other changes
The mode switch and the other settings on this page (everything except the three cards
above) use the **Save Changes** button — those changes apply once you save.
:::

## Related

- **[Response tracking overview](./overview.md)** — the states and the Replies view.
- **[Tracking profiles](./profiles.md)** — tune what counts as needing a response.
- **[Tracking labels & sync](./labels-and-sync.md)** — system and custom labels.
- **[Tracking exemptions](./exemptions.md)** — skip routine mail entirely.
- **[Actions reference](../rules/actions.md#response-tracking)** — tracking actions for rules.
