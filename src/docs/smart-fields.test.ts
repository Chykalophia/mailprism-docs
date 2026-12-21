import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// In the app (MailPrism: compose generate-reply, rule replies, template
// preview), an AI template's reply sends only the template's prompt to the
// model. Each smart field's type and description are saved with the
// template, and nothing in the reply path reads them. The help site must not
// say the description tells the AI what to pull from the email.
const read = (path: string) =>
  readFileSync(new URL(`../../docs/${path}`, import.meta.url), 'utf8').replace(/\s+/g, ' ');
const templates = read('productivity/templates.md');
const byok = read('ai/byok.md');
const plans = readFileSync(new URL('../../docs/account/plans.md', import.meta.url), 'utf8');

test('the templates page says what smart fields really do', () => {
  assert.doesNotMatch(templates, /telling the AI what to pull/);
  assert.doesNotMatch(templates, /fills the field in/);
  assert.match(templates, /the AI gets your prompt exactly as you typed it, `\{\{FIELD_NAME\}\}` included/);
  assert.match(templates, /These are kept with the template but aren't sent to the AI/);
  // MailPrism #3708 renamed the field's box "AI instruction" to "Description
  // (for you)" on the new and edit template pages.
  assert.match(templates, /a \*\*Description \(for you\)\*\*/);
  assert.doesNotMatch(templates, /AI\W+instruction/i);
  // preview/route.ts appends a note asking the AI to fill {{…}} placeholders.
  assert.match(templates, /\*\*Preview\*\* is the one difference: it adds a note asking the AI to replace each `\{\{FIELD_NAME\}\}`/);
  // credits.ts: only the reply spends a credit, and not on the user's own key.
  assert.match(templates, /Smart fields spend no AI credit of their own/);
  // byok-tiers.ts: own keys work on Team (business) and Enterprise.
  assert.match(templates, /one credit on MailPrism's own AI, none on your own AI key \(on Team or Enterprise\)/);
  // The credit rules sit under "What Personal adds", not "What Free does".
  assert.match(templates, /\[what spends AI credits\]\(\.\.\/account\/plans\.md#what-personal-adds\)/);
  assert.match(plans, /## What Personal adds[\s\S]*Credits are spent\s+only when MailPrism's AI writes a reply[\s\S]*## What Pro adds/);
  // Preview fills placeholders and a real reply doesn't: the table must not
  // promise that Preview shows what the template "would produce".
  assert.doesNotMatch(templates, /see what it would produce/);
  assert.match(templates, /a preview can read better than a real reply from the same template/);
});

test('the BYOK page lists no smart-field extraction', () => {
  assert.doesNotMatch(byok, /smart-field extraction/);
});
