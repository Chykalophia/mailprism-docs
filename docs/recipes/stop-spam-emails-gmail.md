---
title: "How to Stop Spam Emails in Gmail"
sidebar_label: Stop spam emails
description: "Stop the spam that still reaches your Gmail inbox: report, block and unsubscribe the right way, then let MailPrism's Spam Protection catch fake follow-ups and senders you've already reported."
glance:
  time: 10 minutes
  plan: "Gmail's way: any account. Spam Protection: every plan"
  where: [Settings, Rule Defaults & Safety, Spam Protection]
  app: /settings/rule-defaults-safety
  appLabel: Open Rule Defaults & Safety
---

# How to Stop Spam Emails in Gmail

Gmail's spam filter catches most junk before you see it. What gets through is the
annoying part: a "Re: following up" from someone you've never heard of, a pitch
sent to a hidden list from an ordinary Gmail address, a sender you already
reported, back again. For a founder or freelancer whose address is on their
website, that can be several a day.

There's no single switch that stops all of it. This page shows what to do with
each kind of spam in Gmail itself, and then how MailPrism's **Spam Protection**
catches the kinds Gmail tends to let through.

<Intro>
<InShort>

**In Gmail:** select the email and click **Report spam**. For a sender who keeps
writing, open their email, click **More** (the three dots next to **Reply**) and
choose **Block**. For mail you once signed up for, unsubscribe instead.

**In MailPrism:** go to **Settings → Rule Defaults & Safety** and check the
**Spam Protection** card: **Catch spam automatically** and **Learn from my spam
clicks** are switched on when you connect Gmail. Choose what happens to caught
mail, and click **Save**. If the dashboard says **MailPrism is only watching**, press
**Start sorting** there.

</InShort>
<BeforeYouStart>

- A few spam emails still in your inbox or Spam, so you can see what kind you
  get most.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## First: what kind of spam is it?

The right button depends on the email. Picking the wrong one can make things
worse: an unsubscribe link in mail you never asked for can be part of the spam.

