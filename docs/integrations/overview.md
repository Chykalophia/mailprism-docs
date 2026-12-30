---
sidebar_position: 1
title: Integrations overview
description: What MailPrism connects to today, what's on the way, and where to set each one up.
---

# Integrations overview

MailPrism connects to a few outside services to make your inbox smarter. This page
lists every integration, what it does, and whether it's available today.

:::tip Available vs. Coming soon
Integrations marked <span class="mp-pill mp-pill--green">Available</span> are fully
ready. The ones marked <span class="mp-pill mp-pill--gray">Coming soon</span> are not
ready yet — there's nothing to set up.
:::

## At a glance

| Integration | What it does | Status |
|-------------|--------------|--------|
| **Google Calendar** | Lets AI check your free/busy time and suggest meeting slots when you reply | <span class="mp-pill mp-pill--green">Available</span> |
| **OpenAI** | Use your own OpenAI key for AI features (Bring Your Own Key) | <span class="mp-pill mp-pill--green">Available</span> |
| **Anthropic** (Claude) | Use your own Anthropic key for AI features (Bring Your Own Key) | <span class="mp-pill mp-pill--green">Available</span> |
| **Slack**, **Discord**, **Microsoft Teams**, **Google Chat** | Post matching emails to a channel | <span class="mp-pill mp-pill--gray">Coming soon</span> |
| **Webhooks** | Send matching emails as signed JSON to your own endpoint | <span class="mp-pill mp-pill--gray">Coming soon</span> |
| **Zapier** (also Make, n8n) | Pass matching emails to thousands of other apps through a webhook | <span class="mp-pill mp-pill--gray">Coming soon</span> |
| **Notion** | Save emails and data to Notion databases | <span class="mp-pill mp-pill--gray">Coming soon</span> |
| **ClickUp** | Nothing: you can't make a rule that posts to ClickUp | <span class="mp-pill mp-pill--gray">Not available</span> |

## Available now

### Google Calendar

Connect Google Calendar so MailPrism's AI can see when you're free and suggest times
when you reply to a scheduling email. It reads **free/busy** information only — never
your event details — and the data is used on demand, not stored.

→ **[Set up Google Calendar](./calendar.md)**

### AI provider keys (OpenAI & Anthropic)

If you'd rather run AI features through your own provider account, you can connect an
**OpenAI** or **Anthropic** key. This is part of MailPrism's **Bring Your Own Key**
(BYOK) feature, on the **Team** and **Enterprise** plans, so it's documented alongside
the rest of AI setup.

→ **[Connect a provider key (BYOK)](../ai/byok.md)** · **[About AI provider keys](./ai-providers.md)**

## Coming soon

### Chat apps, webhooks and Zapier

Slack, Discord, Microsoft Teams, Google Chat and webhooks aren't available yet, on
any plan. They'll all work the same way: you add a **destination** (a channel's
incoming-webhook URL, or your own endpoint), then point a rule at it. Until then, the
Integrations list says **Not available on your account yet**, and each page says **Not
switched on for your account yet**.

Zapier, Make and n8n will connect through a webhook too. Until then, the **Zapier** page
in the app shows how a rule can start a Zap by forwarding email to it.

→ **[What MailPrism will post](../notifications/chat-and-webhooks.md)**

### Notion

**Notion** isn't available yet. Its page shows a **Coming Soon** notice, and there's
nothing to configure until it ships.

We'll announce each one as it becomes available — keep an eye on your email or check
the **Integrations** page in the app.

## ClickUp

You can't make a rule that posts email to ClickUp. If you've never connected ClickUp, you
can't connect it now. If you connected a workspace earlier, you can still disconnect it.

→ **[How to disconnect ClickUp](./clickup-routing.md)**

## Where to find integrations

- **Google Calendar** lives under **Settings → Calendar**.
- **ClickUp** is in Settings only while a workspace is connected: under **Settings →
  Integrations → ClickUp** and **Settings → ClickUp Routing**.
- **OpenAI** and **Anthropic** keys live under **Settings → Integrations**.
- **Slack**, **Discord**, **Microsoft Teams**, **Google Chat**, **Webhooks** and
  **Zapier** each have a page under **Settings → Integrations**.

<Screenshot
  src="/img/screens/integrations/overview.webp"
  alt="Settings → Integrations listing OpenAI, Anthropic, Slack, Discord, Microsoft Teams, Google Chat, Webhooks, Zapier and Notion with their status"
  caption="Each row says whether the integration is connected, or whether you can use it yet."
/>

:::note Your keys stay private
Every API key and access token MailPrism stores is **encrypted at rest** and never
logged or exposed. You can disconnect any integration at any time.
:::
