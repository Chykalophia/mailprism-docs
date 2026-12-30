---
sidebar_position: 7
title: Auto-Responders
description: Reply automatically while you're away or outside business hours — with built-in safety so you never spam newsletters, no-reply addresses, or the same sender twice.
---

# Auto-Responders

Auto-responders send a reply for you when you can't. MailPrism gives you **two
independent responders** — one for vacations, one for after hours — and you can run
either, both, or neither. Find them under **Settings → Auto-responder**.

| Responder | Triggers on | Schedule style |
|-----------|-------------|----------------|
| **Vacation** | You being away between two dates | A date range |
| **After-hours** | Mail arriving outside your working hours | Set hours on set days |

:::note Vacation takes priority
If both responders would fire on the same email, the **Vacation** responder wins — so
you won't send a "we're closed for the evening" reply while you're actually on holiday.
:::

## Vacation responder

Turn this on when you're away. It replies to incoming mail between your start and end
dates, then goes quiet again.

<Screenshot
  src="/img/screens/tracking/auto-responder.webp"
  alt="Settings → Auto-Responder with the vacation responder on, start and end dates, subject line and response message"
/>

| Setting | What it controls |
|---------|------------------|
| **Start date / End date** | The window when the responder is active |
| **Timezone** | The time zone your start and end dates follow |
| **Subject line** | The reply subject (use `{original_subject}` to echo theirs) |
| **Response message** | The body of the reply (use `{sender_name}` for the sender's name) |
| **Workflow** | **Send immediately**, or **Create draft for review** |
| **Response delay** | A short wait before replying — 30 sec to 5 min (1 min recommended) |
| **Who receives responses** | **Everyone**, **My contacts only**, or **Whitelist only** |

- **My contacts only** — people you've emailed before, or senders you've marked as
  trusted.
- **Whitelist only** — only the email addresses you list get a reply; everyone else is
  skipped.

:::tip Why the response delay?
The short delay lets Gmail finish classifying the email first — so the responder can
correctly skip a newsletter or promo that hasn't been sorted yet. Leave it at the
recommended setting unless you have a reason to change it.
:::

## After-hours responder

This one replies to mail that lands **outside** your working hours, on any day.

| Setting | What it controls |
|---------|------------------|
| **Business hours** | A start time and end time (e.g. `09:00`–`17:00`) |
| **Work days** | The days those hours apply (e.g. Mon–Fri) |
| **Timezone** | So your hours track your local clock |
| **Subject line** | The reply subject (`{original_subject}` echoes theirs) |
| **Response message** | The body (use `{business_hours}` to show your schedule) |
| **Workflow** | **Send immediately**, or **Create draft for review** |
| **Response delay** | A short wait before replying — 15 sec to 2 min (30 sec recommended) |
| **Who receives responses** | **Everyone**, **My contacts only**, or **Whitelist only** |

Replies go out only for mail that arrives **outside** the hours and days you mark as
working time.

## Draft vs. send

If the dashboard says **MailPrism is only watching**, press **Start sorting** there first. New
customers start by watching, and until then no reply is sent and no draft is made. The same
goes while **Dry run mode** is on.

Both responders share the **Workflow** choice:

- **Send immediately** — the reply goes out on its own, on every plan, until you've used up
  your plan's emails for the month (500 on Free).
- **Create draft for review** — MailPrism writes the reply and leaves it as a draft, so
  you can check it before anything is sent.

:::tip Try draft mode first
If you're nervous about automatic replies, set the workflow to **draft** for a day. Nothing
is sent, and you can read each reply in Gmail first.
:::

## Which emails get a reply

A responder only answers **new mail that lands in your inbox** — not mail you sent,
not old mail, and not emails you re-run rules on. Specifically:

- The email arrived in the last **24 hours** (turning a responder on doesn't reply to
  your backlog).
- It arrived in the workspace owner's main Gmail account. If that account isn't in this
  workspace, it's the one the responder was saved with.
- Automation is on. During **Quiet Hours**, new mail waits until they end, and so do
  replies to it.
- **Dry run mode** is off. In a team, the workspace owner's setting counts. It's on while
  **MailPrism is only watching**. While it's on, no automatic reply is sent or drafted. A reply that comes
  due during that time is cancelled, and isn't sent later.

To be **sent** on its own, a reply also needs one of your addresses in the email's **To**
line. An email that only copied you gets none.

Right before replying, MailPrism re-checks that the responder is still on, so turning it off
during the response delay cancels the reply. A reply also isn't sent once your dates or
after-hours times are over, or while your message still has a blank from the sample
text, such as `[END_DATE]`, to fill in. MailPrism doesn't spot brackets you add yourself,
so fill those in first.

While you're on **Settings → Auto-Responder**, **Recent replies** shows what became of your
replies in the last 7 days, and why one wasn't sent.

## Built-in safety

Auto-responders are deliberately cautious so they never turn into a spam machine or an
auto-reply loop. These protections are always on:

- **No-reply addresses are skipped** — MailPrism won't reply to `no-reply@…` senders.
- **Mailing lists are skipped** — anything carrying an unsubscribe header is left alone.
- **Automated and system mail is skipped** — newsletters, promotions, notifications and
  spam don't get a reply, so you avoid loops.
- **Calendar invites are skipped** — and so are notices that someone shared a file.
- **The AI looks too, on a plan with AI, yours or your team's** — with AI Data Processing
  on, the AI reads the email before a reply is sent. If it says the email shouldn't get one, for example a
  receipt or a promotion, none goes out.
- **Auto-replies are skipped** — mail that is itself an auto-reply (or a bounce) never
  gets one back, so two responders can't loop.
- **Rate limits** — at most **one** auto-reply per sender in 24 hours, and at most 50 a day
  in all.

:::warning These exclusions can't be turned off
The safety filters and rate limits protect your reputation as a sender. They apply to
every auto-reply, whatever your **Who receives responses** setting — including
addresses on your whitelist. If one of these checks can't be made, MailPrism
doesn't send. The AI's look is an extra: if it can't be made, the other checks decide.
:::

## Related

- **[Scheduling & recurrence](../rules/scheduling-recurrence.md)** — the date-range and
  time-based schedules that power these responders behind the scenes.
- **[Response tracking overview](./overview.md)** — what MailPrism does with replies
  once you're back.
