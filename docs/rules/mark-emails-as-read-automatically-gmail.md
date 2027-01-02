---
title: "How to Mark Emails as Read Automatically in Gmail"
sidebar_label: Mark emails as read automatically
description: "Clear Gmail's unread count for good: mark every unread email as read at once, then have a Gmail filter or a MailPrism rule mark notifications, receipts and CC'd threads as read as they arrive."
glance:
  time: 10 minutes
  plan: "Gmail filter: any account. MailPrism rule: within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Mark Emails as Read Automatically in Gmail

Your inbox says 1,284 unread. Most of it is app notifications, receipts, threads
you were only copied on, and newsletters you meant to get to. The handful of
unread emails that actually need you are in there somewhere, and the number on
the tab stopped meaning anything a long time ago.

The fix comes in two parts. First, clear the backlog: mark everything that's
unread now as read, in one go. Then stop it building up again: have the mail you
never need to open marked as read the moment it arrives, so "unread" means "needs
me" again. Gmail can do both with search and a **filter**. A MailPrism **rule**
can also pick mail by what it is, not just who sent it, and keeps a log of every
email it marked. This page shows both.

<Intro>
<InShort>

**Clear the backlog in Gmail:** search `is:unread`, tick the select box above
the list, click the link above the list to select every match, then click
**Mark as read**.

**From now on, in Gmail:** click **Show search options** in the search box,
describe the emails, click **Create filter**, tick **Mark as read**, and click
**Create filter**.

**From now on, in MailPrism:** go to **Rules → Create rule → Rule builder**, add
conditions that pick the emails, like **I'm in CC Recipients** or **AI: Is
Automated Email**, add the **Mark as Read** action, preview it, and click
**Create Rule**.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Gmail's filters and the select-all link are on Gmail on
  the web.
- An idea of what you never need to open: an app's notifications, a shop's
  order updates, threads you're only copied on.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Step 1: Clear the backlog in Gmail

Do this once, before you set anything up. It only changes the read state:
nothing is deleted, archived or moved.

<Steps id="gmail-backlog">
<Step hint="is:unread finds every unread email in your inbox, tabs and labels. Spam and Trash are left out.">

## Find everything unread

In Gmail's search box, type `is:unread` and press **Enter**.

To clear only part of it, add to the search. For example:

| You want to mark read | Search |
|-----------------------|--------|
| Everything unread | `is:unread` |
| Unread mail older than a month | `is:unread older_than:1m` |
| Unread mail in the Promotions tab | `is:unread category:promotions` |
| Unread mail from one sender | `is:unread from:notifications@app.com` |

Swap the example address for the sender's own.

Searching for only older mail, like `older_than:1m`, keeps this month's unread
mail unread, which is where anything you really missed is likely to be. One
catch: with Gmail's conversation view on, an old unread email brings its whole
conversation into the results, and marking it read marks newer replies in it
read too. To keep those unread, turn conversation view off first, under
**Settings → See all settings → General → Conversation view**.

</Step>
<Step hint="With more than one page of results, the link above the list selects every page, not only the first.">

## Select all of it, and mark it read

1. Tick the **select box** at the top left, above the list of emails. This
   selects only the emails on the first page.
2. If the results run to more than one page, a line appears above the list,
   saying how many are selected. Click the link in it to select every
   conversation that matches your search, not just this page. With one page of
   results, there's no link: the box already selected them all.
3. At the top, click **Mark as read**.

With thousands of emails, Gmail can take a little while to finish. Leave the tab
open until the count drops. (The Gmail app on a phone can select emails and mark
them read too, but only as many as you scroll through, so a big backlog is
quicker on a computer.)

</Step>
</Steps>

## Step 2, Gmail's way: a filter that marks mail as read

A filter does the same thing to new mail as it arrives, for the emails you
describe.

<Steps id="gmail-filter">
<Step hint="Check the search first, then turn it into a filter.">

## Describe the emails

1. Click **Show search options** at the right of Gmail's search box.
2. Fill in what picks the emails. Some that work well:

