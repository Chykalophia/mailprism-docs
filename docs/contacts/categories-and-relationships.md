---
sidebar_position: 2
title: Categories & Relationships
description: How contact categories, status (allowlist / denylist / normal), and relationship type work — and how they drive cold-outreach detection and rules.
---

# Categories & Relationships

Every contact carries three pieces of information that shape how MailPrism treats their
email: a **category** (how you've grouped them), a **status** (whether you trust or
block them), and a **relationship type** (how well you actually know them). This page
explains all three and how they feed [rules](../rules/conditions.md#sender-relationship)
and [cold-outreach detection](../ai/classification.md).

<Screenshot
  src="/img/screens/contacts/settings.webp"
  alt="Settings → Contacts: auto-contact filtering by email type, system categories and custom categories"
/>

## Contact categories

A **category** is a label you put on a contact to organize your list — for example,
*Client* or *Vendor*. Categories come in two kinds.

### System categories

MailPrism ships with a set of predefined categories everyone can use:

<span class="mp-pill mp-pill--violet">Family</span>
<span class="mp-pill mp-pill--violet">Friend</span>
<span class="mp-pill mp-pill--blue">Colleague</span>
<span class="mp-pill mp-pill--blue">Client</span>
<span class="mp-pill mp-pill--gray">Vendor</span>
<span class="mp-pill mp-pill--gray">Partner</span>
<span class="mp-pill mp-pill--gray">Acquaintance</span>
<span class="mp-pill mp-pill--amber">VIP</span>

### Custom categories

You can also create your own categories with two scopes:

| Scope | Who can see it |
|-------|----------------|
| **Personal** | Private to you |
| **Workspace** | Shared with everyone in your workspace |

Assign a category when you add or edit a contact, or filter the contacts list by
category. On Team-plan workspaces with [AI enabled](../ai/overview.md), the
**Detect** button can suggest a category automatically.

:::tip Don't confuse category with status
A **category** is for *your* organization (Client, Vendor, VIP). **Status** is what
changes how MailPrism *handles* the email (trust or block). They're independent — a VIP
client can also be on your allowlist.
:::

## Contact status

A contact's **status** is the lever that changes how MailPrism handles their email.
There are three values:

| Status | Label in app | What it does |
|--------|--------------|--------------|
| `allowlist` | <span class="mp-pill mp-pill--green">Trusted</span> | Trusted sender. Spam Protection never catches them. In rules, **Trust Status** matches them and everyone at their company's email domain (see below). |
| `denylist` | <span class="mp-pill mp-pill--red">Blocked</span> | Blocked sender. Treated as unwanted. |
| `normal` | <span class="mp-pill mp-pill--gray">Normal</span> | Standard contact, no special treatment. |

New contacts are **Normal** by default. Set the status when you add or edit a contact,
or filter the list by status.

### Status on a whole domain

Because a contact can be a **domain** as well as a single address, you can trust or
block everyone at a company in one entry. When MailPrism checks an incoming sender
against domain-level contacts, **denylist wins over allowlist** if both somehow apply —
blocking is the safer default.

### Using status in rules

In [rule conditions](../rules/conditions.md#sender-relationship), status appears as
**Trust Status**:

<span class="mp-pill mp-pill--green">Trusted contact</span> (`allowlist`)
<span class="mp-pill mp-pill--red">Blocked sender</span> (`denylist`)
<span class="mp-pill mp-pill--gray">Not specified</span> (`normal`)

In a rule, the status reaches past the person: **Trust Status** reads a sender as
**Trusted contact** when anyone in your contacts at the same company domain is
trusted. Trust `jane@acme.com`, and everyone at `acme.com` matches. Blocking one
address does the same for **Blocked sender**. Free email providers, like `gmail.com`
or `outlook.com`, are the exception: there, only the sender's own status counts, so
trusting one friend at `gmail.com` doesn't trust other Gmail senders. To match
particular people, use **From (Email)**.
See [the Trust Status values](../rules/conditions.md#sender-relationship).

You can also match **Is Known Contact** (true / false) to act on anyone in — or not in —
your contacts.

## Relationship type

While **status** is something you set, **relationship type** is something MailPrism
**computes** from your interaction history with a contact. It answers "how well do I
actually know this person?"

| Relationship | Label in app | Meaning |
|--------------|--------------|---------|
| `unknown` | <span class="mp-pill mp-pill--gray">Unknown</span> | No interaction history yet |
| `cold` | <span class="mp-pill mp-pill--amber">Cold</span> | Very little history — one interaction |
| `warm` | <span class="mp-pill mp-pill--blue">Warm</span> | Some history — 2 to 5 interactions |
| `established` | <span class="mp-pill mp-pill--green">Established</span> | A regular contact — 6 or more interactions |

### How it's calculated

MailPrism recomputes the relationship every time it records an interaction, using the
**total number of interactions** (emails sent plus received) with that contact:

| Total interactions | Relationship |
|--------------------|--------------|
| **6 or more** | **Established** |
| **2–5** | **Warm** |
| **1** | **Cold** |

**Unknown** means no interactions have been recorded yet.

Both directions count the same: one email you sent and one you received is two
interactions. In [rule conditions](../rules/conditions.md#sender-relationship) these
values appear under **Sender History** as **First-time sender** (`cold`), **Have
exchanged before** (`warm`), and **Regular contact** (`established`). Despite its label,
**First-time sender** means a single interaction in *either* direction — someone you
emailed once who never replied is `cold` too.

:::note Why a low count matters
A stranger who lands one email in your inbox has almost no history with you — so they
read as **cold**. That's exactly the pattern unsolicited sales and outreach follow,
which is why relationship type is so useful for filtering.
:::

## How this feeds cold-outreach detection and rules

These three properties work together:

1. **Cold-outreach detection.** A `cold` relationship — a sender with almost no history
   with you — is a strong hint the message is unsolicited. Combined with AI's
   [cold-outreach signal](../ai/classification.md), it helps MailPrism separate genuine
   first-contact from sales spam. The AI can still call a trusted (`allowlist`)
   sender's email cold. The built-in **Filter cold emails** leaves that email alone,
   unless you've marked that sender as cold, by correcting the category of one of their
   emails to **Cold outreach**. Your own rules can still act on it. To keep a rule off
   someone, open the email in **Analytics → Rule Logs** and click **Undo + leave
   sender out**. See [Undo + leave sender out](../analytics/rule-logs-and-undo.md#undo--leave-sender-out).

2. **The auto-contact filter.** When an inbound email is excluded (cold outreach, spam,
   automated, and so on), MailPrism only removes the auto-created contact if it's still
   `cold` with no outbound email — so your real relationships stay safe. See
   [the auto-contact filter](./overview.md#the-auto-contact-filter).

3. **Rules.** In [conditions](../rules/conditions.md#sender-relationship) you can match
   on **Sender History** (the relationship), **Trust Status**, and **Is Known Contact**
   to build automations like *"if a cold sender pitches me, archive it."* **Trust
   Status** goes by the sender's whole company domain: trust one person at
   `acme.com`, and everyone at `acme.com` reads as trusted. At a free email
   provider like `gmail.com`, only the person you trusted does. To single out
   particular people, use **From (Email)** *equals* their full address.

→ Back to: **[Contacts overview](./overview.md)** · More on
**[classification signals](../ai/classification.md)**
