---
sidebar_position: 1
title: FAQ
description: Quick answers to the most common questions about MailPrism — getting started, Gmail access, AI, tracking, billing, and more.
---

# Frequently Asked Questions

Short answers to the things people ask most. Each one links to a fuller page if you
want the detail.

## Getting started

### What is MailPrism?

MailPrism is email automation for Gmail. You build **rules** — "when an email matches
this, do that" — and MailPrism runs them for you on a schedule you choose. It also
**tracks the conversations you're waiting on** so replies don't slip, and on paid plans
uses **AI** to read each email's category, urgency, and sentiment so your rules can
be smarter than keyword filters.

See **[How rules work](../rules/overview.md)** and the **[AI overview](../ai/overview.md)**.

### How do I get access?

MailPrism is in an **invite-only closed beta**. If you have an invite, open the invite
link — it takes you to sign-up with your code filled in. If a teammate invited you to
their workspace, you don't need a code: open the invitation and sign up with the address
it was sent to. Otherwise, join the waitlist at
**[app.mailprism.ai/beta](https://app.mailprism.ai/beta)**.

Each code works once and is tied to the email you sign up with. If you sign up with
Google, enter the address of the Google account you'll choose. See
**[Quick Start](../getting-started/quick-start.md)**.

### Is MailPrism verified by Google?

Yes. Google has verified MailPrism's access to Gmail. When you connect Gmail, Google
shows MailPrism's name and the permissions it asks for. If you ever see an "unverified
app" warning that names MailPrism, stop and contact support instead of continuing.

### How do I get started?

Sign up, connect Gmail, and create your first rule — about five minutes start to
finish. Follow the **[Quick Start](../getting-started/quick-start.md)**, then the
**[onboarding walkthrough](../getting-started/onboarding.md)**.

### Does it work with Google Workspace?

Yes — personal Gmail and Google Workspace both work. For Workspace, your admin may need
to approve MailPrism for your organization. See
**[Connecting Gmail](../getting-started/connecting-gmail.md)**.

### Is there a free plan?

Yes. Free runs up to 3 rules of your own and the built-in filters for promotions,
social notifications and newsletters, on 1 Gmail account, with no AI. AI starts on
the Personal plan; a Free member of a team workspace whose owner is on a paid plan
uses that team's AI. See **[Plans: what Free does and what each paid plan
adds](../account/plans.md)** for Free, Personal, Pro and Team side by side, with prices.

### Can I try the AI before I pay?

