import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const root = new URL('../../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

// The search plugin's own tag is <meta property="robots">, which search engines
// ignore, so the page needs a name="robots" tag of ours to stay out of the index.
test('the search page tells search engines not to index it', () => {
  const page = read('src/theme/SearchPage/index.tsx');
  assert.match(page, /<meta name="robots" content="noindex, follow" \/>/);
});

test('the sitemap leaves out the search page', () => {
  const config = read('docusaurus.config.ts');
  const block = config.match(/ignorePatterns: \[([^\]]*)\]/);
  assert.ok(block);
  assert.ok(block[1].includes("'/search'"));
});
