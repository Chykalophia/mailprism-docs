---
title: "How to Manage Client Email in Gmail as a Freelancer"
sidebar_label: Freelancers' client mail
description: "A Gmail setup for freelancers: a label for each client, retainers and one-off projects kept apart, invoices easy to find, and a list of every client conversation that's waiting on you or on them. Works on MailPrism's Free plan, no AI needed."
keywords: [freelancer client email gmail, manage client emails as a freelancer, gmail labels for each client, never miss a client email, track client replies gmail, freelancer gmail setup, gmail for freelancers]
glance:
  time: About 30 minutes
  plan: "Every plan, Free included, no AI needed. A star on each email, more clients and AI help need a paid plan"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Manage Client Email in Gmail as a Freelancer

When you freelance, every client is a separate project with its own thread of
questions, files, feedback and invoices. Two things go wrong. A client's mail
gets mixed in with everyone else's, so you scroll to find last month's brief.
And a client's reply arrives, you read it on your phone, and it never gets an
answer.

This guide sets up both halves:

- **A label for each client**, split by how you work with them: clients on a
  retainer each get their own, one-off project clients share one.
- **A list of every client conversation that's waiting on you**, and a second
  list of the ones where you're waiting on the client. A client's reply lands
  back on the first list.

It builds on the **[client emails recipe](./organize-client-emails-gmail.md)**,
which labels and stars all client mail with one rule. Read that one if you
only want the label. Looking after a client's own inbox instead? That's
**[How to set up Gmail for a client](./set-up-gmail-for-clients.md)**.

<Intro>
<InShort>

1. Make a Gmail label for each retainer client, like **Clients/Acme**, and one
   for project clients, **Clients/Projects**.
2. Make one rule per retainer client and one shared rule for project clients.
   Each rule does two things: **Apply Label** and **Track Response Needed**.
3. Turn on **Reopen on reply** under **Settings → Tracking Labels**.
4. Work from **Replies**: **Needs Action** is your turn, **Awaiting Reply** is
   theirs. Resolve a conversation when it's done.

</InShort>
<BeforeYouStart>

- Your Gmail connected to MailPrism. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
- Each client's email address, or their company's domain (the part after the
  @, like `acme.com`).
- A rough split of your clients: who's on a retainer or monthly work, and who
  hires you project by project.

</BeforeYouStart>
</Intro>

## Plan your labels

Clients don't all need the same treatment. Sort them by how long you'll be
working together:

| Client | Label | Rule |
|--------|-------|------|
| **On a retainer**, or work every month | A label of their own: `Clients/Acme` | One rule each |
| **One-off projects** | One shared label: `Clients/Projects` | One rule for all of them |
| **Finished** | Keeps whatever label it had | Take them out of the rule |

A retainer client's label is worth having: their whole history, from the first
brief to this month's invoice, is one click away in Gmail. For a client you
work with once, a label of their own is clutter by the time the project ends,
so they share one.

The `/` nests the labels: in Gmail's sidebar, **Acme** and **Projects** sit
under **Clients**. Click a client's own label to see that client's mail.

### What fits your plan

Your plan sets how many rules you can have and how many actions each rule can
run. This setup uses the two actions Free allows, so it works on Free:

| Plan | Rules | Actions in a rule | What fits |
|------|-------|-------------------|-----------|
| **Free** | 3 | 2 | Two retainer clients and the shared project rule. Label and tracking, no star |
| **Personal** | 5 | 3 | Up to four retainer clients plus the project rule, each with a star too. Or three, plus the sent-invoices rule further down |
| **Pro** | 20 | 10 | Up to 18 retainer clients, the project rule and the sent-invoices rule |
| **Team** | Unlimited | Unlimited | A rule for every client, and room for more |

More than two retainer clients on Free? Give the two busiest their own rule,
and put the rest in the project rule under `Clients/Projects`. Prices and
everything else each plan includes are on
**[Plans](../account/plans.md)**.

