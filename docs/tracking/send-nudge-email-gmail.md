---
title: "How to Send a Nudge Email in Gmail"
sidebar_label: Send a nudge email
description: "What to write in a nudge email, and how to send one in Gmail: reply in the same thread by hand, schedule it, or let MailPrism send short follow-ups for you until they reply."
glance:
  time: 5 minutes
  plan: Every plan
  where: [Replies, Awaiting Reply, Nudge]
  app: /mail/replies
  appLabel: Open Replies
---

# How to Send a Nudge Email in Gmail

You sent a proposal on Tuesday. It's Friday, and nothing. You don't want to
pester them, and you don't want the work to slip away either.

A **nudge email** is a short follow-up, sent in the same thread, that brings
your email back to the top of their inbox. This page shows what to write, how to
send one by hand in Gmail, and how MailPrism can send them for you, on a
schedule, and stop as soon as they answer.

<Intro>
<InShort>

**What to write:** one or two lines, in the same thread, that make answering
easy. For example: *"I wanted to follow up on my previous email. Please let me
know if you have any questions or need additional information."*

**In Gmail:** open the email you sent, reply in the thread, write the nudge, and
click **Send**, or use the arrow next to **Send** to **Schedule send** it for
later.

**In MailPrism:** open **Replies**, open the email you're waiting on, click the
arrow next to **Nudge**, and choose **Nudge Them**. MailPrism sends short
follow-ups in the thread from your Gmail account, and stops once they reply.

</InShort>
<BeforeYouStart>

- Gmail on a computer for scheduling and templates.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**. Nudges work
  on every plan, Free included: the follow-ups are MailPrism's built-in
  messages, or your own if you write them in a flow template, not AI-written.

</BeforeYouStart>
</Intro>

## What to write in a nudge email

A nudge works when it's easy to answer. A few things help:

- **Reply in the same thread.** They see your first email right under the
  nudge, so you don't have to repeat it.
- **Keep it to one or two lines.** The first email has the details.
- **Make the next step small.** A yes or no question, or a choice of two days,
  is easier to answer than "any thoughts?".
- **Space them out, and stop after two or three.** If three short follow-ups get
  no answer, a phone call or a new email on a new subject may do better.

Here are the three follow-ups MailPrism sends in its **Professional** tone, the
first, second and third time. They work as well typed by hand:

1. *I wanted to follow up on my previous email. Please let me know if you have
   any questions or need additional information.*
2. *Just checking in again on this. I'd appreciate your response when you have a
   moment.*
3. *I'm reaching out one more time regarding this matter. Please let me know how
   you'd like to proceed.*

For a warmer note, the **Friendly** tone's first one is: *Hey! Just bumping this
up in your inbox. Let me know when you get a chance!*

## Way 1: Send a nudge by hand in Gmail

<Steps id="gmail">
<Step hint="Gmail can also suggest which sent emails to follow up on.">

## Find the email you sent

Click **Sent** on the left in Gmail and open the email that got no answer.

To have Gmail point some of these out for you, go to **Settings → See all
settings → General**, and next to **Nudges** tick **Suggest emails to follow up
on**, then click **Save Changes**. Gmail may then show some of your sent emails
at the top of your inbox. Google doesn't say which ones, or after how long. See
**[How to get follow-up reminders in Gmail](./gmail-follow-up-reminders.md)**.

</Step>
<Step hint="A reply keeps the nudge in the same thread.">

## Reply in the thread, and send or schedule it

1. Under the email, click **Reply**, or **Reply all** if others were on it.
   Check that the **To** line shows the person you're waiting on.
2. Write your nudge.
3. Click **Send**. Or, to send it at a better time, click the arrow next to
   **Send**, choose **Schedule send**, and pick a time.

