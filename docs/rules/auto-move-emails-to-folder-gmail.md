---
title: "How to Automatically Move Emails to a Folder in Gmail"
sidebar_label: Auto-move emails to a folder
description: "Gmail has labels, not folders. Send certain emails straight to a label and out of your inbox: Gmail's own filter, step by step, or one MailPrism rule you can check and undo."
glance:
  time: 10 minutes
  plan: "Gmail filter: any account. MailPrism rule: within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Automatically Move Emails to a Folder in Gmail

You want receipts in one place, a client's mail in another, and newsletters out
of your way, without dragging each email by hand. Gmail doesn't have folders.
It has **labels**, and "moving an email to a folder" in Gmail means two things
at once: put a label on it, and take it out of the inbox. The email stays in
Gmail, under that label and in **All Mail**.

There are two ways to make that happen on its own. Gmail's way is a **filter**.
MailPrism's way is a **rule**, which can also sort by what an email is about,
and keeps a log of every email it moved (so you can put one back). This page
shows both.

<Intro>
<InShort>

**In Gmail:** click **Show search options** in the search box, describe the
emails, click **Create filter**, then tick **Skip the Inbox (Archive it)** and
**Apply the label**, and pick the label.

**In MailPrism:** go to **Rules → Create rule → Rule builder**, add conditions
that pick the emails, then add two actions, **Apply Label** and **Archive**, and
save with the rule switched on.

</InShort>
<BeforeYouStart>

- The label (your "folder") you want the emails in. You can make it in either
  way below.
- Gmail on a computer. Google's steps for filters and labels are written for
  Gmail on the web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: A Gmail filter

<Steps id="gmail">
<Step hint="Labels are Gmail's folders. One email can carry several.">

## Make the label

1. In Gmail on your computer, look at the list on the left.
2. Next to **Labels**, click **Create new label** (the plus sign).
3. Type a name, such as `Receipts`. To put it inside another label, tick **Nest
   label under** and pick the parent.
4. Click **Create**.

</Step>
<Step hint="Check the search first, then turn it into a filter.">

## Describe the emails

1. Click **Show search options** at the right of Gmail's search box.
2. Fill in what the emails have in common. For example: **From**
   `billing@acme.com`, or **Subject** `invoice OR receipt`.
3. Click **Search** and check that the right emails show up, and nothing else.
4. Open **Show search options** again and click **Create filter**.

</Step>
<Step hint="Two boxes together make a move: the label, and skipping the inbox.">

## Tell the filter to move them

1. Tick **Skip the Inbox (Archive it)**.
2. Tick **Apply the label** and choose your label.
3. If you also want the emails you already have moved, tick **Also apply filter
   to matching conversations**.
4. Click **Create filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Not sure what to type?** The free [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-auto-move-emails-to-folder-gmail&utm_medium=guide) on our site
  writes the search from plain choices, like senders, subject words or
  attachments. Paste it into Gmail's search box, check the results, and carry on
  from **Show search options**.
- **Moving several kinds of mail?** The free
  **[Gmail filter builder](../recipes/gmail-filter-builder.mdx)** on this site
  makes a filter for each. Tick **Apply the label** and **Skip the Inbox
  (Archive it)** on each one, and it saves them all in one file that Gmail
  imports.
- **Only you see labels.** Google notes that labels are different from folders:
  the people you write to don't get them.
- **Changing it later.** Your filters are under **Settings → See all settings →
  Filters and Blocked Addresses**, with **Edit** and **Delete** next to each.
- **No record.** A Gmail filter doesn't tell you which emails it moved. If one
  goes missing, see **[Why did an email skip my inbox?](../help/email-skipped-inbox.md)**

## Way 2: A MailPrism rule

A rule can pick emails by more than words: by how often a sender writes, how
you know them, when the email came in, or what MailPrism's AI reads in it. Each
email it moves is listed in the **Rule Logs**, with the rule's name and why it
matched.

<Steps id="mailprism">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="The rule's label list shows only labels that already exist.">

## Make sure the label exists