| Mail you never need to open | Where to type it |
|-----------------------------|------------------|
| One app's notifications | **From:** `notifications@app.com` |
| Anything from a no-reply address | **From:** `noreply OR no-reply` |
| Order and shipping updates | **Subject:** `order OR shipped OR delivered` |
| Mail sent to a list you're on | **To:** the list's address |
| Threads you're only copied on | **Has the words:** `cc:` and your address, like `cc:you@example.com` |

Swap the example addresses for real ones.

3. Click **Search** and check that only mail you're happy to skip shows up.

</Step>
<Step hint="Leave Skip the Inbox off if you still want to see the emails arrive.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Mark as read**.
3. To get them out of the inbox as well, tick **Skip the Inbox (Archive it)**.
   Leave it off to keep them in your inbox, just read.
4. To mark the emails you already have that match, tick **Also apply filter to
   matching conversations**.
5. Click **Create filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **It only knows what you typed.** A filter matches addresses and words. A new
  app, a shop you bought from once, or a receipt with a subject you didn't
  guess will stay unread.
- **It doesn't tell you what it did.** There's no list of the emails a filter
  marked read. If a filter catches something you needed, you won't know unless
  you go looking. To check, search for the filter's words with `is:read`.
- **Help with the search.** The free [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-mark-emails-as-read-automatically-gmail&utm_medium=guide) on our site
  writes one from plain choices, like senders, subject words or attachments.
  Paste it into Gmail's search box and check the results before you make the
  filter.
- **Several senders or kinds of mail?** The free
  **[Gmail filter builder](../recipes/gmail-filter-builder.mdx)** on this site
  makes one filter per kind of mail. Tick **Mark as read** on each one, and it
  saves them all in one file that Gmail imports.
- **Edit or delete it later** under **Settings → See all settings → Filters and
  Blocked Addresses**.

## Step 2, MailPrism's way: a rule

A rule marks an email as read the moment it arrives, like a filter. It can also
pick mail by what it is: whether a machine sent it, or what MailPrism's AI
reads it as, so a sender you never listed is caught too. And every email it marks shows up in the
rule's log, so you can see what it did and put one back.

<Steps id="mailprism">
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Pick the mail you never need to open

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule, like
*Read on arrival*. Then add a condition:

| Mail to mark read | Condition | Needs AI |
|-------------------|-----------|----------|
| Threads you're only copied on | **I'm in CC Recipients** · *is true* | No |
| Anything from a no-reply address | **From (Email)** · *matches regex* · `no-?reply` | No |
| Anything a machine sent: alerts, receipts, notifications | **AI: Is Automated Email** · *is true* | Yes |
| App notifications | **AI Category** · *equals* · **Notification** | Yes |
| Receipts, order and shipping updates | **AI Category** · *equals* · **Transactional** | Yes |
| Newsletters | **AI Category** · *equals* · **Newsletter** | Yes |

For several of these in one rule, add one condition each and set **Match** to
**ANY**. In the no-reply pattern, `-?` means "with or without a dash", so it
catches both `noreply@` and `no-reply@`.

