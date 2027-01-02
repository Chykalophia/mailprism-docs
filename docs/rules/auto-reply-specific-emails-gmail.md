---
title: "How to Auto-Reply to Specific Emails in Gmail"
sidebar_label: Auto-reply to specific senders
description: "Send an automatic reply only to certain senders or emails in Gmail, not to everyone: Gmail's template filter, step by step, or a MailPrism rule that drafts or sends it."
glance:
  time: 15 minutes
  plan: "Gmail filter: any account. MailPrism rule: any plan for drafts, a plan with AI to send"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Auto-Reply to Specific Emails in Gmail

Gmail's vacation responder answers everyone. Most of the time that's not what you
want. You want new leads to hear back right away, or a client's "invoice" emails to
get a quick "got it, paying this week", and everybody else to get nothing.

Gmail can do that with a **template** and a **filter**. MailPrism does it with a
**rule** that either sends the reply or leaves it as a draft for you to check
first. This page shows both.

<Intro>
<InShort>

**In Gmail:** turn on **Templates** under **Settings → See all settings →
Advanced**, save your reply as a template, then make a filter for the emails and
tick **Send template**.

**In MailPrism:** save your reply under **Settings → Email Templates → Quick
Replies**, then go to **Rules → Create rule → Rule builder**, add conditions that
pick the emails, and add **Create Draft Reply** (you check and send, on any plan) or
**Send Auto-Reply** (it goes out on its own, on a plan with AI).

</InShort>
<BeforeYouStart>

- The words of your reply. Write it so it reads right for anyone the rule might
  answer.
- Gmail on a computer. Google says templates can only be turned on and used in
  Gmail on a computer.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: A Gmail template and filter

<Steps id="gmail">
<Step hint="Templates are off until you turn them on.">

## Turn on templates

1. In Gmail on your computer, click **Settings** (the gear) at the top right.
2. Click **See all settings**, then the **Advanced** tab.
3. Next to **Templates**, click **Enable**.
4. Click **Save Changes** at the bottom.

</Step>
<Step hint="The template is the reply the filter will send.">

## Save your reply as a template

1. Click **Compose** and write the reply.
2. Click **More options** at the bottom of the draft, then **Templates**.
3. Choose **Save draft as template**, then **Save as new template**.

</Step>
<Step hint="Check the search first, then turn it into a filter.">

## Make the filter that sends it

1. Click **Show search options** at the right of Gmail's search box.
2. Describe the emails to answer. For example: **From** `orders@client.com`, or
   **Subject** `quote request`.
3. Click **Search** and check that only the right emails show up.
4. Open **Show search options** again and click **Create filter**.
5. Tick **Send template** and pick your template.
6. Click **Create filter**.

</Step>
</Steps>

**Good to know about Gmail's way:**

