import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FAQ, PRICES, structuredDataJson} from './structuredData.ts';

const page = readFileSync(new URL('../../../docs/about.mdx', import.meta.url), 'utf8');
const plans = readFileSync(new URL('../../../docs/account/plans.md', import.meta.url), 'utf8');

/** The first paragraph under a "## heading" on the page, as plain text. */
function firstParagraph(heading: string): string | null {
  const lines = page.split('\n');
  const start = lines.indexOf(`## ${heading}`);
  if (start === -1) return null;
  const paragraph: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (line.trim() === '') {
      if (paragraph.length) break;
      continue;
    }
    paragraph.push(line.trim());
  }
  return paragraph
    .join(' ')
    .replace(/\*\*/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

test('each FAQ answer is the first paragraph under its question on the page, word for word', () => {
  for (const {question, answer} of FAQ) {
    assert.equal(firstParagraph(question), answer, question);
  }
});

test('the prices are the ones the plans page states', () => {
  const monthly = plans.split('\n').find((line) => line.startsWith('| **Price, billed monthly**'));
  const yearly = plans.split('\n').find((line) => line.startsWith('| **Price, billed yearly**'));
  assert.ok(monthly && yearly);
  for (const p of PRICES) {
    if (p.price === '0') continue;
    const row = p.yearly ? yearly : monthly;
    const said = p.perSeat ? `$${p.price} a seat a month` : `$${p.price} a month`;
    assert.ok(row.includes(said), `${p.name}: ${said}`);
    assert.ok(page.includes(said), `about.mdx: ${said}`);
  }
});

test('it claims no rating, review, user count or certification', () => {
  const json = structuredDataJson();
  for (const word of ['aggregateRating', 'review', 'interactionStatistic', 'SOC', 'HIPAA', 'open source', 'self-host', 'zero-knowledge']) {
    assert.equal(json.includes(word), false, word);
  }
});

test('the page and its markup say none of the claims MailPrism can\u2019t back', () => {
  for (const text of [page, structuredDataJson()]) {
    assert.doesNotMatch(text, /SOC ?2|HIPAA|open[- ]source|self[- ]host|zero[- ]knowledge|CASA/i);
  }
});

test('it cannot close the script tag it sits in', () => {
  assert.equal(structuredDataJson().includes('<'), false);
  const data = JSON.parse(structuredDataJson());
  assert.deepEqual(
    data['@graph'].map((node: {'@type': string}) => node['@type']),
    ['SoftwareApplication', 'FAQPage'],
  );
});
