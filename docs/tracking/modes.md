---
sidebar_position: 2
title: Tracking Modes
description: Basic mode (built-in system labels, no setup) vs Advanced mode (custom labels and rules), what puts new mail in Needs Action on each plan, and how to switch.
---

# Tracking Modes

Response tracking runs in one of two modes. **Basic** needs no setup;
**Advanced** trades that simplicity for full control. You choose under
**Settings → Tracking Labels → Tracking Mode**, and you can switch any time.

<Screenshot
  src="/img/screens/tracking/settings.webp"
  alt="Settings → Tracking Labels: Basic Mode and Advanced Mode cards, a note on when AI tracks new mail, and the label exclusivity switch"
/>

The two modes are **mutually exclusive** — turning one on turns the other off.

## Basic mode

No setup. MailPrism uses its built-in **system labels** for the core states, so you
don't create or manage any labels yourself. It makes the *Needs Action*, *Awaiting Reply*
and *Resolved* labels in Gmail for you, in one Gmail account per workspace. While
**MailPrism is only watching**, it makes no new labels. If you're new, your
tracking then shows only in MailPrism.

### How new mail gets into Needs Action

A new conversation goes on your <span class="mp-pill mp-pill--red">Needs Action</span>
list in one of these ways:

- **AI reads it** and finds that it needs something from you. This needs AI: see the table
  below.
- **You track it yourself**: mark it from the inbox or the Replies view, or press
  **Track & trust sender** in the **Untracked** list.
