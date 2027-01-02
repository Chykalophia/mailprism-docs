import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FAQ, PAGE_URL, faqStructuredDataJson, scriptSafeJson} from './structuredData.ts';

const page = readFileSync(new URL('../../../docs/help/gmail-email-tools-compared.mdx', import.meta.url), 'utf8');
const plans = readFileSync(new URL('../../../docs/account/plans.md', import.meta.url), 'utf8');
const billing = readFileSync(new URL('../../../docs/account/billing.md', import.meta.url), 'utf8');
const sidebars = readFileSync(new URL('../../../sidebars.ts', import.meta.url), 'utf8');
const founders = readFileSync(new URL('../../../docs/founders-and-freelancers.mdx', import.meta.url), 'utf8');
const about = readFileSync(new URL('../../../docs/about.mdx', import.meta.url), 'utf8');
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
  assert.equal(PAGE_URL, 'https://docs.mailprism.ai/help/gmail-email-tools-compared');
  assert.deepEqual(
    data.mainEntity.map((q: {name: string; acceptedAnswer: {text: string}}) => ({
      question: q.name,
      answer: q.acceptedAnswer.text,
    })),
    FAQ.map(({question, answer}) => ({question, answer})),
  );
});

test('MailPrism\u2019s prices are its list prices, each monthly price with its yearly one', () => {
  for (const [monthly, yearly] of [
    ['$12 a month', '$9 a month'],
    ['$24 a month', '$19 a month'],
    ['$22 a seat a month', '$18 a seat a month'],
  ]) {
    assert.ok(flat.includes(`${monthly} (${yearly} billed yearly)`), monthly);
  }
  assert.match(flat, /Personal, \$12 a month, or \$9 a month billed yearly/);
  // AI-written replies: 50 credits on Personal, 1,000 on Pro, as the plans page says.
  assert.match(plans, /\*\*50 a month\*\*/);
  assert.match(plans, /\*\*1,000 AI credits\*\*/);
  assert.match(flat, /Each reply MailPrism's own AI writes uses one AI credit: Personal has 50 a month, Pro 1,000\./);
});

test('the founder offer reads as the billing page has it: 40% off Pro or Team, yearly, 100 founders, no refund promise', () => {
  assert.match(billing, /\*\*40% off Pro or Team on yearly billing\*\*, for as long as your subscription\s+stays active/);
  assert.match(billing, /Limited to 100 founders/);
  assert.match(flat, /40% off Pro or Team for as long as your subscription stays active, limited to 100 founders/);
  assert.doesNotMatch(flat, /refund|money[- ]back|for life|lifetime/i);
});

test('wherever it says Free has no AI, it says a paid team\u2019s members use that team\u2019s AI', () => {
  const noAi = FAQ.filter((entry) => /\bFree\b[^.]*\bno AI\b/.test(entry.answer));
  assert.ok(noAi.length >= 1);
  for (const entry of noAi) assert.match(entry.answer, /paid team/, entry.question);
  assert.match(flat, /Its Free plan has no AI, unless you're a member of a paid team's workspace\./);
  assert.doesNotMatch(flat, /Free plan,? without AI|no AI of its own/);
  // Every sentence or table cell on the page that puts Free beside "no AI" names the paid-team exception.
  const pieces = flat.split(/(?<=[.!?|])\s+/).filter((piece) => /\bFree\b/.test(piece) && /\bno AI\b/.test(piece));
  assert.ok(pieces.length >= 3);
  for (const piece of pieces) assert.match(piece, /paid team/, piece);
});

test('AI features are qualified: paid plans with AI processing allowed, or a paid team\u2019s Free members', () => {
  assert.match(flat, /\*\*AI features\*\* means Personal, Pro or Team while AI processing is allowed \(it's on unless you turn it off\), or a Free member of a paid team's workspace, who uses that team's AI\./);
  assert.doesNotMatch(flat, /on a plan with AI\b|on Personal and up/);
  assert.match(flat, /\*\*Receipts & Updates\*\* and \*\*Cold Email\*\* filters also act with AI features/);
  assert.match(flat, /A reply written on your own AI key \(on Team\) spends no credit\./);
  assert.ok(plans.includes('A reply written on your own AI key (on Team) spends no credit.'));
});

test('it says MailPrism is Gmail only, and never that it works with Outlook', () => {
  assert.match(flat, /MailPrism works with \*\*Gmail and Google Workspace accounts only\*\*/);
  assert.match(flat, /MailPrism needs a Gmail or Google Workspace account\./);
  assert.doesNotMatch(flat, /MailPrism (also )?(works|supports)[^.]*Outlook/);
});

test('undo is 48 hours by default, and every kind of run that can\u2019t be reversed is named', () => {
  assert.match(flat, /48 hours by default/);
  assert.match(flat, /A run that sent or forwarded mail, unsubscribed, started a workflow \(nudge and reminder flows don't count\), sent the email to a destination, or moved mail to Trash or Spam has no Undo\./);
  assert.match(flat, /a draft it wrote, a notification it sent and reply tracking stay/);
  const undoDoc = readFileSync(new URL('../../../docs/analytics/rule-logs-and-undo.md', import.meta.url), 'utf8');
  assert.match(undoDoc, /\*\*Create Draft Reply\*\*, \*\*Send Me a Notification Email\*\*, tracking actions/);
  assert.match(undoDoc, /\*\*Move to Trash\*\*, \*\*Move to Spam\*\*, \*\*Send Auto-Reply\*\*, \*\*Forward Email\*\*, \*\*Unsubscribe from Sender\*\*/);
});

test('every mention of MailPrism\u2019s Undo is limited to runs that can be reversed', () => {
  const allowed = /can be reversed|has no Undo|\*\*Undo\*\* reverses|Rule logs and undo|no undo for a filter|let you undo it/i;
  const sentences = flat.split(/(?<=[.;])\s+/).filter((s) => /\bundo\b/i.test(s));
  assert.ok(sentences.length >= 8, `expected the page's Undo mentions, found ${sentences.length}`);
  for (const s of sentences) assert.match(s, allowed, s);
  for (const { answer } of FAQ) {
    if (/\bUndo\b/.test(answer)) assert.match(answer, /Undo for runs that can be reversed/, answer);
  }
});

test('every claim about another tool links to that tool\u2019s own site, and the page dates them', () => {
  const hosts = new Set(
    [...body.matchAll(/\]\((https:\/\/[^)]+)\)/g)]
      .map((m) => new URL(m[1]).hostname)
      // Shortwave and Superhuman are linked by name only, with no claim (src/docs/fair-sources.test.ts).
      .filter((host) => !['mailprism.ai', 'www.shortwave.com', 'superhuman.com'].includes(host)),
  );
  const own = ['support.google.com', 'blog.google', 'www.sanebox.com', 'www.fyxer.com', 'support.fyxer.com'];
  assert.deepEqual([...hosts].sort(), [...own].sort());
  assert.match(flat, /read on \*\*18 December 2026\*\*/);
  assert.match(flat, /SaneBox's prices are from its own pricing page on 24 December 2026/);
  // Each rival section names where it is better than MailPrism.
  for (const tool of ['Gmail is better', 'SaneBox is better', 'Fyxer is better']) {
    assert.ok(flat.includes(`Where ${tool}.`), tool);
  }
});

test('it gives no price, free plan or trial of Fyxer, whose site turns our software away, and links to its pricing page', () => {
  const start = body.indexOf('\n## Fyxer\n');
  const section = body.slice(start, body.indexOf('\n## ', start + 1));
  assert.ok(start !== -1 && section.includes('](https://www.fyxer.com/pricing)'));
  // Sentences and table rows, as src/docs/fair-sources.test.ts splits them.
  const text = `${page}\n\n${FAQ.map(({answer}) => answer).join('\n\n')}`;
  const pieces = text
    .replace(/\]\([^)]*\)/g, ']')
    .split(/\n\s*\n|\n(?=[|#-])|(?<=[.!?])\s+/)
    .filter((piece) => /fyxer/i.test(piece));
  assert.ok(pieces.length >= 15);
  for (const piece of pieces) assert.doesNotMatch(piece, /\$\d|free plan|free trial/i, piece);
  assert.doesNotMatch(text, /costs? less|cheapest of|starts lowest|\$(37|49|64|99)\b/i);
});

test('it claims no rating, review, user count, certification, time saved or launch date', () => {
  const json = faqStructuredDataJson();
  for (const word of ['aggregateRating', 'review', 'interactionStatistic', 'SOC', 'HIPAA', 'open source', 'self-host', 'zero-knowledge']) {
    assert.equal(json.includes(word), false, word);
  }
  for (const text of [page, json]) {
    assert.doesNotMatch(text, /SOC ?2|HIPAA|open[- ]source|self[- ]host|zero[- ]knowledge|CASA/i);
    assert.doesNotMatch(text, /hours? (a|per) week|\bJan(uary)? 14\b|14 Jan|Product Hunt|testimonial/i);
  }
});

test('the guide links carry this page\u2019s utm_source', () => {
  const links = [...body.matchAll(/https:\/\/mailprism\.ai[^)\s]*/g)].map((m) => m[0]);
  assert.ok(links.length >= 2);
  for (const link of links) assert.match(link, /utm_source=docs-gmail-email-tools-compared(&|$)/, link);
});

test('the page sits in the Help sidebar after the Superhuman page, and the facts and founders pages link it', () => {
  const id = "'help/gmail-email-tools-compared'";
  const anchor = sidebars.indexOf("'help/superhuman-alternative-gmail'");
  assert.notEqual(anchor, -1);
  assert.ok(sidebars.indexOf(id) > anchor);
  assert.ok(founders.includes('](./help/gmail-email-tools-compared.mdx)'));
  assert.ok(about.includes('](./help/gmail-email-tools-compared.mdx)'));
});

test('it cannot close the script tag it sits in, and reads back as written', () => {
  assert.equal(faqStructuredDataJson().includes('<'), false);
  const value = {text: 'a </script><b> tag'};
  const json = scriptSafeJson(value);
  assert.equal(json.includes('<'), false);
  assert.deepEqual(JSON.parse(json), value);
  assert.equal(JSON.parse(faqStructuredDataJson()).mainEntity.length, FAQ.length);
});
