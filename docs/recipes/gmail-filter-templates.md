---
title: "Gmail Filter Templates: 10 Ready-Made Filters to Import"
sidebar_label: Gmail filter starter pack
description: "Download ten ready-made Gmail filters in Gmail's own import format: newsletters, receipts, shipping, social, notifications, calendar replies, surveys and more. Each one labels and files mail, and none deletes or forwards anything. Import steps included."
keywords: [gmail filter templates, gmail filters to import, gmail filter examples, import gmail filters, mailFilters.xml]
glance:
  time: 5 minutes
  plan: "The filters: any Gmail account. MailPrism rules: every plan; AI steps need a plan with AI"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# Gmail Filter Templates: 10 Ready-Made Filters to Import

Most inboxes fill up with the same ten kinds of mail: newsletters, receipts,
"your order has shipped", LinkedIn and other social alerts, no-reply
notifications, calendar replies, "how did we do?" surveys and out-of-office
replies. Writing a Gmail filter for each one takes an afternoon of trial and
error.

This page gives you all ten as one file, written in the same format Gmail uses
when it exports filters. You import it into Gmail, tick the filters you want, and
they start sorting new mail straight away. Nothing is deleted or forwarded: each
filter adds a label, and some also move mail out of the inbox or mark it read.

<a href="/downloads/gmail-filter-starter-pack.xml" download="gmail-filter-starter-pack.xml">**Download the Gmail filter starter pack**</a> (an XML file of 10 filters, about 7 KB)

<Intro>
<InShort>

Download the file above. In Gmail, open **Settings → See all settings →
Filters and Blocked Addresses**, click **Import filters** at the bottom, choose
the file, click **Open file**, untick any filter you don't want, and click
**Create filters**.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters are imported in Gmail on the web, not in the
  phone app. They then work everywhere, phone included.
- Five minutes to read the list below and decide which ones you want. The
  import screen lets you untick any of them.

</BeforeYouStart>
</Intro>

## The 10 filters

"Skip the inbox" moves the email out of your inbox and keeps it under its label
(and in **All Mail**). "Mark read" takes it out of your unread count. Every
filter that skips the inbox leaves alone any email whose subject has a word like
*code*, *verify*, *sign in*, *login*, *password*, *security* or *new device*, so
most sign-in codes and security alerts stay in your inbox.

| # | Filter | Catches | Label | Also |
|---|--------|---------|-------|------|
| 1 | **Newsletters** | Mail with the word *unsubscribe*, except receipts, orders and shipping | Newsletters | Skip the inbox |
| 2 | **Receipts and invoices** | Subjects with *receipt*, *invoice*, *order confirmation*, *payment received* and similar | Receipts & Invoices | Skip the inbox |
| 3 | **Shipping updates** | Subjects like *has shipped*, *out for delivery*, *was delivered*, *tracking number* | Shipping | Skip the inbox |
| 4 | **Social networks** | Mail from Facebook, LinkedIn, X, Instagram, Pinterest, Reddit, TikTok, Threads, Quora and Nextdoor | Social | Skip the inbox |
| 5 | **App notifications** | Mail from *noreply*, *no-reply*, *notifications* and similar senders, except receipts | Notifications | Skip the inbox |
| 6 | **Sign-in codes and security alerts** | Subjects like *verification code*, *security alert*, *new sign-in*, *password reset* | Security | Stays in the inbox, on purpose |
| 7 | **Calendar invites** | New invitations (emails with an *invite.ics* attachment) | Calendar | Stays in the inbox, so you can answer it |
| 8 | **Calendar replies** | *Accepted*, *Declined* and *Tentatively accepted* replies that carry an *invite.ics* attachment | Calendar | Skip the inbox, mark read |
| 9 | **Surveys and review requests** | Mail with an *unsubscribe* link and a subject like *how did we do*, *rate your*, *leave a review*, *take our survey* | Surveys | Skip the inbox |
| 10 | **Out-of-office replies** | Subjects like *automatic reply*, *out of office*, *auto-reply* | Auto-replies | Skip the inbox, mark read |

