---
title: "How to Label DocuSign Emails in Gmail"
sidebar_label: DocuSign and e-signature emails
description: "One Gmail filter that stars and labels every DocuSign and Dropbox Sign email, so a contract or a W-9 a client sent you to sign doesn't sit unsigned. Open it ready-made in the free filter builder, or make it by hand."
keywords: [docusign emails gmail filter, label docusign emails gmail, docusign.net gmail, dropbox sign emails gmail, gmail filter contracts to sign]
glance:
  time: 5 minutes
  plan: "Free, for any Gmail account. No sign-up"
  where: [Gmail, Show search options, Create filter]
---

# How to Label DocuSign Emails in Gmail

The contract for a new project, a client's vendor form, a W-9 before your first
invoice: more and more of them come as a request to sign online. Until you sign,
the work often can't start and the invoice can't go out. And a signing request
looks like any other automated email, so it's easy to leave for later.

DocuSign says its emails should always come from one of its own domains, such
as `docusign.net`
([DocuSign's fraud alert](https://www.docusign.com/trust/alerts/fraud-alert-spoofed-docusign-emails-june-1-2025)),
and Dropbox Sign (once HelloSign) says all its notification emails come from
`noreply@mail.hellosign.com`
([Dropbox's help](https://help.dropbox.com/account-settings/not-receiving-dropbox-sign-emails)).
This filter gives every email from either a star and a **Contracts** label.

<Intro>
<InShort>

Click **Open this filter in the free builder** below, download the file and
import it in Gmail. Or in Gmail, click **Show search options**, put
`docusign.net OR noreply@mail.hellosign.com` in **From**, click **Create
filter**, and tick **Star it** and **Apply the label** with a label called
*Contracts*.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters are made in Gmail on the web, then work
  everywhere, phone included.

</BeforeYouStart>
</Intro>

## The filter

<RecipeFilter id="docusign-emails-gmail" />

The emails stay in your inbox, starred, because a request to sign is something
to do. The label keeps the signed copies and reminders together too, so a
finished contract is easy to find later.

**Good to know:**

- **A label doesn't make an email genuine.** Fake "please sign" emails are a
  common trick, and a filter can't tell a real sender from a copy. Before you
  sign in or open a document, check it's from someone you expect. That's also why
  this filter doesn't tick **Never send it to Spam**.
- **Some companies send from their own address.** DocuSign lets a business send
  from its own email domain. Those requests don't match this filter: add the
  sender's address to **From**, with `OR` in between.
- **Other signing tools.** PandaDoc, Adobe Acrobat Sign and the rest send from
  their own addresses. Open one of their emails, look at the address next to the
  sender's name, and add it to **From** the same way.

## Make it by hand in Gmail

<Steps id="gmail-filter">
<Step hint="Click Search first to see what the filter would catch.">

## Search for your signing emails

1. In Gmail, click **Show search options** at the right of the search box.
2. In **From**, type `docusign.net OR noreply@mail.hellosign.com`.
3. Click **Search** and check what shows up.

</Step>
<Step hint="Tick Also apply filter to label the signing emails you already have.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Star it**.
3. Tick **Apply the label**, choose **New label**, and type `Contracts`.
4. Tick **Also apply filter to matching conversations** to label the signing
   emails you already have.
5. Click **Create filter**.

</Step>
</Steps>

<DoneWhen>

The filter is listed in **Settings → See all settings → Filters and Blocked
Addresses**, and your DocuSign and Dropbox Sign emails show a star and the
**Contracts** label.

</DoneWhen>

<JoinWaitlist />

## Where MailPrism fits

MailPrism can match the same senders with a rule on every plan, Free included
(**Match** *ANY*: **From (Email)** *contains* `docusign.net`, and **From
(Email)** *equals* `noreply@mail.hellosign.com`, then **Apply Label**, with a
label you've made in Gmail, and **Add Star**). On Personal, Pro or Team (and as
a Free member of a team on a paid plan), with AI processing on in **Settings → Privacy → AI Data Processing**, the condition **AI: Requires External Action** *is true*
picks out email that asks you to do something outside your inbox, like signing,
whichever tool sent it.
**[See how MailPrism works](https://mailprism.ai/?utm_source=docs-docusign-emails-gmail&utm_medium=guide&utm_content=recipe)**

## Related guides

- [Free Gmail filter builder](./gmail-filter-builder.mdx): make this filter and others, and download them as one file.
- [How to find tax forms in Gmail](./tax-forms-gmail.md): the 1099s and W-9 requests that arrive each January.
- [How to label emails with attachments in Gmail](./email-attachments-gmail.md): the contract a client sent as a file.
- [How to manage client email in Gmail as a freelancer](./freelancer-client-email-gmail.md): a label per client.
