import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FAQ, faqStructuredDataJson, scriptSafeJson} from './structuredData.ts';

const page = readFileSync(new URL('../../../docs/founders-and-freelancers.mdx', import.meta.url), 'utf8');
const plans = readFileSync(new URL('../../../docs/account/plans.md', import.meta.url), 'utf8');
const body = page.replace(/^---\n[\s\S]*?\n---\n/, '');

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

test('every question heading on the page is in the FAQ, in page order', () => {
  const headings = [...page.matchAll(/^## (.+\?)$/gm)].map((m) => m[1]);
  assert.deepEqual(headings, FAQ.map((entry) => entry.question));
});

test('the FAQPage markup holds exactly the FAQ, question for question', () => {
  const data = JSON.parse(faqStructuredDataJson());
  assert.equal(data['@type'], 'FAQPage');
  assert.deepEqual(
    data.mainEntity.map((q: {name: string; acceptedAnswer: {text: string}}) => ({
      question: q.name,
      answer: q.acceptedAnswer.text,
    })),
    FAQ.map(({question, answer}) => ({question, answer})),
  );
});

test('every price the page states is the one the plans page states', () => {
  const said = [...body.matchAll(/\$\d+ a (?:seat a )?month/g)].map((m) => m[0]);
  assert.ok(said.length >= 4);
  for (const price of said) assert.ok(plans.includes(price), price);
  // The pairs the page states: monthly, then billed yearly.
  for (const [monthly, yearly] of [
    ['$12 a month', '$9 a month'],
    ['$24 a month', '$19 a month'],
  ]) {
    assert.ok(body.includes(`${monthly} (${yearly} billed yearly)`), monthly);
    assert.match(plans, new RegExp(`\\| \\*\\*Price, billed yearly\\*\\* \\|.*\\${yearly}`));
  }
});

test('wherever it says Free has no AI, it says a paid team\u2019s Free members use that team\u2019s AI', () => {
  const noAi = FAQ.filter((entry) => /\bFree\b[^.]*\bno AI\b|no AI reads your mail/.test(entry.answer));
  assert.ok(noAi.length >= 2);
  for (const entry of noAi) {
    assert.match(entry.answer, /paid team|team workspace whose owner is on a paid plan/, entry.question);
  }
  assert.match(body, /A Free plan runs\s+rules without AI \(a paid team's Free members use its AI\)/);
});

test('AI replies are drafts you send, or sent by a rule you set up, with its guards named', () => {
  const answer = FAQ.find((entry) => entry.question === 'Can AI answer my email for me?');
  assert.ok(answer);
  assert.match(answer.answer, /Create Draft Reply/);
  assert.match(answer.answer, /Send Auto-Reply action sends the reply for you, and you don't see it first/);
  assert.match(answer.answer, /at most 3 automatic replies to any one address in 24 hours/);
  assert.match(answer.answer, /kept as a draft for you instead of sent/);
});

test('it claims no rating, review, user count, certification, time saved or sign-up date', () => {
  const json = faqStructuredDataJson();
  for (const word of ['aggregateRating', 'review', 'interactionStatistic', 'SOC', 'HIPAA', 'open source', 'self-host', 'zero-knowledge']) {
    assert.equal(json.includes(word), false, word);
  }
  for (const text of [page, json]) {
    assert.doesNotMatch(text, /SOC ?2|HIPAA|open[- ]source|self[- ]host|zero[- ]knowledge|CASA/i);
    assert.doesNotMatch(text, /hours? (a|per) week|\bJan(uary)?\b|Product Hunt|testimonial/i);
  }
});

test('it cannot close the script tag it sits in, and reads back as written', () => {
  assert.equal(faqStructuredDataJson().includes('<'), false);
  const value = {text: 'a </script><b> tag'};
  const json = scriptSafeJson(value);
  assert.equal(json.includes('<'), false);
  assert.deepEqual(JSON.parse(json), value);
  assert.deepEqual(JSON.parse(faqStructuredDataJson()).mainEntity.length, FAQ.length);
});
