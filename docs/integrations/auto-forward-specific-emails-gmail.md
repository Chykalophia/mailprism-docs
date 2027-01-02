---
title: "How to Auto-Forward Specific Emails in Gmail"
sidebar_label: Auto-forward specific emails
description: "Forward only certain Gmail emails, like receipts to your accountant or client mail to an assistant: Gmail's own filter, step by step, or one MailPrism rule."
glance:
  time: 10 minutes, plus checking the other inbox
  plan: "Gmail filter: any account. MailPrism rule: within your plan's rule limits"
  where: [Settings, Forwarding Rules]
  app: /settings/forwarding
  appLabel: Open Forwarding Rules
---

# How to Auto-Forward Specific Emails in Gmail

Gmail can forward every new email to another address, but most people want only
some of them: receipts and invoices to an accountant, one client's mail to an
assistant, alerts to a shared inbox. There are two ways to do it. Gmail's own
way is a **forwarding address plus a filter**. MailPrism's way is a **verified
address plus a rule**, with limits and a log of what went. This page shows both,
and what each can't do.

<Intro>
<InShort>

**In Gmail:** add the address under **Settings → See all settings → Forwarding
and POP/IMAP**, click the link Gmail sends to it, then create a filter for the
emails you want and tick **Forward it**.

**In MailPrism:** add and verify the address under **Settings → Forwarding
Rules**, then make a rule whose conditions pick the emails and whose action is
**Forward Email**.

</InShort>
<BeforeYouStart>

- Access to the other inbox, to confirm it's yours to send to.
- Permission to share that mail: a forward passes on what the sender wrote.
- Gmail on a computer. Google's steps for forwarding are written for Gmail on
  the web, not the phone app.

</BeforeYouStart>
</Intro>

## Way 1: Gmail's own forwarding filter

<Steps id="gmail">
<Step hint="Gmail sends a link to the other address; it must be clicked there.">

## Add and confirm the forwarding address

1. In Gmail on your computer, click the gear, then **See all settings**.
2. Open the **Forwarding and POP/IMAP** tab and click **Add a forwarding
   address**.
3. Enter the other address, then click **Next**, **Proceed** and **OK**.
4. Gmail sends a verification email to that address. Open it in the other inbox
   and click the link.
5. Back in Gmail, refresh the settings page.

Leave forwarding set to **Disable forwarding**. If it's set to **Forward a copy
of incoming mail to**, choose **Disable forwarding** and click **Save Changes**:
that choice sends *all* your new mail. Google's own advice for
forwarding only some messages is to keep automatic forwarding off and use a
filter instead.

</Step>
<Step hint="Test the search first, then turn it into a filter.">

## Make a filter for the emails you want

1. Click **Show search options** at the right of Gmail's search box.
2. Describe the emails. For example: **From** `billing@acme.com`, or **Subject**
   `invoice OR receipt`, and tick **Has attachment** if you only want ones with
   files.
3. Click **Search** and check that the right emails show up, and nothing else.
4. Open **Show search options** again and click **Create filter**.
5. Tick **Forward it** and choose the address you confirmed.
6. Click **Create filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Describing the emails.** The free [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-auto-forward-specific-emails-gmail&utm_medium=guide) on our site
  writes the search from plain choices, like senders, subject words or
  attachments. Paste it into Gmail's search box and check the results before you
  make the forwarding filter.
- **One address per filter.** To send the same emails to two people, Google says
  to make a filter for each forwarding address.
- **New mail only.** A forwarding filter acts on email as it arrives. Emails you
  already have aren't forwarded, even if they match: forward those by hand.
- **Spam isn't forwarded.** Google says it forwards all new messages except spam.
- **You'll see a notice.** For about a week, Gmail shows a banner that you are
  forwarding your email, as a safety check. If you ever see one you didn't set
  up, Google advises changing your password and turning forwarding off.

## Way 2: A MailPrism forwarding rule

A rule can pick emails by more than words in the subject: by how you know the
sender, by the time it arrived, or by what MailPrism's AI reads in it. Each
forward is logged, and you set how many may go per hour and per day.

<Steps id="mailprism">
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
Step by step, with your limits: **[Forward email to another
address](./forwarding.md)**.

</Step>
<Step app="/rules/new" hint="Choose Rule builder at the top right.">

## Pick the emails with conditions

Go to **Rules → Create rule** and choose **Rule builder**. Add the conditions
that describe the emails to forward:

| You want to forward | Condition |
|---------------------|-----------|
| Everything from one sender | **From (Email)** · *equals* · `billing@acme.com` |
| Anything from a client's company | **From (Email)** · *matches regex* · `@acme\.com$` |
| Invoices or receipts, by subject | **Subject** · *contains* · `invoice`, and **Subject** · *contains* · `receipt`, with **Match** set to **ANY** |
| Only emails with files | **Has Attachment** · *is true* |
| Bills, however they're worded | **AI Category** · *equals* · **Financial/Billing** |

