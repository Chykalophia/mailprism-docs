---
sidebar_position: 2
title: Rule Logs & Undo
description: The line-by-line history of every rule execution — what matched, the actions taken, the AI's reasoning, how to undo a rule's changes, and how to keep a rule off one sender.
---

# Rule Logs & Undo

The **Rule Logs** are your audit trail: a detailed history of every rule execution
on your emails. Where **[Analytics](../analytics.md)** shows the totals, this page
shows *exactly* what happened to each email — and lets you **undo** a rule's changes,
or undo them and **leave that sender out** of the rule from then on.

<Screenshot
  src="/img/screens/analytics/rule-logs.webp"
  alt="Rule Logs: total executions, matched, actions executed and undone, filters, and execution history entries with Undo buttons"
/>

Open it from the **Rule Logs** button on the Analytics page. While **MailPrism is only
watching**, the list shows what your rules, the built-in filters and Spam Protection would
have done with each new email. None of it has happened, so there is nothing to undo.

## Summary stats

Four cards across the top summarize your history:

| Stat | What it counts |
|------|----------------|
| **Total Executions** | Every recorded rule run. |
| **Matched** | Runs where the rule's conditions were met. |
| **Actions Executed** | The total number of actions carried out. |
| **Undone** | How many executions you've undone. |

## Filters

Narrow the list down with any combination of:

- **Rule** — show only executions from one rule.
- **Status** — All, Matched, or Not matched.
- **From Date** / **To Date** — limit to a date range.
- **Search** — match by email subject or sender.

Use **Clear filters** to reset everything. You can also arrive here pre-filtered from
a link elsewhere in the app (for example, jumping straight to the history for one
email).

## Log entries

Each entry is one email that rules ran against. The row shows:

- The email **subject** and **sender**.
- **When** it ran.
- How many rules **matched** (for example, *"2 of 5 rules matched"*).
- An **AI analyzed** marker if AI was involved.
- A short summary of the **actions** taken (with a *+N more* badge if there were many).
- An **Undone** badge if you've already reverted it.

### Expand for the full story

Open an entry with the arrow on its right. For **each rule** that ran against the email you'll see:

- A **Matched / Not Matched** badge and the rule's name.
- **Why it matched** — the conditions that passed.
- **What did not match** — the conditions that didn't.
- **What it did** — which actions ran, and which didn't. An action that was held back says
  **not done**, with the reason.

### AI reasoning & feedback

When a rule used AI, the expanded view includes an **AI Analysis** panel with:

- The AI's **classification** and a **confidence** percentage.
- The **reasoning** behind the decision, in plain language.
- **Was this helpful?** — a thumbs-up / thumbs-down so you can tell MailPrism when the
  AI got it right or wrong. Your feedback helps tune future decisions.

See **[AI features](../ai/overview.md)** for more on how MailPrism reads your email.

## Undo

If a rule did something you didn't want, you can **undo** it — MailPrism reverses the
changes **that rule** made to the email.