Yes. Once you have an account, you can use Personal and its AI for 7 days without a
card, if you haven't had a paid plan or a trial before. It ends by itself: nothing is
charged, and you move to Free, unless you add a card to keep it. Pro and Team also start
with 7 free days, but need a card. If your invite came with an offer, take that first:
starting any other plan or free trial uses it up. See **[Try Personal free for 7
days](../account/plans.md#try-personal-free-for-7-days-with-no-card)**.

## Gmail & permissions

### Why does MailPrism need access to my email?

To run your rules, it needs to read mail (to check conditions and, if enabled, run AI
analysis) and organize it (apply labels, archive, star, mark read).

If you're new, MailPrism only watches at first: it lists what it would do, and nothing changes
in your Gmail until you press **Start sorting**. You can also choose to start sorting right
away. Once it sorts, some of that needs no rule of yours: five built-in filters label and archive
incoming newsletters, promotions, social notifications, receipts and updates, and cold
outreach, and spam protection archives caught mail under the label *MailPrism/Spam*, or only labels it or
moves it to Gmail's Spam, if your spam settings say so. Reply tracking shows in MailPrism which
threads need a reply, also while it only watches. Once it sorts, it also makes three labels in Gmail, *Needs Action*,
*Awaiting Reply* and *Resolved*, and puts them on the threads it tracks. If you connect more
than one account, only one gets these labels, normally the first. The *Cold Email* and
*Receipts & Updates* filters need AI analysis, so those two act
only on a plan that includes AI, with AI processing allowed. Each starts switched on. You can
turn off the built-in filters and spam protection — see **[What runs from the moment you
connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.
Beyond that, MailPrism acts only through things you do in the app, rules you create, and
features you turn on. If you give other people in your workspace **Read & Write** or
**Full Control** access to the account, their rules can act on it too. Every permission and its purpose is listed in
**[What access MailPrism asks
for](../getting-started/connecting-gmail.md#what-access-mailprism-asks-for)**.

### Does MailPrism request "send" access?

Yes. **Send mail** is used when you send or reply from MailPrism, and when a feature you
turned on sends on your behalf — forwarding, auto-replies, auto-responders, nudges, and
unsubscribe requests sent by email. MailPrism sends only what you write or set up, with
one exception. If you give other people in your workspace **Read & Write** or **Full
Control** access to the account, their rules can send from it too: replies, follow-ups on
emails you sent, and forwards to an address you've verified.

### Is my data safe?

Your connection uses **Google OAuth** (no password sharing), your access tokens are
stored **encrypted**, and you can turn AI analysis off anytime. By their
terms, AI providers don't train their models on your data, except that Google may use it
to train the tools that catch abuse of its AI. You can export your main account data
(as JSON, from **Settings → Privacy**) or delete your account anytime. See **[Privacy & Security](./privacy-security.md)**.

### Can I connect more than one account?

Yes. Connect several Gmail accounts and automate them together; one is your **Primary**.
Each rule can target a specific account or apply to all of them. See
**[Connecting more than one account](../getting-started/connecting-gmail.md#connecting-more-than-one-account)**.

### How do I disconnect Gmail?

**Settings → Gmail Accounts → Disconnect**, or remove access from your
**[Google account permissions](https://myaccount.google.com/permissions)**. See
**[Disconnecting](../getting-started/connecting-gmail.md#disconnecting)**.

## Rules & automation

### How quickly do rules run?

Usually within moments. MailPrism receives Gmail push notifications and processes new
mail as it arrives.

**Settings → Rule Defaults & Safety → Execution Settings** has a **Catch-up frequency**
option, but it only paces MailPrism's scheduled catch-up run — it doesn't hold back new
mail. **Quiet hours** pause rule processing during the window; mail that arrives then is
held and processed shortly after the window ends (mail held for more than 7 days is
dropped). See
**[How often rules run](../rules/overview.md#how-often-rules-run)**.

### What if several rules match the same email?

Rules run in **priority order** — the **lowest priority number runs first**. Turn on
**Stop processing** for a rule to prevent later rules from also running on that email.
MailPrism's built-in filters run before all of your own rules, so **Stop processing** on
your rule doesn't hold them back. See
**[The order rules run in](../rules/overview.md#the-order-rules-run-in)**.

### Why didn't my rule run?

The usual reasons: **MailPrism is only watching** (the dashboard says so, and **Start sorting**
ends it), the rule is **disabled**, the **conditions don't match**, **AI is
off** for an AI condition, you're inside **quiet hours**, your rules paused at an **action
limit**, or you've hit a **plan limit**.
The fastest way to debug is the built-in **Test** tool and the **Rule Logs**. See
**[Troubleshooting → A rule isn't firing](./troubleshooting.md#a-rule-isnt-firing)**.

### Can I test a rule before trusting it?

Yes. The **Test** card runs your rule against recent emails (or one specific email) and
shows what matched and what didn't — without taking any action. See
**[Testing rules](../rules/testing.md)**.

### Can I undo an action a rule took?

Often, yes. The **Rule Logs** include an **Undo** button within a grace period (24, 48,
or 72 hours). Most label, archive, and read/unread changes can be undone. Moving to
Trash or Spam, sending, forwarding and unsubscribing can't be undone. See
**[Troubleshooting → Undo limits](./troubleshooting.md#i-cant-undo-an-action)**.

### Can I back up my rules?

Yes — **export your rules to JSON** and re-import them later. See
**[Import & export rules](../rules/import-export.md)**.

## AI

### Is AI on by default?

Yes, on paid plans. When you sign up, you agree to let MailPrism use AI providers (Google Gemini as the
primary provider, with OpenAI as the fallback) to analyze your email. You can
turn AI off at any time in **Settings → Privacy → AI Data Processing**. While it's off,
nothing is sent for AI analysis. Your rules' AI conditions then only catch mail that
Gmail itself sorted into its **Social**, **Forums** or **Promotions** tab, except mail
Gmail marked important or from someone you've emailed or a contact you know; the
other conditions work as usual. On the Free
plan no AI runs, whatever this setting says, unless you're a member of a paid team's
workspace — see [Which plans include AI?](#which-plans-include-ai).
See **[AI privacy & consent](../ai/privacy-and-consent.md)**.

### What's sent to the AI providers?

The email's subject, sender, recipients (To/Cc), and body text. For reply tracking, the
thread's participants and your own address are sent too. By their terms, providers don't
use it to train their models, except that Google may use it to train the tools that catch
abuse of its AI. See
**[What's sent vs. what's stored](../ai/privacy-and-consent.md#whats-sent-for-analysis-vs-what-stored)**.

### Which plans include AI?

AI is included on paid plans (Personal and up). The Free plan has no AI: it runs
rule-based automation, and the **[AI rule drafter](../rules/building-with-ai.md)** needs a
paid plan too. Bring-your-own-key (BYOK) requires the Team (formerly Business) or Enterprise plan on your own
account.

If you're a member of a team workspace whose owner is on a paid plan, you use that
team's AI, even if your own plan is Free.

### What can the AI detect?

Category, urgency, sentiment, and yes/no signals like *needs response*, *is automated*,
and **cold outreach** — each usable as a rule condition. See
**[AI classification](../ai/classification.md)**.

### Can I use my own AI keys?

Yes — **BYOK** (Bring Your Own Key) lets you connect your own **OpenAI** or
**Anthropic** key on the **Team** (formerly Business) or **Enterprise** plan. It goes by the plan on your own
account, not a workspace you're a member of. See **[BYOK](../ai/byok.md)**.

### What does AI analysis cost me?

You can track AI operations, tokens, and cost — and how much runs on your own key — in
**[AI usage & cost](../ai/usage-and-cost.md)**.

## Response tracking & follow-ups

### What is response tracking?

MailPrism tracks the **state of each conversation** — for example *needs action*,
*awaiting reply*, *resolved*, or *snoozed* — so you can see what's waiting on you and
what's waiting on them. This is **reply-state** tracking based on who sent the last
message; MailPrism does **not** use open or pixel tracking. See
**[Response tracking](../tracking/overview.md)**.

### What are nudges?

Two follow-up helpers:

- **Nudge Them** — sends polite follow-up emails to someone who hasn't replied.
- **Remind Me** — reminds *you* about an email that needs attention.

Both stop when someone else writes on the thread, or when you resolve the conversation. If the
person writes to you from the same address in a new email instead, **Nudge Them** pauses before its next follow-up,
until you press **Resume** or **Cancel**.

Both are configurable and use a `@Nudge` Gmail label. See
**[Nudges & reminders](../tracking/nudges-and-reminders.md)**.

## Accounts, teams & billing

### Can I work with a team?

Yes — workspaces support members, roles, and invitations. See
**[Workspaces & teams](../account/workspaces-and-teams.md)**.

### Can my teammates see my Gmail account?

By default, yes. A newly connected account is set to **Workspace**, so everyone in your
workspace gets **Read only** access to it: they can see its address, the rules that use it
and its rule history, including senders, recipients, subjects and AI summaries. Rules they
make act on its mail only if you give them **Read & Write** or **Full Control**. To
keep it to yourself, open **Settings → Gmail Accounts**, click the account, and choose
**Private** under **Visibility & Access**. Then only you and anyone you add under
**Individual Access** can see it. See **[Who can see an account you
connect](../getting-started/connecting-gmail.md#who-can-see-an-account-you-connect)**.

### Can I change plans?

From **Free**, yes: use **Upgrade** under **Settings → Billing**. From a paid plan,
you can't switch on your own — not up, not down, and not between monthly and annual.
**[Contact support](./contact-support.md)** and we'll change it for you. You can
still cancel yourself any time with **Manage Subscription**. See
**[Change your plan](../account/billing.md#change-your-plan)**.

### What happens if I cancel?

Your paid plan keeps working until the end of the period you've paid for. After that,
your account moves to the **Free** plan. See
**[Billing & Plans](../account/billing.md)**.

### Do you offer refunds?

No. Paid plans aren't refunded, including for unused time when you cancel or
downgrade. You can cancel any time from **Settings → Billing**, and you keep your
plan until the end of the period you've paid for. On a free trial, cancel before it
ends and nothing is charged. If we charge you by mistake, we correct it. See
**[Billing & Plans](../account/billing.md#common-billing-questions)**.

### How do I update my card or get an invoice?

Open the **Stripe customer portal** via **Manage Subscription** on the Billing page;
your invoices are there too. See
**[Manage your subscription](../account/billing.md#manage-your-subscription-stripe)**.

### Can I buy lifetime access?

No. Paid plans are subscriptions; MailPrism doesn't sell one-time or lifetime access. See **[Billing & Plans](../account/billing.md#plans)**.

### I have a gift code — where do I enter it?

On the Billing page, in the **Redeem Lifetime Code** card. See
**[Redeem a gift code](../account/billing.md#redeem-a-gift-code)**.

## Feedback & support

### How do I give feedback or report a bug?

Email **[hello@mailprism.ai](mailto:hello@mailprism.ai)**. For a bug, include what you
did, what you expected, what happened instead, and a screenshot if you can. During the
beta, email is the most reliable way to reach the team.

### Still stuck?

Read **[Troubleshooting](./troubleshooting.md)**, or email
**[hello@mailprism.ai](mailto:hello@mailprism.ai)**.