| The email | Do this | Why |
|-----------|---------|-----|
| Junk from a stranger, never asked for | **Report spam** | Moves it to Spam and helps Gmail spot more like it |
| The same person or company, again and again | **Block** | Google says all their future emails go to Spam |
| A newsletter or shop you once signed up for | **Unsubscribe** | Stops it at the source; Gmail's **Manage subscriptions** lists the ones it sees as active |
| Asks for a password, a payment or a login | Don't click anything | It may be phishing; see Google's [avoid and report phishing emails](https://support.google.com/mail/answer/8253) |

## Way 1: Gmail's own tools

<Steps id="gmail">
<Step hint="On a phone: open the email, tap More at the top right, then Report spam.">

## Report spam

1. In Gmail on your computer, tick the box next to one or more spam emails.
2. At the top, click **Report spam**.

On the Gmail app, open the email, tap **More** at the top right, and tap
**Report spam**.

Google's help says the email moves to Spam, emails from the same sender might go
to Spam in the future, and the more spam you report, the better Gmail gets at
spotting similar emails.

</Step>
<Step hint="Blocking doesn't unsubscribe you from a mailing list.">

## Block a sender who keeps writing

1. Open an email from them.
2. At the top right, next to **Reply**, click **More** (the three dots).
3. Click **Block "sender"**.

Their future emails go to Spam. To undo it, open one of their emails and choose
**Unblock**, or go to **Settings → See all settings → Filters and Blocked
Addresses**. Blocking works one address at a time. For a whole company or a list
of senders, see **[How to block emails on Gmail](../rules/block-emails-gmail.md)**.

</Step>
<Step hint="Manage subscriptions is still rolling out, so you may not have it yet.">

## Unsubscribe from mail you signed up for

For newsletters and shops you once gave your address to:

1. In Gmail on your computer, click **More** in the left menu, then **Manage
   subscriptions**. (In the app: tap **Menu**, then **Manage subscriptions**.)
2. Next to a sender, click **Unsubscribe**.

Google says it can take a few days for the sender to stop. More ways, and
MailPrism's, are in
**[How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md)**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **A filter can't send mail to Spam.** Gmail's filters can archive, label or
  **Delete it** (to Trash), but there's no "send to Spam" choice. For a domain
  or phrase that's always junk, a filter with **Delete it** is the closest. The
  free [Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-stop-spam-emails-gmail&utm_medium=guide)
  on our site writes one for a list of senders.
- **Spammers change addresses.** Report spam and Block teach Gmail about a
  sender. A sender who writes from a new address each week starts fresh.
- **Spam doesn't stay forever.** Gmail deletes mail in Spam after 30 days. To
  rescue a real email, open **Spam**, open it, and click **Not spam**.

## Way 2: MailPrism's Spam Protection

Spam Protection checks each new email before your rules and MailPrism's AI
run. It catches mail from senders you've reported, and
the pattern most of the leftover spam shares: a stranger, writing to nobody by
name, dressed up as a reply or carrying an unsubscribe link. It's switched on when you
connect Gmail, on every plan, and needs no AI. If you're new, it first only lists what it
would catch, until you press **Start sorting**.

<Steps id="mailprism">
<Step
  app="/settings/rule-defaults-safety"
  shot="/img/screens/rules/defaults-safety.webp"
  shotAlt="Settings, Rule Defaults and Safety, with the Spam Protection card"
  hint="It starts switched on. This is where you turn it off, too.">

## Check Spam Protection is on

Go to **Settings → Rule Defaults & Safety** and find the **Spam Protection**
card. Make sure **Catch spam automatically** is on. It catches:

| Shown in the list as | What it is | Needs AI |
|----------------------|------------|----------|
| **You reported this sender** | Mail from an address you marked as spam in Gmail | No |
| **Fake follow-up from a stranger** | Someone you've never written to, sent to "undisclosed recipients" with nobody in **To** or **Cc**, posing as a reply ("Re:") to a conversation you were never in | No |
| **Bulk mail sent to undisclosed recipients** | The same hidden-list sending from a stranger, carrying an unsubscribe link or bulk-mail markers | No |
| **Repeat cold outreach** | A sender whose emails MailPrism's AI has flagged as cold outreach twice, while that switch is on (below) | Yes |

Mail from a real mailing list, like a Google Group you joined, isn't treated as
a fake follow-up or a hidden-list blast, even when it's addressed the same way.

</Step>
<Step hint="Start gentle while you see what it catches.">

## Choose what happens to caught mail

Under **What to do with caught email**, pick one:

| Choice | Where the email goes | Getting it back |
|--------|----------------------|-----------------|
| **Move to Spam (Gmail deletes it after 30 days)** | Gmail's **Spam** | In Gmail, open it in **Spam** and click **Not spam** |
| **Archive (keep it, out of the inbox)** | Out of the inbox, in **All Mail**. If you're new to MailPrism, you start with this. | In Gmail, open it under its label and click **Move to Inbox** |
| **Label only (keep it in the inbox)** | Stays in your inbox, labelled | Nothing to undo |

If you connected Gmail to MailPrism before 30 December 2026 and haven't changed this,
caught mail goes to Gmail's **Spam**.

Every caught email also gets the label under **Label for caught email**,
*MailPrism/Spam* unless you change it, so you can find them all in Gmail, even in
Spam. Click **Save** at the top of the card.

Not sure yet? Choose **Archive** or **Label only** for a week, click **Save**, and look under the label
in Gmail. Once it only ever holds junk, you can switch to **Move to Spam**.

</Step>
<Step hint="Report spam in Gmail on any device, and MailPrism learns the sender.">

## Let it learn from your Report spam clicks

**Learn from my spam clicks** is on by default. Each time you click **Report
spam** in Gmail, on your computer or your phone, MailPrism remembers that
address and catches their later emails too. You keep using Gmail as you always
have.

The senders it has learned are under **Learned senders**, with how many times you
reported each. Click **Forget** next to one to stop catching them. Clicking **Not
spam** in Gmail on one of their emails clears it too. Moving an archived email back to
the inbox doesn't.

</Step>
<Step hint="Needs a plan that includes AI.">

## Catch cold senders who keep following up

Turn on **Treat repeat cold outreach as spam** (if you're new to MailPrism, it starts
off), and click **Save**. While it's off, these emails go through your rules and filters like
any other. Once
MailPrism's AI has flagged two emails from a sender as cold outreach, their
later ones get the action you chose, for 90 days after the last flag. Senders
you've written to are never caught this way. This needs a plan that includes
AI, with AI processing allowed; the Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. For the first
pitch, not just the repeats, see
**[How to filter cold sales emails out of Gmail](./filter-cold-sales-emails-gmail.md)**.

</Step>
<Step
  app="/contacts/new"
  shot="/img/screens/contacts/new.webp"
  shotAlt="The Add Contact form: type, email address, first and last name, display name, status and category"
  hint="A trusted sender is never caught, even one you once reported.">

## Keep the people you need out of it

A new client might write from a fresh address, or your accountant might send to a
list. To make sure Spam Protection never touches them, go to **Contacts → Add
Contact**, enter their address (or, with **Type** set to **Domain**, their company's
domain), set **Status** to **Trusted (Allowlist)**, and click **Add Contact**. See
**[How to whitelist an email address in Gmail](../contacts/whitelist-email-address-gmail.md)**.

</Step>
</Steps>

<DoneWhen>

MailPrism sorts your mail, and the next fake follow-up or email from a reported sender is caught and labelled
*MailPrism/Spam*: archived, in Spam, or still in your inbox, whichever you chose. On
the **Spam Protection** card, **Caught in the last 30 days** lists it, with the
reason.

</DoneWhen>

<JoinWaitlist />

**Good to know about MailPrism's way:**

- **Who it never catches.** A **Trusted** contact, mail from your own connected
  address, and a sender you rescued from one of its catches with **Not spam**.
  The fake follow-up, hidden-list and cold outreach checks also skip anyone
  you've written to. A sender you reported yourself is caught even if you've
  written to them before, until you **Forget** them or mark them **Trusted**.
- **It learns addresses, not companies.** A report teaches it one email address.
  A spammer who switches address isn't caught by what it learned, though the
  fake follow-up checks may still catch them.
- **Caught mail skips your rules.** Spam Protection runs first, so your rules,
  the built-in filters and MailPrism's AI don't act on a caught email. It's not
  in **Analytics → Rule Logs** either: find it by its label, or in the card's
  **Caught in the last 30 days** list. Only while MailPrism is watching do the Rule Logs
  say what Spam Protection would have caught.
- **An archived catch comes back in Gmail.** Open it under its label and click **Move to
  Inbox**. That alone doesn't tell MailPrism the sender is fine, so also mark them
  **Trusted (Allowlist)** in **Contacts**, or their next email can be caught again.
- **Undo works in Gmail, not in MailPrism.** Mail moved to Spam can't be undone
  from the Rule Logs. Click **Not spam** in Gmail, which also tells MailPrism
  that sender is fine.
- **New mail, mostly.** It checks emails as they arrive. If you chose to sort right away, it
  also checks recent mail when you click **Sort my last 7 days** during setup. Other older
  spam already in your inbox is yours to report with Way 1.
- **Want it stricter?** The **Domain legitimacy gate**, on the same settings page
  and off unless you turn it on, labels, archives or trashes mail from sender
  domains that don't resolve. See **[Domain legitimacy gate](../account/preferences.md#domain-legitimacy-gate)**.

## Which way to use

| | Gmail | MailPrism Spam Protection |
|---|---|---|
| Spam you report | Moves it to Spam; Gmail may send that sender's future mail there | Catches later email from that address, until you **Forget** it, mark it **Trusted**, or click **Not spam** on one |
| A sender who keeps writing | **Block**, one address at a time | Learned from your **Report spam** click |
| Fake "Re:" follow-ups from strangers | Only if Gmail's filter spots them | Caught, with no setup |
| Cold pitches that keep coming | Report or block each one | **Treat repeat cold outreach as spam**, once you turn it on (needs AI) |
| Shows what it caught, and why | No | **Caught in the last 30 days**, with the reason |
| Keeps people you trust out of it | A filter with **Never send it to Spam** | **Trusted (Allowlist)** in Contacts |

Use both. Keep reporting spam in Gmail: it trains Gmail's filter, and with
MailPrism connected the same click teaches Spam Protection. MailPrism then
catches the fake follow-ups and repeat senders that Gmail's filter lets through.

## Related guides

- [How to block emails on Gmail](../rules/block-emails-gmail.md): a sender, a whole domain, or a list of them.
- [How to filter cold sales emails out of Gmail](./filter-cold-sales-emails-gmail.md): keep pitches out without losing real first contacts.
- [How to whitelist an email address in Gmail](../contacts/whitelist-email-address-gmail.md): keep a client's mail out of Spam.
- [How to unsubscribe from emails in Gmail](../inbox/unsubscribe-emails-gmail.md): stop newsletters you signed up for.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): find a missing email and stop it happening again.

## See also

- [Spam protection settings](../account/preferences.md#spam-protection): every setting on the card.
- [What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect): the built-in filters and Spam Protection.
- [Contact status](../contacts/categories-and-relationships.md#contact-status): Trusted, Blocked and Normal.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).

**[Request an invite](https://mailprism.ai/?utm_source=docs-stop-spam-emails-gmail&utm_medium=guide#signup)**
