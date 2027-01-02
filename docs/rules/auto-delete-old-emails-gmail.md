---
title: "How to Automatically Delete Old Emails in Gmail"
sidebar_label: Auto-delete old emails
description: "Gmail has no setting that deletes email once it's a certain age. Clear old mail with a Gmail search, step by step, or keep it cleared with a MailPrism rule that trashes emails once they pass the age you pick."
glance:
  time: 15 minutes
  plan: "Gmail's way: any account. MailPrism rule: within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Automatically Delete Old Emails in Gmail

Short answer: Gmail doesn't do it for you. Google's help pages describe no setting
that deletes your email once it's 30 days, six months or a year old. What Gmail does
delete on its own is what's already in **Trash**, 30 days after it got there.

So there are two jobs here. Clearing out the old mail you have today, which Gmail's
search does well. And keeping it clear from now on, so newsletters and promos from
last spring don't pile up again. That second part is where a MailPrism rule comes
in. This page shows both.

<Intro>
<InShort>

**In Gmail:** search for `older_than:1y` (or `6m`, or `30d`), tick the **Select** box
at the top left, click the **Select all** link, then **Delete**. Repeat it now
and then, because Gmail won't do it for you.

**In MailPrism:** go to **Rules → Create rule → Rule builder**, switch **Enabled**
off, pick the emails you never keep, and add **Move to Trash**. Test it, add **Email
Age (Days)** · *greater than* · `30`, then switch it on. Once a new email the rule
picks is that old, it goes to Trash.

</InShort>
<BeforeYouStart>

- An idea of what you never keep: newsletters, promos, shipping updates, alerts.
  Clearing "everything old" is rarely what you want.
- Gmail on a computer for Gmail's way.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: A Gmail search, then Delete

<Steps id="gmail">
<Step hint="d is days, m is months, y is years.">

## Search for the old mail

In Gmail's search box, type a search with `older_than:` and press Enter:

| You want to clear | Search |
|-------------------|--------|
| Everything older than a year | `older_than:1y` |
| Promotions older than 30 days | `category:promotions older_than:30d` |
| One label, older than six months | `label:receipts older_than:6m` |

Look through the results before the next step: everything on this list is about to
go. Gmail lists whole conversations, and **Delete** removes the whole conversation,
so an old thread can take a newer or starred reply in it along with it. Open any
thread you're not sure about first.

</Step>
<Step hint="Select all only shows up when there's more than one page.">

## Select it all and delete

1. Tick the **Select** box at the top left, above the list.
2. If there's more than one page, click the **Select all** link that appears
   above the list. It says how many conversations match.
3. Click **Delete** at the top.

</Step>
<Step hint="Trash empties itself after 30 days.">

## Empty Trash, or leave it

Deleted mail goes to **Trash** and stays there for 30 days, then Gmail deletes it for
good. Until then you can get it back: open **More → Trash**, tick the email and
click **Move to**.

Want it gone sooner? In **Trash**, click **Empty Trash now**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **It's a one-off.** The search finds what's old today. Next month there's a new
  batch, and you run it again.
- **A filter won't wait for mail to age.** Google's filter help says you can turn a
  search into a filter, but it doesn't describe a filter that comes back to an
  email once it's old, so an `older_than:` filter isn't a way to clear mail later.
- **Spam and Trash aren't in normal searches.** Gmail leaves them out unless you add
  `in:anywhere`, and both empty themselves after 30 days anyway.
- **Let a tool write the search.** The free
  [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-auto-delete-old-emails-gmail&utm_medium=guide) on our site writes searches like these from
  plain choices: older than, a category, a label, unread, larger than. Paste it
  into Gmail's search box and check the results before you delete anything.

## Way 2: A MailPrism rule

A rule can wait. When an email arrives that the rule would act on once it's old
enough, MailPrism sets a check for the day it crosses that age. On that day it looks
at the email again, as it is in Gmail by then, and moves it to Trash if the rule
still matches. If you've switched the rule off in the meantime, or the email no
longer fits a condition, like **Is Unread** after you've read it, nothing happens.

**Move to Trash takes one email at a time.** When the rule trashes an email, the rest
of its Gmail conversation stays. Another email in it goes only if the rule picks that
one too, once it's old enough. Your drafts are never moved, and neither are the
replies you sent, unless you copied yourself and the reply is in your inbox.
This still works best for one-way mail, like newsletters, promos and alerts.

<Steps id="mailprism">
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Switch Enabled off first. A new rule starts switched on.">

