---
title: "How to Whitelist an Email Address in Gmail"
sidebar_label: Whitelist a sender
description: "Keep a client's email out of Gmail's Spam: a Gmail filter with Never send it to Spam, Not spam for one email, and MailPrism's Trusted status for a person or a whole company."
glance:
  time: 5 minutes
  plan: "Gmail's way: any account. MailPrism's Trusted status: every plan"
  where: [Contacts, Add Contact]
  app: /contacts/new
  appLabel: Open Add Contact
---

# How to Whitelist an Email Address in Gmail

A client's invoice lands in Spam, or a new lead's first email never shows up.
Gmail has no button called whitelist, but a filter does the same job: you tell
Gmail that mail from certain people never goes to Spam. Google calls this kind
of list an allowlist; other mail apps call it a safe sender list.

This page shows Gmail's filter, how to rescue an email that's already in Spam,
and how to mark someone as trusted in MailPrism, so MailPrism's own spam
catching leaves them alone too.

<Intro>
<InShort>

**In Gmail:** click **Show search options** in the search box, type the address
in **From** (or `@clientco.com` for everyone at a company), click **Create
filter**, tick **Never send it to Spam**, and click **Create filter**.

**For one email in Spam:** open **Spam**, open the email, and click **Not
spam**.

**In MailPrism:** go to **Contacts → Add Contact**, enter the email address or
domain, set **Status** to **Trusted (Allowlist)**, and click **Add Contact**.

</InShort>
<BeforeYouStart>

- The exact address of the person, or their company's domain.
- Gmail on a computer. Google's steps for filters are written for Gmail on the
  web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## Way 1: A Gmail filter

A filter with **Never send it to Spam** keeps Gmail's spam filter off the people
you name, from now on.

<Steps id="gmail-filter">
<Step hint="Check the search first, then turn it into a filter.">

## Search for the sender

1. Click **Show search options** at the right of Gmail's search box.
2. In **From**, type the address, like `anna@clientco.com`. For several people,
   put `OR` between the addresses. For everyone at a company, type
   `@clientco.com`.
3. Click **Search** and check that their mail shows up.

</Step>
<Step hint="Never send it to Spam is the whitelist.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Never send it to Spam**. To find their mail in one click later, also
   tick **Apply the label** and pick or make a label, like *Clients*.
3. Click **Create filter**.

</Step>
</Steps>

To change the list later, go to **Settings → See all settings → Filters and
Blocked Addresses** and click **edit** next to the filter. For a long list, see
**[One Gmail filter for multiple email addresses](../rules/gmail-filter-multiple-email-addresses.md)**.

## Rescue an email that's already in Spam

The filter only acts on new mail. For an email that's already in Spam:

1. In Gmail, open **Spam** in the left menu. You may need to click **More** to
   see it.
2. Open the email and click **Not spam**. It moves back to your inbox.

Gmail deletes mail in Spam after 30 days, so check it now and then while you set
this up. On a Google Workspace account, your admin can also set approved senders
for the whole company in the Admin console.

## Way 2: Trusted contacts in MailPrism

MailPrism has its own spam catching, the **Spam Protection** card, which can
archive mail, or move it to Spam, before you see it. Marking someone as trusted keeps it off
them. Trusted is MailPrism's whitelist: in the app it's the status **Trusted
(Allowlist)**, and it works on every plan.

<Steps id="mailprism">
<Step
  app="/contacts/new"
  shot="/img/screens/contacts/new.webp"
  shotAlt="The Add Contact form: type, email address, first and last name, display name, status and category"
  hint="Pick Domain under Type to trust a whole company.">

## Add them as a trusted contact

1. Go to **Contacts** and click **Add Contact**.
2. Under **Type**, choose **Email Address** for one person, or **Domain** for
   everyone at a company.
3. Type the address, like `anna@clientco.com`, or the domain, like
   `clientco.com`, with no `@`.
4. Set **Status** to **Trusted (Allowlist)**.
5. Click **Add Contact**.

Already in your contacts? Search for them with **Search by name or email...**,
open them, click **Edit**, set **Status** to **Trusted (Allowlist)**, and click
**Save Changes**.

</Step>
<Step
  app="/settings/rule-defaults-safety"
  hint="A sender you trust is never caught, even one you once marked as spam.">

## Check Spam Protection

Open **Settings → Rule Defaults & Safety** and find the **Spam Protection**
card. MailPrism never catches a trusted sender, even one you once marked as
spam in Gmail. If they show under **Learned senders**, you can click **Forget**
to clear that too.

