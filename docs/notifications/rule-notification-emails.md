---
sidebar_position: 4
title: Rule Notification Emails
description: The email MailPrism sends when a rule with the Send Me a Notification Email action matches.
---

# Rule Notification Emails

Add the **Send Me a Notification Email** action to a rule and MailPrism emails you each time
that rule matches. It's the simplest way to hear about a specific kind of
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

It goes to the email address of the rule's owner, from
**MailPrism &lt;noreply@mail.mailprism.ai&gt;**. Each match sends at most one
email, even if MailPrism retries the rule.

## Set it up

1. Open the rule in **Rules** and click **Edit**.
2. Under **Actions**, add **Send Me a Notification Email**.
3. Save.

To stop the emails, remove the action or turn the rule off. The footer of every
notification says so too. Unsubscribing from digest and alert emails doesn't affect
them.

:::tip Prefer chat?
If you'd rather get these in Slack, Teams or Google Chat, use a
[chat destination](./chat-and-webhooks.md) instead.
:::

## Related

- [Get notified only for important emails](./notify-for-important-emails.md): a step-by-step guide
- [Actions reference](../rules/actions.md#notify)
- [Alerts, digests & reports](./alerts-and-digests.md)