## Build it switched off

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule, like
*Trash old newsletters*. Next to the name, switch **Enabled** off. A new rule starts
switched on, and you don't want this one running before its age condition is in.

Then add conditions that pick the emails:

| You want to clear | Condition |
|-------------------|-----------|
| One sender's mail | **From (Email)** · *equals* · `news@shop.example.com` |
| Newsletters | **From (Email)** · *contains* · `newsletter` |
| Mail under one of your labels | **Has Gmail Label** · *equals* · the label |
| Only mail you never opened | **Is Unread** · *is true* |

Put two together to narrow it down: *From contains "newsletter"* **and** *Is
Unread* clears the newsletters you never got to and keeps the ones you read. Every
field is in the **[Conditions reference](./conditions.md)**.

Under **Actions**, add **Move to Trash**. A rule needs an action before it saves.
Save it, with **Enabled** still off.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Test before you add the age. Today's emails are all young.">

## Test what it picks

A preview checks your emails as they are right now. It can't fast-forward time,
and your most recent emails are usually too new to pass an age condition. So test
the picking first: open the rule, choose **Edit**, and in the **Preview Rule** card
choose **Preview on Last 50 Emails**. You see which recent emails your conditions
pick. A preview never runs the actions, and it works while the rule is off. See
**[Testing rules](./testing.md)**.

Picking something you'd want to keep? Tighten the conditions and test again.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The Enabled switch next to the rule name"
  spot={{x: 58.3, y: 23.8, w: 18.4, h: 6}}
  hint="It starts with mail that arrives after you switch it on.">

## Add the age, then switch it on

Still on the **Edit** page, add one more condition:

**Email Age (Days)** · *greater than* · `30`

Use any number of days up to 365, or **Email Age (Hours)** · *greater than* for a
shorter wait, such as `12` hours.

Not ready to trash things yet? Before you switch the rule on, replace **Move to
Trash** with **Archive** for a few weeks. It takes the whole conversation out of your
inbox and keeps it in **All Mail**, where you can always find it. The Rule Logs can
undo an archive only for a short while after it runs (48 hours unless your workspace
changed it). Switch to **Move to Trash** once what it catches looks boring. See the
**[Actions reference](./actions.md)**.

Check that the age condition is there, then switch **Enabled** on and save. From
now on, each email that arrives and fits the rule gets its check for the day it's
old enough.

</Step>
</Steps>

<DoneWhen>

From the day you switch it on, once a new email the rule picks passes the age you
set, it goes to Gmail's Trash. Gmail keeps it there for 30 days before
deleting it for good. In MailPrism, **Analytics → Rule Logs** lists each one, with
the rule that moved it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **New mail only.** The rule plans its checks as emails arrive, so mail that was
  already in Gmail before you switched it on isn't touched. Clear that once with
  Gmail's search (Way 1), and the rule keeps it clear after that.
- **Only the email goes, not its conversation.** Gmail's **Delete** takes the whole
  conversation when conversation view is on. A rule's **Move to Trash** takes the
  email it picked and leaves the rest.
- **Trash can't be undone from the log.** A run that moved an email to Trash
  has no **Undo** in the Rule Logs. It sits in Gmail's Trash for 30 days, and you
  can move it back from there. See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **Never on its own.** Don't switch on a rule with only **Email Age** in it, or a
  **Move to Trash** rule before its age condition is in. The first trashes every
  email you get once it's old enough, clients included. The second trashes what it
  picks the moment it arrives.
- **Switching it off stops it.** A rule you turn off before an email's day comes
  doesn't act on that email.

## Which way to use

| | Gmail search and Delete | MailPrism rule |
|---|---|---|
| Clears the mail you have today | Yes | No, new mail only |
| Keeps clearing it from now on | No, you repeat it | Yes |
| Picks emails by | Sender, label, category, words, age | Sender, label, words, read or unread, age, and more |
| Removes | Whole conversations | Only the emails it picks |
| Looks at the email again before it acts | No | Yes, on the day it's old enough |
| Shows what it cleared | No | Rule Logs, with the rule that did it |

## Related guides

- [How to automatically move emails to a folder in Gmail](./auto-move-emails-to-folder-gmail.md): label and archive chosen emails as they arrive.
- [How to make one Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): find a missing email and stop it happening again.
- [How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md): stop the newsletters and promos at the source.

## See also

- [Conditions reference](./conditions.md#time-based-fields): Email Age and the
  other time conditions.
- [Rule logs and undo](../analytics/rule-logs-and-undo.md): what each rule did,
  and what you can put back.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-auto-delete-old-emails-gmail&utm_medium=guide)**
