---
title: "Manage Multiple Gmail Accounts in One App"
sidebar_label: Several Gmail accounts in one app
description: "Check work and personal Gmail in one place: connect several accounts, switch between them in one app, reply from the right address, and run rules on one or all."
glance:
  time: 5 minutes, plus Google's sign-in for each account
  plan: Pro and above, for more than one account
  where: [Settings, Gmail Accounts]
  app: /settings/gmail
  appLabel: Open Gmail Accounts
---

# Manage Multiple Gmail Accounts in One App

If you juggle a work address, a personal one and maybe a side project, you
probably switch between Gmail tabs all day. MailPrism lets you connect several
Gmail accounts and work them from one app, with one set of rules and a **From** picker, so each reply leaves from the right address.

Nothing is merged or forwarded. Each account stays its own Gmail mailbox, with
its own labels, and MailPrism acts on each one through its own connection.

<Intro>
<InShort>

In **Settings → Gmail Accounts**, click **Connect Account** for each extra
address and approve Google's sign-in. Then choose which account to read in the
inbox's account picker, pick the sending address in
**From** when you write, and set **Apply to Account** on each rule.

</InShort>
<BeforeYouStart>

- **Pro or above**, to connect more than one Gmail account: Free and Personal
  allow one. **Settings → Gmail Accounts** shows how many you've used and your
  plan's limit; see **[Billing](./billing.md)**.
- The password, or a signed-in browser, for each Google account you add.
- For a Google Workspace address, your admin may need to approve MailPrism
  first. See **[Connect Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

<Steps>
<Step app="/settings/gmail" hint="Connect Account opens Google's sign-in.">

## Connect each account

Open **Settings → Gmail Accounts** and click **Connect Account**. Choose the
Google account to add and approve the same permissions as your first account.
Repeat for each address.

Each Gmail mailbox can be active in only one MailPrism workspace at a time. If
an account is already connected in another workspace, disconnect it there first.

<Screenshot
  src="/img/screens/getting-started/connecting-gmail.webp"
  alt="Settings → Gmail Accounts listing a connected account with Sync Labels, Create Label and Disconnect, plus sync and email processing settings"
/>

</Step>
<Step app="/settings/gmail" hint="Set Primary on the account you use most.">

## Choose your primary account

One account is your **Primary**: your default for actions that need one. To
change it, click **Set Primary** on another account in **Settings → Gmail
Accounts**. See
**[Managing your Gmail connection](./gmail-connection.md#set-a-primary-account)**.

</Step>
<Step hint="The account picker appears once two or more accounts are connected.">

## Read each account in one place

With two or more accounts connected, an account picker appears above the
inbox list. Choose the account whose mail you want to read. The inbox shows one
account at a time. In **Replies** you can also choose **All accounts**. Your choice stays as you move around, and it
combines with search and the other filters. See
**[Search & filters](../inbox/search-and-filters.md#account)**.

</Step>
<Step hint="From becomes a picker when you have more than one account.">

## Reply from the right address

When you write or reply, the **From** field becomes a picker. Choose which
account sends the message; verified aliases of that account appear too. See
**[Choosing the account to send from](../inbox/composing.md#choosing-the-account-to-send-from)**.

</Step>
<Step app="/rules/new" hint="Apply to Account is in the rule's Basic Information.">

## Run rules on one account or all

Each rule has an **Apply to Account** picker in its **Basic Information**.
Choose **All connected accounts** for habits you want everywhere, such as
filing receipts, or one address for rules that belong to it, such as labeling
a client's project mail in your work inbox.

Labels live inside each Gmail account. If an account doesn't have the label a
rule's **Apply Label** names, MailPrism creates it there the first time the rule
acts. See **[Rules across multiple accounts](../rules/multi-account.md)**.

</Step>
<Step hint="Turn Sync off to pause one account without disconnecting it.">

## Pause one account when you need to

To stop MailPrism working on one account for a while, turn off its **Sync**
switch under **Sync Settings** in **Settings → Gmail Accounts**. Your rules are
kept, but a rule that adds or removes a label found only in that mailbox is
switched off, and MailPrism sends you a notification naming it. Switching sync
back on doesn't switch those rules on again: turn them back on in **Rules**.
See **[Per-account sync](./gmail-connection.md#per-account-sync)**.

</Step>
</Steps>

<DoneWhen>

**Settings → Gmail Accounts** lists each address as **Connected**, and choosing
an address in the inbox shows that account's mail.

</DoneWhen>

<StartFree audience="user" />

:::tip What runs on a new account
MailPrism's built-in filters aren't tied to one account, so they act on the
new mail of each account you add too. While **MailPrism is only watching**, they list what
they would do in every account with **Sync** on, and move nothing. Newsletters, promotions and social
notifications can act on every plan. Cold outreach and receipts need a plan that
includes AI, with AI processing allowed; a Free member of a team whose owner is
on a paid plan uses that team's AI. Check what they do, and how to switch them
off, in
**[What runs from the moment you connect](../getting-started/connecting-gmail.md#what-runs-from-the-moment-you-connect)**.

Reply tracking makes its Gmail labels in only one account per workspace, normally the
first one you connected. Threads in your other accounts show their state in MailPrism.
:::

## Related guides

- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): sort mail out of the inbox as it arrives.
- [How to make one Gmail filter for multiple email addresses](../rules/gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md): send chosen emails on to another address.

## See also

- [Connect Gmail](../getting-started/connecting-gmail.md)
- [Managing your Gmail connection](./gmail-connection.md)
- [Rules across multiple accounts](../rules/multi-account.md)
- [Your inbox](../inbox/overview.md)

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-multiple-gmail-accounts&utm_medium=guide)**
