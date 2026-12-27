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

test('no page offers a rule that posts email to ClickUp', () => {
  assert.ok(docs.length > 50, 'the docs pages were read');
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /(forward|post|route)[^.|]{0,40} (in)?to (a )?\*{0,2}ClickUp Chat/i, path);
    assert.doesNotMatch(text, /\*\*ClickUp( channels)?\*\*[^.|]{0,20} destination|ClickUp destination/i, path);
    assert.doesNotMatch(text, /Route by sender/i, path);
  }
});

test('the ClickUp page says that rules cannot post there, and how to disconnect', () => {
  const page = docs.find(({path}) => path.endsWith('clickup-routing.md'))?.text ?? '';
  assert.match(page, /MailPrism rules can't post email to ClickUp/);
  assert.match(page, /## Disconnect ClickUp/);
});