The **Apply Label** action lets you pick from your Gmail labels, so the label
has to exist first. Any label you made in Gmail works, and so does one you make
in MailPrism with **Create Label** (if a new one isn't in the list yet, click
**Sync Labels** on the account; a rule page that was already open shows it only
after a reload, which clears anything you haven't saved). If the rule runs on more than
one account, MailPrism makes the label on any of them that doesn't have it yet;
see **[Rules across multiple accounts](./multi-account.md)**.

To make one in MailPrism, open **Settings → Gmail Accounts** and click **Create
Label** on the account. Type the **Label Name** and click **Create Label**. Use
`/` to nest it: `Clients/Acme` makes an *Acme* label inside *Clients*.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Pick the emails with conditions

Go to **Rules → Create rule**, choose **Rule builder**, and give the rule a name
you'll recognise, like *Receipts to folder*. Then add the conditions that
describe the emails:

| You want to move | Condition |
|------------------|-----------|
| Everything from one sender | **From (Email)** · *equals* · `billing@acme.com` |
| Anything from a client's company | **From (Email)** · *matches regex* · `@acme\.com$` |
| Emails with a word in the subject | **Subject** · *contains* · `invoice` |
| Mail from people who write to you a lot | **Sender Weekly Volume** · *greater than* · a number you choose |
| First emails from strangers | **Sender History** · *equals* · **First-time sender** |
| Bills and receipts, however they're worded | **AI Category** · *equals* · **Financial/Billing** |
| Newsletters, whoever sends them | **AI Category** · *equals* · **Newsletter** |

To move an email when any one of several conditions matches, set **Match** to
**ANY**. See **[Combining conditions](./conditions.md#combining-conditions)**.

**AI Category** needs a plan that includes AI, with AI processing allowed in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. Without AI,
it only catches mail that Gmail itself sorted into its **Social**, **Forums** or
**Promotions** tab, except mail Gmail marked important or from someone you've emailed or a
contact you know. Forums mail then counts as
**Newsletter**; **Financial/Billing** needs AI. The other conditions don't use
AI. Every field is in the **[Conditions reference](./conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Actions run in order: label first, then archive.">

## Add Apply Label, then Archive

Under **Actions**, add two actions. They run in the order you list them:

1. **Apply Label** → your label, such as `Receipts`
2. **Archive**

Together they're the move: the email gets the label and leaves the inbox. Leave
out **Archive** if you'd rather see the email in your inbox too, with the label
on it. Every action is in the **[Actions reference](./actions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The Enabled switch next to the rule name"
  spot={{x: 58.3, y: 23.8, w: 18.4, h: 6}}
  hint="A preview never runs the actions, so nothing moves.">

## Save, then test

Save the rule with **Enabled** on. To check it before the next email comes in,
open the rule, choose **Edit**, and in the **Preview Rule** card choose **Preview
on Last 50 Emails**. If the rule has an AI condition, such as **AI Category**, the
button reads **Preview on Last 3 Emails**, since each email checked uses AI. You see which of your recent
emails it would have moved. A preview never runs the actions, so nothing moves. See
**[Testing rules](./testing.md)**.

</Step>
</Steps>

<DoneWhen>

The next matching email skips your inbox and shows up under its label in Gmail.
In MailPrism, **Analytics → Rule Logs** lists it, with the rule that moved it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **You can put it back.** Open **Analytics → Rule Logs**, find the email, and
  click **Undo**. It reverses the changes that rule made: the email comes back
  to your inbox, and the label comes off if the rule added it. Labels the email
  already had, and changes made since, stay. That works for 48 hours by default (a workspace owner or
  admin can set 24 or 72). See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **New mail only.** A rule moves emails as they arrive. To move the ones you
  already have, use Gmail's **Also apply filter to matching conversations**, or
  select them in Gmail and use **Move to**.
- **It stays in Gmail.** Nothing is deleted. The emails sit under the label and
  in **All Mail**, and search finds them as always.
- **Watch first.** If you're new, MailPrism only watches: your rules log what they
  *would* do and move nothing, until you press **Start sorting** on the dashboard. To
  watch again later, turn on **Dry run mode** in **Settings → Rule Defaults &
  Safety**. See
  **[Preferences and tuning](../ai/preferences-tuning.md)**.
- **Some sorting needs no rule.** Once MailPrism sorts, its built-in filters label and
  archive bulk mail, like newsletters and promotions. See **[What runs from the moment you
  connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

## Which way to use

| | Gmail filter | MailPrism rule |
|---|---|---|
| Picks emails by | Sender, recipient, words, size, attachments | Sender, recipient, words, whether it has attachments, how often and how well you know the sender, when it arrived, and the AI's reading of it |
| Emails you already have | Can move them too | New mail only |
| Shows what it moved | No | Rule Logs, with the reason |
| Put one back | By hand in Gmail | **Undo** in Rule Logs, for 48 hours by default |

The two work side by side. Many people keep their simple Gmail filters and use
MailPrism rules for the emails that words alone can't pick out.

## Related guides

- [How to make one Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [Gmail filter builder](../recipes/gmail-filter-builder.mdx): make your own Gmail filters, free, and download them as one file to import.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): find a missing email and stop it happening again.
- [How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md): send chosen emails on to another address.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): an alert for the senders you care about, and no others.
- [How to mark emails as read automatically in Gmail](./mark-emails-as-read-automatically-gmail.md): keep notifications and copied-on threads out of your unread count.

## See also

- [Create your first rule](../getting-started/first-rule.md): a rule that
  labels and archives newsletters, start to finish.
- [Labels and organization](../inbox/labels.md): how MailPrism shows and applies
  your Gmail labels.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-auto-move-emails-to-folder-gmail&utm_medium=guide)**
