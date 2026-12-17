---
title: "How to Prioritize Emails in Gmail"
sidebar_label: Prioritize emails
description: "Put the emails that matter at the top of Gmail: Important first, Priority Inbox, a filter for certain people, or a MailPrism rule that stars and marks your clients' mail."
glance:
  time: 10 minutes
  plan: "Gmail's way: any account. MailPrism rule: within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Prioritize Emails in Gmail

When clients, leads and invoices share an inbox with newsletters and
notifications, the email you most need to answer is easy to miss. Gmail can sort
your inbox so the important mail comes first. It decides what's important from
how you use your email, and you can teach it, or tell it outright which people
always count.

This page shows Gmail's own way, a Gmail filter for the people who matter most,
and a MailPrism rule that also catches a client's whole company, your trusted
contacts, or anything urgent.

<Intro>
<InShort>

**In Gmail:** click **Settings** (the gear), then under **Inbox type** choose
**Important first** or **Priority Inbox**. Mail that Gmail marks as important
shows at the top.

**For certain people:** in Gmail, click **Show search options**, type their
addresses in **From**, click **Create filter**, and tick **Always mark it as
important** and **Star it**.

**In MailPrism:** go to **Rules → Create rule → Rule builder**, add a **From
(Email)** or **Trust Status** condition, and add **Mark as Important** and **Add
Star**. Preview it, then click **Create Rule**.

</InShort>
<BeforeYouStart>

- The email addresses of the people who come first: your clients, your
  co-founder, your accountant.
- Gmail on a computer. The inbox types and filters are set up in Gmail on the
  web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: Gmail's inbox types

Gmail can split your inbox into sections, with the mail that matters on top.

<Steps id="gmail-inbox-type">
<Step hint="Inbox type is in the quick settings panel, under the gear.">

## Pick an inbox type

1. In Gmail, click **Settings** (the gear) at the top right.
2. Under **Inbox type**, choose one:

| Inbox type | What comes first |
|------------|------------------|
| **Important first** | Emails Gmail marks as important |
| **Starred first** | Emails you've starred |
| **Unread first** | Emails you haven't read |
| **Priority Inbox** | Sections for important and unread, starred, and everything else |

For most busy inboxes, **Important first** or **Priority Inbox** is the place to
start. To change Priority Inbox's sections, go to **Settings → See all settings
→ Inbox**, and use **Options** next to each section.

</Step>
<Step hint="The importance marker is the small tag next to the sender.">

## Teach Gmail what's important

Gmail guesses what's important from who you email and how often, which emails
you open and reply to, words that often show up in emails you read, and what you
star, archive or delete. When it gets one wrong, correct it:

- Click the **importance marker** (the tag next to the sender) to mark an email
  important, or click it again to mark it not important.
- Google's help says Gmail learns from these clicks.

To see every email Gmail has marked as important, search for `is:important`.

</Step>
</Steps>

## Way 2: A Gmail filter for certain people

Gmail's guess can still miss a new client who has only written once. A filter
tells Gmail outright: these people are always important.

<Steps id="gmail-filter">
<Step hint="Check the search first, then turn it into a filter.">

## Search for the people

1. Click **Show search options** at the right of Gmail's search box.
2. In **From**, type the addresses with `OR` between them, like
   `anna@clientco.com OR billing@studio.com`. For everyone at a client's
   company, type `@clientco.com`.
3. Click **Search** and check that only their mail shows up.

</Step>
<Step hint="Star it pairs with the Starred first inbox type.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Always mark it as important**. To see them under **Starred first**
   too, tick **Star it**. To group them, tick **Apply the label** and pick or
   make a label, like *Clients*.
3. To mark the emails you already have from them too, tick **Also apply filter
   to matching conversations**.
4. Click **Create filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Gmail's guess comes first.** **Important first** sorts by Gmail's own
  judgment. It's usually close, but it can bury mail from someone new.
- **A filter needs the address.** It only knows the people you typed. Add each
  new client to the filter by hand, under **Settings → See all settings →
  Filters and Blocked Addresses**.
- **A long list, one filter.** See
  **[One Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md)**.
  The free [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-prioritize-emails-gmail&utm_medium=guide) on our site joins the addresses into
  one search for you.
- **Turn the guessing down.** Under **Settings → See all settings → Inbox →
  Importance markers**, you can tell Gmail not to use your past actions to
  predict what's important, or hide the markers.

## Way 3: A MailPrism rule

A rule marks an email important and stars it the moment it arrives, so it sits
at the top of Gmail's **Important first**, **Starred first** and **Priority
Inbox** views. It uses the same importance marker and star as Gmail. Unlike a
filter, it can pick mail by more than an address: everyone you've marked as
trusted in MailPrism, or anything MailPrism's AI reads as urgent.

<Steps id="mailprism">
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Pick who comes first

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule, like
*Clients first*. Then add a condition:

| You want first | Condition |
|----------------|-----------|
| One person | **From (Email)** · *equals* · `anna@clientco.com` |
| Everyone at a client's company | **From (Email)** · *matches regex* · `@(.*\.)?clientco\.com$` |
| Everyone you've marked as trusted | **Trust Status** · *equals* · **Trusted contact** |
| Anything urgent, from anyone | **AI Urgency** · *equals* · **High** |

