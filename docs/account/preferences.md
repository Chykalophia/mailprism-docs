---
sidebar_position: 8
title: Preferences
description: Dashboard widgets, date & time formats, rule scheduling, safety limits, and forwarding addresses.
---

# Preferences

The settings that tune *how MailPrism behaves day to day* — your dashboard layout,
how dates and times appear, when your rules run, the safety limits around
automation, and where emails can be forwarded.

:::note Other settings have their own pages
Looking for theme, density, and font size? See **[Appearance](./appearance.md)**.
For pattern learning, image blocking, and data export, see
**[Privacy & Data](./privacy-and-data.md)**.
:::

---

## Dashboard preferences

Under **Settings → Dashboard**, control what your dashboard shows.
These are saved **locally in your browser**.

<Screenshot
  src="/img/screens/account/dashboard-prefs.webp"
  alt="Settings → Dashboard: widget visibility switches, layout density and auto-refresh"
/>

### Widgets

Show or hide each widget:

- **Recent Activity** — a feed of recent email processing and rule executions.
- **Quick Actions** — shortcuts to common tasks.
- **AI Insights** — cards for your most recent AI activity, like emails archived, urgent
  mail flagged, or spam blocked. See **[AI Insights](../ai/insights.md)**. **On by default.**
- **Rule Performance** is listed as
  <span class="mp-pill mp-pill--gray">Coming Soon</span> and can't be toggled yet.

### Layout & auto-refresh

- **Layout Density** — **Compact** (more content, less spacing) or **Comfortable**
  (balanced spacing).
- **Enable auto-refresh** — keep dashboard data current automatically, and choose a
  **Refresh Interval** when it's on.

→ What each widget shows: **[Your dashboard](../getting-started/dashboard.md)**

---

## Date & time

Under **Settings → Date & Time**, set how dates and times appear throughout
MailPrism. A **Preview** card shows the result live. These settings are **saved to
your account** and apply across all your devices — they don't change how emails are
sent or received.

<Screenshot
  src="/img/screens/account/date-time.webp"
  alt="Settings → Date & Time: a preview, time zone and date format choices"
/>

