---
sidebar_position: 6
title: "Nudge Emails: Automatic Follow-Ups for Gmail"
sidebar_label: Nudges & Reminders
description: "How to send a nudge email automatically: follow up with people who haven't replied, or remind yourself about a thread. Follow-ups stop once they reply."
---

# Nudges & Reminders

A **nudge** is an automatic follow-up. You or one of your rules starts it on an
email, and MailPrism keeps the thread on your radar — sending a polite chase or a
reminder on a schedule you set, then stopping itself when someone writes on the thread,
when you resolve the conversation, when its last follow-up has gone out, or when you stop it.

There are two kinds, and MailPrism picks the right one for you automatically.

## The two flow types

| Flow | What it does | When you'd use it |
|------|--------------|-------------------|
| **Nudge Them** | Sends a follow-up **to the recipient** who hasn't replied yet | You sent an email and want a response |
| **Remind Me** | Sends a reminder **to you** about a thread that needs attention | Someone emailed you and you don't want to forget to act |

:::tip MailPrism auto-detects which one
When you click **Nudge** on an email, MailPrism checks the sender. If *you* sent the
email, it starts a **Nudge Them** flow. If someone else sent it, it starts a
**Remind Me** flow. This works the same in **Replies**. On an email you
sent, you can pick **Remind Me** from the dropdown instead. **Nudge Them** follow-ups
only go out for emails you sent.
:::

## Starting a nudge on an email

Every email has a **Nudge** split-button:

- **Click the main button** to start a nudge with the auto-detected flow. It uses
  your [default flow template](#saved-flow-templates), or MailPrism's built-in timing
  and messages if you haven't set one.
- **Click the chevron** to open the menu and choose exactly what you want:
  - **Nudge Them** — start a recipient follow-up right away. This is for emails you sent.
  - **Remind Me** — start a self-reminder right away.
  - **Configure Nudge… / Configure Reminder…** — open a quick setup popup to tweak
    the timing and tone *before* starting.
  - **AI Instant Nudge** — only on accounts where AI-written follow-ups were
    switched on earlier, on Team, Enterprise or a legacy plan. Settings now lists
    AI-written follow-ups as **Coming soon** and can't switch them on, so most
    accounts don't see this item. Where it shows, it sends one AI-written follow-up
    right away, after you confirm. If AI can't write one that passes its checks, a
    standard template is sent instead. Nothing is sent, and you see **Follow-up not
    sent** with the reason, if your account isn't on an active or trial Team,
    Enterprise or legacy plan, AI processing is off in **Settings → Privacy → AI
    Data Processing**, or MailPrism's safety check
    flags the original email.

After you press it, a message says how many follow-ups can go out, to whom, and when the
first one goes. **Nudge Them** follow-ups also go out while MailPrism is only watching,
because you asked for them yourself.

Once a nudge is running, the button changes to show its state, and the menu offers
**Pause Nudge**, **Resume Nudge**, **View Schedule**, **Edit Settings…**, and **Cancel Nudge**.

## When a rule starts a nudge

A rule can start one too, with the **Start Nudge Flow** or **Start Reminder Flow**
action. **Start Nudge Flow** starts nothing while the conversation has follow-ups to the
same person running or paused, and **Start Reminder Flow** starts nothing while it has
reminders running or paused. One email never has both at once.

<WatchingNote />

**Start Nudge Flow** works on emails you sent. It starts nothing in a conversation where
earlier follow-ups have ended or were cancelled, whoever they went to and whether you or a
rule started them. To send more there, press **Nudge** on the email. There is one exception:
if only a bounced email or a message marked as automatic ended them, such as most
out-of-office replies, a rule can start new ones once you write in that conversation again.
**Start Nudge Flow** also skips an email that was already more than a day old when it reached
MailPrism, unless you run the rule yourself or it starts when you add or remove a label
yourself. Neither action starts on MailPrism's own follow-ups, reminders or automatic
replies.

When nothing was started, **[Rule Logs](../analytics/rule-logs-and-undo.md)** says why.

## Flow configuration

Whether you use the quick setup popup or a saved template, a flow has these settings.

| Setting | What it controls |
|---------|------------------|
| **Delays** | How long to wait before each follow-up, counted from the one before it (e.g. 2 days, then 4 days after that, then 7 days after that) |
| **Delay unit** | The unit for those delays: **minutes**, **hours**, **days**, or **weeks** |
| **Tone** | Which built-in follow-up message is sent: **Professional**, **Friendly**, **Casual**, **Formal**, or **Urgent** |
| **Max follow-ups** | The most messages this flow will ever send — **1–5** in the quick setup popup, up to **10** in a saved flow template (depending on your plan) — so you're never pushy |

:::info Follow-ups are built-in messages or your own
The **Nudge** button, and **Nudge Them** and **Remind Me** in its menu, send the
messages in your default flow template for that type, or MailPrism's built-in ones if
you haven't set a default. **Configure Nudge…** and **Configure Reminder…** don't use a
template: they send the built-in messages, and a nudge's are in the tone you pick. A template
can hold [your own message](#send-your-own-message).
AI-written scheduled follow-ups are **coming soon**. Only **AI Instant Nudge** writes
its message with AI.
:::

### Reading the schedule

The quick setup popup builds the schedule from a **first delay**, a repeat
**interval**, and a **maximum** count. For example, "first in 2 days, then every 2
days, max 3" produces three follow-ups. The first goes after the first delay, and
each later one goes one interval after the one before it: here on days 2, 4 and 6.
The popup's **Schedule** preview shows those real send days, counted from when you
start: **Day 2 → Day 4 → Day 6**.

## When a nudge stops

A running nudge ends as soon as **any** of these happens:

| What happens | The nudge ends when… |
|--------------|----------------------|
| **A new message arrives** | Someone other than you writes on the thread — the person you nudged, or anyone else on it (always on, even while the nudge is paused) |
| **You resolve the conversation** | You press **Resolve** in MailPrism, or **Mark Resolved** for several in Replies, or put its *Resolved* label on in Gmail. **Done** does the same for a conversation in *Needs Action* or *Awaiting Reply*. A paused nudge ends too |
| **The last follow-up goes out** | The flow has sent its maximum number of follow-ups (always on) |
| **You take the `@Nudge` label off** | The `@Nudge` label is removed from the email — for example, in Gmail |
| **You cancel it** | You choose **Cancel Nudge** on the nudge |
| **A teammate can no longer send from the account** | A teammate's rule started it, and they've left the workspace or no longer have more than **Read only** access. It ends when its next follow-up is due, and that one isn't sent. Nudges you started go on |

Messages you send yourself and drafts you save don't end a nudge. But if you write to them
in the conversation again, **Nudge Them** follow-ups pause: see
[When a nudge pauses by itself](#when-a-nudge-pauses-by-itself).
An automatic reply from someone else, such as an out-of-office message, does end the
nudge. Archiving the email doesn't end a nudge. Taking its *Needs Action* or *Awaiting
Reply* label off in Gmail does, because that resolves the conversation. Removing other labels,
apart from `@Nudge`, doesn't. To stop a nudge early, cancel it or take its
`@Nudge` label off. Resolve the conversation only when it's finished: with **Reopen on reply**
off, it stays resolved when they write again.

When you undo a **Resolve**, the conversation comes back, but its follow-ups and
reminders stay stopped. Press **Nudge** on the email to start new follow-ups. For a new
reminder, choose **Remind Me** in the menu beside it. When MailPrism resolves a conversation by
itself, or a rule does, its nudges go on.

:::tip Stop on reply keeps you polite
Stopping on a new message is always on. The moment they write back on the thread,
the chasing stops, so there's no awkward "did you get my last email?" after they've
answered there.
MailPrism also checks the thread again right before each follow-up goes out, so a
reply it hadn't caught yet still stops the send.
:::

:::caution A Remind Me keeps going after you reply
Because your own messages don't end a reminder, a **Remind Me** keeps reminding you even
after you've answered the email. To end it, cancel the reminder or take the `@Nudge` label off. If
the conversation is finished, **Resolve** ends the reminder too. It also ends on its own if
anyone else writes again on the thread.
:::

:::info A paused nudge still ends on a reply
If someone writes back while a nudge is paused, the reply ends it, just as it would
a running one. When you resume a nudge, MailPrism checks the thread first: if they
already replied, the nudge ends instead of sending. On **Settings → Nudge Flows**
you'll see "They already replied, so this nudge has ended." From the email's
**Nudge** button you'll see "A reply came in while this was paused, so the nudge has ended."
:::

## When a nudge pauses by itself

Sometimes MailPrism holds a follow-up back and leaves the choice to you. **Settings → Nudge
Flows** says why, and so does **View Schedule** in the menu beside the email's **Nudge**
button. You don't get a notification, so look there now and then.

- **They, somebody in Cc or a colleague at their company write to you in a new email.**
  MailPrism pauses the **Nudge Them** follow-ups, in case that was the answer. You see who
  wrote, to which of your accounts, and when. Press **Resume** if you still need an answer,
  or **Cancel** if you have it.
- **You write in the conversation again.** If you send them another email there yourself,
  like "Never mind, I found them", MailPrism pauses the **Nudge Them** follow-ups before the
  next one, in case they no longer fit. Press **Resume** if you still need an answer, or
  **Cancel** if not. MailPrism's own follow-ups and automatic replies don't count, and
  neither does forwarding the email to somebody outside the conversation and their company,
  like your bookkeeper. What you wrote before you pressed **Nudge** or **Resume** doesn't
  count either. A new email that you start to them, or a reply with a changed subject, is
  another conversation and pauses nothing. If the follow-ups no longer fit, cancel the nudge
  yourself.
- **You move the conversation to Trash in Gmail.** The nudge pauses when its next message is
  due, so nothing goes out. To carry on, move the conversation out of Trash, then press
  **Resume**. If you're done with it, cancel the nudge. **Delete** on a row in MailPrism's inbox,
  or beside **Done** above the open email, also resolves a conversation in *Needs Action* or
  *Awaiting Reply*, so its nudges end. Deleting several at once, or from the open email's
  toolbar, only pauses them.
- **One of your other Gmail accounts can't be checked.** MailPrism holds the **Nudge Them**
  follow-up and tries again by itself, about every hour. Press **Check Gmail accounts** to
  see if one needs reconnecting.

Before each **Nudge Them** follow-up, MailPrism looks in all your connected Gmail accounts,
Spam included, for a newer email from the people in your email's **To** and **Cc** lines, and
from anybody at the same company as the people in **To**. A shared mail service such as
gmail.com doesn't count as a company.

- **What doesn't count:** automatic mail, such as newsletters, delivery reports and most
  out-of-office replies.
- **What MailPrism can't match:** a new email from another address of the same person
  that isn't at their company, such as a private one, an email from a colleague of theirs or
  somebody in **Cc** in another conversation that is older than your email, or one from your
  own colleague in **Cc**. If that was your answer, cancel the nudge yourself. Do the same
  when they've paid, or said yes on the phone.
- **Accounts with sync turned off** aren't checked, and don't hold a follow-up back.

## Active-nudge states

A running nudge moves through these states:

| State | Meaning |
|-------|---------|
| <span class="mp-pill mp-pill--green">Active</span> | Running and waiting for the next scheduled send |
| <span class="mp-pill mp-pill--amber">Paused</span> | Temporarily stopped by you, or by MailPrism: see [When a nudge pauses by itself](#when-a-nudge-pauses-by-itself). It also pauses when its sends keep failing, and **Settings → Nudge Flows** then shows **Stopped**, as it does for a conversation in Trash. If MailPrism loses access to your Gmail account, the nudge goes on by itself after you reconnect. After a week without access it pauses: reconnect Gmail, then press **Resume**. You can resume a paused nudge any time. A new message from someone else on the thread still ends it |
| <span class="mp-pill mp-pill--gray">Completed</span> | Finished (a new message came in, you resolved the conversation, the last follow-up went out, the `@Nudge` label was taken off, or the teammate whose rule started it can no longer send from the account) |
| <span class="mp-pill mp-pill--gray">Cancelled</span> | Stopped early by you |

You can see every active nudge — its progress bar, how long it's been waiting, and
when the next message goes out — under **Settings → Nudge Flows**.

## The @Nudge label

While a nudge is active, MailPrism adds a Gmail label called **`@Nudge`** to the email.
It's automatically applied when the nudge starts, and removed when the nudge ends. The
label shows up in Gmail (with an amber color) so you can spot which threads are being followed up — even from
the Gmail app.

Taking the label off yourself ends the nudge, whether it's running or paused.

## Saved flow templates

To use your own timing or wording, save a **flow template** under
**Settings → Nudge Flows → Flow Templates**. A template stores a name, a flow type
(Nudge Them or Remind Me), and its full configuration.

- You can make one template of each type your default: turn on **Set as default** in the
  template. The **Nudge** button, and **Nudge Them** and **Remind Me** in its menu, then use
  it. The quick setup popup doesn't: it uses what you set there.
- Edit or delete templates any time (you can't delete the default until you unset it).

The template editor's **Stop Conditions** card shows **Stop when they reply** as
**Always on**: every nudge ends when a new message comes in on the thread, so there's nothing to
switch. Archiving never stops a nudge. See [When a nudge stops](#when-a-nudge-stops).

### Send your own message

You can write the follow-ups yourself, on every plan:

1. Under **Settings → Nudge Flows → Flow Templates**, click **Create Template**, name it,
   and keep the **Nudge Them** flow type.
2. In each follow-up, set **Message Type** to **Your Own Template** and write your text
   in **Message Template**. The **Variables** button adds details such as `{{firstName}}`,
   `{{subject}}` or `{{myName}}`. No signature is added by itself: sign off in the text, or
   put `{{mySignature}}` where your default
   [signature](../productivity/signatures.md) should go. A variable that MailPrism doesn't know is left out.
3. Turn on **Set as default**, so that the **Nudge** button sends this template.
4. Click **Create Template** at the top to save it.

That's all: **Nudge** on an email you sent now sends your message.

## Global settings

Under **Settings → Nudge Flows → Global Settings** you control how nudges behave across the
whole account:

<Screenshot
  src="/img/screens/tracking/nudges.webp"
  alt="Settings → Nudge Flows: active nudges, follow-ups sent this week, global settings, and active nudges with progress"
/>

| Setting | What it does |
|---------|--------------|
| **Enable nudge flows** | Master switch for automatic follow-ups. While it's off, no new nudges start, and scheduled ones wait until you turn it back on |
| **Stop on reply** | Shown as **Always on** — a running nudge always stops as soon as someone else writes on the thread. **Nudge Them** follow-ups also pause when the person writes to you from the same address in a new email. You can't turn it off. |
| **AI-written follow-ups** | Shown as **Coming soon**. Today, follow-ups are built-in messages, or your own if you wrote them in a flow template. |

## Related

- **[Response tracking overview](./overview.md)** — how MailPrism decides a thread is
  *Awaiting Reply* in the first place.
- **[Scheduling & recurrence](../rules/scheduling-recurrence.md)** — delays and
  "cancel if replied" for rule actions.
