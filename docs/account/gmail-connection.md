---
sidebar_position: 2
title: Managing Your Gmail Connection
description: Manage connected Gmail accounts — set primary, per-account sync, labels, permissions, exemptions, processing, and reconnecting.
---

# Managing Your Gmail Connection

Your Gmail connection is what makes everything else possible. Once you've
connected an account, you manage it under **Settings → Gmail Accounts**.

:::tip New here?
For first-time setup — the OAuth flow, what each permission means, and adding
multiple accounts — start with **[Connecting Gmail](../getting-started/connecting-gmail.md)**.
This page covers the *ongoing* side: managing accounts you've already connected.
:::

## Connected accounts

**Settings → Gmail Accounts** lists every account you've connected. Each row shows the
account, its status badge, and when it last synced.

| Badge | Meaning |
|-------|---------|
| <span class="mp-pill mp-pill--blue">Primary</span> | Your default account for actions that need one. |
| <span class="mp-pill mp-pill--green">Connected</span> | Connected and syncing normally. |
| <span class="mp-pill mp-pill--amber">Inactive</span> | Connected, but sync is turned off. |
| <span class="mp-pill mp-pill--red">Disconnected</span> | Access expired or was revoked — needs reconnecting. |

The page also shows **how many accounts you've used** against your plan's limit. If
you've hit it, you'll see an **Upgrade for more** link. (Limits live on the live
billing page — see **[Billing](./billing.md)**.)

### Set a primary account

One account is your **Primary**. To change it, click **Set Primary** on any other
connected account.

---

## Per-account sync

You can pause processing for one account without disconnecting it. There are two
controls, depending on the account's state:

<Screenshot
  src="/img/screens/account/gmail-account.webp"
  alt="Settings for one connected Gmail account"
/>

- **Sync toggle** — under **Sync Settings**, each account has its own switch.
  Turn it **off** to stop automatic syncing and processing for that account; turn
  it back **on** to resume. A paused account shows the **Inactive** badge.
- **Reactivate** — if an account is showing **Inactive**, click **Reactivate** on
  its row to switch sync back on.

Your rules are kept, and they don't run on a paused account until sync is back on.
One exception: when you turn sync off, a rule that adds or removes a label found only
in that account is switched off, and MailPrism sends you a notification naming it.
Switching sync back on doesn't switch it on again; turn it back on in **Rules**.

---

## Labels

MailPrism keeps a synced copy of your Gmail labels so your rules and label picker
stay current. You can manage labels from the accounts list or from an account's
detail page.

### Sync labels

Click **Sync Labels** on a connected account to pull the latest labels from Gmail.
Use this after you make a label with **Create Label**, or create or rename labels
in Gmail, so MailPrism catches up and rules can pick them. A rule page that was
already open shows the new labels only after a reload, which clears anything you
haven't saved.

### Create a label

Click **Create Label** (on the row, or **Add Label** on the account detail page),
then type a name. Use `/` to nest — for example, `Clients/Acme` creates an *Acme*
sub-label under *Clients*. The label is created directly in Gmail.

### Edit or delete a label

On an account's **detail page** (click the account row), the **Gmail Labels**
section lists your custom labels with an email count for each. From here you can:

- **Edit** a label's name or color.
- **Delete** a label. Emails currently carrying it lose the label, but the emails
  themselves stay in Gmail. If you delete one of MailPrism's reply tracking labels,
  MailPrism makes it again, unless it's only watching.

:::note System labels aren't shown
Gmail's built-in labels (Inbox, Sent, Spam, and so on) aren't editable here — only
your own custom labels appear.
:::

---

## Account permissions

The **Permissions Info** note on the Gmail page summarizes the access MailPrism
uses. MailPrism requests these Google permissions at connection time:

| Access | What it's for |
|--------|---------------|
| **Read and modify mail** | Read senders, subjects, and content to match rules and power AI analysis; apply/remove labels, archive, star, and mark read/unread when a rule matches. |
| **Manage labels** | Create and manage the labels your rules apply and the labels MailPrism uses for tracking. |
| **Send mail** | Used when you send or reply from MailPrism, and when a feature you turned on sends on your behalf — forwarding, auto-replies, auto-responders, nudges, and unsubscribe requests sent by email. MailPrism sends only what you write or set up, with one exception. If you give other people in your workspace **Read & Write** or **Full Control**, or **Write** or **Control** under **Individual Access**, their rules can send from it too: replies, follow-ups on emails you sent, and forwards to an address you've verified. |
| **Email & profile** | Identify which Google account you connected and show your name in settings. |

