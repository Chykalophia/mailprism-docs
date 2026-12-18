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

/** The cells of a "| **label** | ... |" row of the plans table, by plan name. */
function planRow(label: string): Record<string, string> {
  const rows = plans.split('\n');
  const header = rows.find((line) => line.startsWith('| | Free |'));
  const row = rows.find((line) => line.startsWith(`| **${label}**`));
  assert.ok(header && row, label);
  const cells = (line: string) => line.split('|').slice(2, -1).map((cell) => cell.trim());
  const names = cells(header);
  const values = cells(row);
  return Object.fromEntries(names.map((name, i) => [name, values[i]]));
}

test('each price is the one the plans page states in that plan\u2019s own column', () => {
  const monthly = planRow('Price, billed monthly');
  const yearly = planRow('Price, billed yearly');
  for (const p of PRICES) {
    const plan = p.name.split(',')[0];
    const cell = (p.yearly ? yearly : monthly)[plan];
    assert.ok(cell, `${p.name} has a column`);
    if (p.price === '0') {
      assert.equal(cell, '$0', p.name);
      continue;
    }
    const said = p.perSeat ? `$${p.price} a seat a month` : `$${p.price} a month`;
    assert.ok(cell.startsWith(said), `${p.name}: ${said}, plans page says ${cell}`);
    assert.ok(page.includes(said), `about.mdx: ${said}`);
  }
});

test('the FAQPage markup holds exactly the FAQ, question for question', () => {
  const data = JSON.parse(structuredDataJson());
  const faqPage = data['@graph'].find((node: {'@type': string}) => node['@type'] === 'FAQPage');
  assert.ok(faqPage);
  assert.deepEqual(
    faqPage.mainEntity.map((q: {name: string; acceptedAnswer: {text: string}}) => ({
      question: q.name,
      answer: q.acceptedAnswer.text,
    })),
    FAQ.map(({question, answer}) => ({question, answer})),
  );
});

test('the markup says a rule can send AI replies, not that you edit every one first', () => {
  const data = JSON.parse(structuredDataJson());
  const app = data['@graph'].find((node: {'@type': string}) => node['@type'] === 'SoftwareApplication');
  const replies = app.featureList.find((feature: string) => feature.startsWith('AI-written replies'));
  assert.ok(replies);
  assert.match(replies, /a rule you set up sends/);
  const what = FAQ.find((entry) => entry.question === 'What does MailPrism do?');
  assert.ok(what);
  assert.match(what.answer, /a rule you set up sends/);
  assert.doesNotMatch(structuredDataJson(), /drafts replies with AI that you edit before you send|reply drafts that you edit before sending/);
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
