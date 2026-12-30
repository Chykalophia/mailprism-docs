---
title: "How to Manage Email in Gmail as a Founder"
sidebar_label: Founders' inbox
description: "A Gmail setup for founders: investors, customers and your team each under their own label, and a list of every conversation that's waiting on you or on them, so an investor's question or a customer's reply never sinks. Works on MailPrism's Free plan, no AI needed."
keywords: [founder email management gmail, how founders manage email, startup founder inbox, gmail for founders, track investor emails gmail, never miss an investor email, founder inbox zero gmail]
glance:
  time: About 30 minutes
  plan: "Every plan, Free included, no AI needed. A paid plan adds room for more rules, like hiring and fundraising follow-ups, and AI sorting"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Manage Email in Gmail as a Founder

A founder's inbox is several jobs in one. An investor asks for last month's
numbers. A customer reports a bug. A candidate replies to an offer. A vendor
sends a renewal notice, three strangers pitch you lead lists, and your team
copies you on everything. The mail that matters most arrives in the same list
as everything else, and some of it gets read on a phone and never answered.

This guide sets up two things:

- **A label for each part of the company**: investors, customers and your team
  first, then hiring if your plan has room.
- **A list of every conversation that's waiting on you**, and a second list of
  the ones where you're waiting on someone else. When an investor or a customer
  writes back, the conversation lands on your list again.

It's the founder's version of
**[How to manage client email as a freelancer](./freelancer-client-email-gmail.md)**,
built around the people a company answers to rather than clients.

<Intro>
<InShort>

1. Make three Gmail labels: **Investors**, **Customers** and **Team**.
2. Make one rule for each. The investor and customer rules do two things:
   **Apply Label** and **Track Response Needed**. The team rule labels mail
   from your company's own domain.
3. Turn on **Reopen on reply** under **Settings → Tracking Labels**.
4. Work from **Replies**: **Needs Action** is your turn, **Awaiting Reply** is
   theirs. Resolve a conversation when it's done.

</InShort>
<BeforeYouStart>

- Your Gmail connected to MailPrism. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
- Your investors' email domains (the part after the @, like `examplevc.com`),
  and the personal addresses of any angels.
- Your key customers' domains, or the shared address customers write to, like
  `hello@yourcompany.com`.
- Your company's own domain, for the team rule.

</BeforeYouStart>
</Intro>

## Sort a founder's mail

Not every kind of mail needs the same treatment. Some needs an answer from you,
some needs a home, and some needs to get out of the way:

| Mail | What to do with it | Where it's set up |
|------|--------------------|-------------------|
| **Investors**: questions, data requests, board threads | Label it, and track every conversation | The **Investors** rule below |
| **Customers**: bugs, questions, renewals | Label it, and track every conversation | The **Customers** rule below |
| **Your team** | Label it, so it's easy to tell apart | The **Team** rule below |
| **Hiring**: your hiring tool, recruiters | Label it | A fourth rule, on a paid plan |
| **Vendors and tools**: receipts, renewals, notices | File it under one label | **[Receipts and invoices](./organize-receipts-invoices-gmail.md)**, **[Notifications from tools](./gmail-rules-for-freelancers.md#notifications-from-tools)** |
| **Cold pitches** | Move it out of the inbox, or flag it | **[Cold sales emails](./filter-cold-sales-emails-gmail.md)** |
| **Newsletters and promotions** | Nothing to set up | The built-in filters, on every plan |

If you're new, MailPrism only watches at first, and changes nothing in your Gmail until you
press **Start sorting**. From then on, its built-in filters label and
archive newsletters, promotions and social notifications, on Free too: they go
by Gmail's own inbox tabs, so they need no AI. Without AI, they sort only
mail Gmail itself put in its **Promotions**, **Social** or **Forums** tab.
They leave alone mail Gmail marks important, mail from senders you already know
(such as people you've emailed), and anything in your Primary or Updates tab, so
a newsletter that lands in Primary stays in your inbox. The **Cold Email** and
**Receipts & Updates** filters need AI to spot that mail, so they act only on a
plan that includes AI, with AI processing allowed, or for a Free member of a
paid team, who uses that team's AI. See
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

### What fits your plan

Your plan sets how many rules you can have and how many actions each rule can
run. The three rules here use the two actions Free allows, so they work on
Free:

| Plan | Rules | Actions in a rule | What fits |
|------|-------|-------------------|-----------|
| **Free** | 3 | 2 | Investors, Customers and Team. Label and tracking, no star |
| **Personal** | 5 | 3 | The three, plus Hiring and the fundraising follow-up rule. A star on investor mail too |
| **Pro** | 20 | 10 | All of these, with room for a rule per key customer, and up to 3 Gmail accounts |
| **Team** | Unlimited | Unlimited | A rule for every investor, customer and job |

Prices and everything else each plan includes are on
**[Plans](../account/plans.md)**.

## Set it up

<Steps id="setup">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="A rule can only use a label MailPrism has synced from Gmail.">

## Make the labels

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Make three labels, `Investors`, `Customers` and `Team`, each with **Create
Label**. A rule's **Apply Label** list shows the labels MailPrism has synced
from Gmail. If a new label isn't in the list yet, click **Sync Labels** on the
account. That goes for labels you made here with **Create Label** and for ones
you made in Gmail. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Make the Investors rule

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule
*Investors*. Set **Match** to **ANY** and add a line for each investor:

| You want | Condition |
|----------|-----------|
| Everyone at a fund | **From (Email)** · *Matches Regex* · `@examplevc\.com$` |
| One angel or partner | **From (Email)** · *Equals* · `jane@gmail.com` |

In the fund pattern, `\.` means a real dot and `$` means "ends here", so
`@examplevc.com.evil.net` doesn't slip through. When you click away from the
box, it may say "Enter a valid email address" under a pattern like this.
Ignore that: the rule saves, and the pattern matches. An angel who writes from
a personal address, like `@gmail.com`, needs the *Equals* line with their full
address, never the whole `@gmail.com` domain.

Under **Actions**, add:

1. **Apply Label** → **Investors**
2. **Track Response Needed**

On a paid plan, add **Add Star** as a third action if you want investor mail
starred too.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Customers often write to a shared address. A To line catches that.">

## Make the Customers rule

Make a second rule, *Customers*, with **Match** set to **ANY**. Add a line for
each key customer, the same way as above. If customers write to a shared
address of yours, one line covers all of them:

| You want | Condition |
|----------|-----------|
| A customer's whole company | **From (Email)** · *Matches Regex* · `@customer\.com$` |
| Everything sent to your shared address | **To (Email)** · *Contains* · `hello@yourcompany.com` |

Use *Contains* for the shared address, not *Equals*: when an email has more
than one address in its **To** line, *Equals* doesn't match. **To (Email)**
reads the **To** line only, so mail that copies your shared address in **Cc**
isn't caught.

Add the same two actions, with **Apply Label** → **Customers**. If you use
the shared-address line, also open the rule's **Advanced Options** card and
set **Run this rule on** to **Received mail only**, so the rule only looks at
mail other people send you.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Received mail only, or the rule labels your own sent mail too.">

## Make the Team rule

Make a third rule, *Team*, with **Match** set to **ALL**, and two lines:

1. **From (Email)** · *Matches Regex* · `@yourcompany\.com$`
2. **From (Email)** · *Does Not Contain* · `noreply`

The second line keeps out mail your own product or tools send from your domain,
like `noreply@yourcompany.com`. The box may say "Enter a valid email address"
under `noreply` too: ignore it, as above. Add **Apply Label** → **Team**.

Then open the rule's **Advanced Options** card and set **Run this rule on** to
**Received mail only**. A new rule runs on received and sent mail, and the mail
you send comes from your own domain too, so without this the rule would label
your own sent mail as well.

The Team rule doesn't track. If your team asks you for decisions by email
rather than in chat, add **Track Response Needed** as its second action.

None of these conditions use AI. Every field is in the
**[Conditions reference](../rules/conditions.md)**.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

On each rule, go to the **Preview Rule** card and choose **Preview on Last 50
Emails**. It shows which recent emails the rule would have caught, and changes
nothing. When it only picks the mail you meant, click **Create Rule**. A new
rule starts switched on. See **[Testing rules](../rules/testing.md)**.

</Step>
<Step
  app="/settings/tracking"
  shot="/img/screens/tracking/settings.webp"
  shotAlt="Settings, Tracking Labels: the tracking mode cards and switches"
  hint="Off by default. Turn it on so a finished conversation comes back when someone writes again.">

## Turn on Reopen on reply

Open **Settings → Tracking Labels** and find the **Reopen on reply** card.
Switch on **Reopen resolved conversations when someone replies**. It saves as
soon as you flip it.

You'll mark conversations resolved once they're handled. Investors and
customers often come back to an old thread: "one more question on the
deck", "the bug is back". With this off, a conversation you resolved yourself
stays resolved when they reply on it, and their new question doesn't reach
your list. Conversations MailPrism resolved by itself come back when a person
replies. Your rules also match automatic replies from those addresses, so an
investor's out-of-office reply can bring a resolved conversation back too.

</Step>
</Steps>

<DoneWhen>

The next email from an investor or a customer arrives with its label. On Free,
it shows in **Replies** under **Needs Action**; when you answer it, it moves to
**Awaiting Reply**, and when they write back, it returns to **Needs Action**.
On a plan with AI, the rule still puts their reply back on **Needs Action**,
a quick "thanks!" too, apart from the few AI sorts itself (see below).

<WatchingNote />

</DoneWhen>

<JoinWaitlist />

## Never leave an investor waiting

**Track Response Needed** is what turns the labels into a to-do list. Each
email your Investors and Customers rules catch goes on your **Needs Action**
list, and from there MailPrism moves the conversation by who wrote last:

| What happens | Where the conversation goes |
|--------------|-----------------------------|
| An investor or customer emails you | <span class="mp-pill mp-pill--red">Needs Action</span>: your turn |
| You reply | <span class="mp-pill mp-pill--amber">Awaiting Reply</span>: their turn |
| They write back | <span class="mp-pill mp-pill--red">Needs Action</span> again |
| You click **Resolve** | <span class="mp-pill mp-pill--green">Resolved</span>, off both lists. With **Reopen on reply** on, it comes back when they write again |

Open **Replies** in MailPrism's sidebar and pick a list in the filter at the
top. **Needs Action** is every investor and customer conversation waiting on
you: start the day there. **Awaiting Reply** is every one waiting on them: the
term sheet question, the customer who said they'd check with their team. See
**[Response tracking](../tracking/overview.md)**.

On Free (unless you use a paid team's AI), a notice at the top of **Replies**
offers AI tracking on a paid plan. It's about the conversations AI would find
on its own, which Free doesn't do. The conversations your rules track still
show in the list below it, so your setup is working.

How much MailPrism decides for you depends on your plan:

- **On Free, no AI reads your mail** (unless you're a Free member of a team
  workspace whose owner is on a paid plan: you then use that team's AI, as on
  the paid plans below). Every email your investor and customer rules catch
  puts the conversation on **Needs Action**, a quick "thanks!" too. Resolve
  those yourself: it takes one click, and nothing waits on you by mistake.
- **On Personal and up, with AI processing on,** AI reads each new email as
  well, and your investor and customer rules still put every email they catch
  on **Needs Action**, a quick "thanks!" too. Resolve those with one click.
  Only where AI itself puts the conversation somewhere else does its call
  stand: an email you're only CC'd on, where the sender expects a reply from
  someone else, can go to **Awaiting Reply**. AI also adds mail that needs you
  from people you've written to before, even if no rule names them. A first email
  from someone new, when AI finds that it only needs a reply, is listed in **Replies**, under **Untracked**: one press
  on **Track & trust sender** moves it to **Needs Action**. See
  **[Tracking modes](../tracking/modes.md)**.

## Fundraising follow-ups

When you're raising, most of the waiting is on your side of the table: you've
sent the deck, and the fund hasn't answered. Your Investors rule only sees mail
*from* investors. To put the emails you send them on **Awaiting Reply** too,
make a rule for your sent mail. It's a fourth rule, so it fits on Personal and
Pro next to the other three. On Free it takes the place of one of them.

| Part | What to set |
|---|---|
| **Rule name** | Investor follow-ups |
| **Run this rule on** | **Sent mail only** (in the rule's **Advanced Options** card) |
| **Match** | **ANY** |
| **Conditions** | **To (Email)** · *Contains* · `@examplevc.com`, one line for each fund you're talking to |
| **Actions** | **Apply Label** → **Investors**, then **Mark Awaiting Reply** |

When a fund has gone quiet, open the conversation and use **Nudge**: **Nudge
Them** sends a polite follow-up on a schedule you set, and **Remind Me** sends
you a reminder instead, if you'd rather write the follow-up yourself. A nudge
stops once they write on the thread, or when you resolve the conversation. If they write to
you from the same address in a new email, a **Nudge Them** pauses. Your own reply doesn't stop a **Remind
Me**, so after you've sent your follow-up, choose **Cancel Nudge** in the
**Nudge** menu. See **[Nudges & reminders](../tracking/nudges-and-reminders.md)**.

## Hiring, cold pitches and the rest

**Hiring.** On a paid plan, a fourth or fifth rule can label your hiring mail.
Open one email from your hiring tool, note the address it comes from, and make
a rule *Hiring* with **Match** set to **ANY**: **From (Email)** · *Contains* ·
that tool's domain, plus one line for each recruiter you work with. Add
**Apply Label** → `Hiring` (make the label first, as in **Make the labels**).

**Cold pitches.** On a plan with AI, the built-in **Filter cold emails** labels
cold outreach *Cold Email* and moves it out of the inbox. A first email from an
investor or a customer you've never met can look a lot like a pitch, so leave
that filter on **Archive**, not **Spam**, and glance under *Cold Email* in
Gmail for the first week or two. On Free, a rule can flag first-time senders
instead. Both are in **[How to filter cold sales emails](./filter-cold-sales-emails-gmail.md)**.

**Vendors and tools.** Receipts, renewal notices and "your export is ready"
come from services, not people. The
**[receipts and invoices recipe](./organize-receipts-invoices-gmail.md)** files
the money mail for your accountant, and the
**[notifications recipe](./gmail-rules-for-freelancers.md#notifications-from-tools)**
labels no-reply mail. On Free, either one takes a rule slot.

**A second Gmail account.** Many founders have a company address and a personal
one, and investors write to both. Pro connects up to 3 Gmail accounts, and
each rule can run on all of them or on one, picked under **Apply to Account**.
See **[Several Gmail accounts in one app](../account/multiple-gmail-accounts.md)**.

**Replies with AI.** On a plan that includes AI, with AI processing on, AI can
draft a reply for you to edit before you send it. Each reply MailPrism's AI
writes spends one AI credit: 50 a month on Personal, 1,000 on Pro. On Team, a
reply written on your own AI key spends no credit
(see **[Bring your own key](../ai/byok.md)**). See
**[How to write email replies with AI in Gmail](../ai/write-email-replies-with-ai-gmail.md)**.

## Good to know

- **New investor or customer? One line.** Add a line to the rule, and their
  next email is labelled and tracked.
- **Rules act on new mail.** For mail you already have, make a Gmail filter
  once with **Also apply filter to matching conversations** ticked, then delete
  the filter in Gmail's settings. The
  **[client emails recipe](./organize-client-emails-gmail.md#way-1-a-gmail-filter)**
  shows how. The **[Gmail filter builder](./gmail-filter-builder.mdx)** can
  write the filter as a file to import: tick **Apply new filters to existing
  email** on Gmail's import screen. A Gmail filter only adds the label: it
  doesn't track. An older
  conversation that still needs an answer, track by hand from the inbox or
  **Replies**, on every plan.
- **Nothing is deleted.** The rules here label and track. Labelled the wrong
  email? Open **Analytics → Rule Logs** and find it. Where the entry offers
  **Undo**, it takes back that rule's label and star, for 48 hours by default.
  See **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **A rule you've switched off still counts.** Switched-off rules count toward
  your plan's rule limit, so on Free, delete one when you need the slot.
- **Free covers 500 emails a month.** When the month's allowance runs out,
  MailPrism stops processing new mail until the next month starts or you upgrade.
  Your mail still arrives in Gmail as usual. If you move your own plan up in the same
  month, MailPrism also starts sorting the skipped mail that is still in your inbox.
  Some may stay unsorted. See
  **[Plans](../account/plans.md)**. A founder's inbox usually fits
  better on Personal or Pro.

## Related guides

- [How to manage client email in Gmail as a freelancer](./freelancer-client-email-gmail.md): the same setup, built around clients.
- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): more ready-made recipes for an inbox that is your business.
- [How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md): get reminded when an investor or a lead hasn't replied.
- [How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md): put the mail that matters at the top.
- [How fast should you reply to client emails?](./client-email-response-time-gmail.md): set a reply time customers can count on, and keep it.

## See also

- [Response tracking overview](../tracking/overview.md): the states a conversation moves through.
- [Actions reference](../rules/actions.md#response-tracking): the tracking actions a rule can run.
- [Conditions reference](../rules/conditions.md): every field a rule can check.
- [Plans](../account/plans.md): rules, actions and AI on each plan.

## Try MailPrism

MailPrism is in a private beta, by invite, and each invite carries one of two
offers. The private beta gives you 2 months of Pro free on yearly billing: a
card is needed to start, and nothing is charged if you cancel within the first
60 days. After that, Pro yearly carries on, with any first-year discount your
invite includes. The founder price is 40% off Pro or Team for as long as your
subscription stays active, on yearly billing only, for the first 100 founders.
See [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).
To compare Free with the paid plans first, see [Plans](../account/plans.md).

**[Request an invite](https://mailprism.ai/?utm_source=docs-founder-email-gmail&utm_medium=guide#signup)**
