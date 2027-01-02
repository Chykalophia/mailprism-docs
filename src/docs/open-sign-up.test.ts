import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {basename} from 'node:path';
import test from 'node:test';
import {DETAILS, SUMMARY} from '../llms/build.ts';
import {pageSlug, signupUrl} from '../components/StartFree/copy.ts';
import {faqStructuredDataJson} from '../components/FoundersFreelancers/structuredData.ts';
import {structuredDataJson} from '../components/About/structuredData.ts';

/** Anyone can sign up: no page may still say that MailPrism is by invite, or send people to the waitlist. */
const DOCS = new URL('../../docs/', import.meta.url);
const pages = readdirSync(DOCS, {recursive: true, encoding: 'utf8'}).filter((path) => /\.mdx?$/.test(path));
const texts = new Map<string, string>([
  ...pages.map((path): [string, string] => [path, readFileSync(new URL(path, DOCS), 'utf8').replace(/\s+/g, ' ')]),
  ['llms.txt', [SUMMARY, ...DETAILS].join(' ')],
  ['about: question data', structuredDataJson()],
  ['founders: question data', faqStructuredDataJson()],
]);

test('no page says that sign-up is by invite', () => {
  assert.ok(pages.length > 100);
  for (const [page, text] of texts) {
    assert.doesNotMatch(
      text,
      /invit(e|ation)[- ]only|by invit(e|ation)|waitlist|request an invite|(closed|private) beta, |in (a )?(closed|private) beta|beta (invite|code)|invite (code|link)|your invite (is|arrives|includes)|JoinWaitlist/i,
      page,
    );
    assert.doesNotMatch(text, /mailprism\.ai\/(\?[^)\s]*)?#signup|app\.mailprism\.ai\/beta/, page);
  }
});

test('only Billing explains the launch offers, and only Plans points there', () => {
  for (const [page, text] of texts) {
    if (page.endsWith('account/billing.md')) continue;
    assert.doesNotMatch(text, /private beta|founder price|40% off|100 founders/i, page);
    if (!page.endsWith('account/plans.md')) assert.doesNotMatch(text, /launch offer/i, page);
  }
});

test('every sign-up link on a page carries that page\u2019s own source', () => {
  let links = 0;
  for (const page of pages) {
    for (const [link] of (texts.get(page) ?? '').matchAll(/https:\/\/app\.mailprism\.ai\/signup[^)\s]*/g)) {
      const slug = basename(page).replace(/\.mdx?$/, '');
      assert.equal(link, `https://app.mailprism.ai/signup?utm_source=docs-${slug}&utm_medium=guide`, page);
      links += 1;
    }
  }
  assert.ok(links >= 38, String(links));
});

test('a page with the sign-up box tags its link like the page\u2019s own links', () => {
  const boxes = pages.filter((page) => /<StartFree\b/.test(texts.get(page) ?? ''));
  assert.ok(boxes.length >= 45, String(boxes.length));
  for (const page of boxes) {
    // The box builds its tag from the doc id: the path without its ending, as no page sets its own id.
    assert.doesNotMatch(texts.get(page) ?? '', /^--- (?:(?! --- ).)*\bid: /, page);
    const slug = basename(page).replace(/\.mdx?$/, '');
    assert.equal(
      signupUrl(pageSlug(page.replace(/\.mdx?$/, ''))),
      `https://app.mailprism.ai/signup?utm_source=docs-${slug}&utm_medium=guide`,
      page,
    );
  }
});

test('Billing keeps the terms of both launch offers for the people who hold one', () => {
  const billing = texts.get('account/billing.md') ?? '';
  assert.match(billing, /The first 60 days free/);
  assert.match(billing, /40% off, for as long as your subscription stays active/);
  assert.match(billing, /The first 100 founders/);
  assert.match(billing, /Both are for \*\*yearly billing only\*\*/);
});
