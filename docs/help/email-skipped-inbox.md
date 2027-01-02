---
title: "Why Did an Email Skip My Gmail Inbox? Find It and Get It Back"
sidebar_label: An email skipped your inbox
description: "Emails missing from your Gmail inbox? Find out which filter or rule archived, labeled or moved them, put them back, and stop it happening again."
glance:
  time: 5 minutes
  plan: Every plan
  where: [Analytics, Rule Logs]
  app: /dashboard/rule-logs
  appLabel: Open Rule Logs
---

# Why Did an Email Skip My Gmail Inbox?

An email you expected never showed up in your inbox. Almost always it wasn't
lost: something moved it as it arrived. In Gmail that is one of four things: a
**Gmail filter**, Gmail's **spam check**, an app connected to your Gmail, or,
if you use MailPrism, a **MailPrism rule or built-in filter**. This page shows
you how to find the email, see exactly what moved it, put it back, and stop it
happening again.

<Intro>
<InShort>

Search Gmail with `in:anywhere` to find the email. Then search **Analytics →
Rule Logs** in MailPrism by subject or sender: it names the rule that moved the
email and why. Click **Undo**, if the entry offers it, or move the email back
in Gmail, then change or switch off that rule. Mail that was archived under
*MailPrism/Spam*, or sent to Spam, may instead be a **Spam Protection** catch, listed on
its own card. If MailPrism shows nothing, check your Gmail filters.

</InShort>
<BeforeYouStart>

