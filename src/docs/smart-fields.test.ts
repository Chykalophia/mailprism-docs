import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// In the app (MailPrism: compose generate-reply, rule replies, template
// preview), an AI template's reply sends only the template's prompt to the
// model. Each smart field's type and AI instruction are saved with the
// template, and nothing in the reply path reads them. The help site must not
// say the instruction tells the AI what to pull from the email.
const read = (path: string) =>
  readFileSync(new URL(`../../docs/${path}`, import.meta.url), 'utf8').replace(/\s+/g, ' ');
const templates = read('productivity/templates.md');
const byok = read('ai/byok.md');

test('the templates page says what smart fields really do', () => {
  assert.doesNotMatch(templates, /telling the AI what to pull/);
  assert.doesNotMatch(templates, /fills the field in/);
  assert.match(templates, /the AI gets your prompt exactly as you typed it, `\{\{FIELD_NAME\}\}` included/);
  assert.match(templates, /These are kept with the template but aren't sent to the AI/);
  // preview/route.ts appends a note asking the AI to fill {{…}} placeholders.
  assert.match(templates, /\*\*Preview\*\* is the one difference: it adds a note asking the AI to replace each `\{\{FIELD_NAME\}\}`/);
  // credits.ts: only the reply spends a credit, and not on the user's own key.
  assert.match(templates, /Smart fields spend no AI credit of their own/);
  assert.match(templates, /one credit on MailPrism's own AI, none on your own AI key \(on Team\)/);
});

test('the BYOK page lists no smart-field extraction', () => {
  assert.doesNotMatch(byok, /smart-field extraction/);
});
