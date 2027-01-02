---
title: "Get Notified Only for Important Emails in Gmail"
sidebar_label: Alerts for important emails
description: "Too many Gmail notifications? Get an email alert only when a key client, your boss or a message you care about arrives, with one MailPrism rule."
glance:
  time: 5 minutes
  plan: "Within your plan's rule limits"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# Get Notified Only for Important Emails

Being told about every email means you stop noticing the ones that matter. With
one MailPrism rule you get a separate alert email only when a message you care
about arrives: from a key client, from your manager, from anyone at a company,
or with a word like *contract* in the subject. Everything else waits in your
inbox until you get to it.

<Intro>
<InShort>

Open **Rules → Create rule → Rule builder**. Add a condition such as
**From (Email)** · *equals* · the person's address, add the action **Send Me a
Notification Email**, and save with the rule switched on. Each matching email
now sends you an alert.

</InShort>
<BeforeYouStart>

- A connected Gmail account. See **[Connect Gmail](../getting-started/connecting-gmail.md)**.
- The addresses, company domain or words that mark the emails you care about.

</BeforeYouStart>
</Intro>

<Steps>
<Step hint="One condition is enough to start.">

## Decide what counts as important

Pick the condition that describes the emails you don't want to miss:

| You want an alert for | Condition |
|-----------------------|-----------|
| One person | **From (Email)** · *equals* · `priya@lumenhealth.io` |
| Anyone at a client's company | **From (Email)** · *matches regex* · `@lumenhealth\.io$` |
| A kind of email, by its subject | **Subject** · *contains* · `contract` |
| Anything the AI rates as urgent | **AI Urgency** · *equals* · **High** |

For a whole company, use *matches regex* with the `$` at the end, rather than
*contains*: *contains* `@lumenhealth.io` would also match an address such as
`sales@lumenhealth.io.example.com`. The pattern above doesn't match subdomains
such as `staff.lumenhealth.io`; to include them, use `[@.]lumenhealth\.io$`.

**AI Urgency** needs a plan that includes AI, with AI processing allowed in
**Settings → Privacy → AI Data Processing**. The Free plan has no AI, unless
you're a member of a team workspace whose owner is on a paid plan. Without AI,
MailPrism only rates mail that Gmail itself sorted into its **Social**,
**Forums** or **Promotions** tab, except mail Gmail marked important or from someone you've emailed or a
contact you know, and rates all of it
**Low**, so *equals* **High** doesn't match. The other three conditions don't use AI. Every field is
in the **[Conditions reference](../rules/conditions.md)**.

</Step>
<Step app="/rules/new" hint="Choose Rule builder at the top right.">

## Start a rule

Go to **Rules → Create rule** and choose **Rule builder** at the top right.
Give the rule a name you'll recognize in the alert, such as **Lumen Health
emails**: it appears in the alert's subject.

</Step>
<Step hint="Set Match to ANY to list several people in one rule.">

## Add your conditions

Add the condition you picked. To be alerted for several people or companies
with one rule, add a condition for each and set **Match** to **ANY**, so that
any one of them is enough. See
**[Combining conditions](../rules/conditions.md#combining-conditions)**.

</Step>
<Step hint="Pick Send Me a Notification Email from the action list.">

## Add the alert

Under **Actions**, add **Send Me a Notification Email**. You can add more
actions to the same rule, for example **Add Star** or **Apply Label**, so the
email also stands out in Gmail. Your plan sets how many rules you can have and
how many actions each one holds.

</Step>
<Step hint="Save with Enabled on, then test it from the Edit page.">

## Save, then test

Save the rule with **Enabled** on. To check it, open the rule, choose **Edit**,
and in the **Preview Rule** card choose **Preview on Last 50 Emails**. If the rule
has an AI condition, such as **AI Urgency**, the button reads **Preview on Last 3
Emails**, since each email checked uses AI. You see which of your recent emails it would match. A
preview never runs the actions, so it sends no alert. See
**[Testing rules](../rules/testing.md)**.

A preview checks this rule on its own. If a rule with a higher priority matches the
same email and has **Stop processing more rules** on, this rule never runs for
that email, and no alert is sent. Give the alert rule the higher priority (a
lower number), or turn off **Stop processing more rules** on the other rule. See
**[How rules work](../rules/overview.md#stop-processing)**.

</Step>
</Steps>

<DoneWhen>

The next matching email brings an alert from MailPrism with the subject
*MailPrism: Rule "Lumen Health emails" triggered*. It names the sender and
subject of the email that matched, and has a **View rule** button. See
**[Rule notification emails](./rule-notification-emails.md)**.

<WatchingNote />

</DoneWhen>

<StartFree />

<Screenshot
  src="/img/screens/emails/rule-notification.webp"
  alt="A rule notification email: Rule Triggered, the rule name, the matched email's sender and subject, an Actions taken line, a View rule button, and a footer explaining why you got it"
  width={720}
/>

## Good to know

- **Where alerts go.** To the email address you sign in to MailPrism with. A
  match sends at most one alert from that rule, even if MailPrism retries it.
- **When.** Rules run as mail arrives. During **quiet hours**, if you set them,
  the rule waits until the window ends, and so does the alert. See
  **[How rules work](../rules/overview.md#how-often-rules-run)**.
- **Stopping it.** Remove the action or switch the rule off. Unsubscribing from
  MailPrism's digest and alert emails doesn't stop rule alerts.
- **Gmail's own setting.** Gmail's mobile app can notify you for high-priority
  mail only (in the app's settings, under your account's **Notifications**).
  Gmail decides what is high priority there; a MailPrism rule alerts you for
  exactly the senders and words you chose.

## Related guides

- [How to make one Gmail filter for multiple email addresses](../rules/gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [How to automatically move emails to a folder in Gmail](../rules/auto-move-emails-to-folder-gmail.md): sort mail out of the inbox as it arrives.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): find a missing email and stop it happening again.

## See also

- [Rule notification emails](./rule-notification-emails.md)
- [Create your first rule](../getting-started/first-rule.md)
- [Actions reference](../rules/actions.md)
- [Notification settings](../account/notifications.md)

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-notify-for-important-emails&utm_medium=guide)**
