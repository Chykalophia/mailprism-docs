---
sidebar_position: 2
title: Conditions Reference
description: Every field a rule can match on, the operators each one allows, and how to combine them.
---

# Conditions Reference

A **condition** decides whether a rule should run on an email. This is the
complete list of fields you can match on, exactly as they appear in the rule
builder, grouped the same way the builder groups them. Each field shows the
operators it allows and — where the field is a fixed choice — the exact values
you can pick.

<Screenshot
  src="/img/screens/rules/edit.webp"
  alt="Editing a rule: its conditions and actions"
/>

Combine conditions with **AND / OR / NOT** and nested groups (see [Combining
conditions](#combining-conditions) at the end).

:::note Reading the operator column
Most fields offer the **"does not"** variant of each operator too (Does Not Equal,
Does Not Contain, and so on). Those are listed where they apply.
:::

## What to type in Value {#value}

Most conditions have a **Value** box. A few rules hold for all of them:

- **One value per condition.** MailPrism doesn't split on commas, so `@acme.com,
  @globex.com` is looked for as that whole text and matches nothing. To match
  several, add one condition for each and set the group to **ANY** (OR). To leave
  several out with a **Does Not** operator, add one condition for each and set the
  group to **ALL** (AND): under **ANY**, almost every email would pass.
- **Capital letters don't matter.** `Invoice`, `invoice` and `INVOICE` match the
  same mail, in regular expressions too.
- **From (Email) and To (Email) compare the address only**, never the display
  name. To match a name, use **From (Name)** or **From (Full)**.

| You want | Field · operator | Value |
|----------|------------------|-------|
| One exact sender | **From (Email)** · equals | `jane@acme.com` |
| Everyone at a company | **From (Email)** · contains | `@acme.com` |
| Senders whose address starts a certain way | **From (Email)** · matches regex | `^billing@` |
| A word in the subject | **Subject** · contains | `invoice` |
| A noisy sender | **Sender Daily Volume** · greater than | `10` |
| Mail older than two days | **Email Age (Hours)** · greater than | `48` |
| Office hours | **Received Time of Day** · between | `09:00-17:00` |

Fields with a fixed set of choices, such as **Received Day** or **AI Category**, give
you a list to pick from instead of a box.

---

## Basic fields

The everyday email properties — who sent it, what it says, and your relationship
with the sender.

### Sender and recipient

| Field | Matches on | Operators |
|-------|------------|-----------|
| **From (Email)** | Sender's email address only, e.g. `notifications@github.com` | equals · does not equal · contains · does not contain · matches regex · does not match regex |
| **From (Name)** | Sender's display name only, e.g. `Peter Krzyzek` | equals · does not equal · contains · does not contain · starts with · does not start with · matches regex · does not match regex |
| **From (Full)** | The full sender header — name *and* email together | contains · does not contain · starts with · does not start with · matches regex · does not match regex |
| **To (Email)** | The recipients' email addresses only. With several recipients, use contains: equals only matches when there's one | equals · does not equal · contains · does not contain · matches regex · does not match regex |
| **To (Name)** | A recipient's display name only | equals · does not equal · contains · does not contain · starts with · does not start with · matches regex · does not match regex |
| **To (Full)** | The full recipient header — name *and* email together | contains · does not contain · starts with · does not start with · matches regex · does not match regex |

:::tip From (Email) vs From (Full)
Use **From (Email)** to match a precise address and ignore the display name. Use
**From (Full)** when the part you care about is in the display name, such as
`"vercel[bot]"`.
:::

### Content

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Subject** | The subject line | equals · does not equal · contains · does not contain · starts with · does not start with · matches regex · does not match regex |
| **Body** | The email's text content | contains · does not contain · matches regex · does not match regex |
| **Has Attachment** | Whether the email includes file attachments | is true · is false |

### Status and labels

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Is Unread** | Whether the email is unread | is true · is false |
| **Has Gmail Label** | Whether the email has a specific Gmail label (you pick the label) | equals · does not equal |

### Sender relationship

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Sender History** | How well you know this sender (see values below) | equals · does not equal |
| **Is Known Contact** | Whether the sender exists in your contacts | is true · is false |
| **Trust Status** | The trust level of the sender in your contacts, or of anyone at their company's email domain (see values below) | equals · does not equal |

**Sender History** values:

<span class="mp-pill mp-pill--amber">First-time sender</span> (`cold`)
<span class="mp-pill mp-pill--blue">Have exchanged before</span> (`warm`)
<span class="mp-pill mp-pill--green">Regular contact</span> (`established`)
<span class="mp-pill mp-pill--gray">Unknown</span> (`unknown`)

**Trust Status** values:

<span class="mp-pill mp-pill--green">Trusted contact</span> (`allowlist`)
<span class="mp-pill mp-pill--red">Blocked sender</span> (`denylist`)
<span class="mp-pill mp-pill--gray">Not specified</span> (`normal`)

**Trust Status** goes by the sender's company domain, not only by their own entry
in **Contacts**. Free email providers, like `gmail.com`, `outlook.com`,
`hotmail.ca`, `yahoo.com.mx` or `t-online.de`, are the exception: there, only the
sender's own entry counts.

- **Trusted contact**: the sender, or anyone else in your contacts at the same
  company domain, is **Trusted (Allowlist)**. Trust `jane@acme.com`, and everyone
  who writes from `acme.com` matches. At a free email provider, only the person
  you trusted matches: trust one friend at `gmail.com`, and other Gmail senders
  don't. A trusted **Domain** entry for a free email provider never counts.
- **Blocked sender**: nobody in your contacts at that domain is trusted, and
  somebody at it is **Blocked (Denylist)**. Mail from the blocked sender
  themselves never reaches your rules: MailPrism stops before any rule runs,
  and archives the email if you screened that sender out. So this matches only
  the other people at that company domain: block `bob@acme.com`, and every
  other `acme.com` sender matches. Blocking one Gmail address doesn't touch
  other Gmail senders. A blocked **Domain** entry stops everyone at that
  domain before any rule runs, so then this matches nobody there.
- **Not specified**: neither of those.

To pick out particular people, like your clients, use **From (Email)** instead:
*equals* their full address, or *matches regex* `@acme\.com$` for everyone at
a company.

→ More on relationships: **[Contacts](../contacts/categories-and-relationships.md)**

---

## Content (sender volume)

How much a particular sender emails you — useful for spotting noisy senders.

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Sender Daily Volume** | Emails received from this sender per day | equals · does not equal · greater than · less than |
| **Sender Weekly Volume** | Emails received from this sender per week | equals · does not equal · greater than · less than |
| **Sender Monthly Volume** | Emails received from this sender per month | equals · does not equal · greater than · less than |
| **Total Email History** | Total emails ever exchanged with this sender | equals · does not equal · greater than · less than |

---

## Time-based fields

Match on *when* an email arrived — perfect for "only during work hours" or
"weekends only" automations.

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Email Age (Hours)** | How many hours ago the email arrived | greater than · less than |
| **Email Age (Days)** | How many days ago the email arrived | greater than · less than |
| **Received Time of Day** | The clock time it was received, 24-hour, in your time zone: `17:00` for before or after, a range like `09:00-17:00` for between | before · after · between |
| **Received Day** | Which day(s) it arrived (see values below) | is |

**Between** includes both ends, so `09:00-17:00` matches mail received at 09:00 and
at 17:00. An overnight range works too: `22:00-06:00` matches from 10 pm until
6 am. **Before** and **after** leave the time itself out.

**Received Day** values:

<span class="mp-pill mp-pill--gray">Weekdays (Mon–Fri)</span>
<span class="mp-pill mp-pill--gray">Weekend (Sat–Sun)</span>
<span class="mp-pill mp-pill--gray">Monday</span> … <span class="mp-pill mp-pill--gray">Sunday</span> (any single day)

:::note "Older than" conditions wait for the email
An **Email Age** condition using **greater than** is re-checked when the email
reaches that age, so the rule still runs on mail that was too new when it
arrived. It can still answer or forward that email, if it reached MailPrism within a day
of arriving in Gmail. The maximum is 365 days (8,760 hours). The same cap applies to
**greater than** on **Time Awaiting Reply** and **Time Since Last Message**.

If **Dry run mode** was on when the email arrived, when it was first checked or when this
later check came due, the check only logs what the rule would have done. The rule doesn't
catch up when you switch Dry run mode off. This doesn't cover times when you switched it off
before 31 December 2026. If the rule matches a newer email in the same
conversation, an action like **Archive** still takes the older ones with it, unless it has
a delay. **Move to Trash** takes only the email that matched.
:::

---

## AI analysis {#ai-signals}

These fields read MailPrism's AI analysis of the email and expose the result as a
condition. They need a plan that includes AI, or membership of a team workspace
whose owner is on a paid plan, with AI features turned on.

AI conditions don't spend AI credits: those pay for AI-written replies on
MailPrism's AI. The AI analysis they read counts toward your monthly **AI Analyses**
(on a paid team, the team's shared allowance), shown under **Settings → Billing**. One analysis of an email serves every AI condition in all your
rules, and an analysis your own AI key answers doesn't count. When this month's AI
Analyses run out, AI conditions work as they do without AI until the allowance
resets.

Without AI, these fields only see mail that Gmail itself
sorted into its **Social**, **Forums** or **Promotions** tab, except mail Gmail marked important or from someone you've emailed or a
contact you know.
That mail counts as automated, with **Low** urgency and the category **Social**,
**Newsletter** (Forums) or **Promotional**.

| Field | Matches on | Operators |
|-------|------------|-----------|
| **AI Category** | The AI-detected type of email (see values below) | equals · does not equal |
| **AI Urgency** | The AI-detected urgency level (see values below) | equals · does not equal |
| **AI Sentiment** | The AI-detected emotional tone (see values below) | equals · does not equal |
| **AI: Response Priority** | The AI's suggested response urgency (see values below) | equals · does not equal |
| **AI: Email Needs Response** | The AI thinks the email needs a reply from you | is true · is false |
| **AI: Requires External Action** | The AI detects an action outside email — sign in, approve, update payment, etc. | is true · is false |
| **AI: Sender Expects Reply** | The AI thinks the sender is expecting a reply | is true · is false |
| **AI: Is Automated Email** | The email is machine-generated with no human sender (receipts, alerts) | is true · is false |

**AI Category** values:

<span class="mp-pill mp-pill--gray">Personal</span>
<span class="mp-pill mp-pill--gray">Work</span>
<span class="mp-pill mp-pill--gray">Financial/Billing</span>
<span class="mp-pill mp-pill--gray">Newsletter</span>
<span class="mp-pill mp-pill--gray">Promotional</span>
<span class="mp-pill mp-pill--amber">Cold Email</span>
<span class="mp-pill mp-pill--red">Spam</span>
<span class="mp-pill mp-pill--gray">Social</span>
<span class="mp-pill mp-pill--gray">Notification</span>
<span class="mp-pill mp-pill--gray">Transactional</span>
<span class="mp-pill mp-pill--gray">System</span>
<span class="mp-pill mp-pill--gray">FYI</span>
<span class="mp-pill mp-pill--gray">Authentication</span>
<span class="mp-pill mp-pill--gray">Other</span>

Categories you've made yourself are listed first. **Cold Email** and **Spam** match the
AI's cold-outreach and spam checks rather than the category. There's no **Urgent**
or **Important** category: the AI never gives an email either one, so the list doesn't
offer them. For time-sensitive mail use **AI Urgency** · *equals* · **High**. A rule
saved earlier on Urgent or Important still shows it, marked *(the AI doesn't assign
this)*, and doesn't match. (On Pro and up, an Urgent or Important definition you've
edited in **Settings → AI Categories** works like a category of your own: it's listed
with them, and can match.) See **[Classification signals](../ai/classification.md#how-the-rule-builders-list-differs)**.

**AI Urgency** values:
<span class="mp-pill mp-pill--red">High</span>
<span class="mp-pill mp-pill--amber">Medium</span>
<span class="mp-pill mp-pill--green">Low</span>

**AI Sentiment** values:
<span class="mp-pill mp-pill--green">Positive</span>
<span class="mp-pill mp-pill--gray">Neutral</span>
<span class="mp-pill mp-pill--red">Negative</span>

**AI: Response Priority** values:
<span class="mp-pill mp-pill--red">Urgent</span>
<span class="mp-pill mp-pill--amber">High</span>
<span class="mp-pill mp-pill--gray">Normal</span>
<span class="mp-pill mp-pill--green">Low</span>

:::note Retired: AI: Thread State
The builder no longer offers **AI: Thread State** or **AI: Thread State
Confidence**, and a new or changed rule that uses them can't be saved. Older
rules that still contain one show it read-only as an **Unsupported condition**
that never matches — remove it. There's no direct replacement: the AI's judgement
of the thread now runs after rules, and feeds the tracking state. To act on that
state, use **[Response Status](#conversation-state)**, which matches the thread's
current tracking state (whatever set it).
:::

→ Learn what each signal means: **[AI features](../ai/overview.md)**

---

## Response tracking

Match on the state of the whole **conversation**, not just one message — and on
label changes that happen to it. See **[Response tracking](../tracking/overview.md)**.

### Conversation state

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Response Status** | The current tracking state of the thread (see values below) | equals · does not equal |
| **Last Sender** | Who sent the most recent message (see values below) | equals · does not equal |
| **Time Awaiting Reply** | Hours you've been waiting for a reply | equals · does not equal · greater than · less than |
| **Total Messages in Thread** | Total messages in the thread, all participants | equals · does not equal · greater than · less than |
| **Your Messages in Thread** | How many messages you have sent in the thread | equals · does not equal · greater than · less than |
| **Time Since Last Message** | Hours since the last message in the thread | equals · does not equal · greater than · less than |

**Response Status** values:
<span class="mp-pill mp-pill--red">Needs Response</span>
<span class="mp-pill mp-pill--amber">Awaiting Reply</span>
<span class="mp-pill mp-pill--blue">Pending</span>
<span class="mp-pill mp-pill--green">Resolved</span>
<span class="mp-pill mp-pill--blue">Snoozed</span>
<span class="mp-pill mp-pill--gray">Not Tracked</span>

:::note Needs Response includes Needs Action
**Needs Response** also matches threads in the **Needs Action** state — both mean the
ball is in your court. **Pending** matches FYI / monitor threads.
:::

**Last Sender** values:
<span class="mp-pill mp-pill--blue">User (Me)</span>
<span class="mp-pill mp-pill--gray">External Party</span>

### Recipient position

| Field | Matches on | Operators |
|-------|------------|-----------|
| **I'm in TO Recipients** | You are in the **To** field — a strong signal that action is needed | is true · is false |
| **I'm in CC Recipients** | You are in the **Cc** field — usually just FYI | is true · is false |

Only the Gmail address you connected counts here, not an alias like info@. For an alias in
**To**, use **To (Email)** · *contains* · that address.

### Label changes

These trigger on the moment a label is **added** or **removed**, which makes them
great for chaining automations off another rule's labelling. **Apply Label** and
**Remove Label** are never blocked by the 24-hour duplicate-action guard, so a
chained rule still fires.

On an email that was more than a day old when it reached MailPrism, a rule that starts
with a label change can still answer or forward it when you added or removed the label
yourself. Use a label that none of your rules adds or removes: on older mail, MailPrism
can't tell your change from a rule's, and doesn't answer or forward it.

:::caution Loop guard
If rules change the labels on one conversation 10 times within an hour —
usually two rules undoing each other — label-triggered rules pause for that
conversation until the hour is up, and you get a notification: **"Paused rules
that kept changing one email's labels"**. Check rules that add and remove the
same labels.
:::

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Gmail Label Added** | A specific Gmail label was just added (you pick the label) | equals · does not equal |
| **Gmail Label Removed** | A specific Gmail label was just removed (you pick the label) | equals · does not equal |
| **System Label Added** | A configured system label was added (see values below) | equals |
| **System Label Removed** | A configured system label was removed (see values below) | equals |
| **Tracking Label Added** | A specific tracking label was just assigned (you pick it) | equals · does not equal |
| **Tracking Label Removed** | A specific tracking label was just removed (you pick it) | equals · does not equal |
| **Has Tracking Label** | The thread currently has a specific tracking label (you pick it) | equals · does not equal |

**System Label** values (add and remove):
<span class="mp-pill mp-pill--red">Needs Response / Action Required</span>
<span class="mp-pill mp-pill--amber">Awaiting Reply</span>
<span class="mp-pill mp-pill--green">Resolved</span>

**Tracking Label Mode** has been retired the same way as AI: Thread State: older
rules show it as an **Unsupported condition** that never matches.

### Thread updates

| Field | Matches on | Operators |
|-------|------------|-----------|
| **Thread Has New Message** | The thread just received a new message | is true · is false |
| **New Message Direction** | Whether the new message was inbound or outbound (see values below) | equals · does not equal |

**New Message Direction** values:
<span class="mp-pill mp-pill--blue">Inbound (from others)</span>
<span class="mp-pill mp-pill--gray">Outbound (sent by me)</span>

---

## Operators by type

The operators a field offers depend on what kind of value it holds. The tables
above already list each field's exact set — this is the quick summary.

| Value type | Operators |
|------------|-----------|
| **Text** | equals · contains · starts with · matches regex — plus the **"does not"** version of each (not every text field offers all of them — see the tables above) |
| **Yes / No** | is true · is false |
| **Number / Duration** | equals · does not equal · greater than · less than (**Email Age** offers only greater than · less than) |
| **Time of day** | before · after (one time, `HH:MM`) · between (a range, `HH:MM-HH:MM`) |
| **Day** | is |

:::tip Regex for power users
`matches regex` unlocks precise patterns — for example, match invoice numbers
with `INV-\d{5}`, or any subdomain of a company with `.*@.*\.company\.com`.
Matching is case-insensitive, and extremely long or unsafe patterns are rejected
for performance.
:::

---

## Combining conditions

A rule's conditions are joined by one of three modes, and you can nest them into
groups for precise logic.

- **AND** ("all") — every condition must match.
- **OR** ("any") — any one condition is enough.
- **NOT** — the rule matches only when MailPrism could check the conditions and none
  of them are true. When it can't tell, NOT doesn't match. With an AI condition, for
  example, it can't tell when the AI was less sure than your **AI confidence cutoff**,
  if you turned that on. Without AI, it can't check an AI condition for most mail:
  [AI analysis](#ai-signals) says which mail it still knows.
- **Groups** — nest conditions to express exactly what you mean, for example:

  > *(Sender History is `cold` **AND** AI Category is `Cold Email`)*
  > **OR**
  > *(Subject contains "unsubscribe")*

Groups can be nested several levels deep, and each level shows a different color
in the builder so the structure stays readable.

## What's next

- **[How rules work](./overview.md)** — priority, stop-processing, and timing.
- **[Actions reference](./actions.md)** — every action and its options.
- **[Rule library](./library.md)** — start from a ready-made template.
