---
title: "How to Organize Client Emails in Gmail"
sidebar_label: Client emails
description: "A ready-made rule that labels and stars every email from your clients, plus a label per client, so client work never gets lost among newsletters and pitches. Gmail's filter way, or a MailPrism rule on any plan."
glance:
  time: 15 minutes
  plan: "Gmail filter: any account. MailPrism rule: every plan, Free included"
  where: [Rules, Create rule, Rule builder]
  app: /rules/new
  appLabel: Open Create rule
---

# How to Organize Client Emails in Gmail

When you freelance or run a small studio, client mail is the job. It's also
easy to lose: a client's "quick tweak?" lands between a webinar invite and a
shipping update, and by lunch it's on page two.

This recipe does two things. Every email from a client gets the **Clients** label
and a star, so it stands out wherever you look. And if you like, each client gets
a label of their own, like **Clients/Acme**, so a whole project's mail is one
click away.

<Intro>
<InShort>

**In Gmail:** click **Show search options**, put `@acme.com` (your client's domain)
in **From**, click **Create filter**, and tick **Star it** and **Apply the label**
with a label called *Clients*. Repeat for each client, or list them with `OR`.

**In MailPrism:** make the label, then go to **Rules → Create rule → Rule
builder**, set **Match** to **ANY**, add one **From (Email)** condition per client,
add **Apply Label** and **Add Star**, and save.

</InShort>
<BeforeYouStart>

- Your clients' email addresses, or their company domains (the part after the
  @, like `acme.com`).
- A client who writes from a personal address, like `@gmail.com`? Use their full
  address. A domain like `gmail.com` would catch millions of people.
- Gmail on a computer. Filters and labels are set up in Gmail on the web.
- For MailPrism's way: a connected Gmail account. See
  **[Connecting Gmail](../getting-started/connecting-gmail.md)**.

</BeforeYouStart>
</Intro>

## The recipe

| Part | What to set |
|---|---|
| **Rule name** | Mail from clients |
| **Match** | **ANY** of the conditions |
| **Conditions** | One per client: **From (Email)** · *equals* · `jane@acme.com` for one person, or **From (Email)** · *matches regex* · `@acme\.com$` for everyone at the company |
| **Actions** | **Apply Label** → `Clients`, then **Add Star** |
| **Plan** | Every plan. No AI needed |

The email stays in your inbox. It just carries the label and the star.

## Way 1: A Gmail filter

<Steps id="gmail-filter">
<Step hint="A domain on its own catches everyone at the company.">

## Search for your clients

1. Click **Show search options** at the right of Gmail's search box.
2. In **From**, type your clients with `OR` between them, like
   `@acme.com OR jane@studio.example OR @bigclient.co`.
3. Click **Search** and check that only client mail shows up.

</Step>
<Step hint="Star it plus a label makes client mail easy to spot and to find.">

## Create the filter

1. Open **Show search options** again and click **Create filter**.
2. Tick **Star it**.
3. Tick **Apply the label**, choose **New label**, and type `Clients`.
4. Tick **Also apply filter to matching conversations** to label the client mail
   you already have.
5. Click **Create filter**.

For a label per client, make one filter per client, each with its own label. In
**New label**, tick **Nest label under** and pick **Clients**, so you get
**Clients/Acme**, **Clients/Studio** and so on.

</Step>
</Steps>

