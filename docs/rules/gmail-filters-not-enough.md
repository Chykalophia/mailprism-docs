---
title: "Gmail Filters Not Enough? What They Can't Do, and What to Use Next"
sidebar_label: When Gmail filters aren't enough
description: "Gmail filters match words and addresses, one email at a time. They can't tell what an email is about, which conversations are waiting on you, or who matters most. Here's where filters stop, and what MailPrism's rules, AI sorting and reminders add, with the plan each part needs."
keywords: [gmail filters not enough, gmail filter limitations, gmail filter limits, gmail filters not working well, alternative to gmail filters, sort gmail by sender importance, gmail filters vs rules, outgrow gmail filters]
glance:
  time: 15 minutes to read and set up a first rule
  plan: "Rules and reminders: every plan, Free included. AI sorting: Personal, Pro or Team"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# Gmail Filters Not Enough? What They Can't Do, and What to Use Next

You have a filter for newsletters, one for receipts, one per client, and a few
you no longer remember making. Mail still slips through. A client's question
gets filed with the newsletters because it mentions *unsubscribe*. An invoice
without the word *invoice* sits in your inbox. And nothing tells you which
conversations are still waiting on your answer.

That isn't a setup mistake. Gmail filters do one job well: match words and
addresses on each new email and file it. This page says honestly what they're
good at, where they stop, and what to add when you hit those limits. If you just
want a solid set of filters first, start with the
**[Gmail filter starter pack](../recipes/gmail-filter-templates.md)**, or make
your own with the **[Gmail filter builder](../recipes/gmail-filter-builder.mdx)**.

<Intro>
<InShort>

**Where Gmail filters stop, in the main:** they can't tell what an email is
about, they can't tell which conversations are waiting on a reply, and they
can't rank people by your history with them. The full list is below.

**MailPrism adds:**

1. **Rules** that also match who a sender is to you, like a trusted contact or
   someone you've exchanged many emails with. Every plan, Free included.
2. **AI sorting** by what an email is, like a bill, a newsletter or a cold
   pitch, whatever words it uses. Personal, Pro and Team, with **AI Data
   Processing** on.
3. **Help with replies.** On a plan with AI, with **AI Data Processing** on, a
   rule can star or label new mail that seems to need your answer. On every
   plan, you can set a reminder on a conversation, and it stops when someone
   writes back.

</InShort>
<BeforeYouStart>

- To follow the steps: your Gmail connected to MailPrism. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
- Your Gmail filters can stay as they are. MailPrism's labels are ordinary
  Gmail labels, so filters and rules work side by side.

</BeforeYouStart>
</Intro>

## What Gmail filters do well

Keep using filters where they fit. They're free, built into Gmail, and they run
the moment mail arrives. A filter is the right tool when you can describe the
mail by what's on its surface: who sent it, who it's to, words in the subject
or body, its size, or whether it has an attachment.

- **One sender or one domain**: everything from `@yourbank.com` gets a label.
- **A fixed phrase**: every subject that starts with `[Jira]` skips the inbox.
- **Simple actions**: label, archive, mark as read, star, mark as important,
  forward or delete.

