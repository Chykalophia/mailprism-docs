---
title: "How to Organize Receipts and Invoices in Gmail"
sidebar_label: Receipts and invoices
description: "A ready-made rule that puts receipts, invoices and payment confirmation under one Gmail label, so tax time is one click. Gmail's filter way, step by step, or a MailPrism rule that works on every plan."
glance:
  time: 10 minutes
  plan: "Gmail filter: any account. MailPrism rule: every plan, Free included"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Organize Receipts and Invoices in Gmail

It's March, your accountant wants last year's receipts, and they're spread
across three years of Gmail under a dozen different subject lines. Software
subscriptions, a client's paid invoice, the hosting bill, that one conference
ticket.

This recipe puts all of it under one label as it arrives: **Receipts &
Invoices**. The emails stay in your inbox (so you still see them), they just
carry the label. At tax time you click the label and you're done. (Without AI
it goes by the words in the subject, so a bill worded some other way can slip
past. Way 2 shows the AI condition that catches those.)

<Intro>
<InShort>

**In Gmail:** click **Show search options**, put `invoice OR receipt OR
"order confirmation" OR "payment confirmation" OR "payment received" OR "your
order"` in **Subject**, click **Create filter**, tick **Apply the
label**, and make a label called *Receipts & Invoices*.

**In MailPrism:** make the label, then go to **Rules → Create rule → Rule
builder**, set **Match** to **ANY**, add one **Subject** · *contains* condition
per word above, add **Apply Label**, and save.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters and labels are set up in Gmail on the web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
- Optional: a look at a few of your own receipts. If your bank or a supplier
  uses another word in the subject (like `statement` or `billing`), add it.

</BeforeYouStart>
</Intro>

## The recipe

| Part | What to set |
|---|---|
| **Rule name** | Receipts and invoices |
| **Match** | **ANY** of the conditions |
| **Conditions** | **Subject** · *contains* · each of `receipt`, `invoice`, `order confirmation`, `payment confirmation`, `payment received`, `your order` (one condition each) |
| **Action** | **Apply Label** → `Receipts & Invoices` |
| **Plan** | Every plan. No AI needed |

Matching is not case sensitive, so `Invoice` and `INVOICE` match too.

## Way 1: A Gmail filter

Gmail's filter can do the labelling on its own, and it can label the receipts you
already have in one go.

<Steps id="gmail-filter">
<Step hint="Check the search first, then turn it into a filter.">

## Search for the receipts

1. Click **Show search options** at the right of Gmail's search box.
2. In **Subject**, type `invoice OR receipt OR "order confirmation" OR
   "payment confirmation" OR "payment received" OR "your order"`. The quotes
   keep a phrase together.
3. Click **Search** and look down the results. Mostly receipts? Good.

</Step>
<Step hint="Leave Skip the Inbox unticked if you still want to see them.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Apply the label**, choose **New label**, and type `Receipts & Invoices`.
3. Tick **Also apply filter to matching conversations**, so the receipts you
   already have get the label too.
4. Leave **Skip the Inbox (Archive it)** unticked if you want to keep seeing
   them. Tick it if you'd rather they go straight under the label.
5. Click **Create filter**.

</Step>
</Steps>

**Making several of these filters?** The free
[Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-organize-receipts-invoices-gmail&utm_medium=guide) on our site writes a receipts filter like this one,
plus filters for clients, newsletters, tool notifications and cold pitches, as
one file you import into Gmail. Its receipts filter is set to skip the inbox:
untick that to keep seeing them. It runs in your browser, with no sign-up.

## Way 2: A MailPrism rule

The same recipe as a rule. The difference: every email it labels shows up in
the **Rule Logs**, with the rule that did it, and on a plan with AI you can add
one condition that catches bills however they're worded.

<Steps id="mailprism">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="The rule's label list shows only labels that already exist.">

## Make the label

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Type `Receipts & Invoices` as the **Label Name** and click **Create Label**. If it
isn't in the rule's label list yet, click **Sync Labels** on the account. That
goes for a label you made here with **Create Label** and for one you made in Gmail.
If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Add the conditions

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule
*Receipts and invoices*. Set **Match** to **ANY**, then add one condition per
word:

| Condition |
|-----------|
| **Subject** · *contains* · `receipt` |
| **Subject** · *contains* · `invoice` |
| **Subject** · *contains* · `order confirmation` |
| **Subject** · *contains* · `payment confirmation` |
| **Subject** · *contains* · `payment received` |
| **Subject** · *contains* · `your order` |

**On a plan with AI**, add one more: **AI Category** · *equals* ·
**Financial/Billing**. It catches bills and statements whose subject has none of
the words, like "Your December statement" or "Payment due". It needs AI
processing allowed in **Settings → Privacy → AI Data Processing**. The Free plan
has no AI (unless you're a member of a team workspace whose owner is on a paid
plan, which uses the team's allowance), and without AI that one condition never
matches. The six subject conditions work either way. Every field is in the
**[Conditions reference](../rules/conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Add Archive too only if you want them out of the inbox.">

## Add the label

Under **Actions**, add **Apply Label** and pick **Receipts & Invoices**.

That's it, if you still want to see receipts as they come in. If you'd rather
they skip the inbox, add **Archive** after it. Actions run in order, top to
bottom. Every action is in the **[Actions reference](../rules/actions.md)**.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

Go to the **Preview Rule** card below the actions and choose **Preview on Last
50 Emails** (with the AI condition it reads **Preview on Last 3 Emails**, since
AI reads each one). You see which recent emails the rule would have caught. A
preview never runs the actions, so nothing changes. See
**[Testing rules](../rules/testing.md)**.

Catching a shop's newsletter that says "your order" in its subject? Remove that
condition and preview again. When it only picks receipts, click **Create Rule**.
A new rule starts switched on.

</Step>
</Steps>

<DoneWhen>

The next receipt or invoice arrives with the **Receipts & Invoices** label on it.
In Gmail, click the label in the left sidebar to see them all. In MailPrism,
**Analytics → Rule Logs** lists each one, with the rule that labelled it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know:**

- **New mail only.** A MailPrism rule labels emails as they arrive. For the
  receipts you already have, use Gmail's filter from Way 1 with **Also apply
  filter to matching conversations** ticked, once.
- **One tax year at a time.** Click the label in Gmail. In the search box at the
  top, Gmail shows the label's search. Add `after:2026/01/01 before:2027/01/01`
  after it to see one year.
- **Only the ones with an attachment?** (Any file counts, not just a PDF.) Put the subject conditions in a group with
  **Match** set to **ANY**, and next to the group add **Has Attachment** · *is
  true*, with the rule's **Match** set to **ALL**. If you added the AI condition,
  put it inside the group too. See
  **[Combining conditions](../rules/conditions.md#combining-conditions)**.
- **A built-in filter files some receipts too.** On a plan with AI, MailPrism's
  built-in **Filter receipts & updates** labels store receipts and shipping
  updates *Receipts & Updates* and moves them out of the inbox. An email can carry
  both labels. Want receipts to stay in your inbox? Turn that filter off in
  **Rules → Built-in**.
- **You can put it back.** Labelled the wrong email? Open **Analytics → Rule
  Logs**, find it, and click **Undo**. That takes back what this rule did to the
  email (the label, and the archive if you added it), not changes made before or
  since. It works for 48 hours by default. See **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **Your accountant wants them sent over?** See
  **[How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md)**.

## Which way to use

| | Gmail filter | MailPrism rule |
|---|---|---|
| Picks emails by | Words in the subject | Words in the subject, and on a plan with AI, what the email is about |
| Receipts you already have | Can label them too | New mail only |
| Shows what it labelled | No | Rule Logs, with the rule |
| Take one back | By hand | **Undo** in the Rule Logs, for 48 hours by default |

If you only need the label, Gmail's filter does the job, and it's the only way to
label the old receipts. If bills reach you worded every which way, or you want a
record of what got filed, use the rule. They work side by side.

## Related guides

- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): the other ready-made recipes.
- [How to organize client emails in Gmail](./organize-client-emails-gmail.md): one label for each client, and a star on their mail.
- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): label and archive any kind of email.
- [How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md): send receipts on to your accountant.

## See also

- [Conditions reference](../rules/conditions.md): every field a rule can check.
- [Actions reference](../rules/actions.md): everything a rule can do.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-organize-receipts-invoices-gmail&utm_medium=guide)**