- **A rule of yours** runs a tracking action, such as *Track response needed*. See the
  **[Actions reference](../rules/actions.md#response-tracking)**.
- **You label it in Gmail** with the *Needs Action* label MailPrism made, or the one you
  linked instead (see
  **[Tracking labels & sync](./labels-and-sync.md#bidirectional-gmail-sync)**).

With AI, one kind of email waits for your word: an email from somebody you've never written
to or marked **Trusted**, when AI finds that it only needs a reply. It's listed under
**[Untracked](../inbox/replies.md#the-untracked-list)** instead, also when you've written to
somebody else at the same company. To put new enquiries on the list without a press, use a
rule that catches them, for example by your website form's address or a word in the subject.

AI adds a new email only when it's addressed to you: **To** or **Cc** holds your connected
Gmail address, or one that you have under **Send mail as** in Gmail.

- **Clients write to another address of yours,** like info@? Add it to **Send mail as** in
  Gmail, and MailPrism counts it as yours within about an hour.
- **Mail to a group, or forwarded from another account,** isn't added by itself unless you
  add that address too. Otherwise, track it yourself, or make a rule: **To (Email)** ·
  *contains* · that address, with **Track Response Needed**.

Without AI, an incoming email does **not** go on the list by itself. MailPrism doesn't
track a new conversation just because someone wrote to you.

| Your plan | New mail that needs you |
|-----------|-------------------------|
| **Free** | Not added by itself: the Free plan has no AI. Track it yourself, or with a rule. |
| **Free member of a paid team** | Added by AI, using the team's AI allowance, while AI is on in **Settings → Privacy → AI Data Processing**. |
| **Personal, Pro, Team or Enterprise** | Added by AI, while AI is on in **Settings → Privacy → AI Data Processing**. |

AI adds new mail to the list only while at least one of your active rules uses AI. The built-in
filters do, so keep at least one of them on, or have an AI rule of your own.

AI also stops adding new mail while **AI Data Processing** is off, and once the month's
**AI Analyses** run out (your plan's, or your team's on a paid team: see
**[Usage](../account/billing.md#usage)**). Requests your own AI key answers don't add to
that count, but once it's used up, AI stops even with a key. AI starts again only when
both hold: AI Data Processing is on, and analyses are left, which they are again after
the count resets on the 1st of the month. Mail that arrived in between isn't added later
by itself: track it yourself if it needs you.

### Once a conversation is tracked

From then on, MailPrism moves it by **who sent the last message**, with or without AI:

- **When you reply**, it moves to <span class="mp-pill mp-pill--amber">Awaiting Reply</span>
  (the **After you reply** setting below can change this).
- **When they write back**, it returns to <span class="mp-pill mp-pill--red">Needs Action</span>.
  With AI on, MailPrism reads their message first, so an FYI that asks nothing of you
  can leave it waiting on them. A rule with **Track Response Needed** that catches
  their message still puts it on **Needs Action**.
- **Resolve** it when the conversation is complete.

### Filtering out noise

With AI on, MailPrism skips newsletters, notifications, promotional mail and cold
pitches that don't need a response, so your **Needs Action** list stays meaningful
instead of filling up with noise. A CRITICAL alert from a sender you know, or an
automated notice that needs action from you, isn't treated as routine: once it's in
**Needs Action** it stays there. See
**[Teammates and alerts](./overview.md#teammates-and-alerts)**. To tune what counts as
noise, use **[Tracking profiles](./profiles.md)**: an **Always track** sender rule lets
that sender's mail past these filters, if AI finds that it needs something from you. If
you've never written to the sender, an email is listed under
**[Untracked](../inbox/replies.md#the-untracked-list)** instead, when AI finds that it only
needs a reply. To have those tracked too, mark the sender **Trusted** in
**[Contacts](../contacts/categories-and-relationships.md#contact-status)**. An email that
AI takes for a cold pitch still isn't tracked.

→ See **[Response tracking overview](./overview.md)** for what each state means.

## Advanced mode

Full control. New mail still reaches Needs Action the same ways as in Basic mode, and on
top of that you build your own workflow:

- **Create custom tracking labels** for your specific needs.
- **Link them to Gmail labels** for two-way sync.
- **Use rules** to assign tracking labels automatically when emails match your
  conditions.

A default tracking label or **AI label assignment** can also track an email that would
otherwise wait under **Untracked**.

The built-in **system labels** for the core states are still available — in Advanced
mode you can map each one to a Gmail label of your choice.

→ Build the rules that drive Advanced mode with the
**[Actions reference](../rules/actions.md#response-tracking)**, and manage labels in
**[Tracking labels & sync](./labels-and-sync.md)**.

## Settings that apply to both modes

These settings work the same in both modes, except **AI label assignment**, which is only
in Advanced mode.

### Enforce label exclusivity

On by default. This prevents a single thread from carrying **both** a *Resolved* label
and an active tracking label in Gmail at the same time — so a conversation can't look
"done" and "still open" at once.

### When tracked emails are deleted

Choose what happens to tracking when a tracked email is trashed or deleted in Gmail,
or its whole conversation is moved to Spam:

| Option | What happens |
|--------|---------------|
| **Auto-resolve** *(default)* | The thread leaves active tracking immediately. |
| **Notify then resolve** | You get a notification first, then it resolves. |
| **Keep tracking** | Moving the conversation to Spam changes nothing. After you trash or delete an email, its thread can still be resolved, for example when you open **Replies**. |

### Reopen on reply, After you reply, and AI label assignment

Three cards on the same page save **as soon as you flip them** — no Save button needed:

| Card | What it does |
|------|--------------|
| **Reopen on reply** | Brings a resolved conversation back when someone replies. Off by default. |
| **After you reply** | One toggle, **Keep it simple: any reply means Awaiting Reply**. Off (the default, recommended): if your reply asks them something, it waits on them; if you also promised them something by a date, it comes back to you once that date passes. On: every reply moves the conversation to <span class="mp-pill mp-pill--amber">Awaiting Reply</span>, nothing else. |
| **AI label assignment** | Advanced mode only. Lets AI pick a tracking label when none of your rules match (one AI call per such email). Your rules always run first. Only takes effect while AI is on and your plan includes AI analysis (Personal and up). |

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
