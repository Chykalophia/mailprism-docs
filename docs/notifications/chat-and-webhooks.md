---
sidebar_position: 7
title: Chat & Webhook Messages
description: Coming soon. What MailPrism will post to Slack, Discord, Microsoft Teams, Google Chat and webhooks when a rule sends an email there.
---

# Chat & Webhook Messages

A **destination** is a Slack, Discord, Microsoft Teams or Google Chat channel,
or your own webhook URL. Once destinations are available, you'll point a rule at
one and MailPrism will post each matching email there.

:::note Not available yet
Destinations are **[coming soon](../integrations/overview.md#coming-soon)**. No
account can add one today, on any plan. This page describes how they'll work. To
send matching email somewhere now, have a rule
[forward it to another address](../integrations/forwarding.md).
:::

---

## What a message contains

Every chat message carries the same facts, formatted for that app:

| Part | Example |
|------|---------|
| **Title** | The email's subject, or *(no subject)* |
| **From** | *Priya Raman &lt;priya@lumenhealth.io&gt;* |
| **Date** | When the email arrived |
| **Labels** | The email's labels, if any |
| **Rule** | The rule that sent it |
| **Attachments** | How many, and their file names (not the files) |
| **Snippet** | The first line or two of the email |
| **Body** | Only if you turned on **Include email body** for that destination |
| **Button** | **View in MailPrism** |

### Including the full body

By default only the snippet is sent. To send the body too, turn on **Include
email body** for the destination. MailPrism shows you exactly what will leave
your account and asks you to agree first. Long bodies are cut to fit each app's
message limit.

### Test messages

**Send test** posts a sample that starts *"Test delivery from MailPrism. This
is a sample message, not your email."* Use it to check the channel before a rule
relies on it.

---

## Webhooks

Webhook destinations receive the same email as **signed JSON** in a `POST`.
Each request carries `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers, so your server can check it really came from MailPrism using the
signing secret shown once when you create the destination.

Zapier, Make and n8n all accept these webhooks.

---

## When a destination keeps failing

If a destination keeps rejecting messages (for example, the channel was
deleted), MailPrism turns it off and sends you a notification: *A forwarding
destination was turned off*. Fix the channel or URL, then turn the destination
back on in its settings page.
