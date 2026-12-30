---
sidebar_position: 5
title: Onboarding & Setup
description: The three-step setup flow and the optional noise-defaults profile that quiets routine senders.
---

# Onboarding & Setup

When you first sign in, MailPrism walks you through a short guided setup. It has
**three steps**, and you can leave and come back — your progress is saved.

## The three steps

| Step | What you do |
|------|-------------|
| **1. Connect Gmail** | Choose how MailPrism should start, and link the Gmail account you want to automate. |
| **2. Create Rules** | Turn on a ready-made rule, start from a template, or build your own. |
| **3. Go Live** | Finish setup and head to your dashboard. |

<Screenshot
  src="/img/screens/getting-started/onboarding.webp"
  alt="The onboarding screen: Welcome to MailPrism, three steps (Connect Gmail, Create Rules, Go Live) and the Connect Your Gmail Account card, which asks how MailPrism should start, with Watch first picked"
/>

The progress bar at the top shows where you are. Completed steps are checked, and
you can click back to any step you've finished.

### Step 1 — Connect Gmail

First, choose how MailPrism should start:

- **Watch first**, already picked if you're new. MailPrism reads new mail and lists what it
  would have done with each email. Nothing changes in your Gmail until you press **Start
  sorting**.
- **Start sorting right away.** Labels, filters and spam protection work on new mail from the
  start.

Then click **Connect Gmail** and approve access in Google's own window. MailPrism never
sees your password.

Five built-in filters and spam protection are ready before you create a rule. Once MailPrism
sorts, they label and archive newsletters,
promotions, social notifications, receipts and updates, and cold outreach, and archive
caught spam under the label *MailPrism/Spam*. Cold outreach and receipts need AI analysis, so those two
act only on a plan that includes AI, with AI processing allowed. You can switch each off.
Once it sorts, MailPrism also makes three labels in your Gmail for reply tracking: *Needs
Action*, *Awaiting Reply* and *Resolved*.

MailPrism doesn't sort the mail already in your inbox. A button on this step and the
next one tries it on recent mail: see **Step 2**.

