---
sidebar_position: 5
title: Notifications
description: Control in-app alerts, the daily email digest, and per-category notification preferences.
---

# Notifications

Decide how and when MailPrism updates you — in the app, by email digest, or both.
Everything lives under **Settings → Notifications**. Use **Save Changes** to
apply your edits.

<Screenshot
  src="/img/screens/notifications/settings.webp"
  alt="Settings → Notifications: In-App Notifications, Email Digest and Category Preferences"
/>

---

## In-app notifications

The **In-App Notifications** toggle turns the in-product notification feed on or
off. When it's on, MailPrism shows alerts inside the app for activity and updates
as they happen.

---

## Email digest

An email digest is a periodic **summary** email — separate from immediate alerts.
Choose a frequency:

| Option | What you get |
|--------|--------------|
| **No digest emails** | No summary emails. (Immediate per-category alerts are still available — see below.) |
| **Daily digest** | A summary every day at your chosen time. |

:::note Weekly digests are paused
The weekly digest and the weekly activity report are temporarily unavailable, so
they don't appear on the page. If you chose **Weekly** before, your choice is kept
(none of the options shows as selected) and applies again once weekly digests return.
:::

### Delivery time & timezone

When the digest is set to Daily, a **Delivery time** dropdown appears. The times are
shown in **your local time zone**, which is named beneath the dropdown.

Digests go out on the hour in UTC. If your time zone is offset by a half hour (for
example, India), the dropdown shows the **actual** half-hour times the digest will
arrive.

---

## Category preferences

Open **Category Preferences → Show advanced settings** to fine-tune notifications
per category. For each category you can independently toggle:

<Screenshot
  src="/img/screens/notifications/settings-categories.webp"
  alt="Category Preferences expanded, with In-app and Email switches for each category"
/>

- <span class="mp-pill mp-pill--blue">In-app</span> — whether it appears in the
  in-product feed.
- <span class="mp-pill mp-pill--violet">Email</span> — whether it triggers an
  immediate email alert.

The categories are:

| Category | Covers |
|----------|--------|
| **Rule problems and AI replies** | A rule that couldn't finish, rules paused at your action limit, older mail left unsorted after an upgrade, and replies or drafts the AI sent or wrote for you later. |
| **AI decisions to double-check** | When a rule's AI marks an email important or moves one to Trash. |
| **Tracking** | A tracked email that was resolved for you because it was deleted or moved to Spam. Sent only if you chose **Notify then resolve** in **Settings → Tracking Labels**. |
| **Suspicious senders** | An email skipped because its sender's domain failed the legitimacy check. |
| **Label conflicts** | Rules turned off because you turned off sync for the Gmail account whose labels they use, or disconnected it. |
| **Connection problems** | A Gmail account that needs reconnecting. |
| **Billing** | Changes to who pays for a workspace. |

:::tip Turn off email, keep in-app
Set a category's **Email** toggle off but leave **In-app** on to keep seeing it
in the app without filling your inbox.
:::

---

## Good to know

- Email digests are sent to your **primary email address**.
- A digest of **No digest emails** still allows immediate per-category email
  alerts — the two settings are independent.

---

## What's next

- **[Workspaces & Teams](./workspaces-and-teams.md)** — manage members and roles.
- **[Billing & Plans](./billing.md)** — billing-related notifications and your
  plan.
- **[Response tracking](../tracking/overview.md)** — the follow-up states
  behind **Tracking** notifications.
