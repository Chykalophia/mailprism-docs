---
title: "How to Keep Newsletters Out of Your Gmail Inbox"
sidebar_label: Newsletters to read later
description: "A ready-made rule that moves the newsletters you actually like into a Read Later label, unread, so they wait for you instead of burying client mail. Gmail's filter way, or a MailPrism rule on any plan."
glance:
  time: 10 minutes
  plan: "Gmail filter: any account. MailPrism rule: every plan, Free included"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Keep Newsletters Out of Your Gmail Inbox

Some newsletters you'd honestly miss. You just don't want them at 9 a.m. on a
Tuesday, wedged between a client's question and an invoice. So they sit there,
unread, making the inbox look busier than it is.

This recipe gives the good ones a place of their own: a **Read Later** label.
They skip the inbox and stay unread, so the label shows a count of what's
waiting. Friday afternoon (or whenever), open the label and read.

<Intro>
<InShort>

**In Gmail:** click **Show search options**, put the newsletters' addresses in
**From** with `OR` between them, click **Create filter**, and tick **Skip the
Inbox (Archive it)** and **Apply the label** with a new label called *Read Later*.

**In MailPrism:** make the label, then go to **Rules → Create rule → Rule
builder**, set **Match** to **ANY**, add one **From (Email)** · *equals*
condition per newsletter, add **Apply Label** and **Archive**, and save.

</InShort>
<BeforeYouStart>

- The sender address of each newsletter you want to keep. Open one, and look
  next to the sender's name (Gmail shows the address when you hover over it).
- Gmail on a computer. Filters and labels are set up in Gmail on the web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## The recipe

| Part | What to set |
|---|---|
| **Rule name** | Read later |
| **Match** | **ANY** of the conditions |
| **Conditions** | **From (Email)** · *equals* · one newsletter address each, like `hello@newsletter.example.com` |
| **Actions** | **Apply Label** → `Read Later`, then **Archive** |
| **Plan** | Every plan. No AI needed |

Archiving doesn't mark an email read, so each one waits under the label as
unread.

## First: keep, file or stop?

Newsletters come in three kinds, and each gets a different answer:

| The newsletter | What to do |
|----------------|------------|
| One you read and like | This recipe: **Read Later** |
| One you skim now and then | Let it be filed. MailPrism's built-in **Filter newsletters** labels and archives newsletters once MailPrism sorts your mail (see below) |
| One you never open | Unsubscribe. See **[How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md)** |

## Way 1: A Gmail filter

<Steps id="gmail-filter">
<Step hint="Check the search first, then turn it into a filter.">

## List the newsletters

1. Click **Show search options** at the right of Gmail's search box.
2. In **From**, type the addresses with `OR` between them, like
   `hello@newsletter.example.com OR news@another.example`.
3. Click **Search** and check that only those newsletters show up.

</Step>
<Step hint="Skip the Inbox is what moves them out.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Skip the Inbox (Archive it)**.
3. Tick **Apply the label**, choose **New label**, and type `Read Later`.
4. To move the ones already in your inbox too, tick **Also apply filter to
   matching conversations**.
5. Click **Create filter**.

</Step>
</Steps>

A common shortcut is a filter on the word `unsubscribe` in **Has the words**. It
catches nearly every newsletter, but also receipts, shop orders and anything else
with an unsubscribe link in the footer. Naming the senders takes five minutes
longer and only files mail from those senders. (If one of them also bills you
from the same address, that invoice gets filed too.)

Prefer the shortcut anyway? The free
[Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-newsletters-read-later-gmail&utm_medium=guide) on our site writes it as a filter you import into
Gmail, and leaves out mail with the words *receipt* or *invoice*. It can make
client, receipt and tool notification filters in the same file. It runs in your
browser, with no sign-up.

## Way 2: A MailPrism rule

The same recipe as a rule, with a log of every email it moved and an **Undo** if
it moved the wrong one.

<Steps id="mailprism">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="The rule's label list shows only labels that already exist.">

