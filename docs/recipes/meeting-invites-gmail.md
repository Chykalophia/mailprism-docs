---
title: "How to Label Meeting Invites in Gmail"
sidebar_label: Meeting invites
description: "One Gmail filter that labels and stars new meeting invitations, and leaves out the accepted and declined replies, so a client's call request never waits unanswered. Open it ready-made in the free filter builder, or make it by hand."
keywords: [gmail filter meeting invites, label calendar invitations gmail, gmail filter invite.ics, google calendar invitation emails gmail, find meeting invites in gmail]
glance:
  time: 5 minutes
  plan: "Free, for any Gmail account. No sign-up"
  where: [Gmail, Show search options, Create filter]
---

# How to Label Meeting Invites in Gmail

A client asks for a call, an investor moves your meeting, a partner sends a
kick-off for next week. Each one arrives as an email that wants an answer, Yes,
No or Maybe, and each one looks like the rest of your inbox until the meeting is
tomorrow and you still haven't replied.

A Google Calendar invitation comes with a small calendar file called
`invite.ics`, and its subject starts with *Invitation:* or *Updated invitation:*.
This filter finds that file, gives each invitation a star and a **Meeting
invites** label, and leaves out the *Accepted*, *Declined* and *Tentatively
accepted* replies that carry the same file.

<Intro>
<InShort>

Click **Open this filter in the free builder** below, download the file and
import it in Gmail. Or in Gmail, click **Show search options**, put
`filename:invite.ics -subject:(Accepted OR Declined OR "Tentatively accepted")`
in **Has the words**, click **Create filter**, and tick **Star it** and **Apply
the label** with a label called *Meeting invites*.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters are made in Gmail on the web, then work
  everywhere, phone included.

</BeforeYouStart>
</Intro>

## The filter

<RecipeFilter id="meeting-invites-gmail" />

The invitations stay in your inbox, because each one waits on your answer. The
star marks them; the label keeps every invitation, answered or not, in one place.

**Good to know:**

- **Other calendar apps.** Gmail's `filename:` finds attachments by name or by
  file type. Invitations from other calendar apps may name their file
  differently. Click **Search** with `filename:ics` in place of
  `filename:invite.ics` to see whether yours are among them, and use that in the
  filter if they are.
- **Replies in other languages.** The filter leaves out replies by the English
  words *Accepted*, *Declined* and *Tentatively accepted* in the subject. A reply
  worded another way gets the label too.
- **Booking tools.** The emails Calendly sends when someone books you are a
  different job, with
  [their own filter](./calendly-booking-emails-gmail.md).

## Make it by hand in Gmail

<Steps id="gmail-filter">
<Step hint="Click Search first to see what the filter would catch.">

## Search for your invitations

1. In Gmail, click **Show search options** at the right of the search box.
2. In **Has the words**, type
   `filename:invite.ics -subject:(Accepted OR Declined OR "Tentatively accepted")`.
3. Click **Search** and check that invitations show up, and replies don't.

</Step>
<Step hint="Tick Also apply filter to label the invitations you already have.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Star it**.
3. Tick **Apply the label**, choose **New label**, and type `Meeting invites`.
4. Tick **Also apply filter to matching conversations** to label the
   invitations you already have.
5. Click **Create filter**.

</Step>
</Steps>

<DoneWhen>

The filter is listed in **Settings → See all settings → Filters and Blocked
Addresses**, and the next invitation lands in your inbox with a star and the
**Meeting invites** label.

</DoneWhen>

<JoinWaitlist />

## Where MailPrism fits

MailPrism can catch Google Calendar invitations with a rule on every plan, Free
included (**Match** *ALL*: **Subject** *contains* `invitation:` and **Has
Attachment** *is true*, then **Apply Label**, with a label you've made in Gmail,
and **Add Star**). It checks the subject rather than the file's name, so it is
close to the Gmail filter, not the same: try it on a few invites and replies
first. Its rule log shows each email
the rule labelled and, where the entry offers **Undo**, takes back the label and
star that rule added, within the undo window.
**[See how MailPrism works](https://mailprism.ai/?utm_source=docs-meeting-invites-gmail&utm_medium=guide&utm_content=recipe)**

## Related guides

- [Free Gmail filter builder](./gmail-filter-builder.mdx): make this filter and others, and download them as one file.
- [How to label Calendly booking emails in Gmail](./calendly-booking-emails-gmail.md): the meetings people book with you.
- [How to label emails with attachments in Gmail](./email-attachments-gmail.md): every email with a file, invitations left out.
- [Gmail filter starter pack](./gmail-filter-templates.md): ten ready-made filters, including one that files the replies to your invitations.
