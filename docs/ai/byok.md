---
sidebar_position: 11
title: Bring Your Own Key (BYOK)
description: Connect your own OpenAI or Anthropic API key so AI analysis runs through your account.
---

# Bring Your Own Key (BYOK)

By default, AI analysis runs through MailPrism. **Bring Your Own Key (BYOK)** lets you
connect your own provider account instead, so analysis is billed to you directly and
runs against your own rate limits.

New to BYOK, or deciding whether you need it? Start with
**[What is BYOK?](./what-is-byok.md)**

## Supported providers

| Provider | Status |
|----------|--------|
| **OpenAI** | <span class="mp-pill mp-pill--green">Available</span> |
| **Anthropic** (Claude) | <span class="mp-pill mp-pill--green">Available</span> |

These are the only providers you can bring a key for today. Other providers are not
yet available for BYOK.

:::note Tier requirement
Available on the **Team** plan (formerly Business) and the **Enterprise** plan. It goes by the plan on **your own
account**: being a member of someone else's Team workspace doesn't unlock it. On other
plans, the OpenAI and Anthropic integrations show an **Upgrade** prompt. See
**[Billing & Plans](../account/billing.md)** for what your plan includes.
:::

## What changes when you use BYOK

Once you've added a valid key (and AI processing is on), the AI features listed under
**[What runs on your key](#what-runs-on-your-key)** run on **your** key first:

- Those calls run on **your** account and **your** rate limits.
- **You're billed directly** by OpenAI or Anthropic at their rates.
- MailPrism's platform AI credits are **not consumed** for calls your key handles.

If you've added both keys, MailPrism picks which one a call tries first. If that key
fails, your other key is tried next, and MailPrism's own AI only after both have failed.

### What runs on your key

| Runs on your key | Stays on MailPrism's AI |
|------------------|-------------------------|
| Email classification and analysis in your rules, the **Preview Rule** card, manual **Analyze** on a single email, thread and reply detection, tracking-label decisions, contact categories, AI rule drafting, rule and category suggestions, smart filtering, AI replies and drafts, summaries, writing-style analysis, and **AI Instant Nudge** on the few older accounts that have it | The safety check on an **AI Instant Nudge** message, and contact **AI Fix** |

Scheduled nudges don't use AI yet, so they never touch your key: each follow-up is one of
MailPrism's built-in messages, or [your own message](../tracking/nudges-and-reminders.md#send-your-own-message)
when a rule starts the nudge from your template.

The **[AI email cleanup](../account/billing.md#ai-email-cleanup)** pass is separate from
this table: on the Team and Enterprise plans, an Anthropic key covers it
directly — cleanup runs against your key, so you don't need the add-on.

:::info When MailPrism's AI steps in
If your key fails (for example, it hits its own limit or is revoked), MailPrism tries
your other saved key, if you have one, and moves the work to its own AI only when
every key of yours has failed, so nothing stops working. Of the calls that run on
MailPrism's own AI, only an AI-written reply spends credits: one of your plan's AI
credits per reply. Being out of credits doesn't stop your own keys: a reply is still
written on any key of yours that works. Only when all your keys have failed and
you're out of credits is that reply not written; everything else keeps running.
:::

Your key is **encrypted at rest** and never logged or exposed.

## Adding a key

1. Go to **Settings → Integrations**.
2. Choose **OpenAI** or **Anthropic**.
3. Click to add a key, paste your API key, and save. MailPrism validates it for you.

<Screenshot
  src="/img/screens/ai/byok-anthropic.webp"
  alt="Settings → Integrations → Anthropic, the Bring Your Own Key page"
/>

Get your key from the provider:

- **OpenAI** — the [OpenAI API keys page](https://platform.openai.com/api-keys).
- **Anthropic** — the [Anthropic Console](https://console.anthropic.com/).

Once saved, the integration shows the key's status
(<span class="mp-pill mp-pill--green">Valid</span>,
<span class="mp-pill mp-pill--gray">Pending</span>, or
<span class="mp-pill mp-pill--red">Invalid</span>), when it was added, when it was
last tested, and how many requests it's handled.

## Managing a key

From the provider's integration page you can:

- **Test** — re-validate the key against the provider.
- **Replace** — swap in a new key.
- **Remove** — delete the key. After removal, if you still have your other key saved,
  work runs on that key first and on MailPrism's own AI only if it fails. With no key
  left, work runs on MailPrism's own AI, and each AI-written reply spends one of your
  plan's AI credits.

:::warning Keep your key secure
Treat your API key like a password. Never share it or paste it into client-side code.
You can revoke and regenerate keys anytime from your provider's console.
:::

## Seeing what your key is doing

The **[Analytics](../analytics.md)** page tracks AI operations, tokens, and cost, and
shows what share of operations used your own keys versus the platform. See
**[AI usage & cost](./usage-and-cost.md)** for the details.

## Related

- **[AI privacy & consent](./privacy-and-consent.md)** — how consent works; AI must be on for BYOK to be used.
- **[AI usage & cost](./usage-and-cost.md)** — track tokens, cost, and BYOK share.
