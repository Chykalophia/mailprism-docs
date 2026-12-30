import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FAQ, PAGE_URL, faqStructuredDataJson, scriptSafeJson} from './structuredData.ts';

const page = readFileSync(new URL('../../../docs/ai/auto-sort-gmail-with-ai.mdx', import.meta.url), 'utf8');
const plans = readFileSync(new URL('../../../docs/account/plans.md', import.meta.url), 'utf8');
const sidebars = readFileSync(new URL('../../../sidebars.ts', import.meta.url), 'utf8');
const filtersNotEnough = readFileSync(new URL('../../../docs/rules/gmail-filters-not-enough.md', import.meta.url), 'utf8');
const aiOverview = readFileSync(new URL('../../../docs/ai/overview.md', import.meta.url), 'utf8');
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
  assert.equal(PAGE_URL, 'https://docs.mailprism.ai/ai/auto-sort-gmail-with-ai');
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
  assert.ok(said.length >= 4);
  for (const price of said) assert.ok(plans.includes(price), price);
  for (const [monthly, yearly] of [
    ['$12 a month', '$9 a month'],
    ['$24 a month', '$19 a month'],
  ]) {
    if (body.includes(monthly)) assert.ok(body.includes(`${monthly} (${yearly} billed yearly)`), monthly);
  }
  assert.match(plans, /\*\*AI analyses a month\*\*[^|]*\| None \| 3,500 \| 13,000 \| 13,000 per seat, shared \|/);
  // Team's analyses depend on whether the launch price script has run, so the page names no number for Team.
  assert.match(body, /\| AI analyses a month \| None \| 3,500 \| 13,000 \| Shared by the team; see \[Plans\]\(\.\.\/account\/plans\.md\) \|/);
  assert.doesNotMatch(body, /per seat/);
  assert.match(plans, /\*\*Your own rules\*\* \| 3 \| 5 \| 20 \| Unlimited \|/);
  assert.match(plans, /\*\*Actions in one rule\*\* \| 2 \| 3 \| 10 \| Unlimited \|/);
  assert.match(body, /\| Your own rules \| 3, 2 actions each \| 5, 3 actions each \| 20, 10 actions each \| Unlimited \|/);
  // Sorting spends analyses, never credits (plans page: "Sorting ... spend no credits").
  assert.match(plans.replace(/\s+/g, ' '), /Sorting, summaries and AI rule conditions spend no credits/);
  assert.match(flat, /AI sorting uses AI analyses; it uses no AI credits/);
});

