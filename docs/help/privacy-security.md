---
sidebar_position: 3
title: Privacy & Security
description: How MailPrism connects to Gmail, what it stores, how AI consent works, and the controls you have over your account and data.
---

# Privacy & Security

MailPrism is built privacy-first: you stay in control of your inbox and your data. This
page covers the connection, AI, account protection, and your data rights — with links
to the exact settings.

## How the Gmail connection works

- MailPrism connects through **Google OAuth** — you approve access in Google's own
  window, and MailPrism **never sees or stores your Google password**.
- Your Gmail **access tokens are stored encrypted**.
- You can revoke access anytime from **Settings → Gmail Accounts** or from your
  **[Google account permissions](https://myaccount.google.com/permissions)**.
  Disconnecting in MailPrism keeps Google access while the same address is still
  connected elsewhere in MailPrism, such as in another workspace; removing access
  at Google always ends it (see
  **[Disconnecting](../getting-started/connecting-gmail.md#disconnecting)**).
- A Gmail account you connect is shared with **everyone in your workspace** by
  default, with **Read only** access. If you've invited teammates, you can make it
  **Private** under **Settings → Gmail Accounts** → the account → **Visibility &
  Access**. See
  **[Who can see an account you connect](../getting-started/connecting-gmail.md#who-can-see-an-account-you-connect)**.

### What MailPrism can and can't do

The connection requests a specific, minimal set of permissions:

| Access | What it's for |
|--------|---------------|
| **Read & modify mail** | Read senders, subjects, and content to match conditions and (if enabled) run AI; apply labels, archive, star, mark read. |
| **Manage labels** | Create and manage the labels your rules and tracking use. |
| **Send mail** | Used when you send or reply from MailPrism, and when a feature you turned on sends on your behalf — forwarding, auto-replies, auto-responders, nudges, and unsubscribe requests sent by email. MailPrism sends only what you write or set up, with one exception. If you give other people in your workspace **Read & Write** or **Full Control** access to the account, their rules can send from it too: replies, follow-ups on emails you sent, and forwards to an address you've verified. |
| **Email & profile** | Identify the connected Google account and show your display name. |

Calendar access (read-only) is **separate and optional** — you grant it only if you opt
into Calendar features. Full detail:
**[What access MailPrism asks for](../getting-started/connecting-gmail.md#what-access-mailprism-asks-for)**.

:::note What MailPrism does on its own
If you're new, MailPrism only watches at first. It lists what it would do with each new email,
and nothing changes in your Gmail until you press **Start sorting**, unless you choose to
start sorting right away. Watching still means reading: on a paid plan with AI processing
allowed, AI reads new mail then too.

Once MailPrism sorts, five **built-in filters** label and archive incoming
newsletters, promotions, social notifications, receipts and updates, and cold outreach,
so that mail skips your inbox but stays in Gmail under its label. *Cold Email* and
*Receipts & Updates* need AI analysis, so those two act only on a plan that includes AI,
with AI processing allowed. **Spam protection** archives mail it catches under the label
*MailPrism/Spam*. If your spam settings say so, it only labels that mail, or moves it to
Gmail's Spam, where Gmail deletes it after 30 days. **Reply tracking** shows in MailPrism which threads need
a reply. It also makes three labels in Gmail, *Needs Action*, *Awaiting Reply* and
*Resolved*, and puts them on the threads it tracks. If you connect more than one account,
only one gets these labels, normally the first. Each starts switched on. You can turn
off the filters in **Rules → Built-in** and spam protection in **Settings → Rule Defaults &
Safety**. Reply tracking has no off switch of its own.
Beyond that, MailPrism acts only through things you do in the app, rules you create, and
features you turn on. If you give other people in your workspace **Read & Write** or
**Full Control** access to the account, their rules can act on it too. Details: **[What runs from the moment you
connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.
:::

## AI consent

When you sign up, you agree to let MailPrism use AI providers (Google Gemini as the
primary provider, with OpenAI as the fallback) to analyze your email. You
can turn AI off at any time in **Settings → Privacy → AI Data Processing**. While it's
off, nothing is sent for AI analysis.

When AI is on (and your plan, or your paid team's, includes it — Personal and up):

- The email's **subject, sender, recipients (To/Cc), and body text** are sent to an AI
  provider to produce the signals — category, urgency, sentiment, and so on. For reply
  tracking, the thread's participants and your own address are sent too.
- By their terms, providers **don't use your data to train their models**, with one
  exception: Google may
  [use it to train the tools](https://ai.google.dev/gemini-api/docs/usage-policies) that catch abuse of
  its AI.
- The **results** are kept so rules can use them.
  **[What MailPrism stores](#what-mailprism-stores)** says where, and for how long.
- Turning AI off stops new analysis; your non-AI rules keep working.

## What MailPrism stores

- **A cache of recent messages** — an **encrypted (AES-256) copy** of the messages
  MailPrism processes, so it can show your inbox. Message bodies are deleted
  **7 days** after MailPrism last fetched them, and fetched again from Gmail if you open
  the message later. The rest of the copy (sender, recipients, subject, a short preview,
  date, and labels) can stay until you disconnect that Gmail account in MailPrism or
  delete your account.
- **Reply tracking and nudges** — outside that copy, for each conversation MailPrism
  tracks or nudges: the subject, sender, recipients, a short preview and any note you add.
  Where AI read the conversation, also its summary and notes, which **can quote the
  messages**. All of this can stay until you disconnect that Gmail account in MailPrism or
  delete your account.
- **AI results** — kept with your rule and action history and, for conversations MailPrism
  tracks, with reply tracking. AI summaries that help recognize similar emails are kept
  separately. They stay, even after you disconnect, until you use **Clear AI Learning
  Data** in **Settings → Privacy** or delete your account.
- **Rule history and the activity log** — each email's sender, recipients and subject, what
  your rules did, and AI results. Activity log entries made up to 22 December 2026 can also
  hold a short preview of the email. They stay after you disconnect the Gmail account, for up to
  your plan's history: 7 days on Free, 30 on Personal, and 90 on Pro, Team and Enterprise.
  If you belong to a paid team, the longer of your plan's and the team's history counts.
- **Sent mail you asked it to learn from** — if you use **Learn from your sent mail**,
  MailPrism keeps a record of each sent email it analyzes: subject, recipients, date, greeting,
  sign-off, tone and length. It stays until you press **Forget** under **Forget what was
  learned**, clear your learning data, or delete your account. See
  **[Writing profiles](../ai/writing-profiles.md#learn-from-your-sent-mail)**.
- **A few other records** — such as replies that rules or AI wrote, contacts and sender
  statistics. Some stay until you delete your account. The
  **[Privacy Policy](https://app.mailprism.ai/privacy)** lists each one and how long it's kept.

Prefer your own provider account? **[BYOK](../ai/byok.md)** lets you bring your own
OpenAI or Anthropic key. For exactly what's sent versus stored, see
**[AI privacy & consent](../ai/privacy-and-consent.md#whats-sent-for-analysis-vs-what-stored)**.

## Tracking & images: we block trackers, we don't add them

Two things often get confused — here's the distinction:

- **Incoming mail:** MailPrism can **block tracking pixels** and external images so
  senders can't tell when you opened their email or where you are. **Block Tracking
  Pixels** is on by default. See
  **[Email privacy](../account/privacy-and-data.md#email-privacy)**.
- **Your response tracking:** the conversation states MailPrism shows (needs action,
  awaiting reply, resolved, and so on) are based on **who sent the last message** —
  reply-state tracking. MailPrism does **not** add open-tracking or click pixels to
  your outgoing mail.

## Protecting your account

Secure the account itself under **Settings → Security**:

- **Two-factor authentication (2FA)** with an authenticator app, plus
  **[recovery codes](../account/account-security.md#recovery-codes)** for backup.
- **[Passkeys](../account/account-security.md#passkeys)** — sign in with your device's
  biometrics or PIN instead of a password.
- **[Active sessions](../account/account-security.md#active-sessions)** — see where
  you're signed in and sign out devices you don't recognize.

Full walkthrough: **[Account & Security](../account/account-security.md)**.

## Your data, your controls

- **Export your data** — download a copy of your main account data as JSON anytime. See
  **[Export your data](../account/privacy-and-data.md#export-your-data)**.
- **Clear learning data** — permanently delete what MailPrism has learned (patterns,
  pending suggestions, learned writing-profile data, and AI summaries that help recognize
  similar emails). Accepted or dismissed suggestions
  and their rules, your activity log, and sender corrections are kept. See
  **[Clear learning data](../account/privacy-and-data.md#clear-learning-data)**.
- **Delete your account** — remove your account and its data, with a typed
  confirmation to prevent accidents. See
  **[Delete your account](../account/account-security.md#delete-your-account)**.
- **Disconnect Gmail** — immediately stop all access, unless the same address is
  still connected elsewhere in MailPrism. See
  **[Disconnecting](../getting-started/connecting-gmail.md#disconnecting)**.

:::warning Deletion is permanent
Account deletion and clearing learning data can't be undone. Export first if you want a
copy.
:::

## Questions about data handling

For specifics about data processing and your rights, see MailPrism's
**[Privacy Policy](https://app.mailprism.ai/privacy)** and
**[Terms of Service](https://mailprism.ai/terms)**, or email
**[hello@mailprism.ai](mailto:hello@mailprism.ai)**.
