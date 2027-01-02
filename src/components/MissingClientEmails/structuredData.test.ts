import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FAQ, PAGE_URL, faqStructuredDataJson, scriptSafeJson} from './structuredData.ts';

const page = readFileSync(new URL('../../../docs/recipes/stop-missing-client-emails-gmail.mdx', import.meta.url), 'utf8');
const plans = readFileSync(new URL('../../../docs/account/plans.md', import.meta.url), 'utf8');
const sidebars = readFileSync(new URL('../../../sidebars.ts', import.meta.url), 'utf8');
const freelancer = readFileSync(new URL('../../../docs/recipes/freelancer-client-email-gmail.md', import.meta.url), 'utf8');
const skippedInbox = readFileSync(new URL('../../../docs/help/email-skipped-inbox.md', import.meta.url), 'utf8');
const body = page.replace(/^---\n[\s\S]*?\n---\n/, '');
const flat = body.replace(/\s+/g, ' ');

/** The page's "Questions and answers" section, up to the next "## " heading. */
const faqSection = (() => {
  const start = body.indexOf('\n## Questions and answers\n');
  assert.ok(start !== -1, 'the page has a Questions and answers section');
  const rest = body.slice(start + 1);
  const end = rest.indexOf('\n## ', 1);
  return end === -1 ? rest : rest.slice(0, end);
})();

