---
title: "How to Find Emails You Haven't Replied To in Gmail"
sidebar_label: Find emails you haven't replied to
description: "Gmail can't search for emails you haven't answered. Turn on Gmail's reply nudges and star what you owe, step by step, or use MailPrism's Needs Action list, which empties itself as you reply."
glance:
  time: 5 minutes
  plan: "Gmail's way: any account. MailPrism's automatic list: Personal plan or higher, with AI on"
  where: [Replies, Needs Action]
  app: /mail/replies
  appLabel: Open Replies
---

<head>
  <link rel="canonical" href="https://mailprism.ai/guides/find-unanswered-emails-gmail" />
</head>

# How to Find Emails You Haven't Replied To in Gmail

A client asks a question on Monday. You read it on your phone between calls,
mean to answer later, and by Thursday it's three screens down. Nothing in Gmail
tells you it's still waiting on you.

Gmail has no search for "emails I haven't replied to". It does have **nudges**,
which bring some unanswered emails back to the top of your inbox, and **stars**,
which let you keep your own list. MailPrism adds a list it keeps for you: the
emails that ask something of you, gone from the list once you reply. This page
shows both.

For more ways in Gmail alone, with Snooze, Tasks and a **Needs reply** section at
the top of your inbox, see our main guide,
**[How to find unanswered emails in Gmail](https://mailprism.ai/guides/find-unanswered-emails-gmail?utm_source=docs-find-unanswered-emails-gmail&utm_medium=guide)**.

<Intro>
<InShort>

**In Gmail:** go to **Settings → See all settings → General**, and next to
**Nudges** tick **Suggest emails to reply to**. Star each email you owe an
answer, and find them all later with `is:starred`.

**In MailPrism:** open **Replies**. The **Needs Action** list holds the
conversations waiting on you. Reply, from MailPrism or from Gmail, and the
conversation leaves the list by itself, usually for **Awaiting Reply**.

</InShort>
<BeforeYouStart>

- Gmail on a computer for Gmail's settings. Google says nudges need
  conversation view turned on.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
- For MailPrism's automatic list: a paid plan (Personal or higher), with AI
  on. The Free plan has no AI, so new emails don't go on the list by themselves;
  there you add them yourself (see **Add one by hand**), and your replies still
  move them on. A Free member of a paid team uses the team's AI. See
  **[Plans](../account/plans.md)** for what Free does and what each paid plan adds.

</BeforeYouStart>
</Intro>

## Why Gmail search can't do it

Google's list of search operators has none for replied or unreplied. A search
like `in:inbox -from:me` doesn't work either: Gmail checks each email on its
own, so a conversation you already answered still shows up, because their email
in it isn't from you. Gmail leaves you two tools: nudges, and a list you keep
yourself.

## Way 1: Gmail's nudges, and stars

<Steps id="gmail">
<Step hint="Nudges are suggestions. Gmail picks which emails get one, and when.">

## Turn on reply nudges

1. In Gmail on your computer, click **Settings** (the gear) at the top right,
   then **See all settings**.
2. On the **General** tab, find **Nudges**.
3. Tick **Suggest emails to reply to**. (**Suggest emails to follow up on** is
   the other side: your own emails that got no answer.)
4. Click **Save Changes** at the bottom.

From then on, Gmail may show some emails you haven't answered at the top of
your inbox, as a reminder.

</Step>
<Step hint="A star is the quickest mark, on your computer or your phone.">

## Star what you owe

When you read an email you can't answer yet, click the star next to it. When
you've replied, click the star again to take it off.

To see your list, type `is:starred` in Gmail's search box, or click **Starred**
on the left. If you use stars for other things too, pick one star type just for
replies under **Settings → See all settings**, in the **Stars** section, and
search for that one; Google's search help lists a `has:` name for each star.
With more than one star in use, each click on the star moves to the next one,
so click until your replies star shows.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Nudges are Gmail's guess.** Google doesn't say how it picks the emails it
  nudges, or how long it waits, so don't count on every unanswered email getting
  one. And it's not a list you can open.
- **Stars are only as good as your habit.** Gmail doesn't star or unstar
  anything for you. An email you meant to star and didn't is lost again, and a
  star you forgot to take off stays on the list after you've replied.
- **Snooze** is another way: snooze an email to the day you'll deal with it, and
  Gmail brings it back to the top of your inbox then. See
  **[How to get follow-up reminders in Gmail](./gmail-follow-up-reminders.md)**.

## Way 2: MailPrism's Needs Action list

MailPrism follows each conversation and knows whose turn it is. With AI on, it
reads each new email and puts the ones that ask something of you in **Needs
Action**, if they're from people you've written to before. When you reply, from MailPrism, from Gmail or from your phone, the
conversation leaves your list, usually for **Awaiting Reply**.

<Steps id="mailprism">
<Step
  app="/mail/replies"
  shot="/img/screens/tracking/replies.webp"
  shotDark="/img/screens/tracking/replies-dark.webp"
  shotAlt="The Replies page, with the state filter set to Needs Action"
  spot={{x: 17.4, y: 6.2, w: 27.6, h: 4.6}}
  hint="Needs Action is the list it opens on.">

## Open Replies

Click **Open Replies** at the top of this page to go straight to the Replies
page. In some layouts, **Replies** in MailPrism's sidebar opens a shorter list
inside your inbox instead; the steps here use the full Replies page. The number
next to **Replies** in the sidebar is how many conversations need you.

The list opens on **Needs Action**. If it shows another state, because you
picked one last time, choose **Needs Action** in the filter at the top. The
conversations whose state changed most recently are at the top. Use **Search
tracked emails...** to find a sender or a subject.

</Step>
<Step
  shot="/img/screens/tracking/replies.webp"
  shotDark="/img/screens/tracking/replies-dark.webp"
  shotAlt="The Why this needs your action note under the open email"
  spot={{x: 47, y: 79.2, w: 52, h: 14.2}}
  hint="It says why the email is on the list.">

## Open a conversation

Click a row to open it on the right. Under the email, **Why this needs your
action** says why MailPrism put it on the list, when it recorded a reason.

</Step>
<Step
  shot="/img/screens/tracking/replies.webp"
  shotDark="/img/screens/tracking/replies-dark.webp"
  shotAlt="The action bar: Reply All, Forward, Tracked, Nudge, Archive and More"
  spot={{x: 47, y: 20.2, w: 52.4, h: 4.8}}
  hint="Replying anywhere usually takes it off the list.">

## Reply, or clear it

- **Reply** with **Reply All**, or the arrow next to it for **Reply**. Or answer
  in Gmail as you always do: MailPrism sees your reply there too. A reply that
  asks them something moves the conversation to **Awaiting Reply**. With AI on, a
  reply that settles it ("Thanks, all sorted") can close it instead. To make every
  reply mean **Awaiting Reply**, see **After you reply** under
  **Settings → Tracking Labels**.
- **Not something you owe?** Click the arrow next to **Tracked** and choose
  **Resolve**. Click the arrow, not **Tracked** itself: that stops tracking the
  conversation.

</Step>
<Step hint="For the Free plan, older emails, or a first email from someone new.">

## Add one by hand

To put any email on the list yourself, open it in MailPrism's **Inbox** and
click **Track** above it. It goes straight into **Needs Action**, and it leaves
the list when you reply, like the rest. This works on every plan.

</Step>
</Steps>

<DoneWhen>

You know where **Needs Action** is, why an email is on it, and how to add one with
**Track**. When you answer, the conversation usually leaves the list by itself.

</DoneWhen>

<JoinWaitlist />

**Good to know about MailPrism's way:**

- **The automatic list needs AI.** MailPrism's AI decides which new emails ask
  something of you, so the list fills itself only on a paid plan (Personal and
  up), with AI on under **Settings → Privacy → AI Data Processing**. It adds mail from
  people you've written to before. A first email from someone new, when AI finds that it only needs a reply, is listed
  under **Untracked** instead: press **Track & trust sender** to add it. On the Free plan, add
  emails with **Track** or a rule; once they're on the list, your replies still move them
  on. See **[AI, explained](../ai/overview.md)**.
- **Noise stays out.** By default, the AI leaves newsletters, promotions,
  notifications, cold pitches and spam off the list. To keep a sender off the list for good, see
  **[Exemptions](./exemptions.md)**.
- **New mail first.** MailPrism looks for answers you owe in mail that arrives after you
  connect your Gmail account, including a new message in an older conversation. The button in setup for
  your last 7 days labels and files recent mail, or lists what it would do. It doesn't look for
  answers you owe, unless one of your rules has **Track Response Needed**. If an
  email from before you connected still needs an answer, add it with **Track** and star it in
  Gmail as well, as in **Way 1**.
- **It can come back.** If your reply promises something by a date, the
  conversation can come back to **Needs Action** once that date passes. And when
  they write back, it usually lands in **Needs Action** again. See
  **[Tracking modes](./modes.md)** for the **After you reply** setting.
- **The other side.** **Awaiting Reply** lists the emails you sent that are
  waiting on them. For a reminder when they don't answer, see
  **[How to get follow-up reminders in Gmail](./gmail-follow-up-reminders.md)**.

## Which way to use

| | Gmail's nudges and stars | MailPrism's Needs Action |
|---|---|---|
| What you get | Some emails nudged to the top, plus the ones you starred | One list of the conversations waiting on you |
| Who decides | Gmail picks the nudges; you pick the stars | MailPrism's AI, plus any you add with **Track** |
| After you reply | Take the star off yourself | It leaves the list by itself, usually for **Awaiting Reply** |
| Plan | Any Gmail account | Automatic on Personal and higher, with AI on; **Track** on every plan |

If a few emails a week slip, nudges and a star habit may be enough. If your
inbox is your business, with clients, leads and invoices all waiting on an
answer, let MailPrism keep the list, so nothing depends on remembering to star
it.

The lowest plan that fills the list for you is **Personal**: $12 a month, or $9
a month billed yearly. On Free you keep the list with **Track**, unless you're
a member of a team on a paid plan, whose AI you share. To see what
Free does and what each paid plan adds, read
**[Plans: what Free does and what each paid plan adds](../account/plans.md)**.

## Related guides

- [How to get follow-up reminders in Gmail](./gmail-follow-up-reminders.md): get reminded when someone hasn't replied to you.
- [How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md): put the emails that matter at the top.
- [How to organize client emails in Gmail](../recipes/organize-client-emails-gmail.md): label and star every email from your clients.

## See also

- [Work through your replies](../inbox/replies.md): the Replies page, step by step, and Response Analytics.
- [Response tracking](./overview.md): the states a conversation moves through.
- [Exemptions](./exemptions.md): senders that are never tracked.
- [Plans](../account/plans.md): what Free does, and what each paid plan adds.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).
To compare Free with the paid plans first, see [Plans](../account/plans.md).

**[Request an invite](https://mailprism.ai/?utm_source=docs-find-unanswered-emails-gmail&utm_medium=guide#signup)**
