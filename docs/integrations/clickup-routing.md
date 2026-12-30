---
title: ClickUp and MailPrism
sidebar_label: ClickUp
description: You can't make a MailPrism rule that posts email to ClickUp. If you connected a ClickUp workspace earlier, here is how to disconnect it.
glance:
  where: [Settings, Integrations, ClickUp]
  app: /settings/integrations/clickup
  appLabel: Open ClickUp settings
---

# ClickUp and MailPrism

**You can't make a MailPrism rule that posts email to ClickUp.** The rule builder
has no ClickUp option: **Forward Email** offers only your
[verified forwarding addresses](./forwarding.md). If you've never connected
ClickUp, you can't connect it now.

## What you'll see in Settings

If no ClickUp workspace is connected, Settings doesn't show ClickUp. If one is, you'll
see two pages. Some of their text says that rules can forward to ClickUp, but you can't
make one that does:

- **Settings → Integrations → ClickUp** lists the workspaces you've connected, and
  lets you disconnect them.
- **Settings → ClickUp Routing** matches senders and domains to ClickUp channels.
  With no rule that posts to ClickUp, these mappings do nothing.

## Disconnect ClickUp

If you've already connected a workspace, you can remove it:

1. Go to **Settings → Integrations → ClickUp**.
2. Next to the workspace, click **Disconnect**.
3. Click **Disconnect** again to confirm.

MailPrism can't post to that workspace after that. If you connected more than
one, repeat this for each. Once your last workspace is disconnected, you can't
connect it again by yourself.

## Related

- [Integrations overview](./overview.md)
- [Forward to another address](./forwarding.md)
- [Actions reference: Forward options](../rules/actions.md#forward-options)
