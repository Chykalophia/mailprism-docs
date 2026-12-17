---
title: "How to Label Emails With Attachments in Gmail"
sidebar_label: Emails with attachments
description: "One Gmail filter that labels every email that comes with a file, leaving out mail that says unsubscribe and calendar invites, so the contract or brief a client sent is one click away. Open it ready-made in the free filter builder, or make it by hand."
keywords: [gmail filter emails with attachments, label emails with attachments gmail, gmail has attachment filter, find attachments in gmail, gmail filter pdf attachments]
glance:
  time: 5 minutes
  plan: "Free, for any Gmail account. No sign-up"
  where: [Gmail, Show search options, Create filter]
---

# How to Label Emails With Attachments in Gmail

Contracts, briefs, logos, signed forms, the invoice a client asked you to resend.
Most of the files your work runs on arrive by email, and finding "that PDF from
March" means guessing at search words.

This filter gives every email with a file an **Attachments** label. It leaves
out mail that says *unsubscribe* (newsletters and promotions) and calendar
invites, which come with a small `.ics` file of their own.

<Intro>
<InShort>

Click **Open this filter in the free builder** below, download the file and
import it in Gmail. Or in Gmail, click **Show search options**, tick **Has
attachment**, put `unsubscribe filename:ics` in **Doesn't have**, click **Create
filter**, and tick **Apply the label** with a label called *Attachments*.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters are made in Gmail on the web, then work
  everywhere, phone included.

</BeforeYouStart>
</Intro>

## The filter

<RecipeFilter id="email-attachments-gmail" />

The emails stay in your inbox; the label is for finding them later.

**Make it your own:**

- **Only PDFs.** Put `filename:pdf` in **Has the words**. Gmail's
  `filename:` finds attachments by name or file type.
- **Only from clients.** Put your clients' addresses or domains in **From**, like
  `@acme.com OR @studio.example`, and you get a client files label.
- **Leave out more.** Words in **Doesn't have** keep an email out if it has
  any of them. A client email that happens to say *unsubscribe* gets left out
  too, so check the label now and then.

## Make it by hand in Gmail

<Steps id="gmail-filter">
<Step hint="Click Search first to see what the filter would catch.">

## Search for emails with files

1. In Gmail, click **Show search options** at the right of the search box.
2. Tick **Has attachment**.
3. In **Doesn't have**, type `unsubscribe filename:ics`.
4. Click **Search** and check what shows up.

</Step>
<Step hint="Tick Also apply filter to label the files you already have.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Apply the label**, choose **New label**, and type `Attachments`.
3. Tick **Also apply filter to matching conversations** to label the emails with
   files you already have.
4. Click **Create filter**.

</Step>
</Steps>

<DoneWhen>

The filter is listed in **Settings → See all settings → Filters and Blocked
Addresses**, and the **Attachments** label holds your emails with files.

</DoneWhen>

<JoinWaitlist />

## Where MailPrism fits

MailPrism has a **Has Attachment** condition for its rules, on every plan, Free
included. On Personal, Pro or Team (and as a Free member of a team on a paid
plan), with AI on, you can add **AI Category** *does not equal* **Newsletter** in
place of the word *unsubscribe*, so a newsletter is left out by what it is, not
by one word in it.
**[See how MailPrism works](https://mailprism.ai/?utm_source=docs-email-attachments-gmail&utm_medium=guide&utm_content=recipe)**

## Related guides

- [Free Gmail filter builder](./gmail-filter-builder.mdx): make this filter and others, and download them as one file.
- [How to find and label large emails in Gmail](./large-emails-gmail.md): the emails that take up the most space.
- [How to organize receipts and invoices in Gmail](./organize-receipts-invoices-gmail.md): one label for tax time.
- [How to organize client emails in Gmail](./organize-client-emails-gmail.md): a label and a star for every client.
