---
sidebar_position: 4
title: Billing & Plans
description: Manage your subscription, view usage, update payment, find invoices, add-ons, and redeem a gift code.
---

# Billing & Plans

Everything money-related lives under **Settings → Billing**.

:::info Where to find current prices
Plans, prices, and what's included change over time, so this page never hardcodes
numbers. For the latest, see the **[pricing on our website](https://mailprism.ai/pricing)**
or the live plan comparison on the in-app Billing page.
:::

---

## Your current plan

The **Current Plan** card at the top shows:

<Screenshot
  src="/img/screens/account/billing.webp"
  alt="Settings → Billing: current plan, Manage Subscription, Redeem Lifetime Code, and this month's usage"
/>

- Your plan name and a status badge — **Active**, **Trial**, **Past Due**,
  **Canceled**, or **Free**.
- Your billing cycle (**Monthly** or **Annual**) and the next renewal date — or,
  if you've canceled, when access expires.
- A **Cancels at period end** badge if you've scheduled a cancellation.

:::note While a payment is past due
While your plan shows **Past Due**, Stripe retries the payment. Until it goes through
or the retries run out, your plan's usage limits and AI keep working, so your mail is
still sorted and AI replies still spend your AI credits. Features that need a specific
plan, such as AI contact categories and AI Instant Nudge on the Team plan, switch off until
the payment goes through. If the retries run out and the subscription ends up unpaid or
canceled, you're on Free: Free limits apply and AI stops, unless you're a member of a
team workspace whose owner is on a paid plan.
:::

The actions on this card depend on your plan:

- **Free** — an **Upgrade** button to move to a paid plan.
- **Paid** — **Manage Subscription** (opens the Stripe portal) and **Upgrade**.
- **Activated with a gift code** — a <span class="mp-pill mp-pill--violet">Lifetime</span>
  badge next to your plan name, no billing controls, and the line *Lifetime access — no
  renewal needed*. See [Redeem a gift code](#redeem-a-gift-code).

---

## Plans

MailPrism offers a free tier plus paid plans:

- **Free** — get started at no cost. Free runs rule-based automation and has no AI,
  unless you're a member of a team workspace whose owner is on a paid plan.
- **Personal** (formerly Starter), **Pro**, **Team** — increasing limits and features.
  **Team** replaces Business and is priced **per seat**: you pay for each person in
  the workspace.
- **Enterprise** — custom needs and support.

Paid plans can be billed **monthly** or **yearly**; yearly costs less per month.

Each AI-written reply uses one **AI credit** from your plan's monthly allowance. Pro
includes far more AI credits than Personal; the exact numbers are on the
**[pricing page](https://mailprism.ai/pricing)**.

Paid plans are subscriptions. MailPrism doesn't sell one-time or lifetime access. If
the MailPrism team has given you a **gift code**, it puts your account on one of the
plans above with no renewal — see [Redeem a gift code](#redeem-a-gift-code).

The **plan comparison** on the Billing page highlights your current plan against
the others. (Unlimited accounts don't see the comparison — there's nothing to
upgrade to.)

To change plans, use **Upgrade** on the Current Plan card. Billing — including
switching between **monthly** and **annual** — is handled in the secure Stripe
portal.

---

## Private beta and founder price

Both come with an invite code. The code decides which offer you get.

### Private beta: 2 months of Pro free

- After you sign up with a private beta invite, you start **Pro** with a card on file.
  The first **2 months are free**.
- Your Billing page shows a **Trial** badge until then.
- **Nothing is charged if you cancel before the 2 months end.** Cancel through
  **Manage Subscription**.
- If you keep it, your subscription continues on Pro. On **yearly** billing your first
  year is discounted; on monthly billing it continues at the monthly price. The
  checkout shows the exact amount before you confirm.

### Founder price

- **40% off for life** on **Pro** or **Team**, as long as your subscription stays active.
- **Yearly billing only.**
- Limited to **100 accounts** in all, and offered by invite before the public launch.
- If you cancel, the founder price ends with your subscription.

---

## Refunds

Paid plans aren't refunded. You can cancel any time through **Manage Subscription**,
and you keep your plan until the end of the period you've paid for. After that, your
account moves to the **Free** plan.

---

## Usage

A set of usage cards shows how much you've used this period:

- **Rules Executed**
- **Emails Processed**
- **AI Credits**

Each card shows the percent of your plan's allowance used. Unlimited accounts see
**∞ unlimited** instead.

:::tip Want your AI spend in detail?
Operations, tokens, and cost breakdowns live in
**[Analytics](../analytics.md)**.
:::

---

## Manage your subscription (Stripe)

**Manage Subscription** opens the secure **Stripe customer portal**, where you
can:

- Update or replace your **payment method**.
- Change or cancel your plan.
- Download your full **invoice history**.

MailPrism never stores your card details — payment is handled entirely by Stripe.

---

## Payment method

The **Payment Method** card shows the card on file (brand and last four digits,
plus expiry when available). Use **Update** to change it in the Stripe portal.

If you're on Free, activated your account with a gift code, or have no card saved,
this card shows an empty state instead.

---

## Invoices & billing history

The **Billing History** card lists your past charges, each with a date, amount,
and a status badge (**Paid**, **Failed**, or pending). For each one you can
download a formal **Invoice** (with line items and tax) or a payment **Receipt**,
or **View** it on Stripe.

Paid-plan users also get a **View Full History in Stripe** link for the complete
record.

---

## Add-ons

### AI email cleanup

The **AI email cleanup** add-on runs an extra AI pass that tidies messy
forwarded threads — long reply chains, wrapped emails, multi-hop forwards —
before they reach your assistant. The card adapts to your situation:

- **Free or Personal plan** — upgrade to **Pro or above** to unlock it (this
  applies even if you've added your own AI key).
- **Team or Enterprise on your own account, with your own Anthropic key (BYOK)** — you're already covered;
  cleanup runs against your key and no add-on is needed.
- **Pro or above, not yet enabled** — an **Enable** button starts checkout.
- **Pro or above, already enabled** — shows the renewal date and a **Cancel at
  period end** option.

:::info Add-on pricing
The add-on price is shown on the card itself and in the Stripe checkout, not
here. See **[BYOK & AI keys](../ai/byok.md)** if you'd rather bring your own AI
key.
:::

---

## Redeem a gift code

Gift codes are given out privately by the MailPrism team; they aren't sold. A gift
code gives your account a plan with lifetime access, so it never renews and is never
billed. In the app the code is called a **lifetime code**.

Have one? On the Billing page, find the **Redeem Lifetime Code** card:

1. Enter your code in the field. Codes look like `LTD-MAILPRISM-` followed by
   **8 characters** using only `0–9` and `A–F` (for example, `LTD-MAILPRISM-3F9A0C7E`).
   The field uppercases your input and ignores spaces, so you can paste it straight
   from an email.
2. Click **Redeem**.

You'll see a confirmation once it's applied. Your plan becomes the tier the code
grants — **Team** unless the code says otherwise. Some codes also lift your usage
limits; if yours does, the usage cards show **∞ unlimited**.

After redeeming, the Billing page shows:

- a <span class="mp-pill mp-pill--violet">Lifetime</span> badge on your Current Plan card,
- *Lifetime access — no renewal needed* instead of a renewal date,
- no **Redeem Lifetime Code** card (it's hidden once a code is active on your account).

:::note Before you redeem
- **Paying for a plan already?** A code can't be redeemed while you have a paid
  subscription. Cancel it via **Manage Subscription**; the code can be redeemed once
  the subscription has ended.
- **One per person.** If a code is already active on your account, another one is
  refused.
:::

:::note Code rejected?
Double-check for typos — the letter **O** isn't used (only the digit **0**), and only
the letters **A** to **F** appear after the prefix. If the app says the code *is not
valid or can no longer be used*, it may have expired, been used up, or been switched
off; contact support with the code.
:::

---

## Common billing questions

- **Can I switch plans anytime?** Yes — use **Upgrade** on the Current Plan card,
  then manage the change in Stripe.
- **How do I update my card or get a receipt?** Open the Stripe portal via
  **Manage Subscription**; payment methods and invoices both live there.
- **Need help?** Billing questions go to support — there's a help link at the
  bottom of the Billing page. You can also check the **[FAQ](../help/faq.md)**.

---

## What's next

- **[Workspaces & Teams](./workspaces-and-teams.md)** — see your plan's usage and
  limits in context.
- **[Analytics](../analytics.md)** — detailed AI usage and cost.
- **[BYOK & AI keys](../ai/byok.md)** — bring your own AI provider key.
