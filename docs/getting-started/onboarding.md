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
| **1. Connect Gmail** | Link the Gmail account you want to automate. |
| **2. Create Rules** | Turn on a ready-made rule, start from a template, or build your own. |
| **3. Go Live** | Finish setup and head to your dashboard. |

<Screenshot
  src="/img/screens/getting-started/onboarding.webp"
  alt="The onboarding screen: Welcome to MailPrism, three steps (Connect Gmail, Create Rules, Go Live) and the Connect Your Gmail Account card"
/>

The progress bar at the top shows where you are. Completed steps are checked, and
you can click back to any step you've finished.

### Step 1 — Connect Gmail

Click **Connect Gmail** and approve access in Google's own window. MailPrism never
sees your password.

Once Gmail is connected, MailPrism's five built-in filters and spam protection start
working on new mail, before you create a rule. They label and archive newsletters,
promotions, social notifications, receipts and updates, and cold outreach, and archive
caught spam under the label *MailPrism/Spam*. Cold outreach and receipts need AI analysis, so those two
act only on a plan that includes AI, with AI processing allowed. You can switch each off.
MailPrism also makes three labels in your Gmail for reply tracking: *Needs Action*,
*Awaiting Reply* and *Resolved*.

→ What runs by default and where to switch it off:
**[What runs from the moment you connect](./connecting-gmail.md#what-runs-from-the-moment-you-connect)** ·
Full detail on access and permissions: **[Connecting Gmail](./connecting-gmail.md)**

:::tip Not ready yet?
**Skip for now** skips the **whole setup** — it marks onboarding done and takes you
to the dashboard. Connect Gmail later from **Settings → Gmail Accounts**. Automation
won't run until an account is connected.
:::

### Step 2 — Create Rules

A **rule** tells MailPrism how to handle matching email automatically. This step has
four **ready-made rules**. Click **Turn on** and a rule starts sorting new mail right
away. They work on every plan, without AI:

| Rule | What it does |
|------|--------------|
| **Newsletters and promotions** | Labels mail that Gmail files under Promotions, or whose sender's address contains "newsletter", as *Newsletters* and archives it. |
| **Receipts and invoices** | Labels mail as *Receipts & Invoices* when the subject has words like "receipt", "invoice" or "order confirmation". |
| **Notifications from tools** | Labels mail from no-reply and notification addresses as *Notifications*. |
| **Mail from clients** | Stars mail from your clients and labels it *Clients*. Type in their addresses or domains first. |

Only the first one moves mail out of your inbox. Each rule you turn on counts toward
the number of rules your plan allows. Free has room for three, so there you can turn on
three of the four. See **[Plans](../account/plans.md)**.

Once Gmail is connected, **Sort my last 7 days** is at the top of this step. It runs your
rules and the built-in filters on recent mail that's still in your inbox. It sorts each
email once, so turn on the rules you want before you click it.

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
you can see what's done. Click **Activate & Go to Dashboard** to finish.

The built-in filters and spam protection have been running since you connected Gmail.
Two of the filters, cold outreach and receipts, act only on a plan that includes AI,
with AI processing allowed.
From here, your own rules run as new mail arrives too. Timing controls such as quiet hours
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

- Every suggested sender starts **checked**. Leave the ones you want quieted
  checked, and uncheck any you'd rather keep seeing.
- Use **Select all** or **Select none** to start from either extreme.
- Click **Apply N rules** (N is how many you left checked) to add your selection, or
  **Skip for now** to dismiss the screen. You won't be sent here again.
- Next, you land on your dashboard, or on the page you left setup for: the Rule Library
  if you clicked **Browse Templates**, a new rule if you clicked **Create Custom Rule**,
  or the rule log if you opened it after sorting your last 7 days.

Each suggestion has a **mode** that controls how strictly it's quieted:

| Mode | What it means |
|------|----------------|
| <span class="mp-pill mp-pill--gray">Mute</span> | Don't surface this sender as something to act on. |
| <span class="mp-pill mp-pill--gray">Mute first only</span> | Skip only the first message in a thread; follow-ups are tracked normally. |
| <span class="mp-pill mp-pill--amber">Skip automated</span> | Never track automated emails from this sender. Emails that a person wrote are tracked as usual. |
| <span class="mp-pill mp-pill--green">Always track</span> | This sender's emails are tracked even when they look automated, if AI finds that they need something from you. If you've never written to the sender, some emails that need something from you can still be left out, such as one that only asks for a reply. To let those through, mark the sender **Trusted** in **[Contacts](../contacts/categories-and-relationships.md#contact-status)** too. |

:::info What happens to an urgent alert
Quieting a sender doesn't move or delete its emails. They just aren't tracked, so they
don't show up as needing action.

- From a sender on **Mute** or **Mute first only**, an email is still handled as usual
  when its subject has words like *breach*, *suspended*, or *payment failed*.
- From a sender on **Skip automated**, automated emails are never tracked, whatever the
  subject says. If you act on a sender's alerts, such as security alerts for a website you
  look after, uncheck that sender.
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