Moving one of MailPrism's catches out of Spam in Gmail, with **Not spam**, also
tells MailPrism that sender is fine. Moving an archived catch back to the inbox doesn't:
open it in Gmail under its label (*MailPrism/Spam*, unless you chose another), click **Move to
Inbox**, and set its sender to Trusted as above. Trusted is also the way to say it before anything
gets caught.

</Step>
</Steps>

<DoneWhen>

With the Gmail filter and Trusted both in place, their next email lands in your
inbox, not in Spam, unless one of your own rules moves it. In MailPrism, the contact
shows the <span class="mp-pill mp-pill--green">Trusted</span> badge in
**Contacts**.

</DoneWhen>

<JoinWaitlist />

**What Trusted does in MailPrism:**

| | Trusted sender |
|---|---|
| **Spam Protection** | Never catches them |
| **Domain Legitimacy Gate** (off unless you turn it on) | Lets them through |
| **Rules** | The **Trust Status** condition matches them, and everyone else at their company's email domain. At a free email provider like `gmail.com`, only them |

**Good to know about MailPrism's way:**

- **It doesn't change Gmail.** Trusted only changes what MailPrism does. Gmail's
  own spam filter can still send their mail to Spam, so pair it with the Gmail
  filter from Way 1.
- **Your rules still run.** A rule you made, or a built-in filter like **Filter
  receipts & updates**, can still act on a trusted sender's email. **Filter cold
  emails** leaves it alone, unless you've marked that sender as cold. To keep one rule off
  someone, open the email in **Analytics → Rule Logs** and click **Undo + leave
  sender out**, while the entry still offers **Undo**. See
  **[Undo + leave sender out](../analytics/rule-logs-and-undo.md#undo--leave-sender-out)**.
- **Free email providers need each address.** Trusting a domain like
  `gmail.com` or `outlook.com` would trust strangers too, so **Spam
  Protection** and the **Trust Status** rule condition both ignore a trusted
  domain for free email providers. Add each person's address instead.
- **A domain means that exact domain.** Trusting `clientco.com` doesn't cover
  `eu.clientco.com`. **Add Contact** only saves a domain in the form
  `clientco.com`, so for one like `clientco.co.uk` or a subdomain, add each
  address instead.
- **Addresses are the narrow choice.** Trusting a domain trusts anyone who
  writes from it. Listing each full address lets in only the people you know.
- **Blocked wins.** A person you've marked **Blocked (Denylist)** stays blocked,
  even when their company's domain is trusted.

## Put trusted senders first

Trusted keeps MailPrism's **Spam Protection** off them. To also have their mail
stand out, make a rule that names them with **From (Email)**: *equals* their full
address, or *matches regex* `@clientco\.com$` for everyone at a company. Add the
actions **Mark as Important** and **Add Star**. Leave **Trust Status** out of
this rule: it counts a sender as trusted when anyone in your **Contacts** at the
same company domain is trusted, so trusting one person at a supplier would star
everyone who writes from that supplier. See
**[How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md)**.

<WatchingNote />

## Which way to use

| | Gmail filter | Not spam | MailPrism Trusted |
|---|---|---|---|
| Keeps out of Gmail's Spam | Yes, new mail | That one email | No |
| Keeps out of MailPrism's Spam Protection | No | Yes, for a MailPrism catch | Yes |
| A whole company | `@clientco.com` in **From** | No | **Domain**, except free email providers |
| Rules can use it | No | No | **Trust Status**, which reaches their whole company domain |
| Set up in | Gmail on a computer | Gmail | MailPrism |

For most people, do both: a Gmail filter with **Never send it to Spam** keeps
Gmail's filter off them, and **Trusted (Allowlist)** keeps MailPrism's off them.

## Related guides

- [How to block emails on Gmail](../rules/block-emails-gmail.md): the opposite job, for a sender you never want to hear from.
- [How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md): put your clients' mail at the top of the inbox.
- [How to filter cold sales emails in Gmail](../recipes/filter-cold-sales-emails-gmail.md): keep pitches out without losing real first contacts.
- [Why did an email skip my Gmail inbox?](../help/email-skipped-inbox.md): find a missing email and stop it happening again.

## See also

- [Contacts](./overview.md): add, import and edit contacts.
- [Contact status](./categories-and-relationships.md#contact-status): Trusted, Blocked and Normal.
- [Spam protection](../account/preferences.md#spam-protection): every setting on the card.

## Try MailPrism

MailPrism is in a private beta, by invite: 2 months of Pro free on yearly
billing. A card is needed to start, and nothing is charged if you cancel within
the first 60 days. After that, Pro yearly carries on, with any first-year discount
your invite includes; see [Launch offers](../account/billing.md#launch-offers-private-beta-and-founder-price).

**[Request an invite](https://mailprism.ai/?utm_source=docs-whitelist-email-address-gmail&utm_medium=guide#signup)**
