import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const docsDir = fileURLToPath(new URL('../docs/', import.meta.url));

function pages(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return pages(path);
    return /\.mdx?$/.test(name) ? [path] : [];
  });
}

const docs = pages(docsDir).map((path) => ({
  path: path.slice(docsDir.length),
  text: readFileSync(path, 'utf8').replace(/\s+/g, ' '),
}));

test('no page says AI skips a rule\u2019s tracking step for a reply that asks nothing', () => {
  // In the app, AI's "no action owed" verdict on an awaiting-reply thread
  // leaves no state (tracked-thread-transition.evaluator.ts, "stay"), so the
  // state-rule resolver lets the rule's Track Response Needed run
  // (state-rule-resolver.ts: no state-eval state => the rule wins).
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /tracking step is skipped/i, path);
    assert.doesNotMatch(text, /may leave a reply that asks nothing/i, path);
  }
});

test('no page offers Trust Status as the way to pick out clients or trusted people', () => {
  // Trust Status reads "Trusted contact" when ANY contact at the sender's
  // company domain is trusted (sender-relationship-service.ts,
  // findContactsFromDomain), so it reaches far past the people you meant.
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /Everyone you've marked as trusted \| \*\*Trust Status\*\*/, path);
    assert.doesNotMatch(text, /if the rule uses \*\*Trust Status\*\*/, path);
    assert.doesNotMatch(text, /mark (a )?new client as trusted in \*\*Contacts\*\* and the rule/i, path);
  }
  const conditions = docs.find((d) => d.path.endsWith('rules/conditions.md'));
  assert.ok(conditions, 'the conditions reference exists');
  assert.match(conditions.text, /Trust `jane@acme\.com`, and everyone who writes from `acme\.com` matches/);
});

test('no page says one trusted or blocked address at a free email provider reaches everyone there', () => {
  // Since MailPrism #3706, evaluateSender skips the domain-mate lookup for a
  // free email provider (isFreeProviderDomain, lib/services/state-evaluation/
  // constants.ts), and checkSender ignores a provider-wide allowlist row; #3707
  // added the providers of the USA, Canada, Mexico and Europe to that list.
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /every Gmail sender/i, path);
    assert.doesNotMatch(text, /`gmail\.com` included/, path);
    assert.doesNotMatch(text, /block one Gmail address, and every other Gmail sender/i, path);
  }
  const conditions = docs.find((d) => d.path.endsWith('rules/conditions.md'));
  assert.ok(conditions, 'the conditions reference exists');
  assert.match(conditions.text, /trust one friend at `gmail\.com`, and other Gmail senders don't/);
  assert.match(conditions.text, /Blocking one Gmail address doesn't touch other Gmail senders/);
});

test('no page says the rule builder offers Urgent or Important as an AI Category', () => {
  // MailPrism #3704: the AI Category list is the classifier's own categories,
  // FYI and Authentication included; Urgent and Important are gone.
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /list also shows \*\*Urgent\*\*/i, path);
    assert.doesNotMatch(text, /\*\*Urgent\*\* and \*\*Important\*\* are in the list/i, path);
    assert.doesNotMatch(text, /Not in the list \|/, path);
  }
});

test('the rule alert email page says what the alert really holds', () => {
  // MailPrism #3705: the alert names the rule, the sender and the subject
  // (lib/templates/defaults/rule-notification.ts). No rule path sets an
  // actions summary, so "Actions taken" always reads "Rule actions executed"
  // (rule-action-notify-email.ts).
  const page = docs.find((d) => d.path.endsWith('notifications/rule-notification-emails.md'));
  assert.ok(page, 'the rule notification page exists');
  assert.match(page.text, /Who sent the email that matched, and its subject line/);
  assert.match(page.text, /\*Rule actions executed\*/);
  assert.doesNotMatch(page.text, /Everything else the rule did/);
});