## Make the label

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Type `Read Later` as the **Label Name** and click **Create Label**. If it isn't in
the rule's label list yet, click **Sync Labels** on the account. That goes for a
label you made here with **Create Label** and for one you made in Gmail. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Add one condition per newsletter

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule *Read
later*. Set **Match** to **ANY**, then add a condition for each newsletter:

| You want | Condition |
|----------|-----------|
| One newsletter | **From (Email)** · *equals* · `hello@newsletter.example.com` |
| Everything from one publisher | **From (Email)** · *matches regex* · `@newsletter\.example\.com$` |
| A newsletter that sends from changing addresses | **From (Name)** · *equals* · the name it shows, like `The Weekly Founder` |

In the pattern, `\.` means a real dot and `$` means "ends here". None of these
use AI. Every field is in the **[Conditions reference](../rules/conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Actions run in order: label first, then archive.">

## Add Apply Label, then Archive

Under **Actions**, add two, in this order:

1. **Apply Label** → **Read Later**
2. **Archive**

Together they're the move: the email gets the label and leaves the inbox. It
stays unread. Every action is in the **[Actions reference](../rules/actions.md)**.

</Step>
<Step hint="A preview never runs the actions, so nothing moves.">

## Preview, then save

Go to the **Preview Rule** card below the actions and choose **Preview on Last
50 Emails**. You see which recent emails the rule would have moved. A preview
never runs the actions, so nothing moves. See
**[Testing rules](../rules/testing.md)**. When it only picks your newsletters,
click **Create Rule**. A new rule starts switched on.

</Step>
</Steps>

<DoneWhen>

The next issue of each newsletter skips your inbox and shows up, unread, under
**Read Later** in Gmail's left sidebar. In MailPrism, **Analytics → Rule Logs**
lists each one, with the rule that moved it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know:**

- **The built-in filter files the rest.** Once you've pressed **Start sorting**, MailPrism's
  built-in **Filter newsletters** labels newsletters *Newsletters* and archives
  them, and **Filter promotions** does the same for promotions. On a plan with AI
  they go by what the email is; without AI they go by Gmail's own tabs. A favourite
  can end up with both labels, *Newsletters* and *Read Later*, which does no harm.
  Turn either filter off in **Rules → Built-in**. See
  **[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.
- **New mail only.** The rule moves issues as they arrive. For the ones already in
  your inbox, use Gmail's filter from Way 1 once, with **Also apply filter to
  matching conversations** ticked.
- **Just the unread ones.** In Gmail, click **Read Later**, then add `is:unread`
  to the search at the top.
- **You can put it back.** Open **Analytics → Rule Logs**, find the email, and
  click **Undo**. That takes back what this rule did to the email (the archive and
  the label), not changes made before or since. It works for 48 hours by default. See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **Clearing out old issues.** To have unread issues trashed once they're a few
  weeks old, see
  **[How to automatically delete old emails in Gmail](../rules/auto-delete-old-emails-gmail.md)**.

## Which way to use

| | Gmail filter | MailPrism rule |
|---|---|---|
| Picks newsletters by | Sender address | Sender address, a publisher's whole domain, or the sender's name |
| Issues already in your inbox | Can move them too | New mail only |
| Shows what it moved | No | Rule Logs, with the rule |
| Put one back | By hand | **Undo** in the Rule Logs, for 48 hours by default |

For a short list of senders, Gmail's filter is all you need. Use the rule when a
newsletter keeps changing its sending address, or when you want to see what got
moved.

## Related guides

- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): the other ready-made recipes.
- [How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md): stop the ones you never read.
- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): label and archive any kind of email.
- [How to mark emails as read automatically in Gmail](../rules/mark-emails-as-read-automatically-gmail.md): keep notifications out of your unread count.

## See also

- [Create your first rule](../getting-started/first-rule.md): a rule start to finish.
- [Labels and organization](../inbox/labels.md): how MailPrism shows and applies your Gmail labels.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-newsletters-read-later-gmail&utm_medium=guide)**
