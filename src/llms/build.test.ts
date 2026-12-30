import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {
  type DocInfo,
  FULL_TEXT_IDS,
  SECTIONS,
  SITE,
  SUMMARY,
  WATCHING_NOTE,
  llmsFullTxt,
  llmsTxt,
  namedIds,
  plainMarkdown,
} from './build.ts';

const root = new URL('../../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');

/** A doc as the plugin would hand it in: its id is its path under docs/. */
function fakeDoc(id: string): DocInfo {
  const md = `docs/${id}.md`;
  const mdx = `docs/${id}.mdx`;
  const sourcePath = existsSync(new URL(md, root)) ? md : mdx;
  return {
    id,
    title: `Title of ${id}`,
    description: `What ${id} covers.`,
    permalink: id === 'about' ? '/about' : `/${id}`,
    sourcePath,
  };
}

/** Every doc under docs/, as the plugin hands them in (links resolve against all of them). */
const allDocs: DocInfo[] = (readdirSync(new URL('docs/', root), {recursive: true}) as string[])
  .filter((path) => /\.mdx?$/.test(path))
  .map((path) => fakeDoc(path.replace(/\.mdx?$/, '')));

test('every page the files name exists in docs/', () => {
  for (const id of namedIds()) {
    const found = existsSync(new URL(`docs/${id}.md`, root)) || existsSync(new URL(`docs/${id}.mdx`, root));
    assert.ok(found, id);
  }
});

test('no page is listed whose canonical page is elsewhere, or that the sitemap leaves out', () => {
  const config = read('docusaurus.config.ts');
  const block = config.match(/ignorePatterns: \[([^\]]*)\]/);
  assert.ok(block);
  const ignored = [...block[1].matchAll(/'\/([a-z0-9/-]+)'/g)].map((m) => m[1]);
  assert.ok(ignored.length > 0);
  for (const id of namedIds()) {
    assert.equal(ignored.includes(id), false, `${id} is left out of the sitemap`);
    const {sourcePath} = fakeDoc(id);
    const source = read(sourcePath);
    const canonical = source.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(!canonical || canonical[1].startsWith(SITE), `${id} has its canonical page at ${canonical?.[1]}`);
  }
});

test('llms.txt follows the llmstxt.org shape: H1, summary quote, then link sections', () => {
  const docs = namedIds().map(fakeDoc);
  const text = llmsTxt(docs);
  const lines = text.split('\n');
  assert.equal(lines[0], '# MailPrism');
  assert.equal(lines[2], `> ${SUMMARY}`);
  assert.equal((text.match(/^# /gm) ?? []).length, 1);
  for (const section of SECTIONS) assert.ok(lines.includes(`## ${section.title}`), section.title);
  assert.ok(text.includes(`- [Title of account/plans](${SITE}/account/plans): What account/plans covers.`));
  assert.ok(text.includes(`(${SITE}/about)`));
});

test('a missing page fails, rather than writing a broken link', () => {
  const docs = namedIds()
    .filter((id) => id !== 'help/faq')
    .map(fakeDoc);
  assert.throws(() => llmsTxt(docs), /help\/faq/);
});

test('the summary states the prices the plans page states, and no claim MailPrism can\u2019t back', () => {
  const plans = read('docs/account/plans.md');
  for (const said of ['$12 a month', '$24 a month', '$22 a seat a month']) {
    assert.ok(SUMMARY.includes(said), said);
    assert.ok(plans.includes(said), said);
  }
  assert.doesNotMatch(SUMMARY, /SOC ?2|HIPAA|open[- ]source|self[- ]host|zero[- ]knowledge/i);
});

test('llms-full.txt holds the key pages as plain Markdown, with full links', () => {
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath));
  for (const id of FULL_TEXT_IDS) assert.ok(full.includes(`Source: ${SITE}${fakeDoc(id).permalink}`), id);
  // No layout components, imports or structured data left in it.
  assert.doesNotMatch(full, /<(Intro|InShort|BeforeYouStart|Steps|Step|DoneWhen|JoinWaitlist|head)\b/);
  assert.doesNotMatch(full, /^import /m);
  assert.doesNotMatch(full, /application\/ld\+json/);
  assert.doesNotMatch(full, /\]\(\.\.?\//);
  assert.ok(full.includes(`](${SITE}/account/plans)`));
  // The waitlist box becomes its link.
  assert.ok(full.includes('[Join the free waitlist](https://mailprism.ai/?utm_source=docs-llms&utm_medium=guide#signup)'));
  // The facts page's answers come through as text.
  assert.ok(full.includes('MailPrism works with Gmail and Google Workspace accounts only.'));
});

test('the note for people who still only watch comes through as text', () => {
  const text = plainMarkdown('Save the rule.\n\n<WatchingNote />\n\n</DoneWhen>\n', 'docs/rules/x.md', new Map());
  assert.equal(text, `Save the rule.\n\n${WATCHING_NOTE}`);
});

test('AI replies are drafts you edit, or sent by a rule you set up: never "always edited first"', () => {
  // A rule's Send Auto-Reply action can send an AI-written reply with no look
  // from the user first, so the files assistants read must not say every AI
  // reply is edited before it goes.
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath)).replace(/\s+/g, ' ');
  for (const claim of [
    /drafts replies with AI that you edit before you send/,
    /which you edit before they go/,
    /AI drafts a reply you edit before you send it\./,
  ]) {
    assert.doesNotMatch(full, claim);
  }
  for (const id of ['about', 'account/plans']) {
    const page = plainMarkdown(read(fakeDoc(id).sourcePath), fakeDoc(id).sourcePath, new Map()).replace(/\s+/g, ' ');
    assert.match(page, /a rule you set up sends|set a rule to send them/, id);
  }
});