When an execution can be undone, an **Undo** button appears on its row, usually with
**[Undo + leave sender out](#undo--leave-sender-out)** beside it. If a run can't be
undone (see below), there's no button. After you undo, the entry is marked
**Undone** and the **Undone** stat goes up.

### What Undo reverses

Undo reverses these actions:

- **Apply Label** / **Remove Label** (your own labels and Gmail's system labels)
- **Mark as Read** / **Mark as Unread**
- **Mark as Important** / **Not Important**
- **Archive** (puts the email back in your inbox)
- **Add Star** / **Remove Star**

If the rule acted on the whole conversation, undo acts on the whole conversation too.

Undo only reverses what *that rule* changed — it leaves alone anything another rule
did, and anything you changed yourself since.

Response-tracking labels (like Needs Action or Awaiting Reply) are left alone —
those follow the conversation's current **[tracking state](../tracking/overview.md)**.

### The grace period

Undo is only available for a limited time after a rule runs. The window is the
**undo grace period** in your workspace's **safety settings** — **48 hours by
default**, and adjustable by a workspace owner or admin.

Once that window passes, the execution can no longer be undone.

:::note Where to change it
Change it in **Settings → Rule Defaults & Safety → Undo Settings** (24, 48 or 72 hours).
:::

### What can't be undone

| Limitation | Why |
|------------|-----|
| **Irreversible actions** — **Move to Trash**, **Move to Spam**, **Send Auto-Reply**, **Forward Email**, **Unsubscribe from Sender** | If any of these ran in an execution, the whole execution has no Undo button — a sent or forwarded message can't be recalled, and a spam move has already reached Gmail's spam filter (rescue the email with **Not spam** in Gmail). |
| **Side effects that stay** — **Create Draft Reply**, **Send Me a Notification Email**, tracking actions, nudge and reminder flows | These don't block undo, but undo doesn't reverse them: the draft stays, the notification was already sent, and tracking follows the conversation. |
| **Nothing to reverse** | If the rule didn't change anything undo can restore, there's no button. |
| **Already undone** | An execution can only be undone once. |
| **Past the grace period** | The undo window has closed (see above). |
| **The email no longer exists** | If the message was permanently deleted, there's nothing to restore. |

:::tip One undo per email at a time
After you undo one rule on an email, refresh the page to undo another rule on the same
email.
:::

## Undo + leave sender out

Use this when a rule or built-in filter acted on mail from someone it should leave
alone: a client's email archived by **Filter cold emails**, say. **Undo** fixes that
one email. **Undo + leave sender out** fixes it and stops the same rule doing it
again to that sender.

### Where it shows

On an entry's row, beside **Undo**, when the rule behind that Undo still exists. No
**Undo** button means no **Undo + leave sender out** either: the same limits apply
(see **[What can't be undone](#what-cant-be-undone)**). Hover over the button to see
which rule it will change.

So when **Filter cold emails** is set to send pitches to **Spam**, its entries have
neither button. Rescue the email with **Not spam** in Gmail, then
**[leave the sender out by hand](#leave-a-sender-out-by-hand)**.

### What it does

Two things, in this order:

1. **It undoes that rule's changes to the email**, exactly as **Undo** does (see
   **[What Undo reverses](#what-undo-reverses)**). If the rule archived the email,
   it goes back to your inbox. Anything another rule, or you, changed stays as it is.
2. **It adds one condition to that rule:** **From (Email)** · **does not equal** ·
   the sender's address. From then on the rule never acts on mail from that address.
   This works on built-in filters too, such as **Filter cold emails**, without
   turning on **Advanced rule controls**.

A message confirms both, for example: *Put back. "Filter Cold Emails" will now leave
out client@example.com.* If the rule already left that address out, the message
says so and the rule isn't changed again.

If the undo itself fails, the rule isn't touched. If the email is put back but the
rule can't be changed, you'll see *Put back, but "&lt;rule&gt;" could not be
changed.* The entry is now undone, so neither button shows on it again:
**[leave the sender out by hand](#leave-a-sender-out-by-hand)**.

### Leave a sender out by hand

When there's no button to click but the rule still exists, add the same condition
yourself:

1. Go to **Rules** and open the **All · History** tab. For a built-in filter, such
   as **Filter cold emails**, first turn on **Advanced rule controls** there.
2. Find the rule. In the list and in Rule Logs, the cold email filter is called
   **Filter Cold Emails**. Open its menu and choose **Edit Rule**.
3. Look at the buttons at the top of the conditions: **ALL**, **ANY** or **NOT**.
   Which one is highlighted decides what to do next.
   - **ALL** (the built-in filters, Filter Cold Emails included, start this way): click
     **Add Condition** and add **From (Email)** · **Does Not Equal** · the
     sender's address. Save.
   - **ANY** or **NOT**: don't add the condition at the top level. Under ANY, it
     would let the rule act on every email *not* from that sender, which is
     nearly all your mail. Under NOT, it flips its meaning. Instead, rebuild
     the rule the way the button does:
     1. Click **Add Condition Group**, and set the new group to what the top
        was (**ANY** or **NOT**). The group starts with one blank row,
        **From (Email)** · **Contains**: use it for the first old condition,
        or remove it with its trash icon. The rule won't save with it blank.
     2. Add the rule's existing conditions again inside that group, then
        remove them from the top level. If the top level also holds groups,
        move those too: rebuild each one inside the new group with
        **Add Sub-Group**, set each rebuilt sub-group to the old group's
        **ALL**, **ANY** or **NOT** (a new one starts as ALL), then remove
        the old group from the top level. Groups go at most three levels
        deep, so if **Add Sub-Group** isn't there for a group you need to
        rebuild, leave without saving: this rule can't take the sender
        condition by hand.
     3. Switch the top to **ALL**, and add **From (Email)** · **Does Not
        Equal** · the sender's address there, beside the group.
     4. Read the conditions through once more before you save: the top is ALL,
        it holds the sender condition and the group, and the group holds the
        rule's old conditions and groups under its old setting.

See **[Conditions](../rules/conditions.md)** for more on conditions.

### Good to know

- **One exact address.** The rule leaves out that address only, not the sender's
  whole domain. Mail from a colleague at the same company, or from the sender's
  other address, can still be caught.
- **One rule.** Only the rule on that entry changes. Other rules, Spam Protection
  and Gmail's own filters don't. To keep Spam Protection away from someone, mark
  them **Trusted (Allowlist)** in **[Contacts](../contacts/categories-and-relationships.md)**.
  Trusted also keeps **Filter cold emails** away from them, unless you've marked that
  sender as cold.
- **Choose before you click.** An entry can be undone only once. If you already
  clicked **Undo**, the entry no longer offers **Undo + leave sender out**:
  [leave the sender out by hand](#leave-a-sender-out-by-hand).
- **Several rules on one email.** Both buttons act on one rule's changes at a time.
  Refresh the page to undo, or leave the sender out of, the next one.
- **Changing your mind.** Open the rule from **Rules**, choose **Edit Rule**, and remove
  the **From (Email)** condition. A built-in filter is only editable once you turn on
  **Advanced rule controls** in the **Rules → All · History** tab. Otherwise you can
  only switch the filter off in the **Built-in** tab.

---

← Back to **[Analytics](../analytics.md)** · See also **[Per-rule analytics](./per-rule-analytics.md)**
