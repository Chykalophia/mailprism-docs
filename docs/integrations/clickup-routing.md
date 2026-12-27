---
title: ClickUp and MailPrism
sidebar_label: ClickUp
description: You can't make a MailPrism rule that posts email to ClickUp. What the ClickUp pages in Settings do, and how to disconnect a ClickUp workspace.
glance:
  where: [Settings, Integrations, ClickUp]
  app: /settings/integrations/clickup
  appLabel: Open ClickUp settings
---

# ClickUp and MailPrism

**You can't make a MailPrism rule that posts email to ClickUp.** The rule builder
has no ClickUp option: **Forward Email** offers only your
[verified forwarding addresses](./forwarding.md). There's no reason to connect
ClickUp to MailPrism.

## What you'll see in Settings

Two ClickUp pages are still in the app. Some of their text says that rules can
forward to ClickUp, but you can't make one that does:

- **Settings → Integrations → ClickUp** connects a ClickUp workspace. Connecting
  one doesn't add a ClickUp option to your rules.
- **Settings → ClickUp Routing** matches senders and domains to ClickUp channels.
  With no rule that posts to ClickUp, these mappings do nothing.

## Disconnect ClickUp

If you've already connected a workspace, you can remove it:

1. Go to **Settings → Integrations → ClickUp**.
2. Next to the workspace, click **Disconnect**.
3. Click **Disconnect** again to confirm.

MailPrism can't post to that workspace after that. If you connected more than
one, repeat this for each.

## Related

- [Integrations overview](./overview.md)
- [Forward to another address](./forwarding.md)
- [Actions reference: Forward options](../rules/actions.md#forward-options)
