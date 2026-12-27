import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

// In the app (MailPrism: components/rules, rule-form.tsx), no screen lets a
// customer create a rule that posts to ClickUp: the ClickUp picker shows only
// for a rule that already forwards there. The help site must not offer it.
// When the rule form can create one, change the pages and this test together.
const docsDir = fileURLToPath(new URL('../docs/', import.meta.url));
const docs = (readdirSync(docsDir, {recursive: true}) as string[])
  .filter((path) => /\.mdx?$/.test(path))
  .map((path) => ({path, text: readFileSync(`${docsDir}/${path}`, 'utf8').replace(/\s+/g, ' ')}));

/** The sentences and table cells that say mail can go to ClickUp, without saying that you can't make such a rule. */
const offers = (text: string) =>
  text
    .split(/(?<=[.!?|])\W*\s/)
    .filter((s) => /\b(forward\w*|post\w*|routed?|sends?|sent|sending)\b.*\b(in)?to (a |your )?\**ClickUp|ClickUp\b[^,]{0,12} destination|Route by sender/i.test(s))
    .filter((s) => !/can't make|no rule/i.test(s));

test('an offer of ClickUp is told apart from a page saying it is not there', () => {
  for (const offer of [
    'Create a rule to forward email to ClickUp.',
    'A **Forward** rule can post an email into a **ClickUp Chat channel**.',
    '| **ClickUp** | Forward emails into ClickUp Chat channels, routed by sender |',
    'Pick your **ClickUp** destination.',
    'Set the rule to **Route by sender**.',
  ]) {
    assert.equal(offers(`Rules sort mail. ${offer} More text.`).length, 1, offer);
  }
  assert.deepEqual(offers("You can't make a rule that posts email to ClickUp. It has two pages in Settings."), []);
});

test('no page offers a rule that posts email to ClickUp', () => {
  assert.ok(docs.length > 50, 'the docs pages were read');
  for (const {path, text} of docs) assert.deepEqual(offers(text), [], path);
});

test('the ClickUp page says that you cannot make such a rule, and how to disconnect', () => {
  const page = docs.find(({path}) => path.endsWith('clickup-routing.md'))?.text ?? '';
  assert.match(page, /You can't make a MailPrism rule that posts email to ClickUp/);
  assert.match(page, /## Disconnect ClickUp/);
});
