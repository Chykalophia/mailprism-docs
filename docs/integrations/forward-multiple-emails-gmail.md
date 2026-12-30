---
title: "How to Forward Multiple Emails at Once in Gmail"
sidebar_label: Forward multiple emails at once
description: "Send several Gmail emails to your accountant, assistant or a client in one go: Gmail's Forward as attachment, step by step, or a label that forwards each email you put it on."
glance:
  time: 10 minutes
  plan: "Gmail's way: any account. MailPrism rule: within your plan's rule limits"
  where: [Settings, Gmail Accounts, Forwarding Rules, Rules]
  app: /settings/forwarding
  appLabel: Open Forwarding Rules
---

# How to Forward Multiple Emails at Once in Gmail

Your accountant wants every receipt from March. A new assistant needs the last
ten emails with a client. Gmail's **Forward** button works on one email at a
time, so you open, forward, type the address, send, and do it all again.

Gmail does have a way to send several emails together: **Forward as
attachment**, which puts them all in one new email as files. MailPrism adds
another: a label that forwards each email you put it on, as a normal email the
other person can just read. This page shows both.

<Intro>
<InShort>

**In Gmail:** tick the box next to each email, click **More** at the top, then
**Forward as attachment**. Add the address and click **Send**. They arrive as
attached files in one email.

**In MailPrism:** verify the address under **Settings → Forwarding Rules**, then
make a rule with **Gmail Label Added** · *equals* · your label, and the **Forward
Email** action. From then on, each email you give that label in Gmail is
forwarded on its own.

</InShort>
<BeforeYouStart>

- The address you're sending to, and the right to share that mail: a forward
  passes on what the sender wrote.
- Gmail on a computer for Gmail's way. Google's steps are written for Gmail on
  a computer.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: Gmail's Forward as attachment

This sends any number of emails together, in one new email, today.

<Steps id="gmail">
<Step hint="Search first, like from:client.com, to get them all on one page.">

## Select the emails

