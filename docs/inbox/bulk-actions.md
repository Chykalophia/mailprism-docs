---
sidebar_position: 4
title: Bulk Actions
description: Select several emails at once and act on all of them in one click.
---

# Bulk Actions

When you have a stack of emails to clear, you don't have to handle them one by one.
Tick the checkboxes, and a **bulk action bar** appears at the top of the list so you
can act on the whole selection at once.

## Selecting emails

- **Click a checkbox** on any row to add that email to your selection.
- Click more checkboxes to keep adding.
- Press **Ctrl/Cmd + A** to select every email currently shown in the list, and **Esc**
  to clear the selection.
- The bar shows a running count — for example, **5 selected**.

<Screenshot
  src="/img/screens/inbox/bulk-select.webp"
  alt="Three emails selected in the inbox, with the bulk action bar showing 3 selected, Archive, Mark Read and Delete"
/>

The selection only ever covers the emails *in view*. Switch tabs, change the account
filter, or move to another page and the selection clears to whatever is now on screen,
so you never accidentally act on emails you can't see.

## What you can do

Once one or more emails are selected, the bar offers these actions:

| Action | What it does | Confirmation |
|--------|--------------|--------------|
| **Archive** | Removes the emails from the inbox without deleting them. | No |
| **Mark Read** | Marks the selection as read. | No |
| **Mark Unread** | Marks the selection as unread. | No |
| **Delete** | Moves the emails to Gmail's Trash. | **Yes** — asks before deleting |

To dismiss the bar without acting, press the **×** at its left edge to clear the
selection.

:::note Delete asks first
Delete is the only bulk action that prompts you to confirm. It moves messages to
**Trash**, where Gmail keeps them for 30 days — so you can still undo it from Gmail if
you change your mind.
:::

## With several accounts {#works-across-multiple-accounts}

A bulk action goes to each email's *own* mailbox. The Inbox shows one account at a time, so
choose the next account and repeat the action there. In **Replies**, choose **All accounts**
to select emails from different accounts together.

## When some succeed and some don't

If part of a bulk action fails (a network hiccup, for example), MailPrism tells you how
many went through and how many didn't — and leaves the **failed** emails still selected
so you can retry them with a single click. The list always refreshes to match Gmail's
real state afterward.

## Single-email actions

Looking to **star** or **label** an email? Those run on one email at a time from the
email view — see **[Email actions](./email-actions.md)** and **[Labels](./labels.md)**.
You can also remove a label straight from the list: hover the colored label dots on a
row to open its label pills, then use a pill's remove (×) button.
To unsubscribe from senders in bulk, use the **[Unsubscribe](./unsubscribe.md)** page. To re-run your
automations against a message, open it and use the rule tools described in
**[Rules & automation](../rules/overview.md)**.

→ Next: **[Composing & replying](./composing.md)**
