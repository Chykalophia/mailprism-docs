---
title: "How to Block Emails on Gmail"
sidebar_label: Block emails
description: "Block a sender in Gmail in three clicks, and see what Gmail's Block can't do: a whole domain, a list of senders, cold pitches from strangers. Gmail's way step by step, plus a MailPrism rule that keeps a log."
glance:
  time: 10 minutes
  plan: "Gmail's way: any account. MailPrism rule: within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Block Emails on Gmail

Someone keeps writing and you don't want to hear from them again. Gmail has a
**Block** button for exactly that. Google's help says that after you block a
sender, all their future emails go to **Spam**. It takes three clicks, on a
computer or in the app.

Block works one address at a time, though. It doesn't cover a whole company's
domain, a sender who writes from a new address every week, or the stream of cold
sales pitches from people you've never met. For those, a Gmail filter or a
MailPrism rule does the job. This page shows all three.

<Intro>
<InShort>

**In Gmail:** open an email from the sender, click **More** (the three dots next
to **Reply**), then **Block "sender"**. Their future emails go to Spam.

**To block a whole domain:** in Gmail, click **Show search options**, type
`@example.com` in **From**, click **Create filter**, and tick **Delete it**.

**In MailPrism:** go to **Rules → Create rule → Rule builder**, add a **From
(Email)** condition for the sender or domain, and add **Move to Spam** (or **Move
to Trash**). Preview it on your recent mail, then click **Create Rule**.

</InShort>
<BeforeYouStart>

- One email from the sender, so you can copy their exact address.
- Gmail on a computer for the filter. Google's steps for filters are written for
  Gmail on the web. Blocking one sender also works in the Gmail app.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## First: block, unsubscribe or report spam?

They sound alike but do different things. Pick the one that fits.

| The email is | Use | What happens |
|--------------|-----|--------------|
| A newsletter or shop you signed up for | **Unsubscribe** | The sender is asked to stop. See **[How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md)** |
| A person or company you don't want to hear from | **Block** | Their future emails go to Spam |
| Junk, a scam or phishing | **Report spam** | The email goes to Spam, and Google uses it to catch similar mail |

Google's help notes that blocking a sender doesn't unsubscribe you from their
mailing list: their emails just go straight to Spam. For mail you signed up
for, unsubscribing is the cleaner fix.

## Way 1: Gmail's Block button

<Steps id="gmail-block">
<Step hint="Block is in the email's More menu, not the inbox list.">

## Block the sender

1. In Gmail, open an email from the sender.
2. At the top right, next to **Reply**, click **More** (the three dots).
3. Click **Block "sender"**, where *sender* is their name.

In the Gmail app on Android, iPhone or iPad, it's the same: open the email, tap
**More** next to **Reply**, then **Block**.

</Step>
<Step hint="Spam empties itself after 30 days.">

## Know where their mail goes

From now on, every email from that address lands in **Spam**, not your inbox.
Gmail deletes mail in Spam for good after 30 days. Google's help talks only about
future emails, so to clear the ones they already sent, search for `from:` and
their address with no space between (like `from:news@example.com`), and look
down the results first: with conversation view on
(Gmail's default), deleting removes whole conversations, your own replies
included. If none are worth keeping, tick the select box, click the link above
the list to select every match when the results run past one page, then delete.
To keep some, go page by page instead: tick the select box, untick the ones to
keep, delete, and repeat. Or open a conversation and delete only their
messages.

</Step>
<Step hint="Changed your mind? Unblock from the same menu.">

## Unblock someone

- **From an email:** open it, click **More**, then **Unblock "sender"**.
- **From the list:** click **Settings** (the gear), then **See all settings**,
  then the **Filters and Blocked Addresses** tab. Tick the senders and click
  **Unblock selected addresses**.

Their future emails go to your inbox again.

</Step>
</Steps>

## Way 2: A Gmail filter for a whole domain

Google's block help covers one sender at a time. To keep out everyone at a
company, or a sender who keeps changing addresses at the same domain, use a
filter instead.

<Steps id="gmail-filter">
<Step hint="Check the search first, then turn it into a filter.">

## Search for the domain

1. Click **Show search options** at the right of Gmail's search box.
2. In **From**, type the part after the @, with the @: `@example.com`.
3. Click **Search** and check that only mail from that domain shows up.

</Step>
<Step hint="Delete it sends their mail to Trash, which empties after 30 days.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Delete it**. (Prefer to keep it out of sight but not deleted? Tick
   **Skip the Inbox (Archive it)** instead.)
3. To clear the emails you already have from them too, tick **Also apply filter
   to matching conversations**.
4. Click **Create filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Block is one address.** A sender at `news@example.com` who switches to
  `hello@example.com` gets through. The domain filter catches both.
- **Both live in one place.** Blocked addresses and filters sit together under
  **Settings → See all settings → Filters and Blocked Addresses**, where you can
  edit or remove them.
- **No record of deletes.** Gmail doesn't list which emails a filter deleted.
  Blocked emails do sit in Spam, until Gmail empties it after 30 days. If
  something you wanted goes missing, see
  **[Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md)**
- **A list of senders, one filter.** Type several addresses in **From** with
  `OR` between them. See
  **[One Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md)**.
- **Several domains to block?** The free
  **[Gmail filter builder](../recipes/gmail-filter-builder.mdx)** on this site
  makes one filter per domain: type `@example.com` in **From** and tick
  **Delete it**. It saves them all in one file that Gmail imports. Check each
  with **Try it in Gmail** first.