Gmail's help page lists what a filter can do: send email to a label, archive,
delete, star or forward it
([Create rules to filter your emails](https://support.google.com/mail/answer/6579?hl=en)).
For ready-made ones, see the
**[Gmail filter starter pack](../recipes/gmail-filter-templates.md)**, and for
one filter that covers many senders, see
**[One Gmail filter for multiple addresses](./gmail-filter-multiple-email-addresses.md)**.

## Where Gmail filters stop

Every limit below comes from the same fact: a filter matches the words and
addresses of one email, at the moment it arrives, and keeps no memory of
anything else.

| A Gmail filter can't | What you notice |
|----------------------|-----------------|
| **Tell what an email is about** | It matches words, not meaning. A receipt that never says *receipt* slips past. A client's message with an *unsubscribe* line in the footer gets filed as a newsletter |
| **Know which conversations wait on a reply** | It sees each email on its own, not the conversation. There's no list of what you owe people, or of what they owe you |
| **Rank people by how much they matter** | A filter can mark the addresses you list as important, but it knows nothing of your history with anyone. Add a new client and you edit the filter. Gmail's automatic **Important** marker is Gmail's own guess, not a rule you set |
| **Follow a conversation** | Google says a reply to a filtered message is only filtered if it also matches the filter's search ([Gmail Help](https://support.google.com/mail/answer/6579?hl=en)). Change the subject, or reply from another address, and the thread drifts back to your inbox |
| **Stay easy to manage** | Filters live in one list under **Settings → Filters and Blocked Addresses**, each shown by its search words, with no names and no switch to pause one. After a few dozen, it's hard to tell which filter does what |
| **Show or undo what it did** | Gmail won't show you which filter moved an email. Delete the filter and the mail it filed stays filed |

If two or more of these sound familiar, you've outgrown filters for that part
of your inbox. You don't need to replace them all: add what's missing.

## What MailPrism adds

MailPrism connects to your Gmail and runs **rules** on new mail. A rule is like
a filter, with **conditions** (when it runs) and **actions** (what it does), and
it goes further on several of the limits above. It also has a name and its own
on/off switch. Here's each part, and the plan it needs.

### Rules that know who a sender is

A rule can match most of what a filter can, like **From (Email)**, **Subject**
and **Body**, plus your history with the sender:

| Condition | What it matches |
|-----------|-----------------|
| **Trust Status** · *equals* · **Trusted contact** | Anyone at the company domain of a contact you've marked as trusted. At a free email provider like `gmail.com`, only the people you've trusted themselves |
| **Sender History** · *equals* · **Regular contact** | Senders you've exchanged 6 or more emails with |
| **Sender History** · *equals* · **First-time sender** | Senders MailPrism has counted one email with, like a cold pitch |
| **Sender Weekly Volume** · *greater than* · `10` | Noisy senders, by how often they write |

This is how you sort by sender importance, which a filter can't do: a rule
stars, marks important or labels mail from the people you exchange the most
email with, without listing every address in a filter. **Trust Status** goes by
company domain: trust one person at `acme.com`, and it matches everyone there
(at a free provider like `gmail.com`, only that person). For particular people,
use **From (Email)**. Combine conditions with **Match → ALL** or **ANY**. None
of these use AI, so they work on every plan.

**Sender History** counts emails both ways, sent and received. It starts from
the day you connect, plus the mail you sent in the 90 days before, so someone
you've known for years can begin as a first-time sender. On Free, where no AI
weeds out newsletters, a newsletter that has written to you often can count as a
regular contact too. For your most important people, use **Trust Status** or
**From (Email)** instead. The full step-by-step is in
**[How to prioritize emails in Gmail](./prioritize-emails-gmail.md)**, and the
values are explained in
**[Categories & relationships](../contacts/categories-and-relationships.md)**.

### AI sorting by what an email is

On a plan with AI, MailPrism's AI reads your new mail and a rule can use what it
found, instead of guessing from words:

| Condition | What it catches |
|-----------|-----------------|
| **AI Category** · *equals* · **Financial/Billing** | Bills, invoices and payment notices, whatever their subject says |
| **AI Category** · *equals* · **Newsletter** | Newsletters, even from senders you've never filtered |
| **AI Category** · *equals* · **Cold Email** | Sales pitches and outreach from strangers |
| **AI: Is Automated Email** · *is true* | Receipts, alerts and other mail with no person behind it |
| **AI Urgency** · *equals* · **High** | Anything urgent, from anyone |

AI sorting needs **Personal**, **Pro** or **Team**, with AI processing allowed
in **Settings → Privacy → AI Data Processing**. The Free plan has no AI. A Free
member of a team workspace whose owner is on a paid plan uses that team's AI.
Each plan with AI has a monthly allowance of AI analyses, shown under
**Settings → Billing**; see **[Plans](../account/plans.md)**. When the month's
analyses run out, AI conditions work as they do without AI until the allowance
resets. Every AI condition is in the
**[Conditions reference](./conditions.md#ai-signals)**.

MailPrism's built-in filters also label and archive mail for you. If you're new, they
only list what they would do until you press **Start sorting**. On Free, without AI, three of them sort only mail Gmail
itself put in its **Promotions**, **Social** or **Forums** tab: **Filter
promotions**, **Filter social notifications** and **Filter newsletters**. They
leave alone mail Gmail marks important and mail from senders you already know.
**Filter cold emails** and **Filter receipts & updates** need AI, so they act
only on a plan with AI, while **AI Data Processing** is on. See
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

### Mail that needs an answer

Two things help here. Both start only when you set them up.

**A rule that stars what needs your answer.** This needs a plan with AI, with
**AI Data Processing** on. In the **Rule builder**, add the condition
**AI: Email Needs Response** · *is true* and the action **Add Star** or
**Apply Label**. Under **Advanced Options**, set **Run this rule on** to
**Received mail only**. New emails that the AI thinks need an answer from you
get the star or label, also from people your rules don't know yet, like a new
lead. To see them, search `is:starred` in Gmail or open the label. The AI can
miss one. The star or label stays after you reply, until you take it off.

**A reminder on a conversation.** This works on every plan and uses no AI. Say
you've answered a client and need to hear back. Open their email in your
MailPrism inbox, click the arrow next to **Nudge** and choose **Remind Me**. On
a phone, **Nudge** may be under **More**. With its built-in timing, MailPrism
emails *you* a reminder 2 days later, another 4 days after that and a last one 7
days after that. The reminders stop when someone other than you writes on the
thread. An automatic out-of-office reply stops them too. Your own reply doesn't,
so cancel the reminder when you no longer need it. To pick other days, choose
**Configure Reminder...** instead. See
**[Nudges & reminders](../tracking/nudges-and-reminders.md)**.

For a new email you sent that nobody has answered, Gmail itself can suggest a
follow-up. **[How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md)**
shows how to turn that on.

### A record you can undo

**Analytics → Rule Logs** lists each run of a rule: the email, which rule
matched, and what it did. Where the entry offers **Undo**, it takes back that
rule's Gmail labels, star and archive, for 48 hours by default. Sending,
forwarding and trash can't be undone. See
**[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.

## Which plan each part needs

| What you want | Free | Personal | Pro | Team |
|---------------|------|----------|-----|------|
| Rules by sender, subject, words and sender history | 3 rules, 2 actions each | 5 rules, 3 actions each | 20 rules, 10 actions each | Unlimited |
| Built-in filters | Promotions, social and newsletters, from Gmail's own tabs | All five with AI on, otherwise as on Free | All five with AI on, otherwise as on Free | All five with AI on, otherwise as on Free |
| AI sorting (AI Category, AI Urgency and the other AI conditions) | No AI. **AI Category** only knows mail Gmail put in its Promotions, Social or Forums tab | With AI on | With AI on | With AI on |
| Starring or labelling mail that needs your answer (**AI: Email Needs Response**) | No | With AI on | With AI on | With AI on |
| Reminders you set on a conversation, which stop when someone writes back | Yes | Yes | Yes | Yes |
| Rule logs and undo | Yes | Yes | Yes | Yes |

*With AI on* means AI processing is allowed in **Settings → Privacy → AI Data
Processing**, and the month's AI analyses aren't used up. A Free member of a team
workspace whose owner is on a paid plan uses that team's AI, as on the paid
plans. Free covers 500 emails a month on one Gmail account. Prices, mail
allowances and the rest are on **[Plans](../account/plans.md)**.

## Move one filter's job to a rule

Pick the filter that misfires most, and rebuild it as a rule. This one files
bills and invoices by what they are, on a plan with AI:

<Steps id="first-rule">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="A rule's label list shows the labels MailPrism has synced from Gmail.">

## Make the label

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Name it, like `Bills`. A rule's **Apply Label** list shows the labels MailPrism
has synced from Gmail, so if the new label isn't in the list yet, click **Sync
Labels** on the account. That goes for labels you made here with **Create
Label** and for ones you made in Gmail. If a rule page was already open, the
new label shows only after a reload, which clears anything you haven't saved.
If your Gmail filter already uses a label for this, you can reuse it: click
**Sync Labels** so the rule can pick it.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Build the rule

Go to **Rules → Create rule**. If a window for writing rules with AI opens, close
it. Choose **Rule builder** and name the rule *Bills*. Add the condition
**AI Category** · *equals* · **Financial/Billing**. Under **Actions**, add **Apply Label** → **Bills**, then **Archive** if you
want bills out of the inbox.

On Free, rebuild a word-based filter instead, with conditions that need no AI,
like **From (Email)** · *Contains* · `@yourbank.com`.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

Go to the **Preview Rule** card and preview the rule. With an AI condition,
like **AI Category**, the button reads **Preview on Last 3 Emails**, because
AI reads each email the preview checks. Without one, it's **Preview on Last 50
Emails**. When it only picks the mail you meant, click **Create Rule**. A rule
you make in the **Rule builder** starts switched on. One that AI writes for you
under **Describe it**, on a plan with AI, starts switched off until you turn it
on. See **[Testing rules](./testing.md)**.

</Step>
</Steps>

<DoneWhen>

The next email that matches your rule gets the **Bills** label and shows under
**Analytics → Rule Logs** with the rule that labelled it. With **AI Category**,
that's mail the AI reads as a bill, whatever its subject says. AI can misread
an email now and then, so glance under the label for the first week. With a sender
condition, it's mail from that sender. If the old Gmail filter now does the same
job twice, delete it in Gmail's **Settings → Filters and Blocked Addresses**.

<WatchingNote />

</DoneWhen>

<JoinWaitlist />

## Good to know

- **Rules act on new mail.** Like a Gmail filter without **Also apply filter
  to matching conversations**, a MailPrism rule doesn't go back through mail
  you already have on its own.
- **Filters and rules can share labels.** Both use ordinary Gmail labels. Once
  a rule does a filter's job, delete the filter, so the two don't both act on
  the same mail.
- **A rule you've switched off still counts** toward your plan's rule limit.
- **Nothing here deletes mail.** The rules on this page label, star, archive,
  or mark as important. A reminder emails only you, and adds an `@Nudge` label
  while it runs.

## Related guides

- [Gmail filter starter pack](../recipes/gmail-filter-templates.md): ten ready-made Gmail filters to import.
- [Gmail filter builder](../recipes/gmail-filter-builder.mdx): make your own Gmail filters and download them as one file to import.
- [How to auto-sort Gmail with AI](../ai/auto-sort-gmail-with-ai.mdx): AI rules that sort by what each email is, step by step.
- [How to prioritize emails in Gmail](./prioritize-emails-gmail.md): put the people who matter at the top.
- [How to find emails you haven't replied to in Gmail](../tracking/find-unanswered-emails-gmail.md): turn on Gmail's reply nudges, and star what you owe.
- [How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md): for the emails you sent that nobody answered.
- [How to filter cold sales emails in Gmail](../recipes/filter-cold-sales-emails-gmail.md): keep pitches out of the inbox.
- [Gmail rules for freelancers and founders](../recipes/gmail-rules-for-freelancers.md): ready-made recipes, each as a filter and a rule.

## See also

- [Rules overview](./overview.md): how rules run.
- [Conditions reference](./conditions.md): every field a rule can check.
- [Actions reference](./actions.md): everything a rule can do.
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

**[Request an invite](https://mailprism.ai/?utm_source=docs-gmail-filters-not-enough&utm_medium=guide#signup)**
