---
sidebar_position: 4
title: Rule Notification Emails
description: The email MailPrism sends when a rule with the Send Me a Notification Email action matches.
---

# Rule Notification Emails

Add the **Send Me a Notification Email** action to a rule and MailPrism emails you each time
that rule matches an email in your mailbox. It's the simplest way to hear about a specific kind of
email, such as anything from a key client, without watching your inbox.

<Screenshot
  src="/img/screens/emails/rule-notification.webp"
  alt="A rule notification email: Rule Triggered, the rule name, the matched email's sender and subject, an Actions taken line, a View rule button, and a footer explaining why you got it"
  width={720}
/>

| Part | What it shows |
|------|---------------|
| **Subject** | *MailPrism: Rule "VIP clients to Slack" triggered* |
| **Matched email** | Who sent the email that matched, and its subject line |
| **Actions taken** | The line *Rule actions executed*. It doesn't list what the rule did |
| **Button** | **View rule**: opens the rule that sent it |
| **Footer** | Why you got it, and how to stop it |

It goes to the owner of the mailbox that holds the matched email (the person who
connected that Gmail account to MailPrism), at the address they sign in to MailPrism
with, from **MailPrism &lt;noreply@mail.mailprism.ai&gt;**. That holds for mail you
receive and for mail you send. Each match sends at most one email, even if MailPrism
retries the rule.

Who made the rule doesn't change where the alert goes. For your own rule on your own
mailbox, it comes to you. If a teammate's workspace rule matches mail in your mailbox,
the alert comes to you, not to the teammate. If your workspace rule matches mail in a
teammate's mailbox, it goes to them. A rule can do this in someone else's mailbox only if
that person gave its maker **Read & Write** or **Full Control** access to the account, or
**Write** or **Control** under **Individual Access**.

## Set it up

1. Open the rule in **Rules** and click **Edit**.
2. Under **Actions**, add **Send Me a Notification Email**.
3. Save.

<WatchingNote />

To stop the emails, remove the action or turn the rule off. The footer of every
notification says so too. Unsubscribing from digest and alert emails doesn't affect
them.

:::tip Prefer chat?
Getting these in Slack, Teams or Google Chat isn't available yet. It's
[coming soon](./chat-and-webhooks.md).
:::

## Related

- [Get notified only for important emails](./notify-for-important-emails.md): a step-by-step guide
- [Actions reference](../rules/actions.md#notify)
- [Alerts, digests & reports](./alerts-and-digests.md)