test('no page says a rule alert goes to the rule\u2019s author', () => {
  // rule-action-notify-email.ts sends to context.userId, the owner of the
  // mailbox that holds the matched email (gmail_accounts.user_id), for
  // received and sent mail alike; ruleOwnerId (the rule's author) differs when
  // a teammate's workspace rule runs on this mailbox
  // (rule-action.service.interface.ts, rule-guards-helpers.ts).
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /rule['’]s owner|owner of the rule|rule owner\b/i, path);
  }
  const page = docs.find((d) => d.path.endsWith('notifications/rule-notification-emails.md'));
  assert.ok(page, 'the rule notification page exists');
  assert.match(page.text, /It goes to the owner of the mailbox that holds the matched email/);
  assert.doesNotMatch(page.text, /mailbox (the email|it) arrived in/);
  assert.match(page.text, /If a teammate's workspace rule matches mail in your mailbox, the alert comes to you, not to the teammate/);
});

test('the pages agree with the Privacy Policy on what MailPrism keeps', () => {
  // The policy (app.mailprism.ai/privacy, sections 4 and 5) has the exact list.
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /all (of )?your account data/i, path);
    assert.doesNotMatch(text, /applies MailPrism's tracking labels/i, path);
    assert.doesNotMatch(text, /minimum of \*\*90 days\*\*/i, path);
  }
  const says = (page: string, words: RegExp) => {
    const doc = docs.find((d) => d.path.endsWith(page));
    assert.ok(doc, page);
    assert.match(doc.text, words, page);
  };
  const team = /If you belong to a paid team, the longer of your plan's and the team's history counts/;
  for (const page of ['help/privacy-security.md', 'ai/privacy-and-consent.md']) {
    says(
      page,
      /stay after you disconnect the Gmail account, for up to your plan's history: 7 days on Free, 30 on Personal, and 90 on Pro, Team and Enterprise/,
    );
    says(page, team);
    says(page, /keeps a record of each sent email it analyzes: subject, recipients, date, greeting, sign-off, tone and length/);
    // email_cache keeps snippet_encrypted when the body purge clears the body.
    says(
      page,
      /The rest of the copy \(sender, recipients, subject, a short preview, date, and labels\) can stay until you disconnect that Gmail account in MailPrism or delete your account/,
    );
    // email_response_tracking: email_snippet, user_override_reason, state_reason, state_metadata.
    says(page, /Reply tracking and nudges\*\*.*?the subject, sender, recipients, a short preview and any note you add\. Where AI read the conversation, also its summary and notes, which \*\*can quote the messages\*\*/);
    // These belong to the person, not to the mailbox, so a disconnect leaves them.
    says(page, /AI summaries that help recognize similar emails are kept separately\. They stay, even after you disconnect, until you use \*\*Clear AI Learning Data\*\*/);
  }
  says('getting-started/connecting-gmail.md', /AI summaries that help recognize similar emails stay until you use \*\*Clear AI Learning Data\*\*/);
  // Only a record of a sent email is kept, not the email (body_text is always null).
  for (const {path, text} of docs) assert.doesNotMatch(text, /keeps the emails it analy[sz]ed/i, path);
  says('account/privacy-and-data.md', team);
  says('rules/testing.md', /the email's subject and sender, whether it matched, and the AI's analysis if the rule uses AI\. The records stay until you delete your account/);
});

test('the pages say that MailPrism makes its tracking labels in Gmail', () => {
  // In the app: lib/services/label-sync/tracking-gmail-labels.ts runs when an account
  // connects and again every hour, and makes a label for these three states, not Pending.
  const page = (name: string) => docs.find((d) => d.path.endsWith(name))?.text ?? '';
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /only if you link or create them/i, path);
    assert.doesNotMatch(text, /AI(-powered)? filtering/i, path);
  }
  assert.match(page('tracking/labels-and-sync.md'), /MailPrism makes a Gmail label for Needs Action, Awaiting Reply and Resolved/);
  assert.match(page('tracking/labels-and-sync.md'), /Pending<\/span> \|[^|]*MailPrism makes a Gmail label for this one only if you add a custom label for it/);
  for (const name of ['getting-started/connecting-gmail.md', 'help/faq.md', 'help/privacy-security.md']) {
    assert.match(page(name), /three labels in (your )?Gmail, \*Needs Action\*, \*Awaiting Reply\* and \*Resolved\*/, name);
  }
});

test("the pages say which access lets a teammate's rules act on an account", () => {
  // In the app: lib/services/gmail-account-access/rule-author-access.ts asks for write or control.
  for (const name of ['getting-started/connecting-gmail.md', 'help/faq.md', 'help/privacy-security.md']) {
    const text = docs.find((d) => d.path.endsWith(name))?.text ?? '';
    assert.match(text, /If you give other people in your workspace \*\*Read & Write\*\* or \*\*Full Control\*\* access to the account, their rules can (send from|act on) it too/, name);
    assert.doesNotMatch(text, /If other people are in your workspace, their rules can/, name);
  }
});

test('pages that offer Undo in general terms name what it cannot take back', () => {
  // In the app: IRREVERSIBLE_ACTION_TYPES (lib/constants/irreversible-actions.ts).
  // One of these in a run means that the whole run has no Undo.
  const cannot = /A run that sent or forwarded an email, moved it to Trash or Spam, or unsubscribed you can't be undone( from the Rule Logs)?, and its other changes stay too/;
  for (const page of ['recipes/gmail-filter-templates.md', 'getting-started/connecting-gmail.md', 'account/preferences.md']) {
    const doc = docs.find((d) => d.path.endsWith(page));
    assert.ok(doc, page);
    assert.match(doc.text, cannot, page);
  }
});

test("a promise that AI providers don't train on mail names Google's exception", () => {
  // Google may use logged text to train the models it uses for policy
  // enforcement: https://ai.google.dev/gemini-api/docs/usage-policies
  const promise = /\b(don't|do not|never|not|none)\b.*\btrain\b/i;
  const exception = /Google may use it to train the tools that catch abuse of its AI/;
  let found = 0;
  for (const {path, text} of docs) {
    const plain = text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '');
    for (const sentence of plain.split(/(?<=[.!?]) /)) {
      if (!/providers?\b/i.test(sentence) && !/Under those terms/.test(sentence)) continue;
      if (!promise.test(sentence)) continue;
      found += 1;
      assert.match(sentence, exception, `${path}: ${sentence}`);
    }
  }
  assert.ok(found > 0, 'the test still finds the promise');
});