Calendar access is **separate and optional** — you grant it only if you opt into
features that use it. You can review or revoke all access anytime from your
**[Google Account permissions](https://myaccount.google.com/permissions)**.

→ Full permission detail and the OAuth flow: **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

---

## Sharing an account (workspaces)

If you work in a team, an account's **detail page** lets the owner control who can
use it. A newly connected account starts out as **Workspace**, with **Read only**
access for every member, until you change it. See
**[Who can see an account you connect](../getting-started/connecting-gmail.md#who-can-see-an-account-you-connect)**.

- **Visibility & Access** — make the account **Private** (only you and people you
  grant) or **Workspace** (visible to all members), and set the default access
  level for workspace members.
- **Individual Access** — while the account is **Private**, add single members and give
  them **Read**, **Write** or **Control** access. You can change their level or remove them
  at any time. A person's own level counts instead of the default.

With **Read only**, members can see the account's rule history. For each email that rules
checked, that includes the sender, recipients, subject and date, which conditions matched,
and what the rules did. Where AI ran, it also includes the AI's summary and its other
findings, such as category, urgency, tone and whether a reply is needed. History from before
you shared the account is included. Members can also see the account's name and addresses,
its rules and its activity counts.

With **Read & Write** or **Full Control** (**Write** or **Control** under **Individual
Access**), rules they make also act on the account's mail. At every level, only you can open
the emails, or send by hand from the account in MailPrism.

If someone loses the access that lets their rules act on the account, actions that those
rules had waiting are canceled when they come due.

→ More on teams: **[Workspaces & Teams](./workspaces-and-teams.md)**.

---

## Per-account activity, rules & exemptions

Open an account's **detail page** (click its row in **Settings → Gmail Accounts**) for a
full picture of that mailbox:

- **Rules** — every custom and system rule that applies to this account, with a
  shortcut to create a new one.
- **Tracking Exemptions** — a read-only list of exemptions affecting this account
  (both workspace-wide and account-specific), so you can answer *"why isn't this
  email being tracked?"*. Edit them from **Settings → Tracking Profile**.
- **Recent Activity** — access changes and rule executions for the account.
- **Analytics** — activity stats for the account.

---

## Email processing

The **Email Processing** card (at the bottom of **Settings → Gmail Accounts**) controls
*how* incoming mail is handled across your accounts:

- **Processing Delay** — wait a short time before processing, so Gmail can apply
  its own spam and category labels first. This can also reduce AI costs by letting
  Gmail filter unwanted mail before MailPrism looks at it.
- **Skip Gmail-detected spam** — don't process anything Gmail has already marked
  as spam.
- **Skip promotional emails** — don't process messages in Gmail's Promotions or
  Social tabs.

Click **Save Changes** after adjusting these.

:::tip Pausing all processing
To pause an *individual* account, turn off its **Sync** toggle (see
[Per-account sync](#per-account-sync)). For deeper control over when rules run,
see **[Preferences](./preferences.md)**.
:::

---

## Reconnecting

If Google access expires or is revoked — for example, after a password change or a
long gap in use — the account shows a **Disconnected** badge.

To restore it, click **Reconnect** and approve access in Google's window again.
You must sign in with the **same Google account** — picking a different one is
rejected so your rules stay tied to the right mailbox. Your rules are kept and
resume once the connection is back.

:::warning Automation pauses while disconnected
A disconnected account's rules don't run until you reconnect. Nothing is lost —
your rules and settings are all kept.
:::

---

## Disconnecting

To stop MailPrism from accessing an account, click **Disconnect** on its row and
confirm. Its rules stop running on it. If the same address is still connected
elsewhere in MailPrism, such as in another workspace (even with sync off), MailPrism
keeps its Google access until you disconnect it everywhere else, or remove it from
Google as below.

**Disconnect** in MailPrism removes the account from MailPrism, so there is no
**Reconnect** for it afterwards. To use it again, click **Connect Account** and
add it as new. Rules set to **All connected accounts** then run on it again. A
rule set to that account alone doesn't follow it back: open the rule in
**Rules** and choose the account again under **Apply to Account**. A rule that
adds or removes a label found only in that account may be switched off, with a
notification; turn it back on in **Rules**.

If you only want to pause an account for a while, turn off its sync instead (see
above): it stays listed, and **Reactivate** brings it back.

You can also remove access from Google directly at
**[myaccount.google.com/permissions](https://myaccount.google.com/permissions)**.

---

## Related

- **[Connecting Gmail](../getting-started/connecting-gmail.md)** — first-time setup, scopes, and adding accounts.
- **[Account & Security](./account-security.md)** — your profile, password, and 2FA.
- **[Workspaces & Teams](./workspaces-and-teams.md)** — sharing accounts with a team.
- **[Troubleshooting](../help/troubleshooting.md)** — fixes for connection problems.