**Making several of these filters?** The free
[Gmail filter maker](https://mailprism.ai/tools/gmail-filter-maker?utm_source=docs-organize-client-emails-gmail&utm_medium=guide) on our site writes a client filter like this one,
plus filters for receipts, newsletters, tool notifications and cold pitches, as
one file you import into Gmail. You pick the labels and what each filter does.
It runs in your browser, with no sign-up.

## Way 2: A MailPrism rule

The same recipe as a rule. It logs every email it labelled, and it can do more
than label, like putting each client email on a list until you answer it.

**New to MailPrism?** Right after you connect Gmail, setup offers this rule
ready-made, on every plan: under **Mail from clients**, type in your clients'
addresses or domains and click **Turn on**. The steps below build the same rule by
hand.

<Steps id="mailprism">
<Step
  app="/settings/gmail"
  shot="/img/screens/account/gmail-account.webp"
  shotAlt="Gmail Accounts settings, with the Create Label button on the account row"
  spot={{x: 77.2, y: 33, w: 7.6, h: 3.6}}
  hint="Use / to nest a label: Clients/Acme.">

## Make the labels

Open **Settings → Gmail Accounts** and click **Create Label** on the account.
Type `Clients` as the **Label Name** and click **Create Label**. For a label per
client, make those too, with `/` to nest them: `Clients/Acme` makes an *Acme*
label inside *Clients*. A rule's **Apply Label** list only shows labels MailPrism
has synced from Gmail. If a new label isn't in the list yet, click **Sync Labels**
on the account. That goes for labels you made here with **Create Label** and for
ones you made in Gmail. If a rule page was already open, the new label shows only after a reload, which clears anything you haven't saved.

</Step>
<Step
  app="/rules/new"
  shot="/img/screens/rules/builder.webp"
  shotAlt="Create New Rule page, with the Describe it and Rule builder switch at the top right"
  spot={{x: 88.6, y: 7.6, w: 8.9, h: 4.6}}
  hint="Choose Rule builder at the top right.">

## Add one condition per client

Go to **Rules → Create rule**, choose **Rule builder**, and name the rule *Mail
from clients*. Set **Match** to **ANY**, then add a condition for each client:

| You want | Condition |
|----------|-----------|
| One person | **From (Email)** · *equals* · `jane@acme.com` |
| Everyone at a client's company | **From (Email)** · *matches regex* · `@acme\.com$` |

In the company pattern, `\.` means a real dot and `$` means "ends here", so
`@acme.com.evil.net` doesn't slip through. It doesn't cover a subdomain like
`mail.acme.com` either: add a condition for that one if a client writes from it.
A client who writes from a personal address, like `@gmail.com`, needs the
*equals* line with their full address. Leave **Trust Status** out of this rule:
it matches everyone you've trusted, not only clients, and everyone at their
company's domain, so one trusted supplier at `globex.com` would label and star
all of `globex.com` as a client. None of these use AI. Every field is in the
**[Conditions reference](../rules/conditions.md)**.

</Step>
<Step
  shot="/img/screens/rules/edit.webp"
  shotAlt="The rule builder form"
  hint="No Archive here: client mail stays in the inbox.">

## Add the label and the star

Under **Actions**, add:

1. **Apply Label** → **Clients**
2. **Add Star**

Leave out **Archive**: this mail belongs in your inbox. (On a plan with AI, with AI
processing on, the built-in **Filter receipts & updates** can still file a client's receipt. Turn it
off in **Rules → Built-in** if you'd rather it didn't.) Every action is in the
**[Actions reference](../rules/actions.md)**.

For a label per client, make one more small rule for each client, like *Acme*,
with that client's condition and **Apply Label** → **Clients/Acme**. Your plan
sets how many rules you can have, so on a small plan start with the one shared
**Clients** rule.

</Step>
<Step hint="A preview never runs the actions, so nothing changes.">

## Preview, then save

Go to the **Preview Rule** card below the actions and choose **Preview on Last
50 Emails**. You see which recent emails the rule would have caught. A preview
never runs the actions, so nothing changes. See
**[Testing rules](../rules/testing.md)**. When it only picks client mail, click
**Create Rule**. A new rule starts switched on.

</Step>
</Steps>

<DoneWhen>

The next email from a client arrives starred, with the **Clients** label. In
Gmail, click **Clients** in the left sidebar to see all client mail, or
**Clients/Acme** for one client. In MailPrism, **Analytics → Rule Logs** lists
each one, with the rule that labelled it.

<WatchingNote />

</DoneWhen>

<StartFree />

**Good to know:**

- **New client? One line.** Add a condition to the rule, and the next email they
  send gets the label.
- **New mail only.** The rule labels emails as they arrive. For client mail you
  already have, use Gmail's filter from Way 1 once, with **Also apply filter to
  matching conversations** ticked.
- **Want them on top, too?** Add **Mark as Important** and set Gmail's inbox type
  to **Important first**. See
  **[How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md)**.
- **Waiting on a client's answer?** MailPrism tracks threads where the ball is in
  their court. See
  **[How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md)**.
- **You can put it back.** Starred the wrong email? Open **Analytics → Rule
  Logs**, find it, and click **Undo**. That takes back what this rule did to the
  email (the star and the label), not changes made before or since. It works for
  48 hours by default. See
  **[Rule logs and undo](../analytics/rule-logs-and-undo.md)**.

## Which way to use

| | Gmail filter | MailPrism rule |
|---|---|---|
| Picks clients by | Address or domain | Address or domain |
| A new client | Edit the filter | Add a condition |
| Client mail you already have | Can label it too | New mail only |
| Shows what it labelled | No | Rule Logs, with the rule |

With a handful of steady clients, Gmail's filter works fine. The rule is the
one to use when you want a record of what it labelled, or the reply tracking in
**[How to manage client email as a freelancer](./freelancer-client-email-gmail.md)**.

## Related guides

- [How to sort client emails automatically in Gmail](./sort-client-emails-automatically-gmail.mdx): the built-in filters, a rule per client, the rule log and Undo, together.
- [How to manage client email in Gmail as a freelancer](./freelancer-client-email-gmail.md): the whole setup, with a label per client and a list of client conversations waiting on you.
- [Gmail rules for freelancers and founders](./gmail-rules-for-freelancers.md): the other ready-made recipes.
- [How to prioritize emails in Gmail](../rules/prioritize-emails-gmail.md): put client mail at the top of the inbox.
- [How to get follow-up reminders in Gmail](../tracking/gmail-follow-up-reminders.md): get reminded when a client hasn't replied.
- [Get notified only for important emails in Gmail](../notifications/notify-for-important-emails.md): a heads-up when a client writes.
- [How to set up Gmail for a client](./set-up-gmail-for-clients.md): set this rule up in a client's Gmail and hand it over, if you look after their email.

## See also

- [Conditions reference](../rules/conditions.md): every field a rule can check.
- [Contacts](../contacts/categories-and-relationships.md): what a contact's status does, and how **Trust Status** reads it.

## Try MailPrism

MailPrism works with Gmail, and anyone can sign up. Your account starts on the
Free plan, with no card. AI comes with the paid plans, or with a paid team's
workspace. If you haven't had a paid plan or a trial before, Personal's first 7 days
are free, also with no card.

**[Start free](https://app.mailprism.ai/signup?utm_source=docs-organize-client-emails-gmail&utm_medium=guide)**
