---
sidebar_position: 10
title: AI Privacy & Consent
description: How AI consent works, what turning it on or off changes, and what's sent for analysis versus what's stored.
---

# AI Privacy & Consent

When you sign up, you agree to let MailPrism use AI providers (Google Gemini as the
primary provider, with OpenAI as the fallback) to analyze your email. You
can turn AI off at any time in **Settings → Privacy → AI Data Processing**. While it's
off, nothing is sent for AI analysis.

:::note AI and your plan
Consent is one half; your plan is the other. AI is included on paid plans
(Personal and up). The Free plan has no AI: it runs rule-based automation, and the
**[AI rule drafter](../rules/building-with-ai.md)** needs a paid plan too.
If you're a member of a team workspace whose owner is on a paid plan, you use that
team's AI, even if your own plan is Free.
Bring-your-own-key (BYOK) is available on Team and Enterprise.
:::

## How consent works

AI processing is controlled by a single consent setting. While it's **off**:

- No email content is sent to an AI provider for analysis.
- All AI features stay disabled — email classification, smart suggestions, and any
  rule conditions that depend on AI.
- Your non-AI rules keep running normally on their plain conditions.

While it's **on**, MailPrism may analyze your emails with AI to power those features.

:::info One switch, all AI features
The consent setting is the master switch. When it's off, every AI feature is off —
there's no way for AI to run without it.
:::

## Where to turn it on or off

Consent starts **on**: the sign-up form asks you to agree to AI processing, and you
can't create an account without ticking that box. After that, there are two places
consent appears:

<Screenshot
  src="/img/screens/ai/privacy.webp"
  alt="Settings → Privacy: pattern learning switches and the AI Data Processing Consent switch"
/>

1. **Settings → Privacy** — the **AI Data Processing** card has a toggle
   labeled *AI Data Processing Consent*. A badge shows whether it's
   <span class="mp-pill mp-pill--green">Active</span> or
   <span class="mp-pill mp-pill--amber">Disabled</span>, and the date you consented.
2. **The dashboard banner** — if you've turned AI off, the dashboard shows an *Enable
   AI-powered features* prompt with **Enable AI Features** and **No Thanks** buttons.

To turn AI on, flip the toggle on (or click **Enable AI Features** on the banner).

To turn it off, flip the toggle off. MailPrism asks you to confirm, because this
**immediately turns off all AI features**, including email classification, smart
suggestions and the AI parts of your rules. Rules that don't use AI keep running. You can turn
AI back on at any time.

## What's sent for analysis vs. what's stored {#whats-sent-for-analysis-vs-what-stored}

It helps to separate the two:

| Data | What happens |
|--|--------------|
| **Sent for analysis** | The email's **subject**, **sender**, **recipients (To and Cc)**, and **body text**. For reply tracking, MailPrism also sends the **thread** — each message's sender, recipients, date, and text — plus **your own email address**, so the AI can tell which messages are yours. |
| **Stored in your account** | See the list below. |

### What MailPrism stores

| What | How long |
|------|----------|
| **A cache of recent messages** | To display your inbox, MailPrism keeps an **encrypted (AES-256) copy** of the messages it processes. Message bodies are deleted **7 days** after MailPrism last fetched them, and fetched again from Gmail if you open the message later. The rest of the copy (sender, recipients, subject, a short preview, date, and labels) can stay until you disconnect that Gmail account in MailPrism or delete your account. |
| **Reply tracking and nudges** | Outside that copy, for each conversation MailPrism tracks or nudges: the subject, sender, recipients, a short preview and any note you add. Where AI read the conversation, also its summary and notes, which **can quote the messages**. All of this can stay until you disconnect that Gmail account in MailPrism or delete your account. |
| **AI results** | The signals and summaries AI produces are kept with your rule and action history, so rules can use them and you can see why something happened. For conversations MailPrism tracks, they're also kept with reply tracking, as above. AI summaries that help recognize similar emails are kept separately. They stay, even after you disconnect, until you use **Clear AI Learning Data** in **Settings → Privacy** or delete your account. |
| **Sent mail you asked MailPrism to learn from** | If you use **[Learn from your sent mail](./writing-profiles.md#learn-from-your-sent-mail)**, MailPrism keeps a record of each sent email it analyzes: subject, recipients, date, greeting, sign-off, tone and length. It stays until you press **Forget** under **Forget what was learned** on that profile, clear your learning data, or delete your account. |
| **Rule history and the activity log** | Each email's sender, recipients and subject, what your rules did, and AI results. Activity log entries made up to 22 December 2026 can also hold a short preview of the email. They stay after you disconnect the Gmail account, for up to your plan's history: 7 days on Free, 30 on Personal, and 90 on Pro, Team and Enterprise. If you belong to a paid team, the longer of your plan's and the team's history counts. |
| **A few other records** | Such as replies that rules or AI wrote, rule tests, contacts and sender statistics. The **[Privacy Policy](https://app.mailprism.ai/privacy)** lists each one and how long it's kept. |

Your mailbox itself stays in Gmail.

:::info What AI providers may do with your email
MailPrism uses the providers' paid API services. Under those terms, your email is
**not used to train their models**, with one exception: Google may
[use it to train the tools](https://ai.google.dev/gemini-api/docs/usage-policies) that catch abuse of
its AI. Providers may keep requests for a limited time to
detect abuse — the **[Privacy Policy](https://app.mailprism.ai/privacy)** lists each
provider's retention period.
:::

A few details worth knowing:

- MailPrism only analyzes an email when there's a reason to — many routine,
  machine-generated emails are handled without sending anything to AI.
- Identical emails can reuse a previous result instead of being re-analyzed.
- Your Gmail access is always **stored encrypted**.

For the providers behind analysis and how to use your own, see
**[Bring your own key (BYOK)](./byok.md)**.

## What turning AI off does to your rules

Turning AI off doesn't break your automations. **AI conditions** then only see mail
that Gmail itself sorted into its **Social**, **Forums** or **Promotions** tab,
except mail Gmail marked important or from someone you've emailed or a contact you
know. That mail counts as automated and **Low** urgency, so a condition like
*urgency is high* doesn't match. Every rule built
on plain conditions — sender, subject, labels, timing — keeps working exactly as
before.

:::tip Mix AI with plain conditions
For important automations, pair an AI signal with a concrete condition so the rule
still does something sensible even if AI is ever turned off. See
**[Best practices](../rules/best-practices.md)**.
:::

## Related

- **[AI, explained](./overview.md)** — what the AI reads and how it's used.
- **[AI usage & cost](./usage-and-cost.md)** — track operations, tokens, and spend.
- **[Privacy & Security](../help/privacy-security.md)** — the broader picture.
