import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// In the app: GENTLE_START in lib/services/spam-protection/spam-store.ts. Someone who
// connects Gmail for the first time has caught mail archived, and "Treat repeat cold
// outreach as spam" off. People who connected before 30 December 2026 keep their settings.
const page = (name: string) =>
  readFileSync(new URL(`../docs/${name}`, import.meta.url), 'utf8').replace(/\s+/g, ' ');

test('the pages on spam settings say where new and earlier customers start', () => {
  for (const name of [
    'account/preferences.md',
    'help/email-skipped-inbox.md',
    'recipes/stop-spam-emails-gmail.md',
    'recipes/filter-cold-sales-emails-gmail.md',
    'recipes/gmail-rules-for-freelancers.md',
  ]) {
    assert.match(page(name), /If you connected Gmail to MailPrism before 30 December 2026 and haven't changed/, name);
  }
});

test('no page here calls moving to Spam the default, or says the cold outreach switch starts on', () => {
  assert.doesNotMatch(page('account/preferences.md'), /30 days\)\*\* \(the default/);
  assert.doesNotMatch(page('help/email-skipped-inbox.md'), /By default a catch goes to/);
  assert.doesNotMatch(page('help/superhuman-alternative-gmail.md'), /moves what it catches to Gmail's Spam/);
  const recipe = page('recipes/stop-spam-emails-gmail.md');
  assert.doesNotMatch(recipe, /\*\*Spam\*\*\. This is the default/);
  assert.doesNotMatch(recipe, /it starts on\)/);
  assert.match(recipe, /Turn on \*\*Treat repeat cold outreach as spam\*\*/);
});

test('the pages that say how to get a catch back cover archived mail', () => {
  // Only "Not spam" teaches MailPrism (spam-learning.ts), so an archived catch also needs Trusted.
  for (const name of ['help/email-skipped-inbox.md', 'recipes/stop-spam-emails-gmail.md']) {
    assert.match(page(name), /\*\*Move to Inbox\*\*\.[^|]*\*\*Trusted \(Allowlist\)\*\* in \*\*Contacts\*\*, or their next email can be caught again/, name);
  }
});
