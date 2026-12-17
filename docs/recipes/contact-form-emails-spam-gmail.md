---
title: "How to Stop Contact Form Emails Going to Spam in Gmail"
sidebar_label: Contact form emails in Spam
description: "One Gmail filter that keeps your website's contact form emails out of Spam, stars them and labels them Leads. Open it ready-made in the free filter builder, or make it by hand in Gmail."
keywords: [contact form emails going to spam gmail, gmail never send to spam filter, website form submissions spam gmail, gmail filter contact form, form submission emails gmail]
glance:
  time: 5 minutes
  plan: "Free, for any Gmail account. No sign-up"
  where: [Gmail, Show search options, Create filter]
---

# How to Stop Contact Form Emails Going to Spam in Gmail

Your website's contact form is where new work comes from. Thing is, form emails
look a lot like spam to Gmail: they come from a robot address, often a no-reply
one, and they carry whatever the visitor typed, links and all. So a real
enquiry can sit in Spam for days before you spot it.

One filter fixes that. It tells Gmail to **never send** your form emails to
Spam, stars them, and files them under a **Leads** label so they stand out.

<Intro>
<InShort>

Click **Open this filter in the free builder** below, download the file and
import it in Gmail. Or in Gmail, click **Show search options**, put
`"form submission" OR "new submission" OR "contact form"` in **Subject**, click
**Create filter**, and tick **Never send it to Spam**, **Star it**, **Always mark
it as important** and **Apply the label** with a label called *Leads*.

</InShort>
<BeforeYouStart>

- One of your form emails, to check its subject line. Look in Spam too.
- Gmail on a computer. Filters are made in Gmail on the web, then work
  everywhere, phone included.

</BeforeYouStart>
</Intro>

## The filter

<RecipeFilter id="contact-form-emails-spam-gmail" />

**Check the subject first.** Most form tools put words like *form submission*
in the subject, but yours may not. WPForms, for one, starts its subjects with
*New Entry*, which is too common a phrase to let past Spam on its own. Open one
of your form emails: if its subject has none of these words, put a word that's
always in it in **Subject** instead.
Or, more exact still, put the address your form emails come from in **From**.

**Keep it narrow.** **Never send it to Spam** means Gmail lets everything the
filter matches past its spam check. Real spam with *contact form* in the subject
would get through too, which is why this filter looks at the subject only, not
the whole email.

**Already in Spam?** The filter acts on new mail. To find form emails Gmail has
already put in Spam, type `in:anywhere` in front of the search in Gmail. Open
each one and click **Not spam**.

## Make it by hand in Gmail

<Steps id="gmail-filter">
<Step hint="Click Search first to see what the filter would catch.">

## Search for your form emails

1. In Gmail, click **Show search options** at the right of the search box.
2. In **Subject**, type `"form submission" OR "new submission" OR "contact form"`,
   or the words your own form emails use.
3. Click **Search** and check that only form emails show up.

</Step>
<Step hint="The label and star make each enquiry easy to spot.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Never send it to Spam**, **Star it** and **Always mark it as important**.
3. Tick **Apply the label**, choose **New label**, and type `Leads`.
4. Click **Create filter**.

</Step>
</Steps>

<DoneWhen>

The filter is listed in **Settings → See all settings → Filters and Blocked
Addresses**, and the next form email lands in your inbox with a star and the
**Leads** label.

</DoneWhen>

<JoinWaitlist />

## Where MailPrism fits

A Gmail filter gets the enquiry to your inbox. It can't tell you which ones
you still haven't answered. MailPrism can do the same match with a rule on every
plan, Free included (**Subject** *contains* your form's words, then **Apply
Label** and **Track Response Needed**), and each enquiry then waits on its
**Needs Action** list until you reply, unless that conversation is already
tracked in another state or you changed its tracking by hand. Keep this filter too: what goes to
Spam is Gmail's call, and MailPrism has no "never send to Spam" action.
**[See how MailPrism works](https://mailprism.ai/?utm_source=docs-contact-form-emails-spam-gmail&utm_medium=guide&utm_content=recipe)**

## Related guides

- [Free Gmail filter builder](./gmail-filter-builder.mdx): make this filter and others, and download them as one file.
- [How to whitelist an email address in Gmail](../contacts/whitelist-email-address-gmail.md): keep one sender out of Spam.
- [How to find emails you haven't replied to in Gmail](../tracking/find-unanswered-emails-gmail.md): the enquiries still waiting on you.
- [How to filter cold sales emails out of Gmail](./filter-cold-sales-emails-gmail.md): the other kind of form email.