In Gmail on your computer, find the emails. A search helps: `from:acme.com` (put
the sender's address or domain in place of `acme.com`), or
`receipt after:2026/03/01 before:2026/04/01`. Tick the box next to each email you
want to send. The boxes pick emails on the page you can see, so if the search runs
to more than one page, send each page in turn.

</Step>
<Step hint="It's in the More menu above the list, not inside an email.">

## Forward them as attachments

1. At the top, click **More**, then **Forward as attachment**.
2. In the **To** field, add who it's for. Add **Cc** or **Bcc** if you like.
3. Add a subject and a short note, like *"All the March receipts, as asked"*.
4. Click **Send**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **They arrive as files.** Google says each email becomes an **.eml** file.
  The other person opens each one to read it, and some email apps open them
  better than others. Each file keeps that email's own attachments.
- **As many as you like.** Google says you can attach as many emails as you
  want. If they come to more than 25 MB, Gmail attaches them through Google
  Drive. You pick them one page of results at a time.
- **Once, by hand.** It's a one-off. Next month you select and send again.
  A Gmail filter can forward mail automatically, but only new mail as it
  arrives, not emails you already have. See
  **[How to auto-forward specific emails in Gmail](./auto-forward-specific-emails-gmail.md)**.

## Way 2: A label that forwards in MailPrism

Gmail can't act when you add a label. MailPrism can: a rule that starts with
**Gmail Label Added** runs when you put that label on an email, old or new. Add
the **Forward Email** action, and labelling becomes forwarding. Select twenty
emails in Gmail, add the label, and each one is forwarded as its own email,
from your Gmail account.

Use a label that none of your rules puts on. On an email more than a day old,
MailPrism can't tell your label from a rule's, and doesn't forward it.

<Steps id="mailprism">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="Make it something you'd never add by accident, like To accountant.">

## Make the label

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Type a **Label Name**, for example `To accountant`, and click **Create Label**.
MailPrism makes it in Gmail too. If it isn't in the rule's label list yet, click
**Sync Labels** on the account. That goes for a label you made here with
**Create Label** and for one you made in Gmail. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/settings/forwarding"
  shot="/img/screens/integrations/forwarding.webp"
  shotAlt="Forwarding Rules settings, with the Add Address button at the top right"
  spot={{x: 85.8, y: 5.8, w: 10.6, h: 5.4}}
  hint="MailPrism emails a 6-digit code to the new address.">

## Add and verify the address

Open **Settings → Forwarding Rules** and click **Add Address**. Enter the
**Email Address**, and a **Nickname** such as *Accountant* if you like.

MailPrism emails a **6-digit code** to that address. Next to the address, click
**Enter code** and type it in. The code expires after 60 minutes; click **Resend
code** for a new one. Rules can forward only to verified addresses.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  hint="Gmail Label Added is in the Response tracking group of fields.">

## Make the rule

1. Go to **Rules → Create rule** and choose **Rule builder**.
2. Under conditions, add **Gmail Label Added** · *equals*, and pick your
   label.
3. Under **Actions**, add **Forward Email** and choose the verified address.
4. Choose how much of each email to send. **Full email (no cleaning)** is the
   default. **Just the new message (recommended)** drops the older replies
   quoted underneath, which helps when you forward a whole conversation (see
   below).
5. Save the rule with **Enabled** on.

</Step>
<Step hint="Try one email first, then the rest.">

## Add the label to the emails

If the dashboard says
**[MailPrism is only watching](../getting-started/dashboard.md#while-mailprism-is-only-watching)**,
press **Start sorting** there first. A label you add while it only watches
forwards nothing.

A ticked conversation is every email in it: with Gmail's conversation view on,
the label goes on each one, and MailPrism forwards each one. Check what's in a
thread before you label it, because a forward can't be called back.

Back in Gmail, tick the box next to each email, click **Labels** at the top,
and select your label. Try it on one email first and check that it arrives. Then
select the rest and do the same. The label works from the Gmail app on your
phone too, since it's an ordinary Gmail label.

</Step>
</Steps>

<DoneWhen>

Each email you labelled arrives at the other address as its own email, as long
as it isn't in Gmail's **Spam** and is within your forwarding limits. Each one is
listed under **Forwarding Activity** on the **Forwarding Rules** page, which also
shows how much of your limit is used.

</DoneWhen>

<JoinWaitlist />

**Good to know about MailPrism's way:**

- **Attachments go along.** Each email brings its own files, such as the PDFs of
  your receipts, up to Gmail's 25 MB limit for each email. A file that doesn't fit
  is left out, and the forward names it. To send only the text, turn off **Include
  attachments** in the **Forward Email** action. See
  **[Attachments](../rules/actions.md#attachments)**.
- **A conversation is several emails.** In Gmail a label goes on the whole
  conversation, so every email in it gets the label, and each one is forwarded.
  A thread of four emails arrives as four forwards. **Just the new message**
  keeps them from repeating each other. Google says replies that come in later
  don't get the label, so they aren't forwarded.
- **From now on, not before.** The rule forwards emails that get the label after
  you switch it on. Emails that already had the label aren't sent. To send one
  of those, take the label off and add it again.
- **Once a day, then once per rule for 7 days.** With **Prevent duplicate
  actions** on, as it is unless you changed it in
  **[Preferences](../account/preferences.md#confirmations)**, MailPrism tries
  to forward an email at most once a day, from any rule. Every try starts the
  day over, even one a limit refused or one skipped as a repeat, so adding the
  label again within the day sends nothing. A repeat skipped this way doesn't
  use up your limits. After that, MailPrism still remembers for 7 days that
  this rule sent the email to this address, and doesn't send it there again;
  a repeat skipped this way does count toward your limits. After 7 days,
  adding the label again forwards the email again.
- **Big batches go in steps.** MailPrism works through label changes a few
  dozen emails at a time, so a large batch takes a while to finish. Check
  **Forwarding Activity** to see which emails have gone.
- **Limits.** Under **Forwarding Settings** on the same page, click **Edit** to
  set **Max forwards per day** (1 to 2,000) and **Max forwards per hour** (1 to
  500). MailPrism also has its own caps, by default 30 forwards a minute, 100 an
  hour and 500 a day, counted over the last minute, hour and 24 hours. The lower
  limit wins, so a setting above 100 an hour or 500 a day sends no more.
- **A forward past a limit is skipped for good.** MailPrism doesn't hold it and
  try again later, and it isn't listed under **Forwarding Activity**. The cap of
  30 a minute can stop part of a single batch, because MailPrism works through
  several dozen label changes at once. To stay under the caps, keep each group
  to 25 emails, counting every email in each conversation you tick, not the
  rows: ten ticked threads of four emails each are 40 forwards. Wait a few
  minutes before the next group, and keep to 100 an hour and 500 a day, or to
  your own limits if they're lower. Before each group, check on the
  **Forwarding Rules** page how much of your limit is used, and make the group
  no bigger than what's left.
- **Re-send what was skipped.** Compare the emails you labelled with
  **Forwarding Activity**. Wait a full day after you last labelled them: with
  **Prevent duplicate actions** on, a forward a limit refused still counts as
  a try, and labelling the email again sooner is skipped and starts the day
  over. Then, for each missing email, take the label off and add it again, and
  it's forwarded then. Re-label only the missing ones: every re-labelled email
  counts toward your limits, even one that was already sent and is skipped as
  a repeat. With conversation view on, re-labelling one email re-labels its
  whole conversation, so count every email in it. Re-send within 7 days of the
  first batch: after that, an email that already went is sent again, so a
  conversation re-labelled a week later forwards its earlier emails a second
  time. If you turned **Prevent duplicate actions** off, you only need to wait
  until the limit you reached has room again: a minute for the per-minute cap,
  up to an hour or a day for the others. The 7-day memory works either way,
  and an email a limit refused was never sent, so it isn't skipped as a
  repeat.
- **Spam stays put.** By default, emails in Gmail's **Spam** folder aren't
  forwarded.
- **No undo.** A forward can't be taken back, and **Undo** in the
  **[Rule logs](../analytics/rule-logs-and-undo.md)** doesn't reverse it. Only
  forward to people you trust.
- **Testing.** **Preview Rule** checks your recent emails against a rule's
  conditions, but it can't see a label being added, so it shows no matches for
  this rule. Test with one email instead.

## Which way to use

| | Gmail's Forward as attachment | MailPrism label rule |
|---|---|---|
| What arrives | One email with each email as an .eml file | Each email as its own normal email |
| Attachments | Kept, inside each file | Sent with each email, up to 25 MB per email |
| Next time | Select and send again | Add the label, from your computer or phone |
| Limits you set | None | Forwards per hour and per day |
| Record | Your Sent folder | Your Sent folder, plus **Forwarding Activity** |

For a one-off batch that should arrive together, like a month of receipts, use
**Forward as attachment**. For something you hand on every week, like client
emails for an assistant, the label is quicker: select, label, done.

## Related guides

- [How to auto-forward specific emails in Gmail](./auto-forward-specific-emails-gmail.md): forward certain emails automatically as they arrive.
- [How to organize receipts and invoices in Gmail](../recipes/organize-receipts-invoices-gmail.md): gather receipts under one label first.
- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): sort mail out of the inbox as it arrives.

## See also

- [Forward email to another address](./forwarding.md): every MailPrism
  forwarding setting.
- [Conditions reference: Response tracking](../rules/conditions.md#response-tracking): **Gmail Label Added** and the other label-change fields.
- [Actions reference: Forward options](../rules/actions.md#forward-options)

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).

**[Request an invite](https://mailprism.ai/?utm_source=docs-forward-multiple-emails-gmail&utm_medium=guide#signup)**
