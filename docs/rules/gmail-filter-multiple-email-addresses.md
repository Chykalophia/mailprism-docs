---
title: "How to Make One Gmail Filter for Multiple Email Addresses"
sidebar_label: One filter, many senders
description: "Catch emails from several addresses with one Gmail filter instead of ten: the OR and curly-brace search that does it, step by step, or one MailPrism rule with Match ANY."
glance:
  time: 10 minutes
  plan: "Gmail filter: any account. MailPrism rule: within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Make One Gmail Filter for Multiple Email Addresses

A client writes from three addresses. Your bank, your accountant and your payment
app all send receipts. You want every one of them labelled the same way, and you
don't want a separate filter for each sender to keep up to date.

You don't need one. A single Gmail filter can match any number of addresses if
you write them with **OR**. In MailPrism, one rule does the same with **Match →
ANY**, or with one pattern that covers a whole company. This page shows both.

<Intro>
<InShort>

**In Gmail:** click **Show search options**, and in **From** type the addresses
joined by `OR`, like `amy@example.com OR david@example.com`. Click **Create
filter** and choose what it does.

**In MailPrism:** go to **Rules → Create rule → Rule builder**, set **Match** to
**ANY**, and add one **From (Email)** · *equals* condition per address. Then add
the actions.

</InShort>
<BeforeYouStart>

- The list of addresses. Copy them from a recent email from each sender, so
  there are no typos.
- Gmail on a computer. Google's steps for filters are written for Gmail on the
  web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: One Gmail filter with OR

Google's search help lists two ways to say "any of these" in a search: the word
`OR` between terms, or the terms inside curly braces `{ }`. Its own examples are
`from:amy OR from:david` and `{from:amy from:david}`. A filter is a saved search,
so the same trick works there.

<Steps id="gmail">
<Step hint="OR must be in capitals.">

## List the addresses

1. In Gmail on your computer, click **Show search options** at the right of the
   search box.
2. In **From**, type the addresses with `OR` between them:
   `amy@example.com OR david@example.com OR billing@example.com`.
3. Click **Search**.
4. Check that emails from every address show up, and nothing else.

</Step>
<Step hint="Check the search first, then turn it into a filter.">

## Turn the search into a filter

1. Open **Show search options** again. Your addresses are still in **From**.
2. Click **Create filter**.
3. Choose what the filter does, such as **Apply the label**, **Skip the Inbox
   (Archive it)** or **Star it**.
4. Click **Create filter**.

</Step>
<Step hint="Add a sender later by editing the same filter.">

## Add someone later

1. Click **Settings** (the gear), then **See all settings**.
2. Open **Filters and Blocked Addresses**.
3. Find the filter and click **Edit**.
4. Add ` OR new@example.com` to the end of **From**, click **Continue**, then
   **Update filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Curly braces work too.** In the search box,
  `{from:amy@example.com from:david@example.com}` finds the same emails as the
  `OR` list. Keep `from:` on each address, or Gmail looks for it anywhere in
  the email.
- **Let a tool write it.** The free [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-gmail-filter-multiple-email-addresses&utm_medium=guide) on our site
  takes your senders, words, attachments or the mail's age and writes the
  search, braces and all. Paste it into Gmail's search box and check the results, then click
  **Show search options** and **Create filter**.
- **Several filters at once.** The free
  **[Gmail filter builder](../recipes/gmail-filter-builder.mdx)** on this site
  takes a comma-separated list of senders, joins them with `OR` for you, and
  saves all your filters in one file that Gmail imports.
- **Mixing "any" and "all".** Words in other boxes all have to match. **From**
  `amy@example.com OR david@example.com` with **Subject** `invoice` finds
  invoices from either of them, not every email they send.
- **Back up your filters.** In **Filters and Blocked Addresses**, tick a filter
  and click **Export** to save it as a file, and **Import filters** to load it
  again.
- **No record.** A Gmail filter doesn't tell you which emails it acted on.

## Way 2: One MailPrism rule with Match ANY

A rule can list addresses one per line, so a long list stays easy to read and
change. It can also catch everyone at a company in one go, and each email it acts
on is listed in the **Rule Logs**, with why it matched.

<Steps id="mailprism">
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Start a rule

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule after
the group, like *Acme, all addresses* or *Receipts*.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form, with Match set to ALL, ANY or NOT above the conditions"
  hint="ANY means one matching condition is enough.">

## Set Match to ANY and add each address

Next to **Match**, choose **ANY** ("At least one condition must match"). Then
click **Add Condition** once per address:

| Condition | Value |
|-----------|-------|
| **From (Email)** · *equals* | `amy@example.com` |
| **From (Email)** · *equals* | `david@example.com` |
| **From (Email)** · *equals* | `billing@example.com` |

You can type each address or pick the person from your contacts. Case doesn't
matter: `Amy@Example.com` matches too.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Shorter lists: one pattern instead of many rows.">

## Or catch them with one pattern

If you'd rather keep it to one line, use **From (Email)** · *matches regex*:

| You want | Pattern |
|----------|---------|
| Everyone at one company | `@example\.com$` |
| A few exact addresses | `^(amy@example\.com\|david@example\.com)$` |
| Two companies | `@(example\.com\|example\.org)$` |

Put a `\` before each dot. A pattern over 500 characters won't save. One of 201
to 500 characters, or one with a repeat inside a repeat like `(a+)+`, still
saves, but MailPrism treats it as unsafe and that condition never matches, so
test it (last step).
Patterns are in the **[Conditions reference](./conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form, with Add Condition Group below the conditions"
  hint="A group lets you mix 'any of these senders' with 'and this subject'.">

## Need "any of these senders, and only invoices"?

Leave **Match** on **ALL** at the top, then:

1. Click **Add Condition Group**, set the group's **Match** to **ANY**, and put
   your address conditions inside it.
2. Outside the group, add **Subject** · *contains* · `invoice`.

The rule then needs one of the addresses **and** the word in the subject. See
**[Combining conditions](./conditions.md#combining-conditions)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The Enabled switch next to the rule name"
  spot={{x: 58.3, y: 23.8, w: 18.4, h: 6}}
  hint="A preview never runs the actions.">

## Add actions, save, then test

Under **Actions**, add what should happen, such as **Apply Label**, **Archive**,
**Forward Email** or **Create Draft Reply**. Every action is in the
**[Actions reference](./actions.md)**.

Save the rule with **Enabled** on. Then open it, choose **Edit**, and in the
**Preview Rule** card choose **Preview on Last 50 Emails**. You see which recent
emails it would have caught. A rule with an AI condition checks your last 3
instead, and the button says so. A preview never runs the actions. See
**[Testing rules](./testing.md)**.

</Step>
</Steps>

<DoneWhen>

The next email from any address on your list gets the actions. In MailPrism,
**Analytics → Rule Logs** lists it, with the rule and why it matched.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **Add someone later.** Open the rule, choose **Edit**, and add one more
  condition. Nothing else changes.
- **Not just who, but what.** The same rule can also match on how well you know
  the sender (**Sender History**), whether they're in your contacts, or what
  MailPrism's AI reads in the email. AI conditions need a plan that includes AI,
  or membership of a team workspace whose owner is on a paid plan, and AI
  processing allowed in **Settings → Privacy → AI Data Processing**.
- **You can put it back.** If the rule labels or archives the wrong email, click
  **Undo** on it in **Analytics → Rule Logs** within 48 hours by default. Undo
  reverses only that rule's changes: labels the email already had, and changes
  made since, stay. A run that forwarded or sent an email has no Undo. See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **New mail only.** A rule acts on emails as they arrive. For the ones you
  already have, use Gmail's search and select them there.

## Which way to use

| | Gmail filter with OR | MailPrism rule with Match ANY |
|---|---|---|
| Many addresses in one place | Yes, in one long **From** line | Yes, one row per address |
| Everyone at a company | Not described by Google's help | Yes, with one pattern |
| "Any of these senders, and this subject" | Yes | Yes, with a condition group |
| Shows what it caught | No | Rule Logs, with the reason |

## Related guides

- [Gmail filter builder](../recipes/gmail-filter-builder.mdx): make your own Gmail filters, free, and download them as one file to import.
- [How to automatically move emails to a folder in Gmail](./auto-move-emails-to-folder-gmail.md): sort mail out of the inbox as it arrives.
- [How to auto-reply to specific emails in Gmail](./auto-reply-specific-emails-gmail.md): answer only certain senders, automatically.
- [How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md): send chosen emails on to another address.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): an alert for the senders you care about, and no others.
- [How to block emails on Gmail](./block-emails-gmail.md): keep one sender, a list or a whole domain out of your inbox.

## See also

- [Conditions reference](./conditions.md): every field, operator and pattern.
- [Create your first rule](../getting-started/first-rule.md)

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-gmail-filter-multiple-email-addresses&utm_medium=guide)**