test('a multi-line component tag is dropped whole, and code blocks are kept as written', () => {
  const source = [
    '---',
    'title: T',
    '---',
    '# Page',
    '',
    '<Steps>',
    '<Step',
    '  app="/settings/x"',
    '  spot={{x: 1, y: 2}}',
    '  hint="Press it.">',
    '',
    '## Do it',
    '',
    'Press <span class="mp-pill">Save</span>, see [rules](../rules/overview.md#a).',
    '',
    '</Step>',
    '</Steps>',
    '',
    ':::note Good to know',
    'It works.',
    ':::',
    '',
    '```html',
    '<Step keep="me">',
    '```',
  ].join('\n');
  const bySource = new Map([['docs/rules/overview.md', fakeDoc('rules/overview')]]);
  const out = plainMarkdown(source, 'docs/help/page.md', bySource);
  assert.equal(
    out,
    [
      '# Page',
      '',
      '## Do it',
      '',
      `Press Save, see [rules](${SITE}/rules/overview#a).`,
      '',
      '**Good to know**',
      'It works.',
      '',
      '```html',
      '<Step keep="me">',
      '```',
    ].join('\n'),
  );
});

test('the AI replies guide\u2019s one-line summary, which llms.txt lists, names replies a rule sends', () => {
  const source = read('docs/ai/write-email-replies-with-ai-gmail.md');
  const description = source.match(/^description: "(.+)"$/m);
  assert.ok(description);
  assert.match(description[1], /a rule you set up sends/);
  assert.doesNotMatch(description[1], /that you edit before it goes\."?$/);
});

test('the founders and freelancers page is listed under Start here, right after the facts page, and its full text is in llms-full.txt', () => {
  const start = SECTIONS.find((section) => section.title === 'Start here');
  assert.ok(start);
  assert.equal(start.ids.indexOf('founders-and-freelancers'), start.ids.indexOf('about') + 1);
  assert.ok(FULL_TEXT_IDS.includes('founders-and-freelancers'));
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath));
  assert.ok(full.includes(`Source: ${SITE}/founders-and-freelancers`));
  assert.ok(full.includes('# Email for Founders and Freelancers'));
});

test('the client email sorting guide is listed with the Gmail guides, and its full text is in llms-full.txt', () => {
  const id = 'recipes/sort-client-emails-automatically-gmail';
  const guides = SECTIONS.find((section) => section.title === 'Free Gmail tools and guides');
  assert.ok(guides);
  assert.ok(guides.ids.includes(id));
  assert.ok(FULL_TEXT_IDS.includes(id));
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath));
  assert.ok(full.includes(`Source: ${SITE}/${id}`));
  assert.ok(full.includes('# How to Sort Client Emails Automatically in Gmail'));
  // Its FAQ questions come through as headings an assistant can quote.
  assert.ok(full.includes('### Do I need AI to sort client email?'));
});

test('the email tools comparison is listed with the Gmail guides, after the Superhuman page, and its full text is in llms-full.txt', () => {
  const id = 'help/gmail-email-tools-compared';
  const guides = SECTIONS.find((section) => section.title === 'Free Gmail tools and guides');
  assert.ok(guides);
  assert.equal(guides.ids.indexOf(id), guides.ids.indexOf('help/superhuman-alternative-gmail') + 1);
  assert.ok(FULL_TEXT_IDS.includes(id));
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath));
  assert.ok(full.includes(`Source: ${SITE}/${id}`));
  assert.ok(full.includes('# Gmail Email Tools Compared'));
  assert.ok(full.includes('### Is MailPrism a good SaneBox alternative?'));
});

test('the AI sorting guide is listed with the AI features, and its full text is in llms-full.txt', () => {
  const id = 'ai/auto-sort-gmail-with-ai';
  const ai = SECTIONS.find((section) => section.title === 'AI features');
  assert.ok(ai);
  assert.equal(ai.ids.indexOf(id), ai.ids.indexOf('ai/overview') + 1);
  assert.ok(FULL_TEXT_IDS.includes(id));
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath));
  assert.ok(full.includes(`Source: ${SITE}/${id}`));
  assert.ok(full.includes('# How to Auto-Sort Gmail with AI'));
  assert.ok(full.includes('### Does AI sorting work on the Free plan?'));
});

test('the missing-client-emails guide is listed with the Gmail guides, and its full text is in llms-full.txt', () => {
  const id = 'recipes/stop-missing-client-emails-gmail';
  const guides = SECTIONS.find((section) => section.title === 'Free Gmail tools and guides');
  assert.ok(guides);
  assert.equal(guides.ids.indexOf(id), guides.ids.indexOf('recipes/sort-client-emails-automatically-gmail') + 1);
  assert.ok(FULL_TEXT_IDS.includes(id));
  const full = llmsFullTxt(allDocs, (doc) => read(doc.sourcePath));
  assert.ok(full.includes(`Source: ${SITE}/${id}`));
  assert.ok(full.includes('# How to Stop Missing Client Emails in Gmail'));
  assert.ok(full.includes('### How do I make sure I reply to every client email?'));
});