Things to know before you tick them all:

- **The newsletter filter is broad.** A client who writes to you from a
  mailing tool usually has an *unsubscribe* link in the footer, and their email
  gets filed too. If that's your work, skip filter 1, or check the
  **Newsletters** label once a day for the first week.
- **LinkedIn messages from real people** come from linkedin.com as well, so
  filter 4 files them under **Social**. Untick it if LinkedIn is where clients
  reach you.
- **Work tools send from no-reply addresses.** If you act on GitHub, Jira or
  Slack notifications all day, skip filter 5, or let it run and read the
  **Notifications** label like a second inbox.
- **Codes stay put.** Filter 6 only labels, and every filter that moves mail
  skips subjects with *code*, *sign in*, *password*, *security* and the like. A
  security email worded some other way, like "Was this you?", could still be
  moved by filters 1, 4 or 5, so glance at those labels after a sign-in you
  didn't expect.
- **A client's invoice thread** has *invoice* in the subject, so filter 2 moves
  it under **Receipts & Invoices**, unread. If clients email you about invoices,
  check that label like an inbox, or skip filter 2.
- **Surveys come from companies.** Filter 9 only moves mail that has an
  *unsubscribe* link, so a colleague asking you to "leave a review" of their
  draft stays in your inbox. A company's survey without that link isn't
  caught.
- **Out-of-office replies** are matched by subject, so a colleague's own email
  titled "Out of office next week" is filed under **Auto-replies** and marked
  read. Skip filter 10 if your team sends those.
- **One email can get two labels.** A shipping notice from a no-reply address
  can match filters 3 and 5. That does no harm: it's in both labels, and in
  **All Mail**.

## Import the filters into Gmail

<Steps id="import">
<Step hint="The file is plain text in Gmail's own filter format.">

## Download the file

Click <a href="/downloads/gmail-filter-starter-pack.xml" download="gmail-filter-starter-pack.xml">**Download the Gmail filter starter pack**</a>
and save `gmail-filter-starter-pack.xml` somewhere you can find it, like your
Downloads folder. If your browser opens it as text instead, save the page with
**File → Save Page As**.

</Step>
<Step hint="The tab is called Filters and Blocked Addresses.">

## Open Gmail's filter settings

1. In Gmail on a computer, click **Settings** (the gear at the top right).
2. Click **See all settings**.
3. Open the **Filters and Blocked Addresses** tab.

</Step>
<Step hint="Import filters is at the bottom of the tab.">

## Import the file

1. Scroll to the bottom and click **Import filters**.
2. Choose `gmail-filter-starter-pack.xml`.
3. Click **Open file**. Gmail lists the 10 filters with their searches.

</Step>
<Step hint="Untick the ones you don't want. Leave the existing-email box until you've watched a week.">

## Pick your filters and create them

1. Untick any filter you don't want. Each row shows its search and what it does.
2. Leave **Apply new filters to existing email** unticked for now. Ticked, it
   files years of old mail in one go, and Gmail has no one-click way to put it
   back.
3. Click **Create filters**.

</Step>
</Steps>

<DoneWhen>

The 10 filters (or the ones you kept) are listed in the **Filters and Blocked
Addresses** tab, and new mail starts showing up under labels like
**Newsletters** and **Receipts & Invoices** in Gmail's left sidebar (click
**More** if you don't see them). If a label from the table is missing, click
**+** next to **Labels** in Gmail's left menu, type exactly the name in the
table, and click **Create**.

</DoneWhen>

<JoinWaitlist />

**Good to know:**

- **Change one later.** In **Filters and Blocked Addresses**, click **edit** next
  to a filter, adjust the search, click **Continue**, then **Update filter**.
- **Remove one.** Tick it in the same tab and click **Delete**. Deleting a
  filter doesn't move anything back: mail it filed stays under its label until you
  move it.
- **The import seems stuck?** Import fewer at a time: run the import again and
  tick three or four filters each round.
