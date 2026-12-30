import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FAQ, PAGE_URL, faqStructuredDataJson, scriptSafeJson} from './structuredData.ts';

const page = readFileSync(new URL('../../../docs/recipes/sort-client-emails-automatically-gmail.mdx', import.meta.url), 'utf8');
const plans = readFileSync(new URL('../../../docs/account/plans.md', import.meta.url), 'utf8');
const sidebars = readFileSync(new URL('../../../sidebars.ts', import.meta.url), 'utf8');
const founders = readFileSync(new URL('../../../docs/founders-and-freelancers.mdx', import.meta.url), 'utf8');
const body = page.replace(/^---\n[\s\S]*?\n---\n/, '');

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
  assert.equal(PAGE_URL, 'https://docs.mailprism.ai/recipes/sort-client-emails-automatically-gmail');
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
  // AI analyses (sorting) and AI credits (replies) as the plans table has them.
  assert.match(plans, /\*\*AI analyses a month\*\*[^|]*\| None \| 3,500 \| 13,000 \|/);
  assert.match(plans, /\*\*AI credits a month\*\*[^|]*\| None \| 50 \| 1,000 \|/);
  assert.match(body, /\| \*\*Personal\*\* \| 5 \| 3 \| All five \| 3,500 AI analyses and 50 AI credits a month \|/);
  assert.match(body, /\| \*\*Pro\*\* \| 20 \| 10 \| All five \| 13,000 AI analyses and 1,000 AI credits a month \|/);
  assert.match(plans, /\*\*Your own rules\*\* \| 3 \| 5 \| 20 \| Unlimited \|/);
  assert.match(plans, /\*\*Actions in one rule\*\* \| 2 \| 3 \| 10 \| Unlimited \|/);
});

test('wherever it says Free has no AI, it says a paid team\u2019s Free members use that team\u2019s AI', () => {
  const noAi = FAQ.filter((entry) => /\bFree\b[^.]*\bno AI\b|no AI reads your mail|uses no AI/.test(entry.answer));
  assert.ok(noAi.length >= 2);
  for (const entry of noAi) {
    assert.match(entry.answer, /paid team|team workspace whose owner is on a paid plan/, entry.question);
  }
});

test('the reply cap reads as replies and follow-ups to one address, never "3 automatic emails"', () => {
  const capLines = [...body.matchAll(/[^.]*\b3\b[^.]*24\s+hours[^.]*\./g)].map((m) => m[0].replace(/\s+/g, ' '));
  assert.ok(capLines.length >= 1);
  for (const line of capLines) {
    assert.match(line, /Automatic replies and follow-ups are capped at 3 to any one address in 24 hours/);
  }
  assert.doesNotMatch(body.replace(/\s+/g, ' '), /3 automatic emails/i);
});

test('a client rule\u2019s tracking puts client mail on Needs Action on every plan; on paid plans AI\u2019s state stands', () => {
  // In the app, Track Response Needed sets Needs Action and the AI's
  // "no action owed" verdict leaves no state, so the rule wins (#118 check).
  // But where state evaluation does set a state, it beats the rule's
  // (state-rule-resolver.ts): a CC-only email expecting a reply goes to
  // Awaiting Reply (cc-tracking.evaluator.ts). So no "the rule decides, whatever AI makes of it".
  const all = [body, ...FAQ.map((f) => f.answer)].join('\n').replace(/\s+/g, ' ');
  assert.ok(!/asks nothing of you on \*{0,2}Awaiting Reply/.test(all), 'no claim that AI leaves a client email on Awaiting Reply');
  assert.ok(!/under \*{0,2}Needs ?Action\*{0,2} when it asks/.test(all), 'no plan-dependent Needs Action in Done when');
  assert.ok(!/whatever AI makes of/i.test(all), 'no claim that the rule overrides AI on every plan');
  assert.ok(!/same on every plan/.test(all), 'tracking is not the same on every plan');
  assert.ok(/\*\*Replies\*\* under \*\*Needs Action\*\*, on every plan/.test(all));
  assert.ok(/only CC'd on, where the client expects a reply from someone else, can go to \*{0,2}Awaiting Reply/.test(all));
  const answer = FAQ.find((f) => f.question === 'How do I know which client emails still need my reply?');
  assert.ok(answer && /goes on Needs Action/.test(answer.answer) && /works on every plan, Free included/.test(answer.answer));
  assert.ok(answer && /CC'd on/.test(answer.answer) && /Awaiting Reply\.$/.test(answer.answer));
});

test('undo is 48 hours by default, and only rule logs undo', () => {
  assert.match(body.replace(/\s+/g, ' '), /48 hours by default/);
  assert.doesNotMatch(body, /Why\?\*\* button|"Why\?" button/);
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

test('the page sits in the sidebar beside the other client guides, and the founders page links it', () => {
  const id = "'recipes/sort-client-emails-automatically-gmail'";
  assert.ok(sidebars.includes(id));
  const anchor = sidebars.indexOf("'recipes/organize-client-emails-gmail'");
  assert.notEqual(anchor, -1, 'the client emails recipe is in the sidebar');
  assert.ok(sidebars.indexOf(id) > anchor);
  assert.ok(founders.includes('](./recipes/sort-client-emails-automatically-gmail.mdx)'));
});

test('it cannot close the script tag it sits in, and reads back as written', () => {
  assert.equal(faqStructuredDataJson().includes('<'), false);
  const value = {text: 'a </script><b> tag'};
  const json = scriptSafeJson(value);
  assert.equal(json.includes('<'), false);
  assert.deepEqual(JSON.parse(json), value);
  assert.equal(JSON.parse(faqStructuredDataJson()).mainEntity.length, FAQ.length);
});

test('the plans page says rule and manual tracking work on Free, and what spends AI credits', () => {
  // free-plan-scope.ts: Track Response Needed and Track work on Free; only AI
  // adding new mail to tracking needs a paid plan. credits.ts: only
  // generate-email-reply (compose, rules, Enhance, template preview) spends a
  // credit; smart fields go to the AI as part of the template's prompt in that
  // reply (no extraction call: the field definitions are never sent).
  const flat = plans.replace(/\s+/g, ' ');
  assert.match(plans, /\*\*Reply tracking\*\* by your rules and by hand \| Yes \| Yes \| Yes \| Yes \|/);
  assert.match(plans, /\*\*AI that adds new mail to reply tracking\*\* \(from people you've written to before, while AI processing is allowed\) \| No \| Yes \| Yes \| Yes \|/);
  assert.match(flat, /\*\*Reply tracking works\.\*\* A rule with the action \*\*Track Response Needed\*\*/);
  assert.doesNotMatch(flat, /reply tracking that decides on its own/);
  for (const way of ['in the compose box', 'a rule has AI write', '**Enhance**', '**Preview** of an AI template']) {
    assert.ok(flat.includes(way), way);
  }
  assert.match(flat, /smart fields spend no credit of their own: they go to the AI as part of the template's prompt, in the same reply/);
  // The exceptions: only MailPrism's own AI writing a reply spends a credit.
  assert.match(flat, /Credits are spent only when MailPrism's AI writes a reply, one credit each time/);
  assert.match(flat, /Sorting, summaries and AI rule conditions spend no credits/);
  assert.match(flat, /A reply written on your own AI key \(on Team\) spends no credit/);
});