test('wherever it says Free has no AI, it says a paid team\u2019s Free members use that team\u2019s AI', () => {
  // Paragraph by paragraph and list item by list item, so one passage's exception can't cover another's.
  const passages = body.split(/\n\s*\n|\n(?=\s*(?:-|\d+\.) )/);
  const noAi = [...passages, ...FAQ.map((f) => f.answer)].filter((text) =>
    /Free plan has no AI|On Free\b[\s\S]*\bno AI\b/.test(text),
  );
  assert.ok(noAi.length >= 4);
  for (const text of noAi) {
    assert.match(text.replace(/\s+/g, ' '), /team workspace whose owner is on a paid plan uses that team's AI/);
  }
});

test('the condition, value and action names are the rule builder\u2019s own (types/rules-ui-constants.ts on dev)', () => {
  for (const name of [
    'AI Category',
    'AI Urgency',
    'AI Sentiment',
    'AI: Is Automated Email',
    'AI: Email Needs Response',
    'Financial/Billing',
    'Apply Label',
    'Archive',
    'Add Star',
    'Mark as Important',
  ]) {
    assert.ok(body.includes(`**${name}**`), name);
  }
  // The rule builder's AI Category list, in its own order: exactly the
  // categories the AI assigns (RULE_CATEGORY_CHOICES in
  // lib/constants/email-categories.ts, since MailPrism #3704). Urgent and
  // Important are no longer offered, and the page says so.
  assert.ok(
    flat.includes(
      '**Personal**, **Work**, **Financial/Billing**, **Newsletter**, **Promotional**, **Cold Email**, **Spam**, **Social**, **Notification**, **Transactional**, **System**, **FYI**, **Authentication**, **Other**',
    ),
  );
  assert.match(flat, /There's no \*\*Urgent\*\* or \*\*Important\*\* category: the AI doesn't give an email either one, so the list doesn't offer them/);
  assert.doesNotMatch(flat, /also shows \*\*Urgent\*\*/);
  // The builder's operator menu: Equals, Is True, Is False (lib/constants/condition-fields.ts).
  assert.doesNotMatch(body, /\*equals\*|\*is true\*|\*is false\*/);
  // Built-in filter names as the Built-in tab shows them (rules/_hub/feature-groups.ts).
  for (const name of ['Filter newsletters', 'Filter promotions', 'Filter social notifications', 'Filter receipts & updates', 'Filter cold emails']) {
    assert.ok(body.includes(`**${name}**`), name);
  }
});

test('the preview, confidence cutoff and undo read as the app has them', () => {
  // use-rule-dry-run.ts: AI_RULE_PREVIEW_EMAILS = 3, RULE_PREVIEW_EMAILS = 50.
  assert.match(flat, /\*\*Preview on Last 3 Emails\*\*/);
  assert.match(flat, /previews on the last 50/);
  // rule-defaults-section.tsx: off by default, 50..100, suggested 85.
  assert.match(flat, /turn on \*\*AI confidence cutoff\*\*/);
  assert.match(flat, /from 50% to 100%; it starts at 85%/);
  assert.match(flat, /By default, an AI condition matches on whatever the AI decided/);
  assert.match(flat, /Then click \*\*Save Defaults\*\*/);
  // gmail-bulk-shortcut.ts answers from Gmail's tabs at a fixed 0.9.
  assert.match(flat, /counts as 90% sure, so a cutoff above 90% stops AI conditions, the built-in filters' included, from matching it/);
  // Archiving bills is a second rule: under Match ALL a failed condition drops the label too.
  assert.match(flat, /\*Bills: archive\* with \*\*Match\*\* set to \*\*ALL\*\*/);
  assert.match(flat, /the one action \*\*Archive\*\*/);
  assert.match(flat, /48 hours by default/);
  // rule-undo-snapshot.ts: an irreversible action makes the whole execution not undoable; drafts and notifications aren't restored.
  // One log entry holds every rule that ran on the email, so it's the rule's run that can't be undone.
  assert.match(flat, /if a rule did one of those, that rule's run can't be undone at all, so its labels and archive stay too/);
  assert.doesNotMatch(flat, /entry has no Undo/);
  assert.match(flat, /A draft or notification a rule made stays in place after an undo/);
  // rule-log.service.ts and history/route.ts hide runs whose rule was deleted (rule_id set null), so neither button shows.
  assert.match(flat, /Both buttons need the rule that acted: once you delete that rule, its runs drop out of the log and can't be undone/);
  // Receipts and cold email need AI, so they act only with AI Data Processing on.
  assert.match(flat, /On a plan with AI, with \*\*AI Data Processing\*\* on, all five can act/);
  assert.doesNotMatch(body, /Why\?\*\* button|"Why\?" button/);
  // feature-groups.ts: Quiet senders has inboxRuleName null and a Curated badge; it lists the senders that setup suggests, picked or not.
  assert.match(flat, /\*\*Quiet senders\*\*, has no switch: it lists the sign-in, security-scan and bot senders that setup offers to keep out of reply tracking, and it doesn't move or label mail\. The ones you applied are under \*\*Settings → Tracking Profile\*\*/);
  assert.doesNotMatch(flat, /Quiet senders\*\*, mutes/);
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

test('the page sits in the sidebar after the AI overview, and two related pages link it', () => {
  const id = "'ai/auto-sort-gmail-with-ai'";
  assert.ok(sidebars.includes(id));
  assert.equal(sidebars.indexOf(id), sidebars.indexOf("'ai/overview'") + "'ai/overview',\n        ".length);
  assert.ok(filtersNotEnough.includes('](../ai/auto-sort-gmail-with-ai.mdx)'));
  assert.ok(aiOverview.includes('](./auto-sort-gmail-with-ai.mdx)'));
});

test('it cannot close the script tag it sits in, and reads back as written', () => {
  assert.equal(faqStructuredDataJson().includes('<'), false);
  const value = {text: 'a </script><b> tag'};
  const json = scriptSafeJson(value);
  assert.equal(json.includes('<'), false);
  assert.deepEqual(JSON.parse(json), value);
  assert.equal(JSON.parse(faqStructuredDataJson()).mainEntity.length, FAQ.length);
});