- **Describing the emails.** The free [Gmail search builder](https://mailprism.ai/tools/gmail-search-builder?utm_source=docs-auto-reply-specific-emails-gmail&utm_medium=guide) on our site
  writes the search from plain choices, like senders or subject words. Paste it
  into Gmail's search box and check the results before you make the filter that
  replies.
- **It always sends.** There's no draft step: every email the filter matches gets
  the template straight away.
- **Test it on yourself.** Google's help page doesn't say how Gmail handles a
  sender who writes again and again, or another auto-reply writing back. Send a
  test from a second address you own before you rely on it.
- **Changing it later.** Your filters are under **Settings → See all settings →
  Filters and Blocked Addresses**, with **Edit** and **Delete** next to each.
  To change the template itself, click **Compose** and write the new text. Then
  click **More options → Templates → Save draft as template**, choose your
  template under **Overwrite Template**, and click **Save**.

## Way 2: A MailPrism rule

A rule can pick emails by more than words: by whether the sender has written to you
before, whether they're in your contacts, or what MailPrism's AI reads in the
email. It can **draft** the reply instead of sending it, and every reply it
makes is listed in the **Rule Logs**. Conditions on what the AI reads, and
**Send Auto-Reply**, need a plan that includes AI, or membership of a team
workspace whose owner is on a paid plan, and AI processing allowed in **Settings → Privacy → AI Data Processing**.

<Steps id="mailprism">
<Step
  app="/settings/templates"
  shot="/img/screens/productivity/templates.webp"
  shotAlt="Settings, Email Templates, with the Quick Replies list"
  hint="A quick reply is fixed text, so the rule says exactly what you wrote.">

## Save your reply as a quick reply

Open **Settings → Email Templates**. Under **Quick Replies**, click **Add Reply**
and fill in the **Reply Name** and the **Message**. The **Subject (for new
emails)** field is optional. Click **Add Quick Reply** to save it.

Would you rather the reply fit each email? An **AI template** writes a fresh reply
from your instructions every time. AI templates are a premium feature, and each
AI-written reply spends one of your plan's AI credits, unless a working AI key
of your own writes it. See
**[Email templates](../productivity/templates.md#ai-templates)**.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Pick the emails to answer

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule, like
*Reply to new leads*. Then add conditions:

| You want to answer | Condition |
|--------------------|-----------|
| One sender | **From (Email)** · *equals* · `orders@client.com` |
| Anyone at a client's company | **From (Email)** · *matches regex* · `@client\.com$` |
| Emails about one thing | **Subject** · *contains* · `quote request` |
| People you have little or no history with | **Sender History** · *equals* · **First-time sender** |
| Only people in your contacts | **Is Known Contact** · *is true* |

Put two together to narrow it down: *Subject contains "quote request"* **and**
*First-time sender* answers new enquiries and leaves your regular contacts alone. To
answer when any one condition matches, set **Match** to **ANY**. Every field is in
the **[Conditions reference](./conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="Start with a draft. Switch to sending once you trust it.">

## Add the reply action

Under **Actions**, add one of these and pick your quick reply in its list:

- **Create Draft Reply** saves the reply as a draft in the email's thread in
  Gmail. Nothing leaves until you open it and click send.
- **Send Auto-Reply** sends it from your Gmail account, in the same thread. It needs a
  plan with AI, even for a quick reply: the AI first checks that the email should get an
  automatic reply.

Make sure you pick your quick reply. The list starts on **AI Generated (no
template)**, which lets the AI write each reply itself. With **Send Auto-Reply**,
that means replies go out that you never read. See the
**[Actions reference](./actions.md#replies--sending)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The Enabled switch next to the rule name"
  spot={{x: 58.3, y: 23.8, w: 18.4, h: 6}}
  hint="A preview never runs the actions, so nothing is sent.">

## Save, then test

Save the rule with **Enabled** on. To check it before the next email comes in,
open the rule, choose **Edit**, and in the **Preview Rule** card choose **Preview
on Last 50 Emails** (**Preview on Last 3 Emails** if the rule has an AI
condition). You see which of your recent emails it would have answered. A preview never runs the actions, so nothing is drafted or sent. See
**[Testing rules](./testing.md)**.

</Step>
</Steps>

<DoneWhen>

The next matching email gets your reply: a draft waiting in its Gmail thread, or a
sent reply in the thread. In MailPrism, **Analytics → Rule Logs** lists the email,
with the rule that answered it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know about MailPrism's way:**

- **It won't argue with robots.** **Create Draft Reply** and **Send
  Auto-Reply** skip emails that are themselves auto-replies, out-of-office notes
  or mailing-list posts, so two auto-replies can't keep writing to each other.
  The rule's other actions, like adding a label, still run on those emails.
- **One reply per email.** A rule answers each email once, even if Gmail hands it
  over twice. MailPrism also sends at most 3 automatic replies to any one address
  in 24 hours.
- **A doubtful AI reply waits for you.** Before **Send Auto-Reply** sends a reply
  the AI wrote, MailPrism checks it. If it names an email address that isn't in
  the email it answers, in your own addresses or in your reply settings, or
  repeats a run of your own instructions word for word, it's saved as a draft in
  the thread for you to read instead.
- **Contact forms: a draft, to the person who wrote.** Many website forms send from their own
  address and name the visitor's address for replies. **Create Draft Reply** addresses the
  draft to the visitor. **Send Auto-Reply** doesn't send there by itself, because anyone can
  write any address in a form. It saves the reply as a draft and tells you, so you can check
  the address and send it.
- **AI can say no.** If AI advises against a **Send Auto-Reply**, nothing is sent and no draft
  is saved. You get a notification with the reason, so you can answer yourself.
- **Mail that fails Gmail's sender checks gets no automatic reply.**
- **A sent reply can't be pulled back.** A run that sent a reply has no **Undo**
  in the Rule Logs, which is why a draft is the safer start. Undoing a run that
  made a draft leaves the draft in place: delete it in Gmail if you don't want
  it. Undo only reverses the changes that rule made to the email. See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.
- **New mail only.** A rule answers emails as they arrive. It answers one already in
  your inbox only if you run your rules on it yourself, if the rule starts when you add or remove a
  label, or if the rule waits until an email is old enough.
- **Away for a while?** For an "I'm out until Monday" reply to everyone, use
  **[Auto-responders](../tracking/auto-responders.md)** instead.

## Which way to use

| | Gmail template filter | MailPrism rule |
|---|---|---|
| Picks emails by | Sender, recipient, words, size, attachments | Sender, recipient, words, attachments, whether you know the sender, and the AI's reading of it |
| Check before it goes | No, it always sends | Yes, with **Create Draft Reply** |
| Reply that fits each email | No, the same text every time | Yes, with an AI template |
| Skips auto-replies and mailing lists | Not stated by Google | Yes, its reply actions do |
| Shows what it answered | No | Rule Logs, with the reason |

## Related guides

- [How to make one Gmail filter for multiple email addresses](./gmail-filter-multiple-email-addresses.md): one filter or rule for a whole list of senders.
- [How to auto-forward specific emails in Gmail](../integrations/auto-forward-specific-emails-gmail.md): send chosen emails on to another address.
- [How to write email replies with AI in Gmail](../ai/write-email-replies-with-ai-gmail.md): an AI draft of one reply, in your own writing style, to edit before you send.
- [Auto-reply outside business hours in Gmail](https://mailprism.ai/guides/auto-reply-outside-business-hours-gmail?utm_source=docs-auto-reply-specific-emails-gmail&utm_medium=guide):
  an automatic reply for anyone who writes after hours.

## See also

- [Email templates](../productivity/templates.md): quick replies, AI templates and
  their variables.
- [Actions reference](./actions.md#replies--sending): every reply and send action.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-auto-reply-specific-emails-gmail&utm_medium=guide)**
