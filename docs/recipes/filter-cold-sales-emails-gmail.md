---
title: "How to Filter Cold Sales Emails Out of Gmail"
sidebar_label: Cold sales emails
description: "Cold pitches come from new addresses every day, so Gmail's Block can't keep up. Set up MailPrism's cold email filter, a rule that flags first-time senders on any plan, and a Gmail filter for the usual phrases."
glance:
  time: 10 minutes
  plan: "Cold email filter: a plan with AI. First-time sender rule: every plan, Free included"
  where: [Rules, Built-in]
  app: /rules
  appLabel: Open Rules
---

# How to Filter Cold Sales Emails Out of Gmail

"Quick question." "Following up on my last note." "15 minutes next week?" If you
run a business, your inbox fills with pitches from people you've never met:
agencies, lead lists, someone who'd love to redo your website. Each one comes from
a new address, so blocking them one by one in Gmail goes nowhere.

The catch is the first email from a real new client looks a lot like a pitch from
a stranger. So this recipe moves out the mail that's clearly a pitch, and only
*flags* the rest, so a real lead never vanishes.

<Intro>
<InShort>

**On a plan with AI:** go to **Rules → Built-in** and make sure **Filter cold
emails** is on. Under **Send it to**, choose **Archive** to keep pitches out of
sight but findable.

**On any plan:** go to **Rules → Create rule → Rule builder**, add **Sender
History** · *equals* · **First-time sender**, add **Apply Label** → *New senders*,
and save. Glance at the label once a day.

</InShort>
<BeforeYouStart>

- A connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
- For the cold email filter: a plan that includes AI, with AI processing allowed
  in **Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
  you're a member of a team workspace whose owner is on a paid plan (it then uses
  the team's allowance).

</BeforeYouStart>
</Intro>

## The recipe

| Part | What to set |
|---|---|
| **On a plan with AI** | Turn on the built-in **Filter cold emails**. It labels cold pitches *Cold Email* and moves them out of the inbox |
| **On any plan** | A rule named *New senders*: **Sender History** · *equals* · **First-time sender** → **Apply Label** → `New senders`. It stays in the inbox |
| **For the ones who keep writing** | **Treat repeat cold outreach as spam**, in **Settings → Rule Defaults & Safety** (needs AI to flag the first two) |

## Way 1: MailPrism's cold email filter (a plan with AI)

MailPrism reads each new email and can tell a cold sales pitch from a client
asking a question. One of its five built-in filters acts on that.

<Steps id="built-in">
<Step
  app="/rules"
  shot="/img/screens/rules/hub-builtin.webp"
  shotAlt="The Rules page on its Built-in tab, with a switch for each built-in filter"
  hint="Built-in filters can be turned off, but not deleted.">

## Check Filter cold emails is on

Go to **Rules** and open the **Built-in** tab. **Filter cold emails** labels
unsolicited cold outreach and sales pitches *Cold Email* and moves them out of
your inbox. It starts switched on when you connect Gmail. If it's off, switch it
on.

</Step>
<Step hint="Archive is the gentle choice: nothing is deleted.">

## Choose where pitches go

Under **Send it to**, pick one:

| Choice | Where pitches go | Getting one back |
|--------|------------------|------------------|
| **Archive (out of the inbox)** | Under the *Cold Email* label, and in **All Mail** | **Undo** in the Rule Logs, for 48 hours by default, or move it back in Gmail |
| **Spam (out of sight; Gmail deletes it after 30 days)** | Gmail's **Spam** | In Gmail: open **Spam** and click **Not spam** |

Start with **Archive**. Look under *Cold Email* in Gmail now and then for the first
week or two. Once it only ever holds pitches, switch to **Spam** if you like.

</Step>
<Step
  app="/settings/rule-defaults-safety"
  shot="/img/screens/rules/defaults-safety.webp"
  shotAlt="Settings, Rule Defaults and Safety, with the Spam Protection card"
  hint="Senders you've written to are never caught this way.">

## Catch the ones who keep following up

Open **Settings → Rule Defaults & Safety** and find the **Spam Protection** card.
Turn on **Treat repeat cold outreach as spam**, and click **Save**. Once MailPrism has
flagged two emails from a sender as cold outreach, their later ones get Spam Protection's
action, for 90 days after the last flag. Senders you've written to, or marked as not spam, are never caught this way. The
card also says what happens to caught mail: archive it, only label it, or move it to Spam.

</Step>
</Steps>

<DoneWhen>

The next cold pitch skips your inbox and shows up under *Cold Email* in Gmail (or
in Spam, if you chose it). In MailPrism, **Analytics → Rule Logs** lists it, with
the filter that moved it and, for an AI decision, the reason. If the dashboard says
**MailPrism is only watching**, press **Start sorting** first. Repeat senders
caught by Spam Protection don't show in the Rule Logs: they carry the label you
set on the Spam Protection card.

</DoneWhen>

<StartFree />

## Way 2: Flag first-time senders (any plan)

Without AI, nothing can tell a pitch from a new client by reading it. What
MailPrism can tell is how much history you have with a sender. This rule puts a
label on mail from people you've never dealt with and leaves it in the inbox, so
you can go through all of it in one pass.

<Steps id="first-time">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="The rule's label list shows only labels that already exist.">

## Make the label

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Type `New senders` as the **Label Name** and click **Create Label**. If it isn't
in the rule's label list yet, click **Sync Labels** on the account. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Sender History doesn't use AI.">

## Add the condition

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule *New
senders*. Add one condition: **Sender History** · *equals* · **First-time
sender**.

