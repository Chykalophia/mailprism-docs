---
sidebar_position: 4
title: Building Rules with AI
description: The AI Rule Drafter — describe an automation in plain language, review the draft, and create the rule. It's where Create Rule opens.
---

# Building Rules with AI

Not sure how to translate "archive every newsletter from TechCrunch" into conditions
and actions? The **AI Rule Drafter** does it for you: you describe what you
want in plain language, and it builds a complete rule — conditions, actions, and all —
that you review before it's created.

**Create Rule** opens on the AI drafter. Describe what you want, review the draft, then
create it — or switch to **Rule builder** to set conditions yourself.

:::info Plans and AI
The drafter uses AI, so it needs a paid plan (Personal and up) and AI turned on in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI: on Free, the
drafter shows an upgrade prompt, and **Rule builder** works as usual. A Free member
of a team workspace whose owner is on a paid plan uses that team's AI.
:::

## How it works

Go to **Rules → Create Rule**. The page opens with the drafter; the toggle at the top
switches between **Describe it** (the drafter) and **Rule builder**.

<Screenshot
  src="/img/screens/rules/drafter.webp"
  alt="The AI Rule Drafter dialog with example prompts and a box to describe what you want to automate"
/>

The drafter is a short conversation. You type what you want; it replies with a
**rule draft** you can read, refine, and turn into a rule.

1. **Describe your goal.** Type something like *"Forward receipts to my accountant"*
   or *"Auto-label invoices and skip the inbox."*
2. **Read the draft.** The AI returns a draft showing the **conditions** (the *when*)
   and **actions** (the *what*) it chose, plus a name and description.
3. **Refine if needed.** If it's not quite right, just say so — *"only from
   gmail.com addresses"* or *"label it Finance instead."* The drafter keeps the
   conversation context and updates the draft.
4. **Check the preview.** Under the draft, MailPrism checks it against your recent
   email: *"Would have matched N of your last M emails"*, with a few of the emails it
   would have caught. No rule actions run; the preview only checks which emails would match. Drafts that use AI conditions show
   a **Preview matches** button instead, since each email checked uses AI.
5. **Create it.** Click **Create (Off)** to save it as a normal rule. Rules from the
   drafter are created **off**; the confirmation offers **Turn on**, or use the toggle on
   the **Rules** page. Click **Edit Details** instead to open the draft in the rule
   builder and check every field first.

<WatchingNote />

:::note When Create (Off) is unavailable
If a draft is missing conditions or actions, only **Edit Details** is available. A
draft is also blocked when it wouldn't work as written — the problems are listed under
it. Tell the drafter what to change, or use **Edit Details**.
:::

## Start from an email

Open any email and click **Make a rule** at the top. **Create Rule** opens on the
drafter with that email as the example, so you can describe what to do with mail
like it.

## Refining a draft

The drafter remembers the conversation, so you can shape the rule in steps instead of
getting it perfect on the first try.

| You say | What it does |
|---------|-----------------------|
| *"Also archive it"* | Adds an **archive** action to the existing draft. |
| *"Only during work hours"* | Adds a **business hours** condition. |
| *"Use the Finance label, not Receipts"* | Changes the label in the action. |
| *"Match any of these, not all"* | Switches the condition logic to **OR**. |

## What it can build

The drafter uses most of the conditions and actions in the rule builder. Good things to
ask it for:

- **Filing** — label and archive newsletters, receipts, or notifications.
- **Routing** — forward certain mail to a teammate or another verified address.
- **Prioritizing** — star or mark important email from specific people.
- **Follow-ups** — label an email *Follow up* after 3 days, unless you reply first.

The drafter can't add actions that write or send a reply, or start a nudge. To
have a rule write or send a reply, switch to **Rule builder** and add
**[Create Draft Reply or Send Auto-Reply](./actions.md#replies--sending)**. To follow up
with someone, press **[Nudge](../tracking/nudges-and-reminders.md)** on the email you sent.

For every field and action a rule can use, see the
**[Conditions reference](./conditions.md)** and **[Actions reference](./actions.md)**.

## Once a rule exists

However a rule is created — by the drafter or in the rule builder — it's a normal
rule. You can:

- **[Test it](./testing.md)** against your recent email to confirm it matches what
  you expect.
- **[Scope it to specific accounts](./multi-account.md)** if you have more than one
  Gmail account connected.
- Edit, disable, or delete it any time from the **Rules** list.

:::caution Always review before relying on a rule
An AI-drafted rule comes from your words — it doesn't read your mind. Check the
conditions and actions (and run a quick test) before you rely on it,
especially for rules that archive, forward, or delete mail.
:::

→ Next: **[Testing rules](./testing.md)**