- **Timezone** — auto-detected from your browser; change it to view times in a
  different zone. Used by features like [quiet hours](#quiet-hours).
- **Date Format** — many options, from `MM/DD/YYYY` and `DD/MM/YYYY` to long and
  ordinal styles like *January 16th, 2026*.
- **Time Format** — **12-hour** (2:30 PM) or **24-hour** (14:30).
- **First Day of Week** — **Sunday** or **Monday**, affecting weekly calendars and
  date pickers.

---

## Scheduling

Under **Settings → Rule Defaults & Safety**, the **Quiet Hours** and **Execution
Settings** cards control *when* and *how* your rules run. Changes take effect
immediately after saving.

### Quiet hours

Turn on **Enable Quiet Hours** to pause rule processing during a set window (for
example, overnight). Pick a **Start time** and **End time**. Mail that arrives during
quiet hours is **held**, and rules and tracking process it shortly after the window
ends — within about 15 minutes. Mail held for more than 7 days is dropped without
being processed. The window uses your timezone from [Date & Time](#date--time).

### Execution settings

| Setting | What it controls |
|---------|------------------|
| **Catch-up frequency** | **Every scheduled run (as often as your plan allows)**, **Scheduled catch-up at most once per hour**, or **Scheduled catch-up at most once per day** — paces MailPrism's scheduled catch-up run |
| **Cooldown** | The least time, in minutes, between two catch-up runs |
| **Max catch-up runs per hour** | The most scheduled catch-up runs in an hour. New mail doesn't count toward it |

:::note Catch-up frequency doesn't hold back new mail
New mail is processed as it arrives, whatever **Catch-up frequency** says (outside
quiet hours, which hold it until they end). See
**[How often rules run](../rules/overview.md#how-often-rules-run)**.
:::

---

## Safety

Under **Settings → Rule Defaults & Safety**, set the guardrails around automation.
While you're building new rules, **Dry run mode** on the same page lets you see what they
would do before they change anything. See **[Preferences & tuning](../ai/preferences-tuning.md)**.

### Execution limits

- **Max emails per execution** — the most emails you can run a rule on at once by hand
  (recommended: 50). If you pick more, the run doesn't start. It doesn't affect new mail.
- **Daily action limit** — how many actions all rules in the workspace may take in a day,
  from **1** to **10,000**. Days start at midnight UTC.
- **Hourly action limit** — the same for any 60 minutes, from **1** to **1,000**.

Actions are counted, not emails: labeling and archiving one email is two. The page shows
the usual limit for your plan. It applies until a workspace owner or admin sets another
number.

On every plan the lowest limit is `1`; `0` isn't accepted.

When an action limit is reached, your rules pause and you get a notification (at most one
a day for each limit), unless you've turned those off. Email that arrives during the pause
stays in your inbox, and your rules don't sort it later. After the daily limit, rules start again at midnight UTC. After the hourly limit, they start again as
the earlier actions get more than an hour old. Actions that can't be undone, such as
trashing or forwarding, can pause sooner. The page shows when.

### Confirmations

- **Confirm critical actions** and **Require approval for bulk actions** — these two
  switches don't do anything yet. Your rules run without asking you first, whichever way
  they're set. To watch your rules before they act, use **Dry run mode**. It holds all
  your rules, the built-in filters, spam protection, and your vacation and after-hours
  replies, not just the new rule. Actions with a delay that were already waiting when you
  turned it on, such as **Archive** set to wait 3 days, still happen, and follow-ups that had
  already started are still sent. A rule that waits until an email is old enough, such as
  "older than 3 days", doesn't act if that time comes while it's on, and doesn't catch up
  later. Reply labels that are already in your Gmail keep following your conversations.

  When you turn **Dry run mode** off, or press **Start sorting** on the dashboard, mail that
  arrived while it was on stays where it is, unless you run a rule on it yourself. A few
  things can still move it:

  - A new reply matches a rule. An action like **Archive** then takes the whole conversation,
    older emails included, unless it has a delay. **Move to Trash** takes only the new reply.
  - You change a label on it in Gmail, and a rule starts on that label.
  - You turned **Dry run mode** off before 31 December 2026. A rule that waits until an email
    is old enough can still act on email from that time.

  So before you turn **Dry run mode** off, look through the **Rule Logs** and switch off
  every rule and filter that you don't want to act. To check a single rule, use its
  **Preview Rule** card: see **[Testing rules](../rules/testing.md)**.
- **Prevent duplicate actions** — block the same action on the same email within 24
  hours. **Apply Label** and **Remove Label** are never blocked, so rules can chain
  off each other's labels.

### Domain legitimacy gate

A spam and cost guard that runs **before AI**. When enabled, MailPrism skips emails
from sender domains that don't resolve — or, optionally, have no reachable website.

- **Check DNS** — block when the domain doesn't resolve at all.
- **Check website** — stricter; also block when the domain has no website. *(May
  false-positive on legitimate email-only domains.)*
- **Action when blocked** — **Label** (keep in inbox), **Archive** (remove from
  inbox), or **Trash** (recoverable in Gmail for 30 days). For the Label action you
  can set the **Label name**.

### Spam protection

The **Spam Protection** card catches obvious spam before AI runs, and learns from what
you mark as spam in Gmail.

- **Catch spam automatically** — **On by default.** Catches mail from senders you
  reported as spam, and *fake follow-ups*: a stranger you never wrote to, sent to
  "undisclosed recipients", posing as a reply or carrying an unsubscribe link. Someone
  you've written to is caught only if you reported them as spam. A sender you marked
  **Trusted** in **Contacts** is never caught.
- **What to do with caught email** — **Archive (keep it, out of the inbox)**, which is
  where you start if you're new to MailPrism; **Move to Spam (Gmail deletes it after 30
  days)**, which also tells Gmail and helps its own filter; or **Label only (keep it in the
  inbox)**. If you connected Gmail to MailPrism before 30 December 2026 and haven't changed
  this, it's **Move to Spam**.
- **Treat repeat cold outreach as spam** — catches a sender whose emails AI has flagged as
  cold outreach twice, for 90 days after the last flag (needs AI). It starts **off** if you're new to MailPrism, and then
  those emails go through your rules and filters like any other. If you connected Gmail to
  MailPrism before 30 December 2026 and haven't changed it, it's **on**.
- **Label for caught email** — added to every caught email so you can find them,
  including in Spam. Default: `MailPrism/Spam`.
- **Learn from my spam clicks** — **On by default.** When you mark an email as spam in
  Gmail, future mail from that sender is caught too. Moving one of MailPrism's catches
  out of Spam tells it that sender is fine. Moving an archived catch back to the inbox
  doesn't, so mark that sender **Trusted** in **Contacts** instead.

**Learned senders** lists the senders it has learned, each with a **Forget** button.
**Caught in the last 30 days** lists recent catches with the reason for each.

### Undo grace period

- **Undo grace period** (in **Undo Settings**) — how long automated actions can be
  reversed: **24**, **48**, or **72 hours**. During this window you can undo most
  label, archive, and read/unread changes from your logs. A run that sent or forwarded an email,
  moved it to Trash or Spam, or unsubscribed you can't be undone, and its other changes
  stay too.

→ Reverse a rule's changes: **[Rule Logs & Undo](../analytics/rule-logs-and-undo.md)**

---

## Forwarding addresses

Under **Settings → Forwarding Rules**, manage the addresses your rules can forward email
to. (Set up the forwarding action itself in your rules.)

### Adding and verifying

- **Add Address** with an email and an optional nickname. MailPrism emails a
  **6-digit verification code** to that address. The code expires after an hour.
- An address **must be verified** before it can receive forwarded mail. Click **Enter
  code** next to the address and type the code from that email. Use **Resend
  code** for a new code. Five wrong guesses lock the code until you request a
  new one.
- Toggle an address on or off, send a **test** forward (it carries no attachments), or
  remove it.

### Forwarding settings

- **Max forwards per day** and **Max forwards per hour** — rate limits to prevent
  abuse.
- **Include original headers** — preserve the original sender info and metadata.
- **Subject tag prefix** — an optional tag prepended to forwarded subjects, such as
  `[FWD]`.

:::warning Forward responsibly
A rule's forward sends the whole email by default, with its attachments, up to Gmail's 25 MB
limit. A file that doesn't fit is left out. To send only the text, turn off
**Include attachments** in the rule's **Forward Email** action. Only forward to addresses
you trust and have permission to share with.
:::

---

## Related

- **[Appearance](./appearance.md)** — theme, density, and font size.
- **[Privacy & Data](./privacy-and-data.md)** — learning, image blocking, and data export.
- **[How rules work](../rules/overview.md)** — execution model and timing.
- **[Rule Logs & Undo](../analytics/rule-logs-and-undo.md)** — reverse automated actions.
