---
sidebar_position: 4
title: Tracking Labels & Sync
description: See your reply tracking as labels in Gmail, link labels of your own, choose active or passive behaviour, set what happens on reply, and sync both ways with Gmail.
---

# Tracking Labels & Sync

Tracking labels let MailPrism organise your follow-ups. Once MailPrism sorts your mail, it
makes *Needs Action*, *Awaiting
Reply* and *Resolved* labels in Gmail for you, so your tracking is visible there too. In
Advanced mode you can also link labels of your own, and choose how each one behaves.

You'll find these settings under **Settings → Tracking Labels**.

## Two modes: Basic and Advanced

Tracking labels live inside the broader response-tracking setup, which has two modes:

| Mode | Who it's for |
|------|--------------|
| **Basic** | No setup. MailPrism uses its built-in **system labels**. With AI on and a plan that includes it, new mail that needs you, from people you've written to before or marked **Trusted**, usually goes to Needs Action and noise is skipped. Once a thread is tracked, your reply moves it to Awaiting Reply (see **After you reply**), and a reply that needs you brings it back. See **[Tracking modes](./modes.md#basic-mode)**. |
| **Advanced** | Full control. Create your **own** tracking labels, link them to Gmail labels, and assign them with rules. |

Switching to Basic doesn't delete your custom labels — they're **paused** and preserved,
and come back when you switch to Advanced.

## System labels

System labels are the built-in ones for MailPrism's core states. You can't delete them. While
**MailPrism is only watching**, it makes no new labels in your Gmail. If you're new, your
tracking then shows only in MailPrism. After you press **Start sorting**, or once you connect Gmail if you chose to
sort right away, MailPrism makes a Gmail label for Needs Action, Awaiting Reply and Resolved:

- **You already have an empty label with that name:** MailPrism uses it.
- **Your label with that name holds mail:** MailPrism leaves it alone, and makes another one,
  such as *Needs Action (MailPrism)*.
- **You delete one of them in Gmail:** MailPrism makes it again, usually within the hour, unless
  it's only watching.

In Advanced mode you can link a state to a Gmail label of your own instead.

| System state | Meaning |
|--------------|---------|
| <span class="mp-pill mp-pill--red">Needs Action</span> | Inbound emails requiring your attention. |
| <span class="mp-pill mp-pill--amber">Awaiting Reply</span> | Outbound emails waiting for a recipient's response. |
| <span class="mp-pill mp-pill--blue">Pending</span> | Low-priority items to track without urgency. MailPrism makes a Gmail label for this one only if you add a custom label for it. |
| <span class="mp-pill mp-pill--green">Resolved</span> | Completed or closed threads. |

## Custom tracking labels (Advanced mode)

In Advanced mode you can designate your own labels as tracking labels. Each one has:

| Setting | What it does |
|---------|--------------|
| **Label name** | What it's called. |
| **Tracking state** | Which MailPrism state the label represents — Needs Action, Awaiting Reply, Pending, or Resolved. |
| **Gmail label** | An existing Gmail label to link to, for two-way sync (optional). If you leave it empty and no other label stands for that state, MailPrism makes a Gmail label with this name, usually within the hour. If your label with that name already holds mail, it adds *(MailPrism)* to the name. |
| **Colour** | A colour for the label, chosen from the palette. |
| **Default for state** | Mark a label as the one MailPrism uses by default for its state. |
| **Mode** | **Active** or **Passive** — see below. |
| **On reply** | **Needs Action** or **Resolved** — see below. |

You set **Mode** and **On reply** when you create a custom label, and can change them
later in the label's row editor. System labels don't have these two settings.

### Active vs. passive mode

Each custom tracking label behaves in one of two ways (the **Mode** select):

| Behaviour | What it means |
|-----------|---------------|
| **Active** | Prominent — the email stays visible, with reminders and follow-up prompts. For important threads you don't want to lose. |
| **Passive** | Quiet — "fire and forget" until they reply. Hidden, no reminders, until a response lands. |

### On-reply action

You also decide what happens to a tracked email **when the recipient replies** (the
**On reply** select):

| On reply | Result |
|----------|--------|
| **Needs Action** | Move the thread back to Needs Action — the conversation continues. |
| **Resolved** | Mark it resolved — the conversation is complete. |

:::note Custom on-reply actions
Custom on-reply actions can't be set up on this page. If a label already has them
(set up outside the settings page), its **On reply** select shows **Custom actions
(set outside this page)**. Picking Needs Action or Resolved replaces them.
:::

## Bidirectional Gmail sync

A tracking label works with the **Gmail label** it's linked to, and changes flow both ways. MailPrism makes
the labels for Needs Action, Awaiting Reply and Resolved in **one Gmail account per
workspace**, normally the first one you connected. Threads in your other accounts show their
state only in MailPrism.

- **MailPrism → Gmail** — when MailPrism updates a thread's state, it applies or removes
  the linked Gmail label.
- **Gmail → MailPrism** — label a thread yourself in Gmail (or another client) and
  MailPrism picks it up. Run **Sync from Gmail** under **Maintenance** to import threads
  that already carry a linked label. Take a tracking label off a thread in Gmail, and
  MailPrism marks the thread resolved.

### Label exclusivity

To avoid a thread being both "resolved" and "still tracking" at once, MailPrism enforces
**label exclusivity** by default: a thread can't carry a Resolved label *and* an active
tracking label in Gmail at the same time. You can turn this off in **Tracking Mode**.

### Keeping things tidy

The **Maintenance** section gives you two housekeeping tools:

- **Sync from Gmail** — import emails that already have a tracking label in Gmail.
- **Cleanup stale entries** — resolve open threads whose tracking label you took off in
  Gmail, so MailPrism's lists match Gmail.

You can also choose **what happens when a tracked email is trashed or deleted**:
auto-resolve it, notify you and then resolve, or keep tracking it.

## Related

- **[Tracking profiles](./profiles.md)** — the categories and sender rules that decide what gets tracked, and suggestions for new rules.
- **[Exemptions](./exemptions.md)** — stop noisy senders from being tracked at all.
- **[Response tracking overview](./overview.md)** — the states and the Replies view.
- **[Inbox labels](../inbox/labels.md)** — applying and managing labels on individual emails.
