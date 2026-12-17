---
title: "How to Get AI Email Summaries in Gmail"
sidebar_label: AI email summaries in Gmail
description: "Get a short AI summary of your emails in Gmail: Gmail's own Summarize this email button, a one-line summary of each email waiting on you in MailPrism, or a summary forwarded to your assistant."
glance:
  time: 5 minutes
  plan: "Gmail: where Google offers it. MailPrism: a paid plan with AI on"
  where: [Dashboard, Needs you, Rules]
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
your dashboard, for the conversations waiting on you. It can also forward an
email with a short summary and its action items on top, to your assistant or to
a second inbox. This page shows all three.

<Intro>
<InShort>

**In Gmail:** open a thread on your computer and click **Summarize this email**
at the top, if your account has it.

**In MailPrism:** open the **Dashboard**. Under **Needs you**, each email waiting
on you shows a one-line AI summary under its subject. To send a summary to
someone else, add **Forward Email** to a rule, choose **Custom…**, and turn on
**Generate summary**.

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
- For forwarded summaries: the **AI email cleanup** add-on, on Pro and above,
  or, on Team or Enterprise, your own Anthropic key. See
  **[Billing → AI email cleanup](../account/billing.md#ai-email-cleanup)**.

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
first. You see those summaries on your dashboard. A rule that forwards mail can
also put a short summary on top of each email it forwards, once you turn on
**Generate summary** or **Use AI to clean tricky threads** in that rule.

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
<Step app="/settings/forwarding" hint="Rules can forward only to verified addresses.">

## Send summaries to an assistant or a second inbox

A rule can forward emails with a short AI summary on top. First add the address
under **Settings → Forwarding Rules → Add Address**, and enter the 6-digit code
MailPrism emails to it. See
**[Forward email to another address](../integrations/forwarding.md)**.

Then go to **Rules → Create rule**, choose **Rule builder**, and add conditions
for the emails to forward, such as **From (Email)** for one client. For every
step, see
**[How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md)**.

</Step>
<Step hint="These options are locked without the add-on or your own key.">

## Turn on Generate summary

Under **Actions**, add **Forward Email** and pick the verified address. Under the
cleaning presets, choose **Custom…**, then turn on:

- **Generate summary**: two or three sentences on the email, at the top.
- **Extract action items**: a list of what the email asks for, under the summary.

Or turn on **Use AI to clean tricky threads**, in the same box. It rewrites the
whole forwarded email into sections: **Summary** first, then **Message**, then
**Thread Context**, **Action Items** and **Key Points** where the email has them.
With it on, the two switches above add nothing more: its own **Summary** and
**Action Items** take their place.

Save the rule with **Enabled** on. With **Generate summary** or **Use AI to
clean tricky threads** on, each forwarded email then starts with **Summary**.
With only **Generate summary** or **Extract action items**, what they write sits
on top of the email itself.
If AI can't run for an email, for example because AI processing is off in
**Settings → Privacy → AI Data Processing** or the AI service fails, the email
is still forwarded, cleaned without AI, so it may not start with **Summary**.
If the AI options are locked, you need the AI email cleanup add-on on Pro or
above, or your own Anthropic key on Team or Enterprise.

</Step>
</Steps>

<DoneWhen>

New emails waiting on you show a one-line summary under **Needs you** on your
dashboard, and, if you set up the rule, each email it forwards arrives with a
summary on top whenever AI can run for it.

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
- **Forwarded summaries go out by email.** The summary goes to the address the
  rule forwards to. Check the rule's conditions with a preview first; see
  **[Testing rules](../rules/testing.md)**.
- **In a reply, too.** A rule's reply template can include the AI summary of the
  email with `{ai_summary}`. See **[Email summaries](./summaries.md)**.
- **Where your email goes.** MailPrism's own AI uses Google Gemini first and
  OpenAI as a fallback. On Team or Enterprise, with your own key, most AI
  features, summaries included, run on your key first. See
  **[AI privacy & consent](./privacy-and-consent.md)** and
  **[BYOK](./byok.md)**.

## Which way to use

| | Gmail's Summarize this email | MailPrism's dashboard | MailPrism's forwarded summary |
|---|---|---|---|
| What's summarized | One whole thread, when you click | One email in each conversation waiting on you | Each email a rule forwards, with **Generate summary** or **Use AI to clean tricky threads** on |
| Where you read it | At the top of the thread | Under **Needs you** on the dashboard | In the inbox you forward to |
| Plan | Where Google offers it | A paid plan with AI on | The AI email cleanup add-on, or your own Anthropic key on Team or Enterprise |

To catch up on one long thread, Gmail's button is quickest, if you have it. To
see at a glance what each waiting email is about, every morning, use MailPrism's
dashboard. If an assistant handles some of your mail, forward it to them with a
summary and action items on top.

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
