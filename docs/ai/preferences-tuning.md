---
sidebar_position: 5
title: Preferences & Tuning
description: Dial in how MailPrism's AI behaves — confidence, auto-apply, dry-run, learning, and notifications.
---

# Preferences & Tuning

MailPrism's AI works out of the box, but you can shape how cautious or hands-off it is.
The controls live in two places in **Settings**: **Rule Defaults & Safety** (how AI acts
on your mail) and **Privacy** (what AI is allowed to learn and process).

<Screenshot
  src="/img/screens/rules/defaults-safety.webp"
  alt="Settings → Rule Defaults & Safety: manual AI label approval, dry run mode, rule problem alerts, and the AI confidence cutoff"
/>

:::info Needs AI on
None of the AI settings below apply while AI is turned off (**Settings → Privacy →
AI Data Processing**) or on the Free plan, which doesn't include AI analysis. **Dry run
mode** and **Rule problem alerts** are general rule settings and still work. See
**[AI privacy & consent](./privacy-and-consent.md)** for how consent works.
:::

## How sure the AI has to be

In **Settings → Rule Defaults & Safety → AI Configuration**, **AI confidence cutoff**
starts **off**: an AI condition matches whatever the confidence. Turn it on, and AI
conditions match only when the AI is at least as sure as **Minimum confidence** says. The
slider runs from **50%** to **100%** in steps of 5. Click **Save Defaults** when you're done.

- **Higher** (e.g. 90%+) — fewer wrong matches, but AI conditions may miss borderline mail.
- **Lower** (e.g. 60–70%) — catches more, at the cost of the odd wrong call.
- **85%** is where the slider starts, and a good first choice for most people.

## Let the AI act — or just watch

Two switches in **Rule Defaults & Safety → Safety Settings** decide how much your rules
do on their own. **Watch first**, the choice that's already picked when a new customer connects
Gmail, is **Dry run mode** switched on. **Start sorting**, on the dashboard, switches it off.
See
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

Dry run mode holds your own rules, the built-in filters and spam protection, and the replies
of an **[auto-responder](../tracking/auto-responders.md)**. Reply labels that are already in
your Gmail keep following your conversations. When you switch it off, mail that arrived while
it was on stays where it is.

| Setting | What it does |
|---------|--------------|
| **Manual AI label approval** | When **on**, rules that use AI conditions show in the rule history, but none of their actions run: no labels, no archiving, no replies. Rules without AI conditions still run. It starts **off**. |
| **Dry run mode** | MailPrism only watches: rules, built-in filters and spam protection show in the **Rule Logs** what they *would* do, and none of it happens. Good for trying a setup before it touches real mail. |

:::tip Try dry-run first
Turning on **Dry run mode** is the safest way to trial new automations. Watch the
**Rule Logs** to see exactly what *would* have happened, then switch it off once you
trust the results.
:::

## Stay informed

Also in **Rule Defaults & Safety → Safety Settings**:

- **Rule problem alerts** — get a notification in the app when a rule can't finish its
  actions. It's the same switch as **Rule problems and AI replies** under
  **Settings → Notifications**.

## What the AI is allowed to learn

In **Settings → Privacy**, you control how much MailPrism learns about you:

| Setting | What it does |
|---------|--------------|
| **Pattern Learning** | The master switch for learning from your habits. With it on, you can choose what to watch — **archives**, **labels**, **stars**, and (optionally) **deletes**. |
| **Classification Feedback** | A link to review and undo the corrections you've given the AI. |

Turning **Pattern Learning** off stops MailPrism from learning new patterns entirely.
For the full picture — including the activity log, data export, and deletion — see
**[Privacy & Security](../help/privacy-security.md)**.

## Keep results consistent

A few habits keep AI behaving predictably as your mail changes:

- **Turn on the AI confidence cutoff, or raise it,** if a smart rule is acting on mail it shouldn't.
- **Pair AI signals with plain conditions** — see
  **[Best practices](../rules/best-practices.md#combine-ai-with-plain-conditions)**.
- **Check the Rule Logs** after a change; they capture the AI's reasoning so you can see
  *why* a rule fired.

→ Next: **[Writing profiles](./writing-profiles.md)** · **[Smart rules](./smart-rules.md)**