For several of these in one rule, add one condition each and set **Match** to
**ANY**. In the company pattern, `\.` means a real dot, `$` means "ends here",
and `(.*\.)?` also lets in addresses at a subdomain, like `@eu.clientco.com`.

To mark someone as trusted, open them in **Contacts**, click **Edit**, and set
**Status** to **Trusted (Allowlist)**. See
**[Categories & relationships](../contacts/categories-and-relationships.md)**.

**AI Urgency** needs a plan that includes AI, with AI processing allowed in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. Without AI,
MailPrism only rates mail that Gmail itself sorted into its **Social**,
**Forums** or **Promotions** tab, except mail Gmail marked important or from someone you've emailed or a
contact you know, and rates all of it
**Low**, so *equals* **High** doesn't match. The other conditions don't use AI. Every field is in
the **[Conditions reference](./conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Mark as Important and Add Star match Gmail's inbox types.">

## Choose how it stands out

Under **Actions**, add one or more. For mail that comes first, add **Mark as
Important**, **Add Star**, or both, to match the inbox type you picked in Way 1:

| Action | What it does in Gmail |
|--------|-----------------------|
| **Mark as Important** | Adds Gmail's importance marker to the whole conversation, so it comes first under **Important first**, and in **Priority Inbox**'s important and unread section until you read it |
| **Add Star** | Stars the email, so it comes first under **Starred first** |
| **Apply Label** | Adds a Gmail label, like *Clients*, to the whole conversation, so you can open them all in one click |

Your plan sets how many rules you can have and how many actions each one
holds. Want a heads-up as well? See
**[Get notified only for important emails](../notifications/notify-for-important-emails.md)**.
Every action is in the **[Actions reference](./actions.md)**.

</Step>
<Step
  hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

Before you save, go to the **Preview Rule** card below the actions and choose
**Preview on Last 50 Emails**. With an AI condition, like **AI Urgency**, the
button says **Preview on Last 3 Emails**, because AI reads each email. You see
which of your recent emails the rule would have caught. A preview never runs
the actions, so nothing changes. See **[Testing rules](./testing.md)**.

Catching mail you don't care about? Tighten the condition and preview again.
When it only picks the mail you want first, click **Create Rule**. A new rule
starts switched on.

</Step>
</Steps>

<DoneWhen>

The next email from someone the rule picks gets the actions you chose, like the
importance marker and a star, moments after it arrives (or when quiet hours
end). With the matching Gmail inbox type (**Important first** for the marker,
**Starred first** for the star), it sits at the top. In MailPrism, **Analytics → Rule Logs** lists each one, with the rule that
caught it.

</DoneWhen>

<JoinWaitlist />

**Good to know about MailPrism's way:**

- **New mail only.** A rule acts on emails as they arrive. For mail you already
  have, search Gmail for `from:` followed by your client's address or domain,
  with no space (like `from:anna@clientco.com`, with their address in place of
  the example), and tick the select box. If the results run past one page,
  also click the link above the list to select every match. Then click **More**
  (the three dots) above the list and choose **Mark as important** for
  **Important first**, or **Add star** for **Starred first**.
- **New clients get in on their own.** With a **Trust Status** condition, mark a
  new client as trusted in **Contacts** and the rule picks them up. No need to
  edit the rule.
- **Pair it with Gmail's inbox type.** The rule does the marking; Gmail's
  **Inbox type** setting from Way 1 does the sorting. Set both.

## Which way to use

| | Gmail inbox type | Gmail filter | MailPrism rule |
|---|---|---|---|
| Decides what's important | Gmail's guess, which you can teach | The addresses you typed | Addresses, a company, trusted contacts, or AI urgency |
| A new client who's written once | May miss them | Only once you add them | Once you mark them trusted |
| Mail already in your inbox | Sorted too | Can mark it too | New mail only |
| Shows what it marked | No | No | Rule Logs, with the rule |
| Set up in | Gmail | Gmail on a computer | MailPrism |

For most inboxes, start with Gmail's **Important first**. If a client's email
still slips past, add a filter for the people you know. When your client list
keeps changing, or you want anything urgent on top whoever sent it, use a
MailPrism rule.

## Related guides

- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): a heads-up for the mail that matters, and quiet for the rest.
- [How to automatically move emails to a folder in Gmail](./auto-move-emails-to-folder-gmail.md): label and file mail as it arrives.
- [How to make one Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md): get reminded when an important email goes unanswered.

## See also

- [Conditions reference](./conditions.md): every field a rule can check.
- [Actions reference](./actions.md): everything a rule can do.
- [Rule logs and undo](../analytics/rule-logs-and-undo.md): what each rule did.

## Try MailPrism

MailPrism is in a closed beta, by invite only. Join the waitlist on our site and
we'll email you an invite.

**[Request an invite](https://mailprism.ai/?utm_source=docs-prioritize-emails-gmail&utm_medium=guide#signup)**