The conditions marked **Needs AI** read what MailPrism's AI makes of each
email. That needs a plan that includes AI, with AI processing allowed in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. Without AI,
these conditions only catch mail that Gmail itself sorted into its **Social**,
**Forums** or **Promotions** tab, unless Gmail marked it important or it's from
someone you've emailed or a contact you know. That mail counts as automated,
and Forums mail as a newsletter; **Notification** and **Transactional** need AI.
The other conditions don't use AI. Every field is in the
**[Conditions reference](./conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Mark as Read works on its own. It doesn't archive.">

## Add Mark as Read

Under **Actions**, add **Mark as Read**. On its own, it leaves the email in your
inbox, just read. To file it away too, add **Archive**. If your plan allows a
third action, add **Apply Label** as well, to keep it under a label like
*Notifications*. Your plan sets how many rules you can have and how many
actions each one holds. See
**[How to automatically move emails to a folder](./auto-move-emails-to-folder-gmail.md)**.

Rather see the email arrive, and have it marked read later? Click the **clock
icon** at the end of the **Mark as Read** row and set a delay, like 4 hours.
It then marks only that email read. If someone replies before then, the reply
stays unread, unless the rule picks it too. To keep the first email unread as
well when that happens, also set **Cancel if anyone replies** there.
Every action is in the **[Actions reference](./actions.md)**.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

Before you save, go to the **Preview Rule** card below the actions and choose
**Preview on Last 50 Emails**. With an AI condition, the button says **Preview
on Last 3 Emails**, because AI reads each email. You see which of your recent
emails the rule would have caught. A preview never runs the actions, so nothing
changes. See **[Testing rules](./testing.md)**.

Catching something you'd want to read? Tighten the condition and preview again.
When it only picks mail you're happy to skip, click **Create Rule**. A new rule
starts switched on.

</Step>
</Steps>

<DoneWhen>

The next email the rule picks arrives already read, moments after it lands (or
after the delay you set). Gmail's unread count no longer goes up for it. In
MailPrism, **Analytics → Rule Logs** lists each one, with the rule that marked
it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **New mail only.** A rule acts on emails as they arrive. For mail you already
  have, use Step 1.
- **It marks the whole conversation.** **Mark as Read** acts on every email in
  the Gmail conversation at that moment, earlier unread replies included. If a
  thread you're copied on gets a new reply sent straight to you, that reply
  doesn't match an **I'm in CC Recipients** rule, so it arrives unread. (With
  a delay, **Mark as Read** marks only the email that matched.)
- **You can put it back.** If a rule marked something read that you needed, open
  **Analytics → Rule Logs**, find the email, and click **Undo**. It's unread
  again. Undo works for **48 hours** after the rule ran, by default; a workspace
  owner or admin can set 24 or 72. See
  **[Rule Logs & Undo](../analytics/rule-logs-and-undo.md#undo)**.
- **The built-in filters don't mark mail read.** MailPrism's built-in filters
  label and archive newsletters, promotions, social notifications, receipts and
  updates, and cold outreach, but leave them unread. Without AI, only the
  newsletter, promotion and social filters act, on mail Gmail already put in
  its **Forums**, **Promotions** or **Social** tab. If you want those read too,
  this rule does it.
- **Not sure yet?** If you're new, MailPrism only watches: your rules match and show up
  in the log, but none of them act until you press **Start sorting** on the dashboard.
  Later, **Dry run mode** in **Settings → Rule Defaults & Safety** does the same.

## Which way to use

| | Gmail filter | MailPrism rule |
|---|---|---|
| Picks mail by | Addresses and words you type | Addresses and words, or what the email is (AI) |
| Threads you're only copied on | `cc:` and your address in **Has the words** | **I'm in CC Recipients** |
| A new app or shop you didn't list | Stays unread | Caught by **AI: Is Automated Email** (fully with AI; without, only what Gmail tabs as Social, Forums or Promotions) |
| Mail already in your inbox | Yes, with **Also apply filter to matching conversations** | New mail only (use Step 1) |
| Shows what it marked | No | Rule Logs, with Undo |
| Set up in | Gmail on a computer | MailPrism |

For a few senders you know by name, a Gmail filter is all you need. When the
noise comes from more places than you can list, or you want to see what was
marked and put it back, use a MailPrism rule.

## Related guides

- [How to automatically move emails to a folder in Gmail](./auto-move-emails-to-folder-gmail.md): label and file mail as it arrives, out of the inbox.
- [How to prioritize emails in Gmail](./prioritize-emails-gmail.md): put the mail that matters at the top.
- [How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md): stop the newsletters you don't read at the source.
- [How to delete all promotions in Gmail](https://mailprism.ai/guides/delete-promotions-unsubscribe-gmail?utm_source=docs-mark-emails-as-read-automatically-gmail&utm_medium=guide): clear the Promotions tab in one go.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): a heads-up for the mail that matters, and quiet for the rest.

## See also

- [Conditions reference](./conditions.md): every field a rule can check.
- [Actions reference](./actions.md): everything a rule can do.
- [Rule logs and undo](../analytics/rule-logs-and-undo.md): what each rule did.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-mark-emails-as-read-automatically-gmail&utm_medium=guide)**
