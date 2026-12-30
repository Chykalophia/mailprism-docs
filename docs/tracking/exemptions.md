---
sidebar_position: 5
title: Exemptions
description: Mute the noise — per-sender and per-domain rules that skip tracking, skip only automated emails, or let a sender past MailPrism's filters, with retroactive cleanup.
---

# Exemptions

Some senders generate a lot of mail that doesn't need a reply — weekly digests,
automated reports, bot reviews, FYI notifications. **Exemptions** (managed under
**Settings → Tracking Profile**) are per-sender and per-subject rules that tell
MailPrism's response tracking how to treat that mail, so the **Needs Action** list stays
meaningful.

<Screenshot
  src="/img/screens/tracking/profile.webp"
  alt="The Tracking Profile page; sender rules are listed under Sender Rules, each with History, Edit, Retroactive and Delete links"
/>

MailPrism ships with **curated defaults** that handle most of the common noise. You only
need exemptions when you want to tune behaviour for a specific sender.

:::note Exemptions vs. tracking
Exemptions shape what *enters* tracking. For how tracked threads move and resolve, see
**[Tracking modes](./modes.md#once-a-conversation-is-tracked)**; to map states to Gmail labels, see
**[Tracking labels & sync](./labels-and-sync.md)**.
:::

## How a rule matches

Each exemption matches on any combination of three patterns (at least one is required):

| Pattern | Matches on |
|---------|------------|
| **Sender** | `user@domain.com` for one address, or `@domain.com` for any sender at that domain. |
| **Subject** | A substring of the subject (case-insensitive), or the full subject when **exact match** is on. |
| **From display name** | The sender's display name — useful for splitting a bot from a human on the same address (e.g. `[bot]` matches "Renovate [bot]" but not the person). |

Rules can apply to **all accounts** in your workspace, or to **specific Gmail accounts**
only. A **priority** decides order when several rules could match — lower runs first.

## The four modes

A rule's **mode** decides what happens when a matching email arrives.

| Mode | What it does |
|------|--------------|
| **Mute** | Skip state evaluation entirely — the email never gets a tracking state. Best for high-noise senders you trust. |
| **Mute first only** | Skip the first message of a new thread; replies track normally. |
| **Skip automated** | Never track automated emails from this sender, whatever the subject says. Emails that a person wrote are tracked as usual. |
| **Always track** | Track this sender's emails even when they look automated, if AI finds that they need something from you. For senders that MailPrism's filters leave out by mistake. If you've never written to the sender, an email is listed under **[Untracked](../inbox/replies.md#the-untracked-list)** instead, when AI finds that it only needs a reply. To have those tracked too, mark the sender **Trusted** in **[Contacts](../contacts/categories-and-relationships.md#contact-status)**. If AI takes the email itself for cold outreach, it still isn't tracked. |

Apart from your own rules and tracking labels, MailPrism starts tracking an incoming email
only when AI finds that it needs something from you, whichever mode you pick. The Free plan
has no AI: see **[Tracking modes](./modes.md#how-new-mail-gets-into-needs-action)**.

:::info Three rules from setup leave people you know alone
**Order / shipping confirmations**, **Password reset / verify email** and **Out-of-office
auto-replies** go by the subject. They don't apply to new email from people you've written to,
or from others at their company. A shared provider like gmail.com doesn't count as a company.
Automatic replies stay muted. Automatic addresses, like no-reply@, stay muted too, unless
you've written to that very address.

A rule that you make yourself applies to everybody. So does one of these three once you
change its words or add a sender to it.
:::

:::info Which urgent emails still get past a rule
**Mute** and **Mute first only** step aside when the subject has urgent words, such as
*breach*, *suspended*, or *payment failed*. Those emails are handled as usual.

**Skip automated** has no such exception: an automated security or payment alert from that
sender isn't tracked. If you need to act on a sender's alerts, don't use this mode for it.
Only in Advanced mode, a default tracking label or **AI label assignment** can still put a
tracking label on one.

None of the modes moves or deletes an email. They only decide whether MailPrism tracks it
by itself: a rule of your own with **Track Response Needed** still tracks it.
:::

## The audit view ("Why this fired")

Every exemption keeps a history of its recent decisions, reachable from the rule's
**History** link (only the workspace owner can open it). Each entry shows the timestamp,
what the rule did (**Not tracked**, **Not tracked if automated**, **Always tracked**, or
**Past email untracked**), and the email it acted on.

Each rule also shows a **match counter** — how many times it has fired and when it last
did — so you can spot rules that are doing nothing, or doing too much. Older audit
entries are pruned after 90 days.

## Retroactive apply

A new exemption normally affects **new** mail only. **Retroactive apply** runs the rule
against emails you've **already** received and untracks the matches — handy after you add
a rule for a sender that's been cluttering your Needs Action list for weeks.

Before it runs, MailPrism shows you a **preview**: how many emails match and a few example
subjects, so you understand the blast radius.

:::caution Retroactive is one-way
Untracking is not automatically reversed if you later change or delete the rule — you'd
re-track those threads manually from the inbox.

It also untracks matching email from people you've written to, even with the three rules
from setup that leave their new email alone. Look at the example subjects first.
:::

### Retroactive only works on Mute rules

Retroactive apply is available for **Mute** and **Mute first only** rules — the ones that
*skip* tracking, so there's a clear "untrack these past emails" action.

It is **not** available for **Skip automated** or **Always track**, because those rules
only change how *new* emails are handled. To clean up history for one of those senders,
temporarily switch the rule to **Mute**, run Retroactive, then switch it back. Check the
preview first: this untracks every open conversation that matches, including emails that
a person wrote and ones with urgent words in the subject.

## Related

- **[Tracking profiles](./profiles.md)** — the categories and sender rules that decide what gets tracked, and suggestions for new rules.
- **[Tracking labels & sync](./labels-and-sync.md)** — designate Gmail labels and sync both ways.
- **[Response tracking overview](./overview.md)** — the states and the Replies view.
