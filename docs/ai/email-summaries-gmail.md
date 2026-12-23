---
title: "How to Get AI Email Summaries in Gmail"
sidebar_label: AI email summaries in Gmail
description: "Get a short AI summary of your emails in Gmail: Gmail's own Summarize this email button, or a one-line summary of each email waiting on you in MailPrism."
glance:
  time: 5 minutes
  plan: "Gmail: where Google offers it. MailPrism: a paid plan with AI on"
  where: [Dashboard, Needs you]
  app: /dashboard
  appLabel: Open Dashboard
---

<head>
  <link rel="canonical" href="https://mailprism.ai/guides/summarize-gmail-threads-ai" />
</head>

# How to Get AI Email Summaries in Gmail

Forty emails came in while you were with a client. Some are long threads, some
are one line, and you have ten minutes. What you want is a sentence on each, so
you know which to open first.

Gmail can summarize one thread at a time, if Google offers the feature on your
account. MailPrism summarizes each email as it arrives and shows that line on
your dashboard, for the conversations waiting on you. This page shows both.

<Intro>
<InShort>

**In Gmail:** open a thread on your computer and click **Summarize this email**
at the top, if your account has it.

**In MailPrism:** open the **Dashboard**. Under **Needs you**, each email waiting
on you shows a one-line AI summary under its subject.

</InShort>
<BeforeYouStart>

- For Gmail's button: Gmail on a computer, in a country and language where
  Google offers it, with Gmail's smart features turned on. Google's way to turn
  these summaries off is to turn smart features off, which also turns off other
  Gmail tools such as AI-assisted writing and proofreading.
- For MailPrism: a connected Gmail account (see
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**), on a paid plan
  with AI on, under **Settings → Privacy → AI Data Processing**. The Free plan
  has no AI, so it shows Gmail's preview text in place of a summary. A Free
  member of a paid team uses the team's AI.

</BeforeYouStart>
</Intro>

## Way 1: Gmail's Summarize this email

Google calls this summary an AI Overview. It sits at the top of a thread and
pulls out the key points.

1. Open Gmail on your computer.
2. Open the thread you want to catch up on.
3. At the top of the thread, click **Summarize this email**.

Google's help says this works for all Gmail users globally, but its feature
list says that for personal Gmail accounts without a paid plan, Gemini features
in Gmail are for now limited to the US. If you don't see the button, first check
that smart features are on in Gmail's settings, on the **General** tab; if they
are, your account, country or language doesn't have it yet. To ask follow-up questions,
like what you still owe, **Ask Gemini** at the top right opens a panel, on an
eligible Google Workspace or Google AI plan.

Google's help:
[Catch up on email threads with AI Overview conversation summaries](https://support.google.com/mail/answer/16561387).
For how to turn smart features on or off, pasting a thread into a chatbot, and what
each does with your email, see
**[How to summarize Gmail threads with AI](https://mailprism.ai/guides/summarize-gmail-threads-ai?utm_source=docs-email-summaries-gmail&utm_medium=guide)**.

**Good to know about Gmail's way:**

- **One thread at a time.** You open each thread and click. Nothing lists the
  summaries side by side.
- **Google decides who gets it.** Your account, country and language all
  matter, and Google can change them.

## Way 2: MailPrism's summaries

With AI on, MailPrism's AI analyses each new email that reaches one of your AI
rules and writes a short summary of it, along with whether it asks something of
you. The default inbox rules MailPrism adds when you connect Gmail are AI rules,
so this runs unless you've turned them off or another rule stopped the email
first. You see those summaries on your dashboard.

<Steps id="mailprism">
<Step
  app="/dashboard"
  shot="/img/screens/getting-started/dashboard.webp"
  shotDark="/img/screens/getting-started/dashboard-dark.webp"
  shotAlt="The dashboard's Needs you list: a sender, the subject and one line about each email"
  spot={{x: 24, y: 12, w: 69, h: 87}}
  hint="One line per email, under its subject.">

## Read the summaries on your dashboard

Click **Open Dashboard** at the top of this page. **Needs you** lists the
conversations waiting on you, plus the ones where you've waited 3 days or more
for an answer, the most urgent first. Each row shows:

- the sender, and **Your turn** or **No reply** with how long it's been,
- the subject,
- a line about the email: its AI summary, where MailPrism has one, or else the
  start of the email, as Gmail's preview shows it.

The list shows up to 10. **All replies**, or **See all** under the list when
there are more, opens the full **Replies** page. Click a row to open that
conversation.

</Step>
</Steps>

<DoneWhen>

New emails waiting on you show a one-line summary under **Needs you** on your
dashboard.

</DoneWhen>

<JoinWaitlist />

**Good to know about MailPrism's way:**

- **One email, not the whole thread.** Each summary is about a single email,
  not the quoted history under it. MailPrism has no button that summarizes a
  whole thread on demand.
- **Only emails the AI has read.** Summaries are written as emails arrive, with
  AI on. An email MailPrism's AI hasn't read shows the preview text instead.
- **The dashboard isn't your whole inbox.** Only conversations waiting on you,
  or waiting on them for 3 days or more, are under **Needs you**. Newsletters and
  notifications stay off it.
- **No summary on forwarded emails.** A rule can forward an email to an assistant
  or a second inbox, but it can't add an AI summary right now, because
  **[AI email cleanup](../account/billing.md#ai-email-cleanup)** is switched off.
- **In a reply, too.** A rule's reply template can include the AI summary of the
  email with `{ai_summary}`. See **[Email summaries](./summaries.md)**.
- **Where your email goes.** MailPrism's own AI uses Google Gemini first and
  OpenAI as a fallback. On Team or Enterprise, with your own key, most AI
  features, summaries included, run on your key first. See
  **[AI privacy & consent](./privacy-and-consent.md)** and
  **[BYOK](./byok.md)**.

## Which way to use

| | Gmail's Summarize this email | MailPrism's dashboard |
|---|---|---|
| What's summarized | One whole thread, when you click | One email in each conversation waiting on you |
| Where you read it | At the top of the thread | Under **Needs you** on the dashboard |
| Plan | Where Google offers it | A paid plan with AI on |

To catch up on one long thread, Gmail's button is quickest, if you have it. To
see at a glance what each waiting email is about, every morning, use MailPrism's
dashboard.

## Related guides

- [How to find emails you haven't replied to in Gmail](../tracking/find-unanswered-emails-gmail.md): the full list of conversations waiting on you.
- [How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md): forward only the emails you choose, step by step.
- [How to send a nudge email in Gmail](../tracking/send-nudge-email-gmail.md): follow up on emails that got no answer.

## See also

- [Email summaries](./summaries.md): how a summary for `{ai_summary}` is made, and what's sent to the AI.
- [Dashboard](../getting-started/dashboard.md): everything else on the dashboard.
- [Actions reference](../rules/actions.md#forward-options): every forward option.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).

**[Request an invite](https://mailprism.ai/?utm_source=docs-email-summaries-gmail&utm_medium=guide#signup)**
