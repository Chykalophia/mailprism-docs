---
title: "How to Find Tax Forms (1099, W-9) in Gmail"
sidebar_label: Tax forms (1099, W-9)
description: "One Gmail filter that stars and labels the emails about your 1099s, W-9 requests and other tax forms, so nothing from Stripe, PayPal or a client is missing when you file. Open it ready-made in the free filter builder, or make it by hand."
keywords: [find 1099 in gmail, gmail filter tax forms, 1099 email gmail label, w-9 request email gmail, organize tax documents gmail]
glance:
  time: 5 minutes
  plan: "Free, for any Gmail account. No sign-up"
  where: [Gmail, Show search options, Create filter]
---

# How to Find Tax Forms (1099, W-9) in Gmail

Work for yourself in the US and tax season comes in pieces: a 1099 from each
client who paid you, another from Stripe or PayPal, and a new client asking for
your W-9 before they can pay you at all. Each one is an email from a different
sender, worded a different way, and missing one means a call to your accountant
or a correction later.

Most of these emails have the form's name or the words *tax form* in the
subject. Stripe's, for one, says *Your … 1099 tax form is ready*
([Stripe's docs](https://docs.stripe.com/connect/platform-express-dashboard-taxes-communication)).
This filter gives every one a star and a **Taxes** label, so on filing day they
are all in one place.

<Intro>
<InShort>

Click **Open this filter in the free builder** below, download the file and
import it in Gmail. Or in Gmail, click **Show search options**, put
`1099 OR "W-9" OR W9 OR "tax form" OR "tax forms" OR "tax document" OR "tax documents"`
in **Subject**, click **Create filter**, and tick **Star it** and **Apply the
label** with a label called *Taxes*.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters are made in Gmail on the web, then work
  everywhere, phone included.

</BeforeYouStart>
</Intro>

## The filter

<RecipeFilter id="tax-forms-gmail" />

The emails stay in your inbox, starred, because a W-9 request or a form to
download is something to do. Once you've dealt with one, take the star off; the
label keeps it.

**Good to know:**

- **Most forms are a link, not a file.** Stripe, PayPal, Gusto and most 1099
  services email you a notice with a link to download the form from your account.
  So the label holds the notices. Download each form and keep it with your tax
  papers.
- **One word for every 1099.** Gmail treats a dash as a break between words,
  so *1099* is meant to find *1099-K*, *1099-NEC* and *1099-MISC* alike. Click
  **Search** first to see it catch yours.
- **Not everything is a form.** A newsletter with *1099* in its subject gets the
  label too. If that happens often, put `unsubscribe` in **Doesn't have**.
- **Signed online?** A W-9 a client sends through DocuSign or Dropbox Sign may
  not say *W-9* in the subject. The [e-signature filter](./docusign-emails-gmail.md)
  catches those sent from DocuSign's and Dropbox Sign's own addresses. If a
  client's requests come from their own domain, add that address to its **From**.

## Make it by hand in Gmail

<Steps id="gmail-filter">
<Step hint="Click Search first to see what the filter would catch.">

## Search for your tax emails

1. In Gmail, click **Show search options** at the right of the search box.
2. In **Subject**, type
   `1099 OR "W-9" OR W9 OR "tax form" OR "tax forms" OR "tax document" OR "tax documents"`.
3. Click **Search** and check what shows up.

</Step>
<Step hint="Tick Also apply filter to label last year's forms too.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Star it**.
3. Tick **Apply the label**, choose **New label**, and type `Taxes`.
4. Tick **Also apply filter to matching conversations** to label the tax emails
   you already have.
5. Click **Create filter**.

</Step>
</Steps>

<DoneWhen>

The filter is listed in **Settings → See all settings → Filters and Blocked
Addresses**, and your tax form emails show a star and the **Taxes** label.

</DoneWhen>

<JoinWaitlist />

## Where MailPrism fits

MailPrism can do the same with a rule on every plan, Free included (**Match**
*ANY*: **Subject** *contains* `1099`, **Subject** *contains* `W-9`, and so on,
one condition each, then **Apply Label**, with a label you've made in Gmail,
and **Add Star**). On Personal, Pro or Team (and as a Free member of a team on a
paid plan), with AI processing on in **Settings → Privacy → AI Data Processing**, you can add
**AI Category** *equals* **Financial/Billing**, which catches money mail by what
it's about, whatever its subject says.
**[See how MailPrism works](https://mailprism.ai/?utm_source=docs-tax-forms-gmail&utm_medium=guide&utm_content=recipe)**

## Related guides

- [Free Gmail filter builder](./gmail-filter-builder.mdx): make this filter and others, and download them as one file.
- [How to organize receipts and invoices in Gmail](./organize-receipts-invoices-gmail.md): the rest of what your accountant asks for.
- [How to label DocuSign emails in Gmail](./docusign-emails-gmail.md): W-9s and contracts sent for signing.
- [How to manage client email in Gmail as a freelancer](./freelancer-client-email-gmail.md): invoices easy to find, a label per client.