## Set it up

<Steps id="setup">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="Use / to nest a label: Clients/Acme.">

## Make the labels

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Make one label for each retainer client, like `Clients/Acme`, and one called
`Clients/Projects`, each with **Create Label**. A rule's **Apply Label** list
only shows labels MailPrism has synced from Gmail. If a new label isn't in the
list yet, click **Sync Labels** on the account. That goes for labels you made
here with **Create Label** and for ones you made in Gmail. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Make a rule for each retainer client

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule after
the client, like *Client: Acme*. Set **Match** to **ANY** and add a condition
for the client:

| You want | Condition |
|----------|-----------|
| Everyone at the client's company | **From (Email)** · *Matches Regex* · `@acme\.com$` |
| One person | **From (Email)** · *Equals* · `jane@acme.com` |

In the company pattern, `\.` means a real dot and `$` means "ends here", so
`@acme.com.evil.net` doesn't slip through. When you click away from the box,
it may say "Enter a valid email address" under a pattern like this. Ignore
that: the rule saves, and the pattern matches. A client who writes from a
personal address, like `@gmail.com`, needs the *Equals* line with their full address.
Add one line for each address the client writes from.

Under **Actions**, add:

1. **Apply Label** → **Clients/Acme**
2. **Track Response Needed**

On a paid plan, add **Add Star** as a third action if you like your client
mail starred. Leave out **Archive**: client mail belongs in your inbox. To keep
Gmail's Spam and tabs off client mail, see
**[How to stop missing client emails in Gmail](./stop-missing-client-emails-gmail.mdx)**.
That guide also adds an alert email when a client's email matches the rule,
which takes an action of its own: **Send Me a Notification Email** in place of
**Apply Label** on Free, or of **Add Star** on Personal.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="One rule for everyone you work with project by project.">

## Make one rule for project clients

Make one more rule, *Project clients*, with **Match** set to **ANY**. Add a
line for each project client, the same way as above, and the same two actions
with **Apply Label** → **Clients/Projects**.

Keep your retainer clients out of this rule, so their mail carries only their
own label. And leave **Trust Status** out of client rules: it counts a sender as
trusted when anyone in your **Contacts** at the same company domain is trusted.
One trusted supplier at `globex.com` would bring everyone at `globex.com` into
the rule. A line per client names exactly who's in.

None of these conditions use AI. Every field is in the
**[Conditions reference](../rules/conditions.md)**.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

On each rule, go to the **Preview Rule** card and choose **Preview on Last 50
Emails**. It shows which recent emails the rule would have caught, and changes
nothing. When it only picks that client's mail, click **Create Rule**. A new
rule starts switched on. See **[Testing rules](../rules/testing.md)**.

</Step>
<Step
  app="/settings/tracking"
  shot="/img/screens/tracking/settings.webp"
  shotAlt="Settings, Tracking Labels: the tracking mode cards and switches"
  hint="Off by default. Turn it on so a finished conversation comes back when the client writes again.">

## Turn on Reopen on reply

Open **Settings → Tracking Labels** and find the **Reopen on reply** card.
Switch on **Reopen resolved conversations when someone replies**. It saves as
soon as you flip it.

You'll mark conversations resolved when a job is done. Clients often come back
to an old thread with "one more thing". With this off, a conversation you
resolved yourself stays resolved when the client replies on it, and their new
question doesn't reach your list. Conversations MailPrism resolved by itself
come back when a person replies. Your client rule also matches automatic
replies from a client's address, so a client's out-of-office reply can bring a
resolved conversation back too.

</Step>
</Steps>

<DoneWhen>

The next email from a client arrives with their label. On Free, it shows in
**Replies** under **Needs Action**; when you answer it, it moves to **Awaiting
Reply**, and when the client writes back, it returns to **Needs Action**. On a
plan with AI, the rule still puts the client's reply back on **Needs Action**,
a quick "thanks!" too, apart from the few AI sorts itself (see below).

