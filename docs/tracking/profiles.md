---
sidebar_position: 3
title: Tracking Profile Settings
description: Fine-tune which senders MailPrism tracks from the Tracking Profile settings page — categories, per-sender rules, and suggested rules.
---

# Tracking Profile Settings

Most people never need to touch this — the defaults handle a normal inbox. The
**Tracking Profile** settings page is where you go when MailPrism is tracking things it
shouldn't (or skipping things it should), and you want to tune that per sender.

<Screenshot
  src="/img/screens/tracking/profile.webp"
  alt="Settings → Tracking Profile: category chips for automated email that still needs you, and the Sender Rules list"
/>

You'll find it under **Settings → Tracking Profile**. Its job is simple: *mute the
noise, keep the signal*.

:::note This page tunes tracking — it doesn't replace it
If you just want sensible tracking with no setup, the **Basic** mode covers it (new mail
is added by itself only with AI on) — see the
**[Response tracking overview](./overview.md)** and **[Tracking modes](./modes.md)**. To
choose labels, modes, and sync, see **[Settings → Tracking](./labels-and-sync.md)**.
:::

## What you can set here

The Tracking Profile page has three sections.

### Categories

A short whitelist of AI **categories** whose automated emails can still be tracked, when
AI finds that they need something from you. Edit it as a set of chips. This list doesn't
override a sender rule set to **Mute** or **Skip automated**.

### Sender rules

The heart of the page: a list of **per-sender rules** that decide how MailPrism treats
mail from a given sender or subject pattern. Each rule has a **mode**:

| Mode | What it does |
|------|--------------|
| **Mute** | Don't track matching mail, unless its subject has urgent words like *breach* or *payment failed* |
| **Mute first only** | Don't track the first message of each new thread, with the same exception; replies are tracked as normal |
| **Skip automated** | Never track automated emails, alerts included; emails that a person wrote are tracked as usual |
| **Always track** | Track matching mail even when it looks automated, if AI finds that it needs something from you. If you've never written to the sender, an email is listed under **[Untracked](../inbox/replies.md#the-untracked-list)** instead, when AI finds that it only needs a reply. To have those tracked too, mark the sender **Trusted** in **[Contacts](../contacts/categories-and-relationships.md#contact-status)**. |

You add and edit these on dedicated **New** and **Edit** pages (no pop-ups), and you can
match on a **sender pattern**, a **subject pattern**, and scope a rule to specific Gmail
accounts. Deleting a rule uses an inline **Undo** so you can change your mind.

:::tip This is the same feature as Exemptions
These per-sender rules are MailPrism's **tracking exemptions** — the way you keep noisy
senders out of tracking. For the full reference, see **[Exemptions](./exemptions.md)**.
:::

### Suggested Rules

When MailPrism notices a pattern — mail you always resolve without replying, or
senders you keep pulling back out of **Untracked** — it shows a suggestion in the
**Suggested Rules** card, with the reason. For each suggestion you can:

| Button | What happens |
|--------|--------------|
| **Apply** (**Apply as mute** or **Always surface**) | Creates the rule. Only workspace owners and admins can apply. |
| **Not now** | Hides it for now — it may come back later |
| **Never suggest this** | Hides it for good |

If there's nothing to suggest, the card has nothing to act on.

## What this page is *not*

The name "Tracking Profile" can sound like a full rulebook editor — one where you'd
define *needs-response conditions*, *per-state Gmail labels*, *actions that run on each
state transition*, and *auto-resolve timers*, all bundled into named, switchable
profiles.

:::caution A full profiles editor isn't available in the app
MailPrism's engine has a richer profile model under the hood, but there's **no in-app
editor** for needs-response conditions, per-state labels, state-transition actions, or
auto-resolve rules today. What you can configure is on this page (categories +
per-sender rules) and on **[Settings → Tracking](./labels-and-sync.md)** (modes, labels,
and sync).
:::

## Related

- **[Response tracking overview](./overview.md)** — the states and the Replies view.
- **[Tracking modes](./modes.md)** — Basic vs. Advanced tracking.
- **[Tracking labels & sync](./labels-and-sync.md)** — map states to Gmail labels and sync both ways.
- **[Exemptions](./exemptions.md)** — keep noisy senders out of tracking entirely.
- **[Nudges & reminders](./nudges-and-reminders.md)** — automatic follow-ups.
