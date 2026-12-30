---
title: "How to Set Up Gmail for a Client: A Guide for Web Designers and Agencies"
sidebar_label: Set up a client's Gmail
description: "For web designers and small agencies who look after a client's Gmail: plan labels and rules with the client, build and test them in your own MailPrism account, hand them over as one file, and show the client where everything is."
keywords: [set up gmail for a client, gmail labels for clients, gmail filters for small business clients, client inbox handover, gmail setup for small business, web designer gmail]
glance:
  time: About an hour with the client, plus your own prep
  plan: "Every plan, Free included. AI sorting needs a plan with AI"
  where: [Rules, More, Export Rules or Import Rules]
  app: /rules
  appLabel: Open Rules
---

# How to Set Up Gmail for a Client

You built the website, so you're the one they call about email too. "Can you
sort out my inbox?" usually means three things: mail from customers gets lost,
the website's contact form sends leads into the same pile as everything else,
and nobody can tell what still needs an answer.

This guide is for web designers and small agencies who set that up for a
client. You plan the labels and rules with the client, build and test them in
your own MailPrism account, and hand them over as one file the client imports
into theirs. The client keeps their own account and their own Google sign-in,
and you never need their password.

<Intro>
<InShort>

1. Agree on a few labels with the client: customers, website leads, tool
   notifications.
2. Build those rules in your own MailPrism account and preview them.
3. **Rules → More → Export Rules** downloads them as one file.
4. The client connects their own Gmail to their own MailPrism account, then
   **Rules → More → Import Rules** with your file.
5. Together, preview each rule on their mail, turn it on, and show them where
   to look.

</InShort>
<BeforeYouStart>

- The client's email is **Gmail or Google Workspace**. MailPrism works with
  nothing else.
- Your own MailPrism account, to build and test in.
- A call or screen share with the client for the handover. They sign in to
  Google and approve the connection themselves.
- For a Google Workspace address: the client's Workspace admin may need to
  approve MailPrism first. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Plan the setup with your client

Ask four questions before you build anything:

| Ask | Why it matters |
|-----|----------------|
| Who are your main customers or clients? Their addresses, or their company domains | One rule can label and star all of them |
| How do website enquiries arrive? Which address does the contact form send from, and what is its subject line? | You built the form, so you can check. That's how a rule picks out leads |
| Which tools email you all day? Booking, invoicing, the shop, the website host | Their notices can share one label, out of the way of customers |
| Who else reads this inbox? | Labels show up in Gmail for everyone who opens it |

Then keep the first setup small. A good start is three rules:

| Rule | Picks out | Does |
|------|-----------|------|
| **Customers** | Mail from the addresses or domains the client listed | **Apply Label** `Customers`, **Add Star** |
| **Website leads** | Mail from the contact form | **Apply Label** `Leads`, **Add Star** |
| **Notifications** | Mail from no-reply and notification senders | **Apply Label** `Notifications` |

Three rules with two actions each fits every plan, Free included. A plan sets
how many rules the client can have and how many actions each rule can take, so
check theirs before you build more. See
**[Plans](../account/plans.md)**.

## Build the rules in your own account

<Steps id="build">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="The rule's label list shows only labels that already exist.">

## Make the labels in your account

**Apply Label** lists only labels your Gmail already has, so make them first.
Open **Settings → Gmail Accounts**, click **Create Label** on your account, and
create `Customers`, `Leads` and `Notifications`, each with **Create Label**. If
one isn't in the rule's label list yet, click **Sync Labels** on the account.
If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.
These are for building and testing in your account. The client's Gmail gets
its own copies later, by itself (see the next step).

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Make each rule

Go to **Rules → Create rule** and choose **Rule builder**. Give each rule a
plain name, and use its **Description** to say in a sentence what it does: the
description shows on the rule's card on the **Rules** page, so the client can
read why it's there.

**Customers.** Set **Match** to **ANY** and add one condition for each
customer: **From (Email)** · *Equals* · `jane@acme.com` for one person, or
**From (Email)** · *Matches Regex* · `@acme\.com$` for everyone at a company.
The full recipe, with what each pattern means, is in
**[How to organize client emails in Gmail](./organize-client-emails-gmail.md)**.

**Website leads.** Add one condition that only the form's mail meets:
**From (Email)** · *Equals* · the address the form sends from, or
**Subject** · *Starts With* · the start of the form's subject line, like
`New enquiry`, so the client's replies (`Re: New enquiry`) don't count. If the
form sends from the client's own address, use the subject, and leave **Run this
rule on** at **Received and sent mail**. A form that sends through the client's
own Gmail files each enquiry as sent mail too, and a rule set to **Received mail
only** skips it.

