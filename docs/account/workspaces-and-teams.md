---
sidebar_position: 3
title: Workspaces & Teams
description: Set up your workspace, invite teammates, assign roles, track usage, and keep labels in sync across accounts.
---

# Workspaces & Teams

A **workspace** is the container for everything in MailPrism — your connected
Gmail accounts, rules, contacts, and team members all live inside one. Manage it
under **Settings → Workspace**.

You can belong to more than one workspace (for example, a personal one and a
team one) and switch between them at any time.

---

## Workspace settings

Under the **General** section you can give your workspace an identity:

<Screenshot
  src="/img/screens/account/workspace.webp"
  alt="Settings → Workspace: name, icon and color, preview, and team members with their roles"
/>

- **Name** — what the workspace is called.
- **Icon & color** — pick an icon and a color so the workspace is easy to spot
  in the switcher.

A live **preview** shows how your icon, color, and name look together. Click
**Save Changes** to apply.

### Require two-factor authentication

The **Security** card lets the workspace **owner** turn on **Require two-factor
authentication for members**. Admins can see the setting but can't change it.

What it does today:

| While it's on… | Result |
|----------------|--------|
| A member who **has** 2FA set up | Can't turn their 2FA off (unless their membership has been exempted). |
| A member who **hasn't** set up 2FA | Can keep using MailPrism until 7 days after the requirement was turned on. After that, MailPrism opens only **Settings → Security** until they set it up (unless their membership has been exempted). Someone who joins later than that has to set it up straight away. This counts for you as the owner too. |