test('the pages on connecting say where spam protection puts caught mail', () => {
  // In the app: GENTLE_START in lib/services/spam-protection/spam-store.ts. New customers
  // start with Archive; people who connected before 30 December 2026 keep their settings.
  const page = (name: string) => docs.find((d) => d.path.endsWith(name))?.text ?? '';
  for (const name of [
    'getting-started/connecting-gmail.md',
    'getting-started/onboarding.md',
    'help/faq.md',
    'help/privacy-security.md',
  ]) {
    assert.match(page(name), /archives?\b[^.;]*under the label\s+\*MailPrism\/Spam\*/, name);
  }
  assert.match(page('getting-started/connecting-gmail.md'), /before 30 December 2026, your spam settings stay as they were/);
});

test('the pages say what Skip automated does to an urgent alert', () => {
  // In the app: SKIP_AUTOMATED_MEANING (modules/response-tracking/contracts/skip-automated-copy.ts).
  // The urgent subject words (always-track-keywords.ts) lift only the two Mute modes
  // (rule-orchestrator-tracking-profile-gate.ts), so no page may promise more than that.
  const page = (name: string) => docs.find((d) => d.path.endsWith(name))?.text ?? '';
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /\*\*Alerts only\*\*|>Alerts only<|alerts-only/i, path);
    assert.doesNotMatch(text, /real alerts always|never quieted|surface (only )?(\*\*)?(true|alerts)/i, path);
  }
  for (const name of ['getting-started/onboarding.md', 'tracking/exemptions.md', 'tracking/profiles.md']) {
    assert.match(page(name), /Skip automated(\*\*|<\/span>) \| Never track automated emails/, name);
  }
  assert.match(page('getting-started/onboarding.md'), /automated emails are never tracked, whatever the subject says/);
  assert.match(page('tracking/exemptions.md'), /an automated security or payment alert from that sender isn't tracked/);
  // retroactive-exemption-apply/route.ts matches on patterns alone: no check for people or urgent words.
  assert.match(page('tracking/exemptions.md'), /untracks every open conversation that matches, including emails that a person wrote/);
});

test('no page says that Always track, or trusting a sender, tracks everything they send', () => {
  // Both only lift filters (pre-filter.ts, initial-state-eligibility.ts). AI must still find that the
  // email needs something (action-item.evaluator.ts, inbound-response.evaluator.ts), and Free has no AI.
  const page = (name: string) => docs.find((d) => d.path.endsWith(name))?.text ?? '';
  // Always track doesn't lift the app's check on senders never written to: their mail waits in Untracked.
  // So all four places say where it goes and the way out, in the same words.
  const neverWritten =
    "If you've never written to the sender, an email is listed under " +
    '**[Untracked](../inbox/replies.md#the-untracked-list)** instead, when AI finds that it only needs a reply. ' +
    'To have those tracked too, mark the sender ' +
    '**Trusted** in **[Contacts](../contacts/categories-and-relationships.md#contact-status)**.';
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /force[sd]? tracking|always track (that|this|future)|keep tracking it normally/i, path);
    for (const row of text.match(/\bAlways track(?:\*\*|<\/span>) \|[^|]*\|/g) ?? []) {
      assert.match(row, /if AI finds that (it needs|they need) something from you/, path);
      assert.ok(row.includes(neverWritten), path);
    }
  }
  assert.ok(page('tracking/modes.md').includes(neverWritten), 'tracking/modes.md');
  for (const name of ['getting-started/onboarding.md', 'tracking/exemptions.md', 'tracking/profiles.md']) {
    assert.match(page(name), /Always track(\*\*|<\/span>) \|/, name);
  }
});

test('no page says that Always track tracks an email that AI takes for cold outreach', () => {
  // AI never says that a cold email needs something from you, so Always track has nothing to act on.
  const page = (name: string) => docs.find((d) => d.path.endsWith(name))?.text ?? '';
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /even (when|if) (it|they) looks? (automated or )?like (a )?cold/i, path);
    for (const row of text.match(/\bAlways track(?:\*\*|<\/span>) \|[^|]*\|/g) ?? []) {
      const rest = row.replace("If AI takes the email itself for cold outreach, it still isn't tracked.", '');
      assert.doesNotMatch(rest, /\bcold\b/i, path);
    }
  }
  assert.match(
    page('tracking/exemptions.md'),
    /Always track\*\* \|[^|]*If AI takes the email itself for cold outreach, it still isn't tracked\./,
  );
  assert.match(
    page('tracking/modes.md'),
    /\*\*Always track\*\* sender rule lets that sender's mail past these filters, if AI finds that it needs something from you\. .*An email that AI takes for a cold pitch still isn't tracked\./,
  );
});

test('the quick start says that the client rule needs addresses before Turn on', () => {
  const text = docs.find((d) => d.path.endsWith('getting-started/quick-start.md'))?.text ?? '';
  assert.match(text, /\*\*Turn on\*\* \(for mail from clients, type in their addresses or domains first\)/);
});
