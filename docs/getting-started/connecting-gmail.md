---
sidebar_position: 2
title: Connecting Gmail
description: How MailPrism connects to Gmail, exactly what access it asks for, multiple accounts, reconnecting, label sync, and disconnecting.
---

# Connecting Gmail

MailPrism works directly with your Gmail through Google's secure **OAuth** sign-in.
You approve the connection in Google's own window — MailPrism never sees or stores
your Google password.

## How to connect

1. Sign in to **[app.mailprism.ai](https://app.mailprism.ai)**.
2. If you're new, setup asks how MailPrism should start. Keep **Watch first**, or pick
   **Start sorting right away**. See
   **[What runs from the moment you connect](#what-runs-from-the-moment-you-connect)**.
3. Click **Connect Gmail** (on the onboarding screen, or **Settings → Gmail Accounts →
   Connect Account**).
4. Choose the Google account you want to automate.
5. Review the access MailPrism requests, then click **Allow**.

You'll be returned to MailPrism with the account connected.

:::info Google Workspace accounts
MailPrism works with personal Gmail and Google Workspace accounts. For a Workspace
account, your administrator may need to approve MailPrism for your organization
before you can connect.
:::

## What access MailPrism asks for

To run your rules, MailPrism requests a specific set of Google permissions. Here's
exactly what each one is for:

| Access | What it's used for |
|--------|--------------------|
| **Read and modify mail** | Read senders, subjects, and content to match your rule conditions and power AI analysis; apply and remove labels, archive, star, and mark read/unread when a rule matches. |
| **Manage labels** | Create and manage the labels your rules apply and the labels MailPrism uses for tracking. |
| **Send mail** | Used when you send or reply from MailPrism, and when a feature you turned on sends on your behalf — forwarding, auto-replies, auto-responders, nudges, and unsubscribe requests sent by email. MailPrism sends only what you write or set up, with one exception. If you give other people in your workspace **Read & Write** or **Full Control** access to the account, their rules can send from it too: replies, follow-ups on emails you sent, and forwards to an address you've verified. |
| **Email & profile** | Identify which Google account you connected and show your display name in account settings. |

Beyond what runs by default, described next, MailPrism acts on your mail only
through things you do in the app, rules you create, and features you turn on. If you give
other people in your workspace **Read & Write** or **Full Control** access to the account,
their rules can act on it too.

## What runs from the moment you connect

When you're new, you choose how MailPrism starts:

- **Watch first**, which is already picked. MailPrism reads new mail and lists what it would
  have done with each email. Nothing changes in your Gmail: no label, no archiving, no Spam,
  no draft. A bar at the top of the dashboard says **MailPrism is only watching**. Click
  **See the list** there to look, and **Start sorting** when you like what you see.
- **Start sorting right away.** MailPrism works on new mail from the start.

Sorting starts with the next email that arrives. What came in while MailPrism only watched
stays where it is, though a conversation that waits for a reply may get its label. To see
what MailPrism would do with recent mail, click **Check my last 7 days** during setup. It
moves none of that mail, then or later.

On a paid plan with AI processing allowed, MailPrism also reads new mail with AI while it
only watches. If you used MailPrism before 30 December 2026, your settings stay as they were.
You can go back to watching at any time: turn on **Dry run mode** in **Settings → Rule
Defaults & Safety**. Reply labels already in your Gmail keep following your conversations.

Three things are switched on before you create any rule. This is what they do once MailPrism
sorts:

- **Five built-in filters, switched on.** They label and archive incoming
  newsletters, promotions, social notifications, receipts and updates, and cold
  outreach, so that mail skips your inbox. It stays in Gmail under its label
  (*Newsletters*, *Promotions*, *Social*, *Receipts & Updates*, *Cold Email*).
  Archiving moves the whole conversation out of the inbox.
- **Spam protection, on.** It archives mail it catches, such as a fake follow-up from a
  stranger you never wrote to, under the label *MailPrism/Spam*. MailPrism moves nothing to
  Gmail's **Spam**, where Gmail deletes mail after 30 days, unless you choose that. If you
  connected Gmail to MailPrism before 30 December 2026, your spam settings stay as they
  were: unless you changed them, caught mail goes to Gmail's **Spam**.
- **Reply tracking, on.** It shows in MailPrism which threads need a reply, also while
  MailPrism only watches. Once MailPrism sorts, it also makes three labels in your Gmail, *Needs Action*, *Awaiting Reply* and *Resolved*, and puts the
  matching one on the threads it tracks. If you've linked a label of your own, it uses that
  one. If you connect more than one Gmail account, only one of them gets the labels,
  normally the first. Without AI analysis, you choose which threads to track.

Which filters can act depends on your plan. Promotions, social notifications and
newsletters can be recognized from Gmail's own inbox tabs, so they can act on every
plan, Free included. Cold outreach and receipts need AI analysis: a plan that
includes AI, with AI processing allowed. A Free member of a team whose owner is
on a paid plan uses that team's AI.

**Mail you already have stays where it is.** MailPrism sorts only mail that arrives
once sorting is on. MailPrism copies your recent mail so it can show your inbox, but
doesn't sort it. An older email can still move when a new one arrives in the same
conversation: if a rule or built-in filter archives the new one as it arrives, the whole
conversation goes with it.

If you chose to sort right away and want recent mail sorted too, click
**Sort my last 7 days** during setup. It runs
your rules, the built-in filters and spam protection on the last 7 days of mail in your
inbox, newest first. If that's a lot of mail, or you're on Free, it may not get to
all of it. It sends no replies and forwards nothing, and you can stop it at any time.
If an older email still needs your answer, star it in Gmail, and add it to **Needs Action**
with **[Track](../tracking/find-unanswered-emails-gmail.md)**.

Beyond that, MailPrism does not delete or send anything unless you set it up. If you give
other people in your workspace **Read & Write** or **Full Control** access to the account,
their rules can do so too.

### Switching it off

| What | Where to change it |
|------|--------------------|
| **Built-in filters** | **Rules → Built-in** tab. Turn each filter off on its own. |
| **Spam protection** | **Settings → Rule Defaults & Safety**, the **Spam Protection** card. Turn it off, or choose what happens to caught mail: archive it, only label it, or move it to Gmail's Spam. |
| **Reply tracking** | It has no off switch of its own. To stop AI adding new mail, turn off **Settings → Privacy → AI Data Processing**, which turns off MailPrism's other AI too. To leave out certain senders, use **[Exemptions](../tracking/exemptions.md)**. The three labels stay, and MailPrism makes them again if you delete them, unless it's only watching. |

:::tip Getting mail back
You can undo most rule runs, built-in filters included, from the **Rule Logs** for
48 hours by default (change the window in **Settings → Rule Defaults & Safety →
Undo Settings**). Turning a filter off stops it from then on; it doesn't move mail it
already archived back to your inbox. Archived mail stays in Gmail under its label
and in **All Mail**.
A run that sent or forwarded an email, moved it to Trash or Spam, or unsubscribed you
can't be undone from the Rule Logs, and its other changes stay too. For mail in Spam, open
Gmail's **Spam** folder and mark it **Not spam**. The Rule Logs don't list what spam protection
caught, only what it would have caught while MailPrism was watching. If a catch was archived, open it under *MailPrism/Spam* in Gmail and click **Move to
Inbox**. To keep that sender's next emails from being caught, mark them **Trusted (Allowlist)** in
**Contacts**.
:::

:::note Calendar (optional, separate)
Some features can request **read-only Calendar** access. That's a separate
permission you grant only if you opt into those features — it isn't part of the
standard Gmail connection.
:::

## Connecting more than one account

You can connect multiple Gmail accounts and automate them together.

<Screenshot
  src="/img/screens/getting-started/connecting-gmail.webp"
  alt="Settings → Gmail Accounts listing a connected account with Sync Labels, Create Label and Disconnect, plus sync and email processing settings"
/>

- Add another from **Settings → Gmail Accounts → Connect Account**.
- Settings shows **how many accounts you've used** and your plan's limit. If you've
  hit the limit, you'll see an option to upgrade. (Limits live on the live billing
  page — see **[Billing](../account/billing.md)**.)
- One account is your **Primary**. To change it, open **Settings → Gmail Accounts** and click
  **Set Primary** on another account.

When you build a rule, you can scope it to a specific connected account or apply it
across all of them. For the whole setup, step by step, see
**[Manage multiple Gmail accounts in one app](../account/multiple-gmail-accounts.md)**.

:::caution One mailbox, one workspace
Each Gmail mailbox can be active in only one MailPrism workspace at a time. If an
account is already connected elsewhere, disconnect it there first.
:::

## Who can see an account you connect

A Gmail account you connect goes into a workspace you own (the one you have open, or
else your oldest), never one you joined as a member. It starts out set to **Workspace**:
everyone in that workspace gets **Read only** access to it unless you change that. They
can see its address, the rules that use it and its rule history, including each email's
sender, recipients, subject and AI summary. Rules they make act on its mail only if you
give them **Read & Write** or **Full Control**. The account doesn't appear in their own
**Settings → Gmail Accounts** list, which shows only the accounts each person connected.
On Free and Personal you're the only person in your workspace, so this only matters once
you invite a teammate or an assistant on Pro or Team. To keep an account to yourself,
open **Settings → Gmail Accounts**, click the account, and choose **Private** under
**Visibility & Access**. Then only you and the people you add under **Individual
Access** can see it. Only the person who connected an account can change this. More on
sharing: **[Sharing an
account](../account/gmail-connection.md#sharing-an-account-workspaces)**.

## Per-account sync

Each connected account has its own **Sync** toggle under **Settings → Gmail Accounts → Sync
Settings**. Turn sync off to pause automatic processing for that account without
disconnecting it; turn it back on (**Reactivate**) when you're ready.

## Labels

MailPrism keeps a synced copy of your Gmail labels so your rules and label picker
stay current.

- **Sync Labels** — on a connected account, click **Sync Labels** to pull the
  latest labels from Gmail.
- **Create Label** — create a new Gmail label straight from MailPrism. Use `/` to
  nest, for example `Clients/Acme` creates an *Acme* sub-label under *Clients*.

→ More on using labels in rules: **[Conditions reference](../rules/conditions.md)** ·
**[Actions reference](../rules/actions.md)**

## Reconnecting & reauthorizing

Sometimes Google access expires or is revoked — for example, after a password change
or a long period of inactivity. When that happens, the account shows a
**Disconnected** badge in **Settings → Gmail Accounts**.

To restore it, click **Reconnect** on that account and approve access again. You
must sign in with the **same Google account** — selecting a different one is
rejected so rules stay tied to the right mailbox. Your rules are kept and resume
once the connection is restored. (A rule you switched off, or that MailPrism
switched off when you turned off the account's sync, stays off until you turn
it back on in **Rules**.)

## Disconnecting

You can revoke MailPrism's access whenever you like.

**From MailPrism:** go to **Settings → Gmail Accounts** and click **Disconnect** on the
account. You'll be asked to confirm.

One exception: if the same Gmail address is still connected elsewhere in MailPrism,
such as in another workspace (even with its sync turned off), MailPrism keeps its
Google access, because removing it would cut off that connection too. The access
goes once you disconnect the address everywhere else in MailPrism, or remove it
from Google as below. Turning an account's sync off never removes Google access.

**From Google:** open
**[myaccount.google.com/permissions](https://myaccount.google.com/permissions)**,
find MailPrism, and choose **Remove access**.

:::info What stays after you disconnect
Rule history, the activity log and some other records stay, for your plan's history (or a paid team's,
if that is longer) or until you delete your MailPrism account. AI summaries that help recognize
similar emails stay until you use **Clear AI Learning Data** in **Settings → Privacy** or delete
your account. The **[Privacy Policy](https://app.mailprism.ai/privacy)** lists them.
:::

:::warning Disconnecting stops automation
While an account is disconnected, its rules won't run. What happens next depends
on how you disconnected:

- **Removed from Google**, or access expired: the account stays listed as
  **Disconnected**. Click **Reconnect**, and your rules are kept and resume.
- **Disconnect in MailPrism**: this removes the account from MailPrism, so there
  is no **Reconnect** for it afterwards. To use it again, click **Connect
  Account** and add it as new. Rules set to **All connected accounts** then run on it again. A
  rule set to that account alone doesn't follow it back: open the rule in
  **Rules** and choose the account again under **Apply to Account**. A rule that
  adds or removes a label found only in that account may be switched off, with a
  notification; turn it back on in **Rules**.
:::

## Security & privacy

- Your connection uses **Google OAuth** — no password sharing.
- Your Gmail access tokens are **stored encrypted**.
- When you sign up, you agree to let MailPrism use AI providers (Google Gemini as the
  primary provider, with OpenAI as the fallback) to analyze your email. You
  can turn AI off at any time in **Settings → Privacy → AI Data Processing**. While
  it's off, nothing is sent for AI analysis. See
  **[AI privacy & consent](../ai/privacy-and-consent.md)**.
- You can **export your main account data** (settings, rules, activity, and some learning
  data, as JSON) in **Settings → Privacy → Data Management** — see
  **[Export your data](../account/privacy-and-data.md#export-your-data)**. You can
  **delete your account** from **[Account & Security](../account/account-security.md)**.

More detail lives in **[Privacy & Security](../help/privacy-security.md)**.

## If the connection fails

A few quick fixes if connecting doesn't work the first time:

- **Allow pop-ups / redirects** for `app.mailprism.ai` so Google's sign-in window
  can open.
- **Try a private/incognito window** — browser extensions sometimes block OAuth.
- **For Workspace accounts**, confirm your admin has authorized MailPrism. If Google
  shows "access denied," ask your administrator to approve MailPrism for your
  organization.

Step-by-step help is in **[Troubleshooting](../help/troubleshooting.md)**.
