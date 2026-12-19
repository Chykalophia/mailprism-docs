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
  // email domain is trusted, free providers included
  // (sender-relationship-service.ts, findContactsFromDomain), so one trusted
  // Gmail address makes every Gmail sender match.
  for (const {path, text} of docs) {
    assert.doesNotMatch(text, /Everyone you've marked as trusted \| \*\*Trust Status\*\*/, path);
    assert.doesNotMatch(text, /if the rule uses \*\*Trust Status\*\*/, path);
    assert.doesNotMatch(text, /mark (a )?new client as trusted in \*\*Contacts\*\* and the rule/i, path);
  }
  const conditions = docs.find((d) => d.path.endsWith('rules/conditions.md'));
  assert.ok(conditions, 'the conditions reference exists');
  assert.match(conditions.text, /trust one friend at `gmail\.com`, and every Gmail sender matches/);
});
