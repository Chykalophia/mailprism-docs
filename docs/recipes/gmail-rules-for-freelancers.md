---
title: "Gmail Filters for Freelancers and Founders"
sidebar_label: Recipes for freelancers
description: "Ready-made Gmail rules for people whose inbox is their business: client mail starred, receipts filed for tax time, newsletters set aside, cold pitches out of the way, tool notifications grouped. Most take ten minutes."
glance:
  time: 10 to 15 minutes a recipe
  plan: "Most recipes: every plan, Free included. Some steps need a plan with AI, and say so"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# Gmail Filters for Freelancers and Founders

When you work for yourself, your inbox is your pipeline, your accounts department
and your reading list, all at once. Client questions sit between receipts,
newsletters, pitches from strangers and a steady drip of "your export is ready".

These are ready-made rules for exactly that inbox. Each one is a short page: what
the rule is, how to set it up in Gmail, and how to set it up in MailPrism (which
logs what each rule did, and lets you undo it). Pick the one that hurts most and
start there.

## The recipes

| Recipe | What it does | Plan |
|--------|--------------|------|
| **[Client emails](./organize-client-emails-gmail.md)** | Labels and stars every email from your clients, with a label per client if you like | Every plan |
| **[Client mail, the whole setup](./freelancer-client-email-gmail.md)** | A label per client, retainers and one-off projects apart, and a list of every client conversation waiting on you or on them | Every plan |
| **[A founder's inbox](./founder-email-gmail.md)** | Investors, customers and your team under their own labels, and a list of every conversation waiting on you or on them | Every plan |
| **[Receipts and invoices](./organize-receipts-invoices-gmail.md)** | Puts receipts, invoices and payment confirmations under one label for tax time | Every plan (AI catches more) |
| **[Newsletters to read later](./newsletters-read-later-gmail.md)** | Moves the newsletters you like into a *Read Later* label, unread | Every plan |
| **[Cold sales emails](./filter-cold-sales-emails-gmail.md)** | Moves cold pitches out of the inbox, or flags new senders on any plan | AI for the filter; every plan for the flag |
| **[Notifications from tools](#notifications-from-tools)** | Groups no-reply and notification mail under one label (below on this page) | Every plan |

## Where to start

If you only set up one, make it **client emails**. It's the mail that pays you,
and a star plus a label means it never sinks. Then **receipts and invoices**,
before your next tax deadline rather than during it. The rest is about calm:
fewer newsletters and pitches in the way.

Good to know before you start:

- **You decide when it starts.** If you're new, MailPrism only watches at first. Your
  rules list what they would do, and act once you press **Start sorting** on the
  dashboard.
- **Some sorting needs no rule.** Once MailPrism sorts, its
  five built-in filters label and archive newsletters, promotions, social
  notifications, receipts and updates, and cold outreach. On the Free plan, only
  the newsletter, promotion and social filters act, by Gmail's own tabs; the other
  two need AI. The recipes work alongside them. See
  **[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.
- **Free has no AI.** Every recipe here has a version that needs none. Where a
  step uses AI, it says so. A Free member of a team workspace whose owner is on a
  paid plan uses that team's AI allowance.
- **Nothing is deleted.** These recipes label, star and archive. Everything stays
  in Gmail, under its label and in **All Mail**, and a rule's changes can be undone
  from **Analytics → Rule Logs** for 48 hours by default. Two things can send
  mail to Spam instead: the cold pitch recipe if you choose Spam, and Spam
  Protection if its card in **Settings → Rule Defaults & Safety** says so. If you connected
  Gmail to MailPrism before 30 December 2026 and haven't changed that card, it does.
  Gmail clears Spam after 30 days, and you rescue an email there with Gmail's
  **Not spam**, not with Undo. What Spam Protection archives is under *MailPrism/Spam*, unless
  you chose another label. You move it back in Gmail too, and mark its sender **Trusted
  (Allowlist)** in **Contacts** so that it isn't caught again.
- **Rules act on new mail.** For mail you already have, each recipe's Gmail filter
  can label it in one go.
- **Gmail filters for several recipes at once.** The free
  [Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-gmail-rules-for-freelancers&utm_medium=guide) on our site writes filters for clients, receipts,
  newsletters, tool notifications and cold pitches as one file you import into
  Gmail. To write a single search of your own, use the free
  [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-gmail-rules-for-freelancers&utm_medium=guide). Both run in your browser, with no sign-up.
  Or start from the **[Gmail filter starter pack](./gmail-filter-templates.md)**:
  ten ready-made filters in one file, for newsletters, receipts, shipping,
  social, notifications, calendar replies and more. For filters of your own
  design, the **[Gmail filter builder](./gmail-filter-builder.mdx)** on this
  site takes any senders, words, attachment or size and downloads them as one
  file to import.

## Notifications from tools

Password resets, "your invoice is ready", deploy alerts, calendar updates. Mail
from no-reply senders isn't junk, but it's never a person waiting on you. This
recipe labels it so you can tell at a glance, and doesn't archive it, so a
sign-in code stays in your inbox. (On a plan with AI, with AI processing on,
the built-in **Filter receipts & updates** can still file a receipt from a no-reply sender. Turn it off
in **Rules → Built-in** if you'd rather it didn't.)

| Part | What to set |
|---|---|
| **Rule name** | Notifications from tools |
| **Match** | **ANY** of the conditions |
| **Conditions** | **From (Email)** · *contains* · each of `noreply`, `no-reply`, `donotreply`, `do-not-reply`, `notifications@`, `notification@` (one condition each) |
| **Action** | **Apply Label** → `Notifications` |
| **Plan** | Every plan. No AI needed |

<Steps id="notifications">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="The rule's label list shows only labels that already exist.">

## Make the label

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Type `Notifications` as the **Label Name** and click **Create Label**. If it isn't
in the rule's label list yet, click **Sync Labels** on the account. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Build the rule

Go to **Rules → Create rule**, choose **Rule builder**, and name it
*Notifications from tools*. Set **Match** to **ANY** and add one **From (Email)**
· *contains* condition for each word in the table. Under **Actions**, add **Apply
Label** → **Notifications**. Leave out **Archive**, so codes and alerts stay where
you'll see them.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

In the **Preview Rule** card, choose **Preview on Last 50 Emails** and check what
it would have caught. See **[Testing rules](../rules/testing.md)**. Then click
**Create Rule**. A new rule starts switched on.

</Step>
</Steps>

In Gmail, a broader version (it catches any sender with those words in the
address) is a filter with `noreply OR no-reply OR donotreply OR do-not-reply OR
notifications OR notification` in **From**, and **Apply the label** ticked. Want them out of your unread count
too? See
**[How to mark emails as read automatically in Gmail](../rules/mark-emails-as-read-automatically-gmail.md)**.

<StartFree />

## More for the same inbox

These longer guides cover the jobs around the recipes:

- [How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md): get reminded when a client or lead hasn't replied.
- [How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md): put the mail that matters at the top.
- [How to auto-reply to specific emails in Gmail](../rules/auto-reply-specific-emails-gmail.md): answer new leads right away.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): a heads-up for key clients, and quiet for the rest.
- [How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md): stop the newsletters you never read.
- [How to stop spam emails in Gmail](./stop-spam-emails-gmail.md): catch the fake follow-ups and repeat senders Gmail's filter lets through.
- [How to manage client email in Gmail as a freelancer](./freelancer-client-email-gmail.md): a label per client, and a list of client conversations waiting on you.
- [How to manage email in Gmail as a founder](./founder-email-gmail.md): investors, customers and your team apart, and every conversation that waits on you in one list.
- [How fast should you reply to client emails?](./client-email-response-time-gmail.md): a reply time to promise clients, and how to keep it in Gmail.
- [How to set up Gmail for a client](./set-up-gmail-for-clients.md): for web designers and agencies who set these recipes up for a client and hand them over.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-gmail-rules-for-freelancers&utm_medium=guide)**