- The sender's name or address, or a word from the subject, to search with.
- For the MailPrism steps: a connected Gmail account. See
  **[Connect Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

<Steps>
<Step hint="in:anywhere searches every folder, Spam and Trash included.">

## Find the email in Gmail

In Gmail's search box, type `in:anywhere` followed by the sender or a word from
the subject, for example `in:anywhere from:priya` or `in:anywhere invoice`.
`in:anywhere` searches every folder, **Spam** and **Trash** included.

Where you find it tells you what happened:

| Where it is | What happened |
|-------------|---------------|
| Under a label, but not in **Inbox** | It was **archived**: moved out of the inbox and kept. Under *MailPrism/Spam*, it was MailPrism's **Spam Protection**. |
| In **Spam** | Gmail's spam check or a blocked address sent it there, or MailPrism's **Spam Protection**, if it's set to move mail to Spam. |
| In **Trash** | Something deleted it. Gmail keeps Trash for 30 days. |
| In the **Promotions**, **Social** or **Updates** tab | It didn't skip the inbox. Gmail's tabs sorted it out of **Primary**. |

</Step>
<Step
  app="/dashboard/rule-logs"
  hint="Search by subject or sender, then expand the entry.">

## See which MailPrism rule moved it

MailPrism records every rule run, its own built-in filters included. Open
**Analytics → Rule Logs** and search by the email's subject or sender. How far
back the log goes depends on your plan.

Expand the entry. For each rule that ran you'll see:

- the rule's **name**, and whether it **matched**;
- the **conditions** that passed, and those that didn't;
- the **actions** it took, such as **Apply Label** and **Archive**;
- for a rule that used AI, the **reasoning** behind the decision, in plain words.

<Screenshot
  src="/img/screens/analytics/rule-logs.webp"
  alt="Rule Logs: summary stats, filters, and execution history entries with Undo buttons"
/>

While the dashboard says **MailPrism is only watching**, MailPrism moves no new mail, and the
Rule Logs list what it would have done. If it has only watched since you connected Gmail, it
didn't move this email.

Once it sorts, MailPrism's built-in filters label and archive bulk mail. On a
plan that includes AI, with AI processing allowed, they sort newsletters,
promotions, social notifications, receipts and updates, and cold outreach. A Free
member of a team whose owner is on a paid plan uses that team's AI. Without AI,
the cold outreach and receipts filters don't act, and the others go by Gmail's
own tabs:
mail Gmail filed under Promotions, Social or Forums, unless Gmail marked it
important or it comes from someone you already write to. See
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

</Step>
<Step hint="Spam Protection's catches are on its own card, not in Rule Logs.">

## In Spam, or under *MailPrism/Spam*? Check Spam Protection's catches {#in-spam-check-spam-protections-catches}

MailPrism's **Spam Protection** checks mail before any rule runs, and the
Rule Logs don't list what it caught. Open **Settings → Rule Defaults & Safety** and
look at the **Spam Protection** card, under **Caught in the last 30 days**. Each
catch shows the subject, the sender, the date and the reason, such as:

- a sender you reported as spam;
- a fake follow-up from a stranger;
- bulk mail sent to undisclosed recipients;
- repeat cold outreach;
- one of your rules.

If the reason is one of your rules, the email is in Gmail's **Spam**, whatever the card
says. Every other catch gets the label *MailPrism/Spam*, unless you chose another. If you're new to
MailPrism, it's then archived: out of the inbox, and kept in Gmail. If you connected Gmail to
MailPrism before 30 December 2026 and haven't changed this, caught mail goes to Gmail's
**Spam**. The card shows which it is, under **What to do with caught email**.

</Step>
<Step hint="Undo reverses labels, archive, read state, stars and importance.">

## Put it back

On the email's entry in the Rule Logs there are two buttons (the second only
while that rule still exists). **Undo** puts it
back. **Undo + leave sender out** puts it back the same way and also stops that
rule or filter acting on this sender again. An entry can be undone only once, so
pick one before you click. See
**[Undo + leave sender out](../analytics/rule-logs-and-undo.md#undo--leave-sender-out)**.

If a rule archived or relabeled the email, click **Undo** on its entry in the
Rule Logs. MailPrism reverses the label, archive, read, star and importance
changes that rule made, and only those. If that rule archived the email, it
returns to your inbox. If another rule, or you, archived it, it stays archived:
undo the other rule's entry too, or click **Move to Inbox** in Gmail.

Undo works for **48 hours** after the rule ran, by default. A workspace
owner or admin can change the window in **Settings → Rule Defaults & Safety →
Undo Settings**. See **[Rule Logs & Undo](../analytics/rule-logs-and-undo.md#undo)**.

No **Undo** button? Then put it back in Gmail yourself:

- **Archived:** open the email in Gmail and click **Move to Inbox**. If it was a Spam
  Protection catch, also mark the sender **Trusted (Allowlist)** in **Contacts**, or their
  next email can be caught again.
- **In Spam:** open it and click **Not spam**. A move to Spam can't be undone
  from the Rule Logs. For a Spam Protection catch, moving it out of Spam tells
  MailPrism that the sender is fine, while learning from your spam marks is on.
- **In Trash:** open it and click **Move to Inbox**.

</Step>
<Step app="/rules" hint="Switch off a built-in filter in Rules → Built-in.">

## Stop it happening again

Fix the rule that moved it, rather than moving each email back by hand:

- **Your own rule:** open it from **Rules**, choose **Edit**, and tighten its
  conditions. The **Preview Rule** card on the same page shows which of your recent
  emails it would still match, without changing anything. See
  **[Testing rules](../rules/testing.md)**. Or switch the rule off while you
  work on it.
- **One sender a rule or filter shouldn't touch:** if the email's entry in the
  Rule Logs still offers **Undo** and the rule still exists, click **Undo + leave
  sender out** instead of **Undo**. It reverses that rule's changes the same way
  and adds "sender is not" their address to that rule
  or built-in filter. See
  **[Undo + leave sender out](../analytics/rule-logs-and-undo.md#undo--leave-sender-out)**.
- **A built-in filter:** turn it off on its own in the **Rules → Built-in** tab.
  Turning a filter off stops it from then on; it doesn't bring back mail it
  already archived.
- **A sender you screened out:** MailPrism archives each new email from a
  sender you chose **Screen out** for, and the Rule Logs don't list this. Open one
  of their emails' details, choose **Sender page**, then **Let in** or **Clear
  decision**.
- **Spam Protection:** in **Settings → Rule Defaults & Safety**, the **Spam
  Protection** card can be turned off, and you can choose there what happens to caught
  mail. **Treat repeat cold outreach as spam** has its own switch.

</Step>
<Step hint="Look for filters with Skip the Inbox.">

## Nothing in MailPrism? Check Gmail's own filters

If neither the Rule Logs nor Spam Protection's list shows the email, first
check whether you screened out its sender: open the email's details and choose
**Sender page**. If it says **Screened out**, MailPrism archived the email (see
the step above). If not, MailPrism has no record of moving it, and something
outside MailPrism may have. But
these records don't go back forever: Spam Protection keeps its catches for 30
days, and how far the Rule Logs go back depends on your plan. For an older
email, look for Spam Protection's label on it, **MailPrism/Spam** unless you
renamed it, and check the card's settings above. Otherwise, check Gmail:

1. In Gmail on the web, click the gear icon, then **See all settings**.
2. Open **Filters and Blocked Addresses**.
3. Look for a filter that would match the sender and whose actions take mail
   out of the inbox: **Skip the Inbox (Archive it)** or **Delete it**. A filter
   that only applies a label leaves the email in the inbox. Edit or delete the
   filter.
4. Check the **blocked addresses** on the same page: Gmail sends their mail to
   Spam.

Other apps you've given access to your Gmail can also move mail. You can see
them in your Google Account, under **Security**.

</Step>
</Steps>

<DoneWhen>

The email is back in your inbox, and the next one like it arrives where you
want it. If you changed a rule, its next run in the
**[Rule Logs](../analytics/rule-logs-and-undo.md)** shows the new result.

</DoneWhen>

<StartFree audience="user" />

:::tip Want mail to skip the inbox on purpose?
Moving low-priority mail out of your inbox is what built-in filters and rules
are for. The difference is that MailPrism tells you which rule did it and why,
and lets you undo it. Start with
**[Create your first rule](../getting-started/first-rule.md)**.
:::

## Related guides

- [How to stop missing client emails in Gmail](../recipes/stop-missing-client-emails-gmail.mdx): keep a client's mail out of Spam and the Promotions tab, and on a list until you've answered it.
- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): sort mail out of the inbox as it arrives.
- [How to make one Gmail filter for multiple email addresses](../rules/gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): an alert for the senders you care about, and no others.

## See also

- [Rule Logs & Undo](../analytics/rule-logs-and-undo.md)
- [How rules work](../rules/overview.md)
- [Troubleshooting: a rule did too much](./troubleshooting.md#a-rule-did-too-much)

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-email-skipped-inbox&utm_medium=guide)**