:::tip Tell your team first
Tell your team before you turn this on, so they can set up 2FA under **Settings →
Security** in time. See
**[Two-factor authentication](./account-security.md#two-factor-authentication-2fa)**.
:::

---

## Switching workspaces

If you belong to more than one workspace, a **Switch Workspace** panel appears at
the top of the page. Each entry shows the workspace's icon, name, and member
count, with your current workspace marked **Current**.

- Select any other workspace to switch to it.
- Use **New** to create another workspace.

:::tip
The switcher only appears when you have more than one workspace. With a single
workspace there's nothing to switch between, so it's hidden.
:::

---

## Team members & roles

The **Team Members** section lists everyone in the workspace, each with a role
badge. Roles control what a member can do:

<Screenshot
  src="/img/screens/account/workspace-roles.webp"
  alt="Roles & Permissions: the Viewer, Editor, Admin and Owner built-in roles with permission counts, and custom roles"
/>

| Role | What they can do |
|------|------------------|
| <span class="mp-pill mp-pill--violet">Owner</span> | Full control, including billing and ownership. There is one owner. |
| <span class="mp-pill mp-pill--green">Admin</span> | Manage the team and rules, and view history — **but not billing**. |
| <span class="mp-pill mp-pill--amber">Editor</span> | Create and edit rules, and view history. Cannot manage the team or accounts, or delete rules that someone else made. |
| <span class="mp-pill mp-pill--gray">Viewer</span> | Read-only access to rules and history. |

:::note Who sees each Gmail account
A member's role doesn't decide which Gmail accounts they see: each account's own
**Visibility & Access** setting does. A newly connected account is shared with every
member, Viewers included, with **Read only** access, until the person who connected
it changes that. Whatever the level, only the person who connected
an account can open its emails. With **Read only**, rules that members make don't act on
them either. See
**[Who can see an account you connect](../getting-started/connecting-gmail.md#who-can-see-an-account-you-connect)**.
:::

### Changing a role or removing a member

Open the **⋯** menu next to any non-owner member to:

- **Make Admin**, **Make Editor**, or **Make Viewer** — change their role.
- **Make *Role name*** — give them one of your [custom roles](#roles--permissions).
  These appear below a divider once the workspace has custom roles.
- **Remove from Team** — end their access. Rules they made stop acting on other people's
  accounts, and invitations they sent that nobody has answered are canceled.

The owner's role can't be changed from this menu. Invitations always use a built-in
role — to give a new member a custom role, assign it from this menu after they join.

### Roles & Permissions

**Settings → Roles & Permissions** shows every role in the workspace:

- **Built-in roles** — Owner, Admin, Editor, and Viewer. Available on every plan;
  they can't be edited or deleted.
- **Custom roles** — your own roles, created with **New role**. You give each one a
  name, an optional description, and pick its permissions. A custom role always
  narrows a built-in role — it can never grant more. Assign one from the **⋯** menu
  next to a member (see above).

:::note Custom roles need the Team plan
Custom roles are included in the **Team** plan. On other plans, the Custom roles
area shows an upgrade panel with a **See plans** link. A role that's still assigned
to someone can't be deleted.
:::

---

## Invitations

Use **Invite** (in the Team Members section) to open the full invitation page.
If a Gmail account is shared with the workspace, the page first says what the people you
invite can see, and links your own shared accounts so you can set them to **Private**.

You can invite people three ways:

<Screenshot
  src="/img/screens/account/workspace-invite.webp"
  alt="Invite Team Members: a single invitation with email and role, and bulk invitation for up to 50 addresses"
/>

### Single invitation

Enter one **email address**, choose a **role** (Viewer, Editor, or Admin), and
click **Send Invitation**.

### Bulk invitation

Paste multiple addresses — one per line or comma-separated — pick one **role for
all**, and send. A live preview shows how many addresses were detected. Up to
**50** invitations can be sent at once.

### Import from CSV

Upload a `.csv` or `.txt` file in the format `email,role` (role is optional and
defaults to Viewer). You'll see a preview table before importing, and the same
50-per-import limit applies.

:::note Owner isn't an assignable role
Invitations can only grant **Viewer**, **Editor**, or **Admin**. Ownership stays
with the workspace owner.
:::

### Managing pending invitations

Both the Workspace page and the invite page show a **Pending Invitations** list.
You can **Cancel** an invitation on either page. On the invite page you can also
**Resend** it, expired or not. The earlier link then stops working.

Invitations that pass their expiry date are marked **Expired**.

:::note If the Team plan is canceled
The team can't add seats once its plan is canceled. Until the plan ends, you can still
invite someone to a seat you've paid for, as long as no member or open invitation is using
it. When someone leaves or you remove them, the team gives up their seat too, so it isn't free
for someone else. A team always keeps at least two seats. To add more people, the owner can
first keep the plan in **Settings → Billing → Manage Subscription**.
:::

### Accepting an invitation

The invitation link opens a page showing the workspace, your role, and the invited
email. If you're signed in, click **Accept Invitation** (or **Decline**). If you're new
to MailPrism, click **Create Account to Join** and sign up with the invited email address —
invitees **don't need a beta code**. An account with a different email can't accept
the invitation.
Already have an account? Click **I Already Have an Account** to sign in. Either way you
return to the invitation to accept it.

---

## Usage & limits

The **Usage** section shows how much of your plan you're using, with a progress
bar for each item:

- **Gmail Accounts**
- **Team Members**
- **Rules**
- **Emails Processed** (this month)
- **AI Analyses** (this month)

As you get close to a limit, the bar turns amber, then red.
Unlimited items show as **Unlimited**.

:::info Limits depend on your plan
Most of these numbers come from the workspace's plan. **AI Analyses** shows your own use, or
your team's when a team plan covers you. How many rules you can add goes by your own plan. A
Gmail account has to fit the workspace's plan, and there's also a limit for each person
across all their workspaces. To see or change them, see
**[Billing & Plans](./billing.md)** or the in-app Billing page — this page never
hardcodes plan limits.
:::

---

## Label sync across accounts

When you connect **two or more** Gmail accounts, a **Label Sync** section
appears. It keeps a single rule label applied consistently across every account,
even when each account uses a different Gmail label name.

> **Example:** your rule labels something **@urgent**. Label Sync can apply
> **@urgent** in one account, **Action Required** in another, and skip a third
> entirely.

### The sync wizard

Click **Add Label Sync** to step through a short wizard:

1. **Name** — the shared label name you'll reference in your rules (for example
   `@urgent`, `Follow Up`, or `Work/Projects`). It doesn't have to match any
   existing Gmail label.
2. **Strategy** — choose one:
   - **Use one label for all** — every account uses the same Gmail label,
     created automatically if it's missing.
   - **Customize per account** — pick a different label for each account, or skip
     accounts that don't need it. The wizard lists only your own accounts.
3. **Accounts** (customize only) — for each account, choose **Same as rule
   label**, an **existing Gmail label**, a label you type in, or **Do not sync**.

MailPrism may also offer **suggestions** based on labels it finds across your
accounts — click **Sync now** on a suggestion to set it up in one step.

Existing synced labels appear in a list where you can **Edit** or **Delete**
them. Deleting a sync removes the mappings only — it never deletes the Gmail
labels themselves.

→ More on labels in rules: **[Conditions reference](../rules/conditions.md)**

---

## Delete a workspace

The **Danger Zone** at the bottom holds the **Delete Workspace** action. This is
permanent — all data, rules, and team members are removed and it cannot be
undone.

To confirm, you must type the workspace's exact name before the delete button
unlocks.

:::danger This can't be undone
Deleting a workspace permanently removes everything inside it. Export anything
you want to keep first — see **[Privacy & Data](./privacy-and-data.md)**.
:::

---

## What's next

- **[Billing & Plans](./billing.md)** — plans, usage, and the Stripe portal.
- **[Managing your Gmail connection](./gmail-connection.md)** — add or remove
  the accounts in your workspace.
- **[Notifications](./notifications.md)** — control alerts and digests.