<WatchingNote />

</DoneWhen>

<JoinWaitlist />

## Never miss a client's reply

**Track Response Needed** is what turns the labels into a to-do list. Every
email a client rule catches goes on your **Needs Action** list, and from there
MailPrism moves the conversation by who wrote last:

| What happens | Where the conversation goes |
|--------------|-----------------------------|
| A client emails you | <span class="mp-pill mp-pill--red">Needs Action</span>: your turn |
| You reply | <span class="mp-pill mp-pill--amber">Awaiting Reply</span>: their turn |
| The client writes back | <span class="mp-pill mp-pill--red">Needs Action</span> again |
| You click **Resolve** | <span class="mp-pill mp-pill--green">Resolved</span>, off both lists. With **Reopen on reply** on, it comes back when they write again |

Open **Replies** in MailPrism's sidebar and pick a list in the filter at the
top. **Needs Action** is every client conversation waiting on you. **Awaiting
Reply** is every one waiting on a client: the proof you sent, the question
about the deadline. See **[Response tracking](../tracking/overview.md)**.

On Free (unless you use a paid team's AI), a notice at the top of **Replies**
offers AI tracking on a paid plan. It's about the conversations AI would find
on its own, which Free doesn't do.
The conversations your client rules track still show in the list below it, so
your setup is working.

How much MailPrism decides for you depends on your plan:

- **On Free, no AI reads your mail** (unless you're a Free member of a team
  workspace whose owner is on a paid plan: you then use that team's AI, as on
  the paid plans below). Every email from a client puts the
  conversation on **Needs Action**, a quick "thanks!" too. Resolve those
  yourself: it takes one click, and nothing waits on you by mistake.
- **On Personal and up, with AI processing on,** AI reads each new email as
  well, and your client rules still put every email they catch on **Needs
  Action**, a quick "thanks!" too. Resolve those with one click. Only where AI
  itself puts the conversation somewhere else does its call stand: an email
  you're only CC'd on, where the client expects a reply from someone else, can
  go to **Awaiting Reply**. AI also adds mail that needs you from people you've
  written to before, even if no rule names them. A first email from a new lead,
  when AI finds that it only needs a reply, is listed in **Replies**, under **Untracked**: one press on
  **Track & trust sender** moves it to **Needs Action**. See
  **[Tracking modes](../tracking/modes.md)**.

Something that isn't from a client still needs an answer? Track it by hand
from the inbox or **Replies**. That works on every plan.

## Keep invoices with the client

Money mail is the mail you can least afford to lose. Three kinds turn up:

**What the client sends you.** A purchase order, "invoice received", "paid
today": it's from the client, so it already has their label. To find it, click
**Clients/Acme** in Gmail's sidebar. Gmail puts that label's search in the
search box: type `invoice` after it and press Enter.

**What you send the client.** If you email invoices from Gmail, a rule can file
them and put each one on **Awaiting Reply** until the client answers. It's a
rule of its own, so it fits on Personal and Pro next to your client rules. On
Free it takes the place of one of the three.

| Part | What to set |
|---|---|
| **Rule name** | Invoices I sent |
| **Run this rule on** | **Sent mail only** (in the rule's **Advanced Options** card) |
| **Condition** | **Subject** · *Contains* · `invoice` |
| **Actions** | **Apply Label** → `Invoices/Sent`, then **Mark Awaiting Reply** |

Make the `Invoices/Sent` label first, as in **Make the labels**. If your
invoices go out from an invoicing tool, not from Gmail, they never pass through
your Sent mail, so this rule doesn't see them. The tool's own "invoice paid"
notices are covered by the next point.

**Receipts and payment notices.** Card receipts, payout notices and the
like come from services, not clients. The
**[receipts and invoices recipe](./organize-receipts-invoices-gmail.md)** puts
them under one label for tax time.

On a plan with AI, with AI processing on, the built-in **Filter receipts &
updates** can label and archive a receipt or invoice a client sends you, taking
it out of the inbox. It stays in Gmail under its label. If you'd rather it
didn't, turn that filter off in **Rules → Built-in**.

## Waiting on a client

**Awaiting Reply** shows who owes you an answer, and for how long. When a
client has gone quiet on a proof or an unpaid invoice, open the conversation
and use **Nudge**: **Nudge Them** sends the client a polite follow-up on a
schedule you set, and **Remind Me** sends you a reminder instead, if you'd
rather write the chase yourself. A nudge stops once the client writes on the
thread, or when you resolve the conversation. If the client writes to you from the same
address in a new email, a **Nudge Them** pauses. Your own reply doesn't stop a **Remind Me**, so after you've sent your
chase, choose **Cancel Nudge** in the **Nudge** menu. See **[Nudges & reminders](../tracking/nudges-and-reminders.md)**.

## Good to know

- **New client? One line.** A new retainer client gets a label and a rule of
  their own. A new project client is one more line in the project rule.
- **Retainer ended?** Switch the client's rule off on the **Rules** page, or
  delete it. A switched-off rule still counts toward your plan's rule limit, so
  on Free, delete it when you need the slot for a new client. A project is
  over? Take that client's line out of the project rule. Either way, their old
  mail keeps its label.
- **Rules act on new mail.** For client mail you already have, make a Gmail
  filter once with **Also apply filter to matching conversations** ticked, then
  delete the filter in Gmail's settings. The
  **[client emails recipe](./organize-client-emails-gmail.md#way-1-a-gmail-filter)**
  shows how.
- **Nothing is deleted.** The rules here label and track. Starred or labelled
  the wrong email? Open **Analytics → Rule Logs** and find it. Where the entry
  offers **Undo**, it takes back that rule's label and star, for 48 hours by
  default. See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **Free covers 500 emails a month.** When the month's allowance runs out,
  MailPrism stops processing new mail until the next month starts or you upgrade.
  Your mail still arrives in Gmail as usual. If you move your own plan up in the same
  month, MailPrism also starts sorting the skipped mail that is still in your inbox.
  Some may stay unsorted. See
  **[Plans](../account/plans.md)**. A busy inbox fits better on Personal or
  Pro.

## Related guides

- [How to stop missing client emails in Gmail](./stop-missing-client-emails-gmail.mdx): the five ways client mail goes missing, and an alert and a reply list for every client email.
- [How to sort client emails automatically in Gmail](./sort-client-emails-automatically-gmail.mdx): the built-in filters, a rule per client, the rule log and Undo, together.
- [How to organize client emails in Gmail](./organize-client-emails-gmail.md): the single client rule, with Gmail's filter way too.
- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): more ready-made recipes for an inbox that is your business.
- [How to organize receipts and invoices in Gmail](./organize-receipts-invoices-gmail.md): receipts and payment notices under one label.
- [How to set up Gmail for a client](./set-up-gmail-for-clients.md): for web designers who set these rules up in a client's own Gmail.
- [How to manage email in Gmail as a founder](./founder-email-gmail.md): the same setup, built around investors, customers and your team.
- [How fast should you reply to client emails?](./client-email-response-time-gmail.md): pick a reply time, tell clients, and see how fast you really answer.

## See also

- [Response tracking overview](../tracking/overview.md): the states a conversation moves through.
- [Actions reference](../rules/actions.md#response-tracking): the tracking actions a rule can run.
- [Conditions reference](../rules/conditions.md): every field a rule can check.
- [Plans](../account/plans.md): rules, actions and AI on each plan.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).
To compare Free with the paid plans first, see [Plans](../account/plans.md).

**[Request an invite](https://mailprism.ai/?utm_source=docs-freelancer-client-email-gmail&utm_medium=guide#signup)**
