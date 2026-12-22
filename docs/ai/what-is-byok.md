---
title: "What Is BYOK? Bring Your Own Key for AI Email Tools"
sidebar_label: What BYOK means
description: "BYOK (bring your own key) lets an AI email tool run on your own OpenAI or Anthropic account. What it changes, what it costs, and when it's worth it."
glance:
  time: 6-minute read
  plan: "Own key: Team and Enterprise"
  where: [Settings, Integrations]
  app: /settings/integrations
  appLabel: Open Integrations
---

# What Is BYOK? Bring Your Own Key for AI Email Tools

You run a small business or freelance, your inbox is the job behind the job,
and every AI email tool you look at mentions **BYOK**. This page explains what
bringing your own key actually changes, what it doesn't, and how to decide
whether you need it. It ends with how MailPrism handles it, and how to try
MailPrism's AI without a key at all.

<Intro>
<InShort>

**BYOK** means **bring your own key**: you paste an API key from an AI
provider, such as OpenAI or Anthropic, into an app, and the app's AI runs on
**your** provider account. The provider bills you directly, per use, and the
app stops counting those calls against its own AI allowance. It doesn't change
which app reads your email: the app still reads it and sends the text to the
model. For most solo founders and freelancers, the AI included in a plan is
simpler. BYOK pays off when you already have a provider account, use a lot of
AI, or want the AI bill and the usage records in your own name.

</InShort>
<BeforeYouStart>

- A rough idea of how much email you want AI to handle each month.
- If you're comparing tools: their pricing pages, open in another tab.

</BeforeYouStart>
</Intro>

## Two things called BYOK

The same four letters mean two different things, and search results mix them
up:

| | **BYOK for AI apps** (this page) | **BYOK for encryption** |
|---|---|---|
| The key is | An **API key** from an AI provider | An **encryption key** you manage |
| It controls | Whose account the AI calls run on, and who pays | Who can unlock data a service stores |
| Who uses it | Anyone with a provider account | Mostly larger companies, through their cloud's key service |

When an email app says "BYOK", it almost always means the first: your own API
key for the AI.

## What changes when you bring your own key

**Billing moves to you.** AI providers charge for each request, by how much
text goes in and comes out (counted in *tokens*). With your own key, those
charges land on your provider bill at the provider's rates, instead of being
bundled into the app's price. Check the provider's own pricing page for current
rates.

**The app's AI allowance stops draining.** Apps that include AI usually give
each plan a monthly allowance. Calls your key handles don't count against it.

**Rate limits are yours.** Your provider account's limits apply, not the app's
shared ones.

**You hold the off switch.** You can revoke the key in your provider's console
at any time, and the app can no longer use it.

## What BYOK doesn't change

**The app still reads your email.** To sort or answer an email with AI, the
app reads it and sends the relevant text to the AI provider. With BYOK, that
request goes out under your API account instead of the app's. It doesn't make
the app unable to see your mail.

**Not every AI feature has to use your key.** Many apps keep some features on
their own AI. Ask which ones run on your key.

**A key that stops working needs a plan.** If your key hits its limit or is
revoked, some apps stop their AI features; others fall back to their own AI.
Both are reasonable; you want to know which one you're getting.

## Is BYOK worth it for you?

<Steps>
<Step hint="Low volume: the AI included in a plan is usually simpler.">

## Count your AI use

Most of an AI email tool's work is reading new mail: sorting it, spotting what
needs you, and drafting replies. If a few dozen emails a day need AI, the
allowance included in a paid plan is usually enough, and you have one bill
instead of two.

BYOK starts to make sense when you process a lot of mail with AI, or run
several mailboxes, and the included allowance keeps running out.

</Step>
<Step hint="Ask which features run on your key and which stay on the app's AI.">

## Check what runs on your key

Before you paste a key anywhere, find out:

- which AI features run on your key, and which stay on the app's AI;
- what happens when your key fails: does AI stop, or does the app fall back to
  its own?
- whether the app shows how many requests your key has handled, so you can
  match it against your provider bill.

</Step>
<Step hint="Your key is a secret that spends your money.">

## Check how the app stores your key

An API key is a secret that spends your money. A good app encrypts it, never
shows it back to you in full, lets you test, replace and remove it, and tells
you when it was last used. Never paste a key into a browser extension or a
form you don't trust.

</Step>
<Step hint="Your mail still passes through the app on its way to the model.">

## Read where your email goes

Read the app's privacy page and AI consent screen, and your AI provider's terms
for API data. With or without BYOK, your email passes through the app on its
way to the model, so the app's own handling matters as much as the provider's.

</Step>
</Steps>

<DoneWhen>

You know whether the AI included in a plan covers you, or whether your own key
will save money or give you the control you need, and you know what any app you
try does with your key.

</DoneWhen>

<JoinWaitlist />

## How BYOK works in MailPrism

MailPrism is an app for Gmail that sorts your mail with rules and AI, tracks
which conversations need your reply and which are waiting on someone else, and
drafts replies. Its AI works out of the box: paid plans include a monthly
allowance of AI credits, and each AI-written reply spends one. Free has no AI,
unless you're a member of a team workspace whose owner is on a paid plan.

Bringing your own key is an option on top of that:

- **Providers:** OpenAI and Anthropic.
- **Plans:** the **Team** plan (formerly Business) and **Enterprise**. It goes
  by the plan on your own account: being a member of someone else's team
  doesn't unlock it.
- **What runs on your key:** most AI features, including email analysis in your
  rules and in the **Preview Rule** card, AI replies and drafts, and
  summaries. Contact **AI Fix** stays on MailPrism's AI. None of them run while
  **Settings → Privacy → AI Data Processing** is off.
- **If your key fails:** MailPrism tries your other saved key, if you have one,
  and uses its own AI only when every key of yours has failed, so your mail
  keeps being processed. Only AI-written replies spend credits: a reply written
  on MailPrism's AI that way spends one of your plan's AI credits.
- **Your key:** encrypted at rest, validated when you save it, and you can
  test, replace or remove it in **Settings → Integrations**.
- **What it used:** the **Analytics** page shows what share of AI operations
  ran on your own keys.

The full setup, and the exact list of what runs on your key, is in
**[Bring Your Own Key (BYOK)](./byok.md)**. Where your email goes for AI is in
**[AI privacy & consent](./privacy-and-consent.md)**.

## Try MailPrism's AI without a key

You don't need your own key to see whether AI email help is worth it.
MailPrism is in a **private beta**. Join the waitlist, and when your invite
arrives, the beta gives you **2 months of Pro free**:

- the beta is on Pro yearly; there's no monthly option;
- a card is needed to start, and nothing is charged during the 2 months;
- Pro includes a monthly allowance of AI credits, so the AI works without a key;
- cancel before the 2 months end and you pay nothing; otherwise Pro yearly
  continues, at the private beta price for your first year.

Bringing your own key isn't part of Pro. If you find you need it, it's on Team.

**[Join the MailPrism beta waitlist](https://app.mailprism.ai/beta?utm_source=docs-what-is-byok&utm_medium=guide)**

Already have an invite? Start with the **[Quick Start](../getting-started/quick-start.md)**.

## Related

- [Bring Your Own Key (BYOK)](./byok.md): add, test, replace and remove a key
- [AI usage & cost](./usage-and-cost.md): tokens, cost and your keys' share
- [AI privacy & consent](./privacy-and-consent.md)
- [Billing & Plans](../account/billing.md)