**Notifications.** Follow
**[Notifications from tools](./gmail-rules-for-freelancers.md#notifications-from-tools)**.

Then add the actions from the table above. Pick labels by name in **Apply Label**:
a rule refers to its label by name, and if the client's Gmail doesn't have that
label yet, MailPrism creates it there the first time the rule acts.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Leave out forwarding, reply templates and tracking labels.">

## Keep the rules portable

A few things belong to one account and don't travel in the file. On import,
a rule that uses them is skipped, with the reason shown:

- **Forward Email** to an address. Forwarding addresses are verified per account,
  so the client adds those once their account is set up. See
  **[Forwarding](../integrations/forwarding.md)**.
- **Reply templates** and AI reply actions that name one of your templates.
- **Tracking labels** you made in your own account, whether as an action or in a
  condition.

Labels, stars, **Mark as Important**, **Archive** and every other condition
travel fine. A **Trust Status** condition travels too, and in the client's
account it reads the client's own contacts. Keep it out of the **Customers**
rule, though: it counts a sender as trusted when anyone in **Contacts** at the
same company domain is trusted, so one trusted supplier at `globex.com` would
label everyone at `globex.com` as a customer.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview each rule

On each rule, go to the **Preview Rule** card and choose **Preview on Last 50
Emails** (**Last 3** for a rule with an AI condition). It shows which of your recent emails the rule would match, and
changes nothing. Your mail isn't the client's, so this checks that the rule
is built right. The real check comes on the client's mail, at handover. See
**[Testing rules](../rules/testing.md)**.

</Step>
<Step
  app="/rules"
  shot="/img/screens/rules/hub-more-menu.webp"
  shotAlt="The More menu on the Rules page, with Export Rules and Import Rules"
  spot={{x: 62.7, y: 14.8, w: 9.6, h: 2.8}}
  hint="Export Rules downloads every rule you made, as one file.">

## Export them as one file

On the **Rules** page, open **More** and choose **Export Rules**. MailPrism
downloads a file named like `email-rules-2026-06-15.json`.

The file holds **every** rule you made in your account, not only the client's.
It's plain text: open it in a code editor and delete the blocks of any rules
that are yours alone, or keep a separate set of rules for each client.
MailPrism's built-in filters are never in the file. Every account has its own.
What the file holds is in **[Import & export rules](../rules/import-export.md)**.

</Step>
</Steps>

## Hand it over to your client

Do this part on a call, with the client at their own computer.

<Steps id="handover">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  hint="The client approves Google's sign-in themselves.">

## The client connects their Gmail

The client signs in to their own MailPrism account and connects their Gmail:
**Connect Gmail** on the first screen, or **Settings → Gmail Accounts →
Connect Account**. Google's own window asks them to approve MailPrism's
access. MailPrism never sees their Google password.

If the client is new to MailPrism, setup first asks how it should start. **Watch first** is
already picked, and it's a good choice here: nothing changes in the client's Gmail until one
of you presses **Start sorting** on the dashboard.

Each Gmail mailbox can be connected to only one MailPrism workspace at a time.
If you connected the client's Gmail to your own account while testing,
disconnect it there first.

</Step>
<Step
  shot="/img/screens/rules/hub-builtin.webp"
  shotAlt="The Built-in tab on the Rules page, listing the built-in filters"
  hint="Built-in filters are switched on when Gmail is connected.">

## Walk through what runs without a rule {#walk-through-what-runs-straight-away}

With **Watch first**, open the list of what MailPrism would have done together, and press
**Start sorting** when the client is happy with it. The rest of this step is what happens
from then on.

MailPrism makes three labels in the client's Gmail for reply tracking: *Needs Action*,
*Awaiting Reply* and *Resolved*. Tell the client to expect them. If a label with one of
those names already holds mail, MailPrism leaves it alone and makes its own beside it, such as
*Needs Action (MailPrism)*. If they connect more than one account, only one gets the labels,
normally the first.

Once MailPrism sorts, its built-in filters label and
archive newsletters, promotions and social notifications (*Newsletters*,
*Promotions*, *Social*). On a plan with AI, with AI processing allowed, two more
act: *Receipts & Updates* and *Cold Email*. Spam Protection is on too.
Archived mail stays in Gmail under its label.

All of this starts with mail that arrives after they press **Start sorting**, or after they
connect if they chose to sort right away. Mail that's already in the client's inbox stays there,
unless a new email in the same conversation is archived and takes the rest along.
With **Watch first**, setup has the button **Check my last 7 days**: it lists what would have
happened to recent mail, and moves nothing. If the client chose **Start sorting right away**, the
button is **Sort my last 7 days**. It really sorts that mail, with the built-in filters and Spam
Protection. The rules you import in the next step act on new mail.

Show the client the **Built-in** tab on the **Rules** page, and turn off any filter
they'd rather not have. See
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

</Step>
<Step
  app="/rules"
  shot="/img/screens/rules/hub-more-menu.webp"
  shotAlt="The More menu on the Rules page, with Export Rules and Import Rules"
  spot={{x: 62.7, y: 18.8, w: 9.6, h: 2.8}}
  hint="Imported rules arrive switched off.">

## Import your file

The client opens **Rules → More → Import Rules** and picks your file.
MailPrism checks each rule the way the rule builder does. Rules that pass
arrive **switched off**, after any rules the client already has. A rule that
can't be imported is listed with the reason, and so is one past the client's
plan limit. A rule with the same name as one the client already has is
skipped. If the client is already at their plan's rule limit, the whole import
is refused, so import before they make rules of their own.

</Step>
<Step hint="Preview on their mail, then switch each rule on.">

## Preview on their mail, then switch on

Open each imported rule and run the preview again (**Last 50**, or **Last 3**
with an AI condition), now on the client's real mail. If the import said a rule
**Now applies to all your accounts** and the client has more than one Gmail
account, set **Apply to Account** to the right mailbox first. When it only
catches what it should, switch the rule on.
Rules act on mail that arrives from then on, once MailPrism sorts. To label mail the client
already has, use a Gmail filter once, with **Also apply filter to matching
conversations** ticked, then delete that filter in Gmail's settings so the
MailPrism rule alone handles new mail.

</Step>
</Steps>

<DoneWhen>

The client's dashboard no longer says **MailPrism is only watching**, the **Rules** page
shows your rules switched on, and the next
enquiry from their website arrives starred, with the **Leads** label.

</DoneWhen>

<JoinWaitlist />

## What your client sees

Most of it shows up in Gmail itself, so the client doesn't have to change how
they work:

| Where | What they see |
|-------|---------------|
| Gmail's left sidebar | The new labels. Clicking **Leads** or **Customers** lists that mail |
| Gmail's inbox | Customer mail and leads starred. Notifications labelled. New newsletters and promotions no longer in the inbox, but in Gmail under their labels |
| MailPrism, **Replies** | The conversations waiting on them (**Needs Action**) and the ones waiting on someone else (**Awaiting Reply**). On every plan, a rule with **Track Response Needed** adds conversations, and they can add one themselves with **Track**. On a plan with AI, or as a Free member of a paid team, and while AI processing is allowed, AI also adds new mail that needs them, from people they've written to before |
| MailPrism, **Analytics → Rule Logs** | Every email a rule touched, and which rule. **Undo**, where an entry offers it, takes back that rule's label, archive, read, star and importance changes, for 48 hours by default. It can't recall mail a rule sent or forwarded |

The *Needs Action*, *Awaiting Reply* and *Resolved* labels in Gmail are for MailPrism's reply
tracking. AI adds mail from people they've written to before. A first email from someone new,
when AI finds that it only needs a reply, is listed in **Replies**, under **Untracked**: one press on
**Track & trust sender** moves it to **Needs Action**. Without AI, add it with **Track**, or make
a rule with **Track Response Needed**. More on the reply list in
**[How to find emails you haven't replied to in Gmail](../tracking/find-unanswered-emails-gmail.md)**.

## A handover note to leave behind

Clients forget a walkthrough by the next week. Leave them a short note,
in your own words, that answers these:

| They'll ask | The answer |
|-------------|-----------|
| "An email didn't land in my inbox." | Search Gmail with `in:anywhere from:name@example.com`, with the sender's address in place of the example, then look it up in **Rule Logs**. See **[Why did an email skip my inbox?](../help/email-skipped-inbox.md)** |
| "I have a new customer." | Add a condition with their address to the **Customers** rule |
| "A rule is doing something I don't want." | Switch it off on the **Rules** page. Nothing is deleted |
| "Can I get it back?" | **Undo** in **Rule Logs**, where the entry offers it, within 48 hours by default. Mail in Spam comes back with Gmail's **Not spam**, and mail archived under *MailPrism/Spam* with **Move to Inbox**. If **Spam Protection** caught it (its card is in **Settings → Rule Defaults & Safety**), also mark the sender **Trusted (Allowlist)** in **Contacts** |
| "Who do I ask?" | You. Put your name and how to reach you at the top of the note |

## Which plan for your client

The client picks and pays for their own plan. In short:

- **Free** runs rules and three of the built-in filters, with no AI. Enough
  for the three-rule setup above. A Free member of a team whose owner pays
  uses that team's AI.
- **Personal** adds AI: sorting by what an email is about, the automatic
  **Needs Action** list, and AI help writing replies.
- **Pro** gives more of everything, and up to 3 Gmail accounts, for a client
  with a shop address and a personal one.

Limits and prices for each are on
**[Plans: what Free does and what each paid plan adds](../account/plans.md)**.

## Related guides

- [How to organize client emails in Gmail](./organize-client-emails-gmail.md): the customer rule in full, with Gmail's filter way too.
- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): more ready-made recipes for a small business inbox.
- [How to manage client email in Gmail as a freelancer](./freelancer-client-email-gmail.md): the same ideas for your own inbox, with a label per client and no missed replies.
- [How to find emails you haven't replied to in Gmail](../tracking/find-unanswered-emails-gmail.md): the list of conversations waiting on your client.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): the page to send a client who can't find an email.

## See also

- [Import & export rules](../rules/import-export.md): what the file holds, and the import's limits.
- [Testing rules](../rules/testing.md): preview a rule before it runs.
- [Conditions reference](../rules/conditions.md): every field a rule can check.
- [Rule logs and undo](../analytics/rule-logs-and-undo.md): see and take back what a rule did.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).
To compare Free with the paid plans first, see [Plans](../account/plans.md).
Your client requests their own invite, with the Gmail address they'll connect.

**[Request an invite](https://mailprism.ai/?utm_source=docs-set-up-gmail-for-clients&utm_medium=guide#signup)**