/** The first paragraph under a "### question" heading, as plain text. */
function firstParagraph(question: string): string | null {
  const lines = faqSection.split('\n');
  const start = lines.indexOf(`### ${question}`);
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

test('every question heading in the section is in the FAQ, in page order', () => {
  const headings = [...faqSection.matchAll(/^### (.+\?)$/gm)].map((m) => m[1]);
  assert.ok(headings.length >= 5);
  assert.deepEqual(headings, FAQ.map((entry) => entry.question));
});

test('the FAQPage markup holds exactly the FAQ, question for question, at the page\u2019s own address', () => {
  const data = JSON.parse(faqStructuredDataJson());
  assert.equal(data['@type'], 'FAQPage');
  assert.equal(data.url, PAGE_URL);
  assert.equal(PAGE_URL, 'https://docs.mailprism.ai/recipes/stop-missing-client-emails-gmail');
  assert.deepEqual(
    data.mainEntity.map((q: {name: string; acceptedAnswer: {text: string}}) => ({
      question: q.name,
      answer: q.acceptedAnswer.text,
    })),
    FAQ.map(({question, answer}) => ({question, answer})),
  );
});

test('every price and plan limit the page states is the one the plans page states', () => {
  const said = [...body.matchAll(/\$\d+ a month/g)].map((m) => m[0]);
  assert.ok(said.length >= 2);
  for (const price of said) assert.ok(plans.includes(price), price);
  assert.ok(body.includes('$12 a month ($9 a month billed yearly)'));
  // Personal's own column on Plans, so a price swapped between plans can't pass.
  assert.match(plans, /\| \*\*Price, billed monthly\*\* \| \$0 \| \$12 a month \|/);
  assert.match(plans, /\| \*\*Price, billed yearly\*\* \| \$0 \| \$9 a month \(\$108 a year\) \|/);
  assert.match(plans, /\*\*Your own rules\*\* \| 3 \| 5 \| 20 \| Unlimited \|/);
  assert.match(plans, /\*\*Actions in one rule\*\* \| 2 \| 3 \| 10 \| Unlimited \|/);
  assert.match(body, /\| Your own rules \| 3, 2 actions each \| 5, 3 actions each \| 20, 10 actions each \| Unlimited \|/);
  assert.match(plans, /\*\*Emails processed a month\*\* \| 500 \| 2,500 \| 10,000 \| 10,000 per seat, shared \|/);
  assert.match(body, /\| Emails processed a month \| 500 \| 2,500 \| 10,000 \| 10,000 per seat, shared \|/);
  // plans.md: reply tracking by rules and by hand on every plan; AI that adds new mail from Personal up.
  assert.match(plans, /\*\*Reply tracking\*\* by your rules and by hand \| Yes \| Yes \| Yes \| Yes \|/);
  assert.match(plans, /\*\*AI that adds new mail to reply tracking\*\*[^|]*\| No \| Yes \| Yes \| Yes \|/);
  assert.match(body, /\| AI that adds mail from people you've written to before, without a rule \| No \| Yes \| Yes \| Yes \|/);
});

test('wherever it says Free has no AI, it says a paid team\u2019s Free members use that team\u2019s AI', () => {
  // Paragraph by paragraph and list item by list item, so one passage's exception can't cover another's.
  const passages = body.split(/\n\s*\n|\n(?=\s*(?:-|\d+\.) )/);
  const noAi = [...passages, ...FAQ.map((f) => f.answer)].filter((text) => /Free plan has no AI|On Free\b[\s\S]*\bno AI\b|Without AI, as on MailPrism's Free plan/.test(text));
  assert.ok(noAi.length >= 3);
  for (const text of noAi) {
    assert.match(text.replace(/\s+/g, ' '), /team workspace whose owner is on a paid plan uses that team's AI/);
  }
});

test('the condition, action and setting names are the app\u2019s own (main)', () => {
  // types/rules-ui-constants.ts and lib/constants/condition-fields.ts.
  for (const name of [
    'From (Email)',
    'Track Response Needed',
    'Send Me a Notification Email',
    'Add Star',
    'Apply Label',
    'Archive',
    'Trusted (Allowlist)',
    'Preview on Last 50 Emails',
    'Reopen on reply',
    'Reopen resolved conversations when someone replies',
    'Undo + leave sender out',
    'Contact already exists',
    'Response Tracking',
    'After you reply',
    'Done',
  ]) {
    assert.ok(flat.includes(`**${name}**`), name);
  }
  assert.ok(body.includes('*Matches Regex*'));
  assert.ok(body.includes('*Equals*'));
  assert.doesNotMatch(body, /\*equals\*|\*matches regex\*/);
  // A Trust Status condition reads any trusted contact at the sender's domain,
  // free email providers included (sender-relationship-service.ts), so the
  // client rule names addresses, never Trust Status.
  assert.doesNotMatch(body, /Trust Status/);
  // The alert's subject and body are meant to name the rule and the email
  // (lib/templates/defaults/rule-notification.ts), but on the app's main the
  // rule engine sets neither on the action's context, so a live alert reads
  // Rule "Unknown Rule" triggered. Until that ships, the page promises an
  // alert email and nothing about its subject.
  assert.doesNotMatch(page, /triggered\*|alert'?s subject|subject \*MailPrism/);
  assert.match(flat, /an alert email\s+from MailPrism/);
  // reopen-on-reply-preference.ts defaults to off.
  assert.match(flat, /Off by default/);
});

test('it claims no rating, review, user count, certification, time saved or sign-up date', () => {
  const json = faqStructuredDataJson();
  for (const word of ['aggregateRating', 'review', 'interactionStatistic', 'SOC', 'HIPAA', 'open source', 'self-host', 'zero-knowledge']) {
    assert.equal(json.includes(word), false, word);
  }
  for (const text of [page, json]) {
    assert.doesNotMatch(text, /SOC ?2|HIPAA|open[- ]source|self[- ]host|zero[- ]knowledge|CASA/i);
    assert.doesNotMatch(text, /hours? (a|per) week|\bJan(uary)?\b|Product Hunt|testimonial|sign up today/i);
  }
});

test('the sign-up link carries the page\u2019s own utm_source', () => {
  assert.ok(body.includes('https://app.mailprism.ai/signup?utm_source=docs-stop-missing-client-emails-gmail&utm_medium=guide'));
});

test('the page sits in the sidebar after the freelancers\u2019 guide, and two related pages link it', () => {
  const id = "'recipes/stop-missing-client-emails-gmail'";
  assert.ok(sidebars.includes(id));
  assert.equal(
    sidebars.indexOf(id),
    sidebars.indexOf("'recipes/freelancer-client-email-gmail'") + "'recipes/freelancer-client-email-gmail',\n        ".length,
  );
  assert.ok(freelancer.includes('](./stop-missing-client-emails-gmail.mdx)'));
  assert.ok(skippedInbox.includes('](../recipes/stop-missing-client-emails-gmail.mdx)'));
});

test('it cannot close the script tag it sits in, and reads back as written', () => {
  assert.equal(faqStructuredDataJson().includes('<'), false);
  const value = {text: 'a </script><b> tag'};
  const json = scriptSafeJson(value);
  assert.equal(json.includes('<'), false);
  assert.deepEqual(JSON.parse(json), value);
  assert.equal(JSON.parse(faqStructuredDataJson()).mainEntity.length, FAQ.length);
});