Scheduled emails wait under **Scheduled** on the left. To stop one, open it there
and click **Cancel send**: it turns back into a draft. Google's help doesn't say
a scheduled email waits if they reply first, so check **Scheduled** when they
answer. Google's help:
[Schedule emails to send](https://support.google.com/mail/answer/9214606).

</Step>
<Step hint="Optional: save your nudge once, reuse it every time.">

## Save your nudge as a template

If you send the same nudge often, save it once as a Gmail template:

1. Go to **Settings → See all settings → Advanced**. Next to **Templates**,
   choose **Enable**, then click **Save Changes**.
2. Click **Compose** and write the nudge.
3. Click **More options** (the three dots at the bottom), then **Templates →
   Save draft as template → Save as new template**, and give it a name.

To use it, open **More options → Templates** in your email and pick it under
**Insert template**. Google's help:
[Create a template in Gmail](https://support.google.com/mail/answer/14864208).

</Step>
</Steps>

**Good to know about Gmail's way:**

- **You do the remembering.** Gmail doesn't send a second nudge for you, or
  stop one because they replied. Each follow-up is one you write and send.
- **Scheduling is one email at a time.** You can schedule up to 100 emails, but
  each is a separate send.

## Way 2: Let MailPrism send the nudges

MailPrism keeps a list of the emails you sent that are still waiting on an
answer. On any of them, **Nudge Them** sends short follow-ups in the same thread,
from your Gmail account, on a schedule. As soon as they reply, the nudges stop.

<Steps id="mailprism">
<Step
  app="/mail/replies"
  shot="/img/screens/tracking/replies.webp"
  shotDark="/img/screens/tracking/replies-dark.webp"
  shotAlt="The Replies page, with the state filter at the top of the list"
  spot={{x: 17.4, y: 6.2, w: 27.6, h: 4.6}}
  hint="Awaiting Reply lists the emails you sent that got no answer yet.">

## Open the email you're waiting on

Click **Open Replies** at the top of this page. In the filter at the top of the
list, choose **Awaiting Reply**: these are the conversations where you wrote
last. Click the one you want to follow up on. See
**[Response tracking](./overview.md)**.

</Step>
<Step
  shot="/img/screens/tracking/replies.webp"
  shotDark="/img/screens/tracking/replies-dark.webp"
  shotAlt="The action bar above the open email, with the Nudge button"
  spot={{x: 47, y: 20.2, w: 52.4, h: 4.8}}
  hint="Nudge Them emails them. Remind Me emails you.">

## Choose Nudge Them

Click the arrow next to the **Nudge** button and choose **Nudge Them**. Unless
you've set a [default flow template](./nudges-and-reminders.md#saved-flow-templates)
for nudges, MailPrism uses its built-in timing: the first follow-up 2 days after you start,
the second 4 days after that, the third 7 days after that (days 2, 6 and 13), in
the **Professional** tone.

**Remind Me**, in the same menu, emails *you* a reminder instead, and sends
nothing to them. Use it when you'd rather write the nudge yourself.

</Step>
<Step hint="Pick when the first goes, the gap after it, and how many.">

## Or set your own timing and tone

Choose **Configure Nudge...** instead to open **Quick Nudge Setup**:

| Field | What it sets |
|-------|--------------|
| **First nudge in** | How long after you start the first follow-up goes, in minutes, hours, days or weeks |
| **Then every** | The gap between each later follow-up |
| **Maximum** | The most follow-ups it sends, 1 to 5 |
| **Tone** | **Professional**, **Friendly**, **Casual**, **Formal** or **Urgent**: which built-in messages go out |

The **Schedule** line shows when each one really goes. With 3 days, then every 4
days, and a maximum of 3, it reads **Day 3 → Day 7 → Day 11**. Click **Start
Nudge**.

</Step>
</Steps>

<DoneWhen>

The email gets an `@Nudge` label in Gmail, and its **Nudge** button reads
**Following up**. The first follow-up goes out in the thread on the day the schedule
shows, and the nudges stop when they reply. To see every running nudge, open
**Settings → Nudge Flows**.

</DoneWhen>

<JoinWaitlist />

**Good to know about MailPrism's way:**

- **It goes to one person.** A nudge goes to the first address in the original
  email's **To** line, as a plain-text reply in the same thread, from your Gmail
  account. Anyone else on **To** or **Cc** isn't copied.
- **It's short and unsigned.** Unless you've written your own, each follow-up is
  one of the built-in messages for its tone. After the third, it repeats the
  first. No signature is added, unless your own message has `{{mySignature}}` in it.
- **It stops on any reply.** Any new email from someone else in the thread ends
  the nudges, an out-of-office auto-reply included. If you write in the
  thread again yourself, the follow-ups pause until you press **Resume** or **Cancel**.
  You can also pause or cancel it from the **Nudge** button.
- **Some emails never get one.** MailPrism won't nudge a no-reply or automated
  address, and sends at most 3 automatic replies and follow-ups to any one
  address in 24 hours.
- **You can use your own words.** Write them in a flow template and set it as
  your default, and the **Nudge** button sends them. See
  **[Send your own message](./nudges-and-reminders.md#send-your-own-message)**.
- **Not AI-written.** Scheduled follow-ups are built-in messages, or your own if
  you wrote them in a flow template. **Settings → Nudge Flows** lists AI-written follow-ups as not
  available yet. Only **AI Instant Nudge**, which a few older accounts still have,
  writes with AI, and only while **AI Data Processing** is on.
- **All off at once.** **Enable nudge flows** under **Settings → Nudge Flows**
  turns nudges on or off for your whole account.

For every setting, see **[Nudges and reminders](./nudges-and-reminders.md)**.

## Which way to use

| | Gmail, by hand | MailPrism's Nudge Them |
|---|---|---|
| Who writes it | You, each time | MailPrism's built-in messages, or your own if you write them in a flow template |
| When it goes | When you send it, or a time you schedule | On the schedule you set, up to 5 follow-ups in **Quick Nudge Setup** |
| If they reply | A scheduled nudge isn't held back, as far as Google's help says | The nudges stop by themselves |
| Who gets it | Whoever you address | The first person on the **To** line |
| Plan | Any Gmail account | Every MailPrism plan |

If you follow up on a few emails a month and like to write each one, Gmail's
**Reply** and **Schedule send** are enough. If quotes, invoices and proposals
wait on answers every week, let MailPrism send the nudges and stop them for you,
so none depends on you remembering.

## Related guides

- [How to get follow-up reminders in Gmail](./gmail-follow-up-reminders.md): get reminded yourself, without emailing them.
- [How to find emails you haven't replied to in Gmail](./find-unanswered-emails-gmail.md): the other side, the emails waiting on you.
- [How to auto-reply to specific emails in Gmail](../rules/auto-reply-specific-emails-gmail.md): an automatic answer to the senders you choose.

## See also

- [Nudges and reminders](./nudges-and-reminders.md): flow templates, settings, and when a nudge stops.
- [Response tracking](./overview.md): Needs Action, Awaiting Reply and the Replies page.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).

**[Request an invite](https://mailprism.ai/?utm_source=docs-send-nudge-email-gmail&utm_medium=guide#signup)**