→ What runs by default and where to switch it off:
**[What runs from the moment you connect](./connecting-gmail.md#what-runs-from-the-moment-you-connect)** ·
Full detail on access and permissions: **[Connecting Gmail](./connecting-gmail.md)**

:::tip Not ready yet?
**Skip for now** skips the **whole setup** — it marks onboarding done and takes you
to the dashboard. Connect Gmail later from **Settings → Gmail Accounts**. Nothing runs
until an account is connected. If you're new and picked nothing, MailPrism then only
watches at first.
:::

### Step 2 — Create Rules

A **rule** tells MailPrism how to handle matching email automatically. This step has
four **ready-made rules**. Click **Turn on** to switch one on. While MailPrism only watches,
the rule lists what it would do with new mail. Once MailPrism sorts, so does the rule. They
work on every plan, without AI:

| Rule | What it does |
|------|--------------|
| **Newsletters and promotions** | Labels mail that Gmail files under Promotions, or whose sender's address contains "newsletter", as *Newsletters* and archives it. |
| **Receipts and invoices** | Labels mail as *Receipts & Invoices* when the subject has words like "receipt", "invoice" or "order confirmation". |
| **Notifications from tools** | Labels mail from no-reply and notification addresses as *Notifications*. |
| **Mail from clients** | Stars mail from your clients and labels it *Clients*. Type in their addresses or domains first. |

Only the first one moves mail out of your inbox. Each rule you turn on counts toward
the number of rules your plan allows. Free has room for three, so there you can turn on
three of the four. See **[Plans](../account/plans.md)**.

Once Gmail is connected, a button at the top of this step tries your rules and the built-in
filters on recent mail that's still in your inbox. Turn on the rules you want before you
click it:

- **Check my last 7 days** is there while MailPrism only watches. It lists what would have
  happened and moves nothing. That mail also stays where it is when you press **Start
  sorting** later.
- **Sort my last 7 days** is there if you chose to sort right away. It really sorts that mail,
  each email once.

To make your own rule instead:

- **Browse Templates** — pick a template from the Rule Library and adjust it.
- **Create Custom Rule** — build one from scratch.

Both finish setup for you. You see one more optional screen,
**[noise defaults](#quiet-the-noise-optional)**, and then the page you chose.

→ A guided walkthrough: **[Create your first rule](./first-rule.md)** ·
More templates: **[Rule Library](../rules/library.md)**

You can also choose **I'll create rules later** and move straight to the final step.

### Step 3 — Go Live

The last step shows a checklist — *Gmail connected* and *First rule created* — so
you can see what's done. Click **Go to Dashboard** to finish. If you chose to sort right
away, the button is **Activate & Go to Dashboard**.

If you kept **Watch first**, the bar at the top of the dashboard says **MailPrism is only
watching**. Click **See the list** there now and then to see what MailPrism would have done.
When you like it, press **Start sorting** in the same bar.
Two of the built-in filters, cold outreach and receipts, act only on a plan that includes AI,
with AI processing allowed.
Once MailPrism sorts, the filters, spam protection and your own rules work on new mail as it
arrives. Timing controls such as quiet hours
live in **Settings → Rule Defaults & Safety** (the **Quiet Hours** and **Execution
Settings** cards). You can test any rule manually from its **Edit**
page (open it from **Rules**), and review or undo what rules did from the **Rule Logs**.

→ See **[How rules work](../rules/overview.md)** for the full processing and timing
model.

## Quiet the noise (optional)

When you finish or leave setup, MailPrism takes you to a second, optional one-screen
setup: **noise defaults**. It's a curated list of senders that most people don't need to
act on — automated sign-in receipts, security-scan digests, marketing emails, bot and CI
notifications, calendar reminders, and one-time account emails.

### How it works

- Most suggested senders start **checked**. Uncheck any you'd rather keep seeing.
- Six start **unchecked**, because they can warn you about a problem, like a hacked
  website: Google Workspace admin, Snyk, Flywheel, Wordfence, Supabase and GitHub
  Dependabot. Check the ones you want quieted.
- Use **Select all** or **Select none** to start from either extreme.
- Click **Apply N rules** (N is how many are checked) to add your selection, or
  **Skip for now** to dismiss the screen. You won't be sent here again.
- Next, you land on your dashboard, or on the page you left setup for: the Rule Library
  if you clicked **Browse Templates**, a new rule if you clicked **Create Custom Rule**,
  or the rule log if you opened it after the button for your last 7 days.

Each suggestion has a **mode** that controls how strictly it's quieted:

| Mode | What it means |
|------|----------------|
| <span class="mp-pill mp-pill--gray">Mute</span> | Don't surface this sender as something to act on. |
| <span class="mp-pill mp-pill--gray">Mute first only</span> | Skip only the first message in a thread; follow-ups are tracked normally. |
| <span class="mp-pill mp-pill--amber">Skip automated</span> | Never track automated emails from this sender. Emails that a person wrote are tracked as usual. |
| <span class="mp-pill mp-pill--green">Always track</span> | This sender's emails are tracked even when they look automated, if AI finds that they need something from you. If you've never written to the sender, an email is listed under **[Untracked](../inbox/replies.md#the-untracked-list)** instead, when AI finds that it only needs a reply. To have those tracked too, mark the sender **Trusted** in **[Contacts](../contacts/categories-and-relationships.md#contact-status)**. |

:::info What happens to an urgent alert
Quieting a sender doesn't move or delete its emails. They just aren't tracked, so they
don't show up as needing action.

- From a sender on **Mute** or **Mute first only**, an email is still handled as usual
  when its subject has words like *breach*, *suspended*, or *payment failed*.
- From a sender on **Skip automated**, automated emails are never tracked, whatever the
  subject says. If you act on a sender's alerts, such as security alerts for a website you
  look after, make sure that sender is unchecked.
- Three suggestions leave people you know alone: **Order / shipping confirmations**,
  **Password reset / verify email** and **Out-of-office auto-replies**. They go by the
  subject, but don't apply to new email from people you've written to, or from others at
  their company. Automatic replies stay muted, and so do no-reply addresses,
  unless you've written to that very address.
:::

These defaults set up your **tracking profile**, which decides which conversations
MailPrism watches for follow-ups. You can edit, add, or remove any of them later
from **Settings → Tracking Profile**. Apart from your own rules and tracking
labels, MailPrism starts tracking an incoming email only when AI finds that it needs
something from you, and the Free plan has no AI: see **[Tracking modes](../tracking/modes.md#how-new-mail-gets-into-needs-action)**.

→ Learn more about follow-up tracking: **[Response tracking](../tracking/overview.md)**

## Where to go next

| If you want to… | Read |
|------------------|------|
| Get oriented in the app | [Your dashboard](./dashboard.md) |
| Understand rules in depth | [How rules work](../rules/overview.md) |
| Turn on AI sorting | [AI features](../ai/overview.md) |
| Tune what gets tracked | [Response tracking](../tracking/overview.md) |