To forward when any one of several conditions matches, set **Match** to
**ANY**. See **[Combining conditions](../rules/conditions.md#combining-conditions)**.

**AI Category** needs a plan that includes AI, with AI processing allowed in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. Without AI,
**Financial/Billing** doesn't match: the only categories MailPrism sets then
come from Gmail's own **Social**, **Forums** and **Promotions** tabs. The other
conditions don't use AI. Every field is in the
**[Conditions reference](../rules/conditions.md)**.

</Step>
<Step hint="Only verified addresses appear in the dropdown.">

## Add the Forward Email action

Under **Actions**, add **Forward Email** and choose the verified address from
the dropdown. You can add other actions to the same rule, such as **Apply
Label**, so you can see in Gmail which emails went out.

</Step>
<Step hint="A preview never runs the actions, so nothing is forwarded.">

## Save, then test

Save the rule with **Enabled** on. To check it, open the rule, choose **Edit**,
and in the **Preview Rule** card choose **Preview on Last 50 Emails**. If the rule
has an AI condition, such as **AI Category**, the button reads **Preview on Last 3
Emails**, since each email checked uses AI. You see which of your recent emails it would match. A
preview never runs the actions, so nothing is forwarded. See **[Testing rules](../rules/testing.md)**.

</Step>
</Steps>

<DoneWhen>

The next matching email arrives in the other inbox, and it is listed under
**Forwarding Activity** on the **Forwarding Rules** page, which also shows how
much of your limit is used.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **Attachments go along.** The email's files, such as PDF receipts for your
  accountant, are sent with it, up to Gmail's 25 MB limit. A file that doesn't
  fit is left out, and the forward names it. To send only the text, turn off
  **Include attachments** in the action. See
  **[Attachments](../rules/actions.md#attachments)**.
- **Full email, or trimmed.** By default the action forwards the **Full email
  (no cleaning)**. You can instead pick **Trim signatures only**, which removes
  the signature but keeps the quoted thread, or **Just the new message**, which
  also drops the older replies.
- **It goes from your Gmail.** The forward is sent from the Gmail account the
  email arrived in, so the other person sees your address.
- **New mail only.** Rules run as mail arrives. Emails you already have aren't
  forwarded by this rule. To send those, see
  **[How to forward multiple emails at once in Gmail](./forward-multiple-emails-gmail.md)**.
- **Limits.** Under **Forwarding Settings** on the same page, click **Edit** to
  set **Max forwards per day** (1 to 2,000) and **Max forwards per hour** (1 to
  500). MailPrism also has its own caps, by default 30 forwards a minute, 100 an
  hour and 500 a day, counted over the last minute, hour and 24 hours. The lower
  limit wins, so a setting above 100 an hour or 500 a day sends no more.
- **A forward past a limit is skipped for good.** If a matching email arrives
  once a limit is reached, MailPrism doesn't forward it, doesn't try again later,
  and doesn't list it under **Forwarding Activity**. To send it, forward it
  yourself in Gmail, or add a label that a label rule forwards, as in
  **[How to forward multiple emails at once in Gmail](./forward-multiple-emails-gmail.md)**.
  With **Prevent duplicate actions** on, as it is by default, wait a full day
  after the limit refused it: the refused forward counts as a try, and a label
  added sooner sends nothing and starts the day over. Check **Forwarding
  Activity** first and label only the emails missing there: after that day,
  every labelled email counts toward your limits, even one already sent. With
  Gmail's conversation view on, a label goes on the whole conversation, so
  count every email in it. After that first day, the label rule skips only a repeat that it
  sent itself to the same address in the last 7 days, so it forwards again any
  email in the conversation that your automatic rule already sent. To label
  single emails instead, turn conversation view off first, under **Settings →
  See all settings → General** in Gmail.
- **No undo.** A forward can't be taken back, and **Undo** in the
  **[Rule logs](../analytics/rule-logs-and-undo.md)** doesn't reverse it. Only
  forward to people you trust.

## Which way to use

| | Gmail filter | MailPrism rule |
|---|---|---|
| Attachments | Forwarded with the email | Forwarded with the email, up to 25 MB. You can turn them off |
| Picks emails by | Sender, recipient, words, size, attachments | Sender, recipient, words, attachments, plus how you know the sender, when it arrived, and the AI's reading of it |
| Limits you set | None | Forwards per hour and per day |

## Related guides

- [How to forward multiple emails at once in Gmail](./forward-multiple-emails-gmail.md): send a batch of emails you already have, or forward by adding a label.
- [How to auto-reply to specific emails in Gmail](../rules/auto-reply-specific-emails-gmail.md): answer only certain senders, automatically.
- [How to make one Gmail filter for multiple email addresses](../rules/gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): sort mail out of the inbox as it arrives.

## See also

- [Forward email to another address](./forwarding.md): every MailPrism
  forwarding setting.
- [Actions reference: Forward options](../rules/actions.md#forward-options)
- [Create your first rule](../getting-started/first-rule.md)

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-auto-forward-specific-emails-gmail&utm_medium=guide)**