## Way 3: A MailPrism rule

A rule can block by more than an address: a whole domain, a list of senders in
one rule, words in the subject, or what MailPrism's AI reads in the email, such
as a cold sales pitch from someone you've never written to. Every email it moves
is listed in the **Rule Logs**, with the rule that moved it.

<Steps id="mailprism">
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Pick who to block

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule, like
*Blocked senders*. Then add a condition:

| You want to block | Condition |
|-------------------|-----------|
| One address | **From (Email)** · *equals* · `pitch@example.com` |
| Everyone at a domain | **From (Email)** · *matches regex* · `@example\.com$` |
| Several senders | One **From (Email)** · *equals* condition each, with **Match** set to **ANY** |
| Cold pitches from strangers | **Sender History** · *equals* · **First-time sender** **and** **AI Category** · *equals* · **Cold Email** |

In the domain pattern, the `\.` means a real dot and `$` means "ends here", so
`@example.com.evil.net` doesn't slip through.

**AI Category** needs a plan that includes AI, with AI processing allowed in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. Without AI,
**Cold Email** doesn't match: the only categories MailPrism sets then come from
Gmail's own **Social**, **Forums** and **Promotions** tabs. The other
conditions don't use AI. Every field is in the
**[Conditions reference](./conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Move to Spam is closest to Gmail's Block.">

## Choose where their mail goes

Under **Actions**, add one of these:

| Action | Where the email goes | Can you take it back? |
|--------|----------------------|-----------------------|
| **Move to Spam** | Gmail's Spam, like Gmail's Block. Only that email moves | In Gmail: open Spam and click **Not spam**. MailPrism can't undo it |
| **Move to Trash** | Gmail's Trash. Only that email moves | From Gmail's Trash, for 30 days. No **Undo** in the Rule Logs |
| **Archive** | Out of the inbox, kept in **All Mail** | **Undo** in the Rule Logs, for 48 hours by default |

Pick **Move to Spam** for real junk.
For a person you'd just rather not see, **Archive** is the gentle choice: nothing
is deleted, and you can always find their mail with a search. Every action is
in the **[Actions reference](./actions.md)**.

</Step>
<Step
  hint="A preview never runs the actions, so nothing moves.">

## Preview, then save

Before you save, go to the **Preview Rule** card below the actions and choose
**Preview on Last 50 Emails**. With an AI condition, like the cold-pitch rule,
the button says **Preview on Last 3 Emails**, because AI reads each email. You
see which of your recent emails the rule would have caught. A preview never runs
the actions, so nothing moves. See **[Testing rules](./testing.md)**.

Catching someone you want to hear from? Tighten the condition and preview again.
When it only picks the mail you want gone, click **Create Rule**. A new rule
starts switched on. The same card is on the rule's **Edit** page, for later
changes.

</Step>
</Steps>

<DoneWhen>

The next email from a sender the rule picks leaves your inbox moments after it
arrives (or when quiet hours end): it goes to Spam, Trash or All Mail, depending
on the action. In MailPrism,
**Analytics → Rule Logs** lists each one, with the rule that moved it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **New mail only.** A rule acts on emails as they arrive. To clear what's
  already there, search Gmail for the sender (`from:@example.com`) and look
  down the results first: deleting removes whole conversations, your replies
  included. If none are worth keeping, tick the select box. If the results run
  past one page, also click the link above the list to select every match. Then
  delete. To keep some, go page by
  page: tick the select box, untick the ones to keep, delete, and repeat.
- **One rule, many senders.** Add a sender to the same rule whenever a new one
  turns up, instead of blocking each in Gmail.
- **Watch it first.** Not sure about a pattern? Start with **Archive**, which you
  can undo from the **[Rule Logs](../analytics/rule-logs-and-undo.md)** for 48
  hours by default, and switch to **Move to Spam** once it only catches what you
  meant.

## Which way to use

| | Gmail Block | Gmail filter | MailPrism rule |
|---|---|---|---|
| Blocks | One address | An address, a list, or a domain | An address, a list, a domain, or what the email is |
| Mail already in your inbox | Stays | Can clear it too | New mail only |
| Where blocked mail goes | Spam | Trash or All Mail | Spam, Trash or All Mail |
| Shows what it blocked | No | No | Rule Logs, with the rule |
| Works in the Gmail app | Yes | Set it up on a computer | Set it up in MailPrism |

For one pest, Gmail's **Block** is quickest. For a domain or a list, a filter or a
rule saves you blocking them one by one. For mail you can't pin to an address,
like cold pitches from new senders each day, use a MailPrism rule.

## Related guides

- [How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md): stop newsletters and promos at the source, one or many at a time.
- [How to make one Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [How to automatically delete old emails in Gmail](./auto-delete-old-emails-gmail.md): clear out mail once it reaches an age you pick.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): find a missing email and stop it happening again.
- [How to stop spam emails in Gmail](../recipes/stop-spam-emails-gmail.md): report, block or unsubscribe, and catch the spam Gmail lets through.

## See also

- [Conditions reference](./conditions.md): every field a rule can check.
- [Rule logs and undo](../analytics/rule-logs-and-undo.md): what each rule did,
  and what you can put back.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-block-emails-gmail&utm_medium=guide)**
