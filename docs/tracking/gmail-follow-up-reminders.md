---
title: "How to Get Follow-Up Reminders in Gmail"
sidebar_label: Follow-up reminders in Gmail
description: "Get reminded when someone hasn't replied to your email: Gmail's nudges and Snooze, step by step, or a MailPrism reminder that stops by itself once they write back."
glance:
  time: 5 minutes
  plan: Every plan
  where: [Replies, An email, Nudge]
  app: /mail/replies
  appLabel: Open Replies
---

<head>
  <link rel="canonical" href="https://mailprism.ai/guides/get-reminded-no-reply-gmail" />
</head>

# How to Get Follow-Up Reminders in Gmail

You send a quote, a proposal, a "did you get a chance to look at this?" And then
nothing. A week later you remember, or you don't.

Gmail has two ways to bring that email back to you: **nudges**, which suggest
emails to follow up on at the top of your inbox, and **Snooze**, which brings an
email back on a day you pick. MailPrism adds a reminder that watches the thread and
stops by itself when they reply. This page shows all three.

For two more ways in Gmail alone, Tasks with a date and a weekly search for the
emails you sent that nobody answered, see our main guide,
**[Get reminded when nobody replies in Gmail](https://mailprism.ai/guides/get-reminded-no-reply-gmail?utm_source=docs-gmail-follow-up-reminders&utm_medium=guide)**.

<Intro>
<InShort>

**In Gmail:** go to **Settings → See all settings → General**, and next to
**Nudges** tick **Suggest emails to follow up on**. Or snooze the email to the day
you want it back.

**In MailPrism:** open **Replies**, open the thread you're waiting on, click the arrow
on its **Nudge** button, and choose **Remind Me**. You get a reminder email on your schedule,
and the reminders stop once they write back.

</InShort>
<BeforeYouStart>

- Gmail on a computer for Gmail's settings.
- For Gmail's nudges: conversation view turned on. Google says nudges need it.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: Gmail's nudges, or Snooze

<Steps id="gmail">
<Step hint="Nudges are suggestions. Gmail picks which emails get one.">

## Turn on nudges

1. In Gmail on your computer, click **Settings** (the gear) at the top right, then
   **See all settings**.
2. On the **General** tab, find **Nudges**.
3. Tick **Suggest emails to follow up on**. Tick **Suggest emails to reply to** too
   if you want reminders about emails you haven't answered.
4. Click **Save Changes** at the bottom.

From then on, you may see some of your sent emails at the top of your inbox, as
suggestions to follow up on.

</Step>
<Step hint="Snooze works by the clock: you pick when it comes back.">

## Or snooze the email to a day you pick

For one email you don't want to lose track of:

1. Point to the email in your list and click **Snooze** on the right.
2. Choose the day and time you want it back.

The email leaves your inbox and comes back to the top of it at that time. To see
what's snoozed, click **Snoozed** on the left, or search `in:snoozed`.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Gmail decides what gets a nudge.** Google's help says you *may* see
  suggestions. It doesn't say which emails get one or how long Gmail waits, so
  don't count on a nudge for the email that matters.
- **Nudges only show up in your inbox.** Nothing is sent to anyone, and nothing
  reminds you when you're not looking at Gmail.
- **Snooze works by the clock.** You pick when the email comes back. Google's
  snooze help doesn't say what a reply does to a snoozed email, so check the
  thread when it shows up again.

## Way 2: A MailPrism reminder

MailPrism keeps a list of the threads where you're waiting on someone. On any of
them you can start a reminder: MailPrism emails you on the schedule you set, and
stops as soon as someone other than you writes on the thread.

<Steps id="mailprism">
<Step
  app="/mail/replies"
  shot="/img/screens/tracking/replies.webp"
  shotAlt="The Replies view, with tracked conversations on the left and the open conversation on the right"
  hint="Replies lists what needs you and what you're waiting on.">

## Find the thread you're waiting on

Open **Replies** in the sidebar. Threads where you sent the last message and are
waiting on the other person are marked **Awaiting Reply**. Open the one you want to
follow up on. See **[Reply tracking](./overview.md)**.

</Step>
<Step hint="Remind Me emails you. Nudge Them emails the other person.">

## Start a reminder from the Nudge button

On the email, click the arrow next to the **Nudge** button and pick from the menu.
You get two kinds:

| Choose | What happens |
|--------|--------------|
| **Remind Me** | MailPrism emails *you* a reminder about the thread |
| **Nudge Them** | MailPrism sends a short follow-up *to them*, from your Gmail account, in the same thread |

In **Replies**, a click on the main **Nudge** button itself starts **Nudge Them**
on an email you sent, and **Remind Me** on one you received. Use the arrow menu whenever you want to be sure which
one you get. Unless you've set a
[default flow template](./nudges-and-reminders.md#saved-flow-templates) for reminders,
**Remind Me** from the menu uses MailPrism's built-in timing: a
reminder 2 days after you start it, then 4 days after that, then 7 days after that,
three in all. To pick your own timing, choose **Configure Reminder...** instead.

</Step>
<Step hint="The Schedule line shows the day each reminder goes.">

## Set when it reminds you

**Configure Reminder...** opens **Quick Reminder Setup**. Set **First reminder in**
(say, 3 days), **Then every**, and **Maximum**, the most reminders it will send.
Click **Start Reminder**.

The first reminder comes when **First reminder in** says. After that, each reminder
comes one **Then every** after the one before it. With 3 days and every 2 days, a
maximum of 3, that's days 3, 5 and 7 after you start. The popup's **Schedule** line
shows those days: **Day 3 → Day 5 → Day 7**.

**Configure Nudge...** opens **Quick Nudge Setup** for **Nudge Them**. It has the
same timing fields, and **Tone** picks which follow-up message goes to the other
person. Click **Start Nudge**. See
**[Nudges and reminders](./nudges-and-reminders.md#flow-configuration)**.

</Step>
</Steps>

<DoneWhen>

The email gets an `@Nudge` label in Gmail. On the day you set, a reminder about the
thread arrives in your own inbox. Once they reply, the reminders stop. To see every
running reminder and nudge, open **Settings → Nudge Flows**.

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **It stops on a reply.** A reminder or nudge ends as soon as someone other than
  you writes on the thread, when you resolve the conversation, when its last one has gone
  out, or when you cancel it.
- **A new email can pause a nudge.** If the person writes to you from the same
  address in a new email instead, **Nudge Them** follow-ups pause until you press **Resume** or **Cancel**. A
  **Remind Me** goes on.
- **Your own emails don't end a reminder.** If you answer the thread yourself, a
  **Remind Me** keeps going, and **Nudge Them** follow-ups pause. Cancel the
  reminder from the **Nudge** button, or take the `@Nudge` label off in Gmail. If the
  conversation is finished, **Resolve** ends the reminder too.
- **Nudge Them writes as you.** It sends to the first address in the email's **To**
  line, from your Gmail account, using your default **Nudge Them** template, or
  MailPrism's built-in follow-up messages if you haven't set one. **Configure Nudge...**
  always sends the built-in ones. A template can hold
  **[your own message](./nudges-and-reminders.md#send-your-own-message)**. If
  you'd rather write the follow-up yourself, start with **Remind Me**.

## Which way to use

| | Gmail nudges | Gmail Snooze | MailPrism reminder |
|---|---|---|---|
| You pick the email | No, Gmail picks | Yes | Yes |
| You pick when | No | Yes | Yes, and how often |
| Stops if they reply | Not stated by Google | Not stated by Google | Yes |
| How it reaches you | A suggestion at the top of your inbox | The email back at the top of your inbox | A reminder email to you |
| Can follow up with them for you | No | No | Yes, with **Nudge Them** |

## Related guides

- [How to find emails you haven't replied to in Gmail](./find-unanswered-emails-gmail.md): the other side, the emails still waiting on you.
- [How to send a nudge email in Gmail](./send-nudge-email-gmail.md): what to write in a follow-up, and how to send it.
- [How to auto-reply to specific emails in Gmail](../rules/auto-reply-specific-emails-gmail.md): an automatic answer to the senders you choose.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): an alert for the senders you care about, and no others.
- [How to automatically delete old emails in Gmail](../rules/auto-delete-old-emails-gmail.md): clear out mail you never keep, once it's old.

## See also

- [Nudges and reminders](./nudges-and-reminders.md): every setting, and when a
  nudge stops.
- [Reply tracking](./overview.md): Needs Action, Awaiting Reply and the Replies view.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-gmail-follow-up-reminders&utm_medium=guide)**