MailPrism counts the emails you and a sender have exchanged, both ways. A sender
is a first-time sender only while there's next to no history, so in practice
this flags someone's first email, not every email they ever send. It
doesn't use AI. Every field is in the
**[Conditions reference](../rules/conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="No Archive: a new client's first email may look just like this.">

## Add the label, and nothing else

Under **Actions**, add **Apply Label** → **New senders**. Leave out **Archive**.
A first email from a real lead matches this rule too, and you want to see it.

On a plan with AI you can make it stricter: add **AI Category** · *equals* ·
**Cold Email** as a second condition, with **Match** on **ALL**. Then
**Archive** is safer to add, though AI can still misread a real lead, so run the
preview and check the Rule Logs for a week before you do.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

Go to the **Preview Rule** card and choose **Preview on Last 50 Emails** (with an
AI condition it reads **Preview on Last 3 Emails**). You see which recent emails
it would have labelled. A preview never runs the actions. See
**[Testing rules](../rules/testing.md)**. Then click **Create Rule**. A new rule
starts switched on.

</Step>
</Steps>

Now, once a day, click **New senders** in Gmail. Reply to the leads, and archive
or delete the pitches in one go. Once there's a little history with someone (their
second email counts, even if you never replied), they're no longer a first-time
sender, so their mail stops getting the label.

## Way 3: A Gmail filter for the usual phrases

Gmail can't tell whether you know a sender. What it can do is look for the
phrases pitches lean on:

1. Click **Show search options** at the right of Gmail's search box.
2. In **Has the words**, type `"quick question" OR "15 minutes" OR "hop on a
   call" OR "circling back"`, and click **Search**.
3. Look down the results. If real clients use these phrases with you (they do,
   sometimes), this filter isn't for you.
4. Otherwise, open **Show search options** again, click **Create filter**, tick
   **Apply the label** with a new label like *Maybe pitch*, and click **Create
   filter**. Leave **Skip the Inbox** unticked.

The free [Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-filter-cold-sales-emails-gmail&utm_medium=guide) on our site has a phrase filter like this
ready to import, with its own list of phrases. If you also fill in its Clients
filter, mail from those domains is left out of the pitch filter. It's set to skip
the inbox: untick that while you're still checking what it catches. It runs in your browser, with no sign-up.

For the same sender again and again, Gmail's **Block** works. See
**[How to block emails on Gmail](../rules/block-emails-gmail.md)**.

**Good to know:**

- **This recipe deletes nothing** unless you choose Spam, which Gmail clears after
  30 days. Archived pitches stay in Gmail under their label and in **All Mail**.
  Spam Protection has its own action on its card in **Settings → Rule Defaults &
  Safety**, whatever you pick here. If you connected Gmail to MailPrism before 30 December
  2026 and haven't changed it, caught mail goes to Gmail's **Spam**. Check it there.
- **A client got caught?** The Gmail filter above only adds a label, so that
  email is still in your inbox: remove the label in Gmail. If a MailPrism
  filter or rule archived it, open **Analytics → Rule Logs**, find the email, and click **Undo** (48 hours by default). If Spam
  Protection caught it, it's listed under **Caught in the last 30 days** on its
  card, and you move it back in Gmail: if it was archived, open it under *MailPrism/Spam*
  (or the label you chose on the card) and click **Move to Inbox**. If it went to Spam,
  open it in Gmail's Spam and click **Not spam** (Undo can't take back Spam).
  If **Filter cold emails** sent it there, Rule Logs offers no **Undo + leave
  sender out** for it: to stop it happening again,
  [leave the sender out by hand](../analytics/rule-logs-and-undo.md#leave-a-sender-out-by-hand).
  If Spam Protection caught it, mark the sender **Trusted (Allowlist)** in
  **Contacts** instead.
  To stop a MailPrism filter or rule catching them again, click **Undo + leave
  sender out** in **Rule Logs** instead of **Undo** (it sits beside Undo while
  that rule still exists): it reverses that rule's changes, so if that rule
  archived the email it returns to your inbox (other rules' changes stay), and
  adds "sender is not" their exact address to the rule that caught it. Marking them
  **Trusted (Allowlist)** in **Contacts** keeps Spam Protection away from them, and
  the built-in cold email filter too, unless you've marked that sender as cold. A
  rule you made can still act on their email. If the Gmail filter caught them, edit
  that filter in Gmail. See
  **[Undo + leave sender out](../analytics/rule-logs-and-undo.md#undo--leave-sender-out)**.
- **Missing a lead?** See
  **[Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md)**

## Which way to use

| | Cold email filter | First-time sender rule | Gmail phrase filter |
|---|---|---|---|
| Plan | A plan with AI | Every plan | Any Gmail account |
| Tells pitch from lead | Reads the email | No: flags new senders, you decide | No: matches phrases |
| Moves them out | Yes, to a label or Spam | No, labels only (unless you add AI) | Only if you tick Skip the Inbox |
| Shows what it did | Rule Logs, with the reason | Rule Logs | No |

With AI, the built-in filter does most of the work, and the repeat-outreach switch
handles the persistent ones. Without AI, the first-time sender label turns a
scattered problem into one five-minute pass a day.

## Related guides

- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): the other ready-made recipes.
- [How to block emails on Gmail](../rules/block-emails-gmail.md): stop one sender, or a whole domain.
- [How to stop spam emails in Gmail](./stop-spam-emails-gmail.md): the junk that isn't a sales pitch, and the senders you've already reported.
- [How to auto-reply to specific emails in Gmail](../rules/auto-reply-specific-emails-gmail.md): answer new leads right away.
- [How to organize client emails in Gmail](./organize-client-emails-gmail.md): star and label mail from the people you work for.

## See also

- [Conditions reference](../rules/conditions.md): every field a rule can check.
- [What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect): the five built-in filters and Spam Protection.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-filter-cold-sales-emails-gmail&utm_medium=guide)**
