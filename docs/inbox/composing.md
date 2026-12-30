---
sidebar_position: 5
title: Composing & Replying
description: Write new messages and replies without leaving MailPrism — with templates, AI help, and slash commands.
---

# Composing & Replying

You can write and send mail right inside MailPrism. Click **Compose** in the inbox
header to start a new message, or use **Reply**, **Reply All**, or **Forward** on an
email you're reading. Either way, the **compose panel** opens with everything you need.

## The compose panel

| Part | What it's for |
|------|---------------|
| **From** | Which account (and alias) the message is sent from — see below. |
| **To / Cc / Bcc** | Recipients. Cc and Bcc are hidden until you click the **Cc** or **Bcc** toggle. |
| **Subject** | The subject line *(new messages and forwards only — replies keep the thread's subject)*. |
| **Message body** | Where you write. Type plain text, and use **/** for templates. |
| **Original message** | A reply quotes the email you're answering, and a forward carries the whole email with its files. Click **Show original message** to see it. To leave it out of a reply, untick **Include the original message**. |

<Screenshot
  src="/img/screens/inbox/compose.webp"
  alt="The compose panel open over the inbox, with From, To, Subject, the message area, Send, Templates and Discard"
/>

The panel header shows the mode — **Reply**, **Reply All**, **Forward**, or **New
Message** — so you always know what you're sending.

## Forwarding an email

When you forward, the original email goes along below your text, with its attachments. The
panel lists the files that will be sent. Gmail sends 25 MB at most, counting the text, files
and pictures together, so a file that doesn't fit is named under **Not included**. You can't
take single files out here: to leave some out, use
**[Forward in Gmail](./email-actions.md#in-gmail)**.

## Recipients with autocomplete

As you type in **To**, **Cc**, or **Bcc**, MailPrism suggests matches from your
**contacts** by name or email address. Use the arrow keys to pick one, or just keep
typing a full address.

- Each recipient becomes a removable chip.
- Paste a comma-, semicolon-, or newline-separated list to add several at once.
- Press **Backspace** in an empty field to remove the last chip.

:::tip No surprise sends
A suggestion is only chosen when you deliberately arrow onto it. If you type an address
and press Enter, MailPrism adds exactly what you typed — it won't silently swap in a
look-alike contact.
:::

## Choosing the account to send from

If you've connected more than one Gmail account, the **From** field becomes a picker so
you can choose which account sends the message. If the selected account has verified
**send-as aliases** in Gmail, those appear too, so you can send as an alias. With a
single account and no aliases, **From** simply shows your address. See
**[Gmail connection](../account/gmail-connection.md)**.

## Templates and quick replies

Click **Templates** in the footer (or type **/** in the body) to insert a saved reply
without retyping it:

- **Quick replies** — your canned responses. Variables written in double braces and
  capitals, like `{{SENDER_FIRST_NAME}}`, fill in from the email's context or your
  saved settings (like `{{BOOKING_LINK}}`).

:::caution Check for leftover variables
If MailPrism can't fill a variable (for example, `{{BOOKING_LINK}}` with no booking
link saved), it **stays in the text exactly as typed**, like `{{BOOKING_LINK}}`. Fill
it in or delete it before you send. The full list is in
**[Templates](../productivity/templates.md#variables)**.
:::
- **AI templates** — prompts that generate a tailored reply on the spot.

Manage these in **Settings → Email Templates**.

## AI writing help

MailPrism can draft the message for you:

- **Ask AI** — from the Templates menu or the **/** menu, describe what you want to say
  (for example, *"Politely decline the meeting and suggest next week instead"*) and
  MailPrism writes a draft you can edit before sending.
- **AI templates** generate a reply that fits the email you're responding to.

Learn more in **[AI features](../ai/overview.md)**.

## Slash commands

Type **/** at the start of a line (or after a space) to open a quick menu right at your
cursor. Keep typing to filter, then use the arrow keys and **Enter** (or **Tab**) to
insert a quick reply, run an AI template, or jump to **Ask AI**. Press **Escape** to
close it.

## Signatures

The compose panel does **not** add your Gmail send-as signature automatically. To
include a signature:

- Add `{{SIGNATURE}}` to a quick reply — it fills in your **default MailPrism
  signature**.
- Or type it yourself.

AI-written replies have your default signature added at the end. Manage signatures in
**[Signatures](../productivity/signatures.md)**.

## Sending, drafts, and discarding

| Button | What it does |
|--------|--------------|
| **Send** | Sends the message. You need at least one recipient. |
| **Minimize** (–) | Closes the panel and keeps what you wrote for now, so you can go on later. |
| **Discard** (trash) | Closes the panel without sending and drops what you wrote. On a reply or forward, it also deletes every Gmail draft in that conversation. |

- Press **Ctrl/Cmd + Enter** anywhere in the body to send.
- **To go on with a message you minimized,** click the same button again: **Compose** for
  a new message, or **Reply**, **Reply All** or **Forward** in that conversation. What you
  wrote also stays while you open other emails or MailPrism pages. If you had picked
  another **From** address, check it before you send.
- **It isn't saved as a draft.** MailPrism doesn't put what you wrote in Gmail's
  **Drafts**. If you reload the page, close the tab, switch workspaces or sign out, it's
  gone. Copy anything you want to keep first.
- **Discard** on a reply or forward goes further and deletes every Gmail draft in that
  conversation, so a draft a **Create Draft Reply** rule wrote there goes too.

→ Next: **[Labels & organization](./labels.md)**
