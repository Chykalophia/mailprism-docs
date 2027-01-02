import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

/** The 7 free days of a first paid plan, on every page that names them. */
const read = (path: string) =>
  readFileSync(new URL(`../../docs/${path}`, import.meta.url), 'utf8').replace(/\s+/g, ' ');

const plans = read('account/plans.md');
const billing = read('account/billing.md');
const faq = read('help/faq.md');

test('the free week says what it costs after, and what Free allows, as the plans table has them', () => {
  assert.match(plans, /\| \*\*Price, billed monthly\*\* \| \$0 \| \$12 a month \|/);
  assert.match(plans, /\| \*\*Price, billed yearly\*\* \| \$0 \| \$9 a month \(\$108 a year\) \|/);
  assert.match(plans, /\| \*\*Emails processed a month\*\* \| 500 \|/);
  assert.ok(plans.includes("You're charged when they end: $12, or $108 if you picked yearly."));
  assert.ok(plans.includes("If you've already had more than 500 emails that month, sorting waits until the 1st"));
});

test('every page says that it ends by itself without a card, and that Pro and Team need one', () => {
  for (const [page, text] of Object.entries({plans, billing, faq})) {
    assert.match(text, /ends by itself/, page);
    assert.match(text, /nothing is charged/i, page);
    assert.match(text, /Pro (and|or) Team[^:]{0,80}need a card/, page);
  }
});

test('people who still hold a launch offer are told to use it first', () => {
  for (const text of [plans, billing]) assert.match(text, /starting any other plan or free trial uses it up/i);
});

test('the pages that only mention the week say whom it is for', () => {
  for (const page of ['about.mdx', 'founders-and-freelancers.mdx', 'help/gmail-email-tools-compared.mdx']) {
    assert.match(read(page), /7 days[^.|]*your first paid plan|your first paid plan, the first 7 days are free, with no card/, page);
  }
});