- **Want filters for your own clients and tools?** The free
  [Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-gmail-filter-templates&utm_medium=guide)
  writes a file like this one with your client domains and the tools you use. It
  runs in your browser, with no sign-up.
- **Need a filter that isn't here?** The
  **[Gmail filter builder](./gmail-filter-builder.mdx)** makes your own from
  any sender, words, attachment or size, with the actions you pick, and
  downloads them as one file to import the same way.

## What Gmail filters can't do

Filters are fast and free, and for these ten kinds of mail they do the job. They
also have three hard limits, because a filter only ever matches words and
addresses, one email at a time.

| A filter can't | Why it matters |
|----------------|----------------|
| **Tell what an email is about** | It matches words. A receipt without the word *receipt* slips past, and a client's message with an *unsubscribe* footer gets filed as a newsletter |
| **Know what's waiting on a reply** | It sees each email on its own, not the conversation. Gmail's nudges bring some unanswered emails back, but nothing keeps a list of what you owe people, or what they owe you |
| **Undo what it did** | Gmail won't show you which filter moved an email. Delete the filter and the filed mail stays filed |

For each limit in detail, and the MailPrism plan that covers it, see
**[Gmail filters not enough? What they can't do](../rules/gmail-filters-not-enough.md)**.

## How MailPrism handles those three

MailPrism connects to your Gmail and runs **rules** on new mail: conditions and
actions, like a filter, that go further on each of the three limits above. The
labels it applies are ordinary Gmail labels, so your starter pack labels and
MailPrism's rules work side by side.

**It can sort by what an email is.** On a plan with AI, a rule can use **AI
Category** · *equals* · **Newsletter** (or **Financial/Billing**, **Social**,
**Notification**, **Promotional** and others) instead of guessing from words.
**AI: Is Automated Email** · *is true* catches receipts and alerts that have no
human sender, whatever their subject says. Set one up in **Rules → Create rule →
Rule builder**: add the condition, add **Apply Label** and **Archive** as
actions, and save. See the **[Conditions reference](../rules/conditions.md)**.
The Free plan has no AI (a Free member of a team on a paid plan uses the team's
AI). There, MailPrism's built-in **Filter newsletters**, **Filter promotions**
and **Filter social notifications** still sort by Gmail's own tabs once you press
**Start sorting**, and every rule that matches on senders, subjects or words
works as it does on any plan.

**It can point out mail that needs your reply.** On a plan with AI, with **AI
Data Processing** on in **Settings → Privacy**, a rule with **AI: Email Needs
Response** · *is true* can star or label new emails that the AI thinks need an
answer from you. That's the AI's judgment, so it can miss one. The star or label
stays until you take it off, and the rule covers what you owe people, not what
they owe you. See **[AI analysis](../rules/conditions.md#ai-signals)**.

**It shows and undoes what a rule did.** **Analytics → Rule Logs** lists every
email a rule touched and which rule it was. Where the entry offers **Undo**, it takes
back that rule's label, archive, read, star and importance changes, but not tracking
labels, for 48 hours by default. A run that sent or forwarded an email, moved it to
Trash or Spam, or unsubscribed you can't be undone, and its other changes stay too. See
**[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.

<OpenInApp to="/rules/new">Open Create rule</OpenInApp>

## Related guides

- [Gmail filter builder](./gmail-filter-builder.mdx): make your own Gmail filters and download them as one file to import.
- [Gmail filters for freelancers and founders](./gmail-rules-for-freelancers.md): the ready-made recipes, each as a Gmail filter and a MailPrism rule.
- [How to keep newsletters out of your Gmail inbox](./newsletters-read-later-gmail.md): a narrower newsletter filter that names the senders.
- [How to organize receipts and invoices in Gmail](./organize-receipts-invoices-gmail.md): the receipts filter, step by step.
- [How to mark emails as read automatically in Gmail](../rules/mark-emails-as-read-automatically-gmail.md): keep notifications out of your unread count.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).

**[Request an invite](https://mailprism.ai/?utm_source=docs-gmail-filter-templates&utm_medium=guide#signup)**
