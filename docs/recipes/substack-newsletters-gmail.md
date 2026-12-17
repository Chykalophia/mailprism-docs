---
title: "How to Move Substack Newsletters Out of Your Gmail Inbox"
sidebar_label: Substack newsletters
description: "One Gmail filter that sends every Substack newsletter to a Read later label, out of the inbox and still unread, so the writing you subscribed to waits for you instead of burying client mail. Open it ready-made in the free filter builder, or make it by hand."
keywords: [substack emails gmail filter, filter substack newsletters gmail, substack read later gmail, substack.com gmail label, move substack out of inbox]
glance:
  time: 5 minutes
  plan: "Free, for any Gmail account. No sign-up"
  where: [Gmail, Show search options, Create filter]
---

# How to Move Substack Newsletters Out of Your Gmail Inbox

You subscribed to them on purpose: the founder who writes about pricing, the
designer whose essays you save, the industry digest. But they all land at 7 a.m.,
between a client's question and an invoice, and the inbox becomes a reading list
you never get to.

Substack sends every post from an address that ends in `@substack.com`, and the
writer can't change it
([Substack's help](https://support.substack.com/hc/en-us/articles/360037832731-How-much-does-Substack-cost)).
That makes all of them easy to catch with one filter. This one moves them to a
**Read later** label, out of the inbox and still unread, so they wait for the
time you set aside to read.

<Intro>
<InShort>

Click **Open this filter in the free builder** below, download the file and
import it in Gmail. Or in Gmail, click **Show search options**, put
`@substack.com` in **From** and
`subject:("sign in" OR "sign-in" OR "log in" OR login OR verify OR code)` in
**Doesn't have**, click **Create filter**, and tick **Skip the Inbox (Archive
it)** and **Apply the label** with a label called *Read later*.

</InShort>
<BeforeYouStart>

- Gmail on a computer. Filters are made in Gmail on the web, then work
  everywhere, phone included.

</BeforeYouStart>
</Intro>

## The filter

<RecipeFilter id="substack-newsletters-gmail" />

The newsletters skip the inbox but stay unread, so the **Read later** label shows
how many are waiting. Nothing is deleted: they're also in **All Mail**.

**Good to know:**

- **Sign-in emails stay in your inbox.** Substack also emails you sign-in links,
  and a link you're waiting for shouldn't vanish into a label. **Doesn't have**
  keeps out any Substack email with words like *sign in* or *code* in its
  subject. A post with one of those words in its title stays in the inbox too.
- **One writer you never want to miss?** Make a second filter with just their
  address in **From** (open one of their posts to see it), and tick **Never send
  it to Spam** or **Star it** instead.
- **Other newsletter platforms.** Newsletters on beehiiv, Ghost and other tools
  can come from the writer's own domain, so no single address catches them all.
  [The read-later guide](./newsletters-read-later-gmail.md) covers those.

## Make it by hand in Gmail

<Steps id="gmail-filter">
<Step hint="Click Search first to see what the filter would catch.">

## Search for your Substack newsletters

1. In Gmail, click **Show search options** at the right of the search box.
2. In **From**, type `@substack.com`.
3. In **Doesn't have**, type
   `subject:("sign in" OR "sign-in" OR "log in" OR login OR verify OR code)`.
4. Click **Search** and check what shows up.

</Step>
<Step hint="Tick Also apply filter to move the newsletters already in your inbox.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Skip the Inbox (Archive it)**.
3. Tick **Apply the label**, choose **New label**, and type `Read later`.
4. Tick **Also apply filter to matching conversations** to move the newsletters
   already in your inbox.
5. Click **Create filter**.

</Step>
</Steps>

<DoneWhen>

The filter is listed in **Settings → See all settings → Filters and Blocked
Addresses**, and the next Substack post goes straight to **Read later**, unread,
without showing in your inbox.

</DoneWhen>

<JoinWaitlist />

## Where MailPrism fits

MailPrism can do the same with a rule on every plan, Free included (**Match**
*ALL*: **From (Email)** *matches regex* `@substack\.com$`, and **Subject**
*does not contain* `sign in`, `sign-in`, `log in`, `login`, `verify` and `code`,
one condition each,
then **Apply Label**, with a label you've made in Gmail, and **Archive**). On
Personal, Pro or Team (and as a Free member of a team on a paid plan),
with AI processing on in **Settings → Privacy → AI Data Processing**, **AI Category** *equals* **Newsletter** catches newsletters by what
they are, from any platform. Its rule log shows each email a rule moved and,
where the entry offers **Undo**, takes back the label and archive that rule
did, within the undo window.
**[See how MailPrism works](https://mailprism.ai/?utm_source=docs-substack-newsletters-gmail&utm_medium=guide&utm_content=recipe)**

## Related guides

- [Free Gmail filter builder](./gmail-filter-builder.mdx): make this filter and others, and download them as one file.
- [How to keep newsletters out of your Gmail inbox](./newsletters-read-later-gmail.md): every platform's newsletters, not just Substack.
- [How to filter guest post and backlink pitches in Gmail](./guest-post-pitches-gmail.md): the other mail that crowds out clients.
- [Gmail filter starter pack](./gmail-filter-templates.md): ten ready-made filters to import at once.
