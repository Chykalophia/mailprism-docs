---
sidebar_position: 7
title: Search and Filter Your Gmail Inbox
sidebar_label: Search & Filters
description: "Find any email fast: search sender, subject and text across your real Gmail mailbox, use Gmail's search operators, and filter by view, account or label."
---

# Search & Filters

Two tools narrow down what you see: the **search box** for finding specific mail, and
the **filters** for slicing the list by view, split, account, and label.

## Search

The search box sits above the email list. Type a few words and MailPrism searches your
mail through Gmail — across the **subject**, **sender**, **recipients**, and message
**content** — and shows the matches.

Search runs against your real mailbox, not just what's on screen, including emails
beyond the current page. It covers the **current view**: the **Inbox** view searches
your inbox, and the **Replies** view searches all your mail, archived included. Sent,
spam and trash aren't separate views in the inbox; look for those in Gmail.

### Gmail search operators

Because search runs through Gmail, you can use Gmail's own search operators for precise
results. A few of the most useful:

| Operator | Finds |
|----------|-------|
| `from:` | Mail from a sender — e.g. `from:boss@company.com` |
| `to:` | Mail sent to someone — e.g. `to:me` |
| `subject:` | A word in the subject — e.g. `subject:invoice` |
| `has:attachment` | Mail with files attached |
| `is:unread` | Unread mail |
| `label:` | Mail with a given label — e.g. `label:clients` |
| `after:` / `before:` | Mail by date — e.g. `after:2026/01/01` |

:::tip One operator at a time
An operator works best on its own line of text with **no spaces in the value** — like
`from:acme.com` or `subject:report`. If you type several words separated by spaces,
MailPrism treats the whole thing as an exact phrase to match, rather than as separate
operators. To combine an operator with extra terms, lean on the **filters** below.
:::

To clear a search, press the **×** in the box.

## Filters

### Views and splits

The view pills (**Inbox**, **Replies**, **Later**, **New senders**) and the split tabs
(**All**, **People**, **Updates**, **Newsletters**) narrow the list before you search.
See **[Inbox overview](./overview.md#views)** for what each one holds.

### Account

If you've connected more than one Gmail account, the **account filter** lets you
choose which one the inbox shows, one account at a time. In **Replies** you can
also choose **All accounts**. Your choice is remembered as you move
around. See **[Gmail connection](../account/gmail-connection.md)**.

### Label

To filter by a label, search with the `label:` operator (see above). More on labels in
**[Labels & organization](./labels.md)**.

## Putting it together

Search and filters stack. Pick the **People** split, choose one account, and search
`from:acme.com` to see only mail from that company's people in that mailbox, then
clear the search to widen back out.

→ Back to: **[Inbox overview](./overview.md)** · **[Bulk actions](./bulk-actions.md)**
