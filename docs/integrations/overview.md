---
sidebar_position: 1
title: Integrations overview
description: What MailPrism connects to today, what's on the way, and where to set each one up.
---

# Integrations overview

MailPrism connects to a few outside services to make your inbox smarter. This page
lists every integration, what it does, and whether it's available today.

:::tip Available vs. Limited vs. Coming soon
Integrations marked <span class="mp-pill mp-pill--green">Available</span> are fully
ready. <span class="mp-pill mp-pill--amber">Limited rollout</span> means it's
being switched on account by account, so you may not have it yet. The ones marked
<span class="mp-pill mp-pill--gray">Coming soon</span> are not ready yet — there's
nothing to set up.
:::

## At a glance

| Integration | What it does | Status |
|-------------|--------------|--------|
| **Google Calendar** | Lets AI check your free/busy time and suggest meeting slots when you reply | <span class="mp-pill mp-pill--green">Available</span> |
| **OpenAI** | Use your own OpenAI key for AI features (Bring Your Own Key) | <span class="mp-pill mp-pill--green">Available</span> |
| **Anthropic** (Claude) | Use your own Anthropic key for AI features (Bring Your Own Key) | <span class="mp-pill mp-pill--green">Available</span> |
| **Slack**, **Discord**, **Microsoft Teams**, **Google Chat** | Post matching emails to a channel | <span class="mp-pill mp-pill--amber">Limited rollout</span> |
| **Webhooks** | Send matching emails as signed JSON to your own endpoint | <span class="mp-pill mp-pill--amber">Limited rollout</span> |
| **Zapier** (also Make, n8n) | Pass matching emails to thousands of other apps through a webhook | <span class="mp-pill mp-pill--amber">Limited rollout</span> |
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
(BYOK) feature, so it's documented alongside the rest of AI setup.

→ **[Connect a provider key (BYOK)](../ai/byok.md)** · **[About AI provider keys](./ai-providers.md)**

## Limited

### Chat apps, webhooks and Zapier

Slack, Discord, Microsoft Teams, Google Chat, webhooks and Zapier all work the same
way: you add a **destination** (a channel's incoming-webhook URL, or your own
endpoint), then point a rule at it. They're being switched on gradually: until your
account has them, each page says **In limited rollout**.

→ **[What MailPrism posts, and how to set one up](../notifications/chat-and-webhooks.md)**

## Coming soon

**Notion** isn't available yet. Its page shows a **Coming Soon** notice, and there's
nothing to configure until it ships.

We'll announce each one as it becomes available — keep an eye on your email or check
the **Integrations** page in the app.

## ClickUp

You can't make a rule that posts email to ClickUp, so there's no reason to connect it.
The app still has two ClickUp pages in Settings. If you've connected a workspace, you
can disconnect it there.

→ **[What the ClickUp pages do, and how to disconnect](./clickup-routing.md)**

## Where to find integrations

- **Google Calendar** lives under **Settings → Calendar**.
- **ClickUp** connections live under **Settings → Integrations → ClickUp**; routing
  lives under **Settings → ClickUp Routing**.
- **OpenAI** and **Anthropic** keys live under **Settings → Integrations**.
- **Slack**, **Discord**, **Microsoft Teams**, **Google Chat**, **Webhooks** and
  **Zapier** each have a page under **Settings → Integrations**.

<Screenshot
  src="/img/screens/integrations/overview.webp"
  alt="Settings → Integrations listing OpenAI, Anthropic, ClickUp, Slack, Discord, Microsoft Teams, Google Chat, Webhooks, Zapier and Notion with their status"
  caption="The app still says that rules can forward to ClickUp, but you can't make one that does."
/>

:::note Your keys stay private
Every API key and access token MailPrism stores is **encrypted at rest** and never
logged or exposed. You can disconnect any integration at any time.
:::
