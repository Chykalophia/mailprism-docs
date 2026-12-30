/**
 * The help site's llms.txt and llms-full.txt (https://llmstxt.org): a short,
 * plain index of the best pages for AI assistants and the people who use them,
 * and the full text of the key pages in one file.
 *
 * Pure: no file system. The plugin (plugin.ts) hands in each doc's title,
 * description, address and source, and writes the result into the build.
 * Titles and one-line notes come from each page's own front matter, so they
 * can't drift from the page. A page listed here that doesn't exist fails the
 * build.
 */

export const SITE = 'https://docs.mailprism.ai';

/** The marketing site's waitlist form, tagged so signups from these files count under them. */
export const WAITLIST_URL = 'https://mailprism.ai/?utm_source=docs-llms&utm_medium=guide#signup';
export const PRICING_URL = 'https://mailprism.ai/pricing?utm_source=docs-llms&utm_medium=guide';

/** The words of <WatchingNote /> (src/components/Guide/WatchingNote.tsx), as Markdown. */
export const WATCHING_NOTE = `**New to MailPrism?** If the dashboard says [MailPrism is only watching](${SITE}/getting-started/dashboard#while-mailprism-is-only-watching), press **Start sorting** there first. Until then, your rules only list what they would do.`;

export interface DocInfo {
  /** The doc id, e.g. "account/plans". */
  id: string;
  title: string;
  description: string;
  /** The page's path on the site, e.g. "/account/plans". */
  permalink: string;
  /** The page's source path, relative to the site's folder, e.g. "docs/account/plans.md". */
  sourcePath: string;
}

export interface Section {
  title: string;
  ids: readonly string[];
}

/**
 * The summary under the title. Every fact here is on "MailPrism at a glance"
 * (docs/about.mdx), and the prices on the plans page (llms.test.ts checks them).
 */
export const SUMMARY =
  "MailPrism is an email assistant for Gmail and Google Workspace: rules that run on new mail, AI sorting, reply tracking and AI-written replies, for founders, freelancers and small teams. It has a Free plan without AI (a Free member of a paid team's workspace uses that team's AI); paid plans are $12 a month (Personal), $24 a month (Pro) and $22 a seat a month (Team), less when billed yearly. MailPrism is in an invite-only private beta for now, and joining the waitlist is free.";

export const DETAILS = [
  `This is MailPrism\u2019s help site. The product\u2019s website is https://mailprism.ai, with [the pricing page](${PRICING_URL}) and [the free waitlist](${WAITLIST_URL}). The app is at https://app.mailprism.ai.`,
  `For the facts in one page, read [MailPrism at a glance](${SITE}/about). The full text of the key pages is in [llms-full.txt](${SITE}/llms-full.txt).`,
];

/** The pages llms.txt lists, best first. "Optional" is the llms.txt name for pages a reader can skip. */
export const SECTIONS: readonly Section[] = [
  {
    title: 'Start here',
    ids: ['about', 'founders-and-freelancers', 'account/plans', 'help/faq', 'getting-started/quick-start'],
  },
  {
    title: 'Gmail connection, privacy and security',
    ids: ['getting-started/connecting-gmail', 'help/privacy-security', 'ai/privacy-and-consent'],
  },
  {
    title: 'Rules and automation',
    ids: ['rules/overview', 'rules/conditions', 'rules/actions', 'rules/building-with-ai', 'rules/testing'],
  },
  {
    title: 'AI features',
    ids: ['ai/overview', 'ai/auto-sort-gmail-with-ai', 'ai/classification', 'ai/write-email-replies-with-ai-gmail', 'ai/byok'],
  },
  {
    title: 'Reply tracking and follow-ups',
    ids: ['tracking/overview', 'tracking/nudges-and-reminders'],
  },
  {
    title: 'Accounts, teams and billing',
    ids: ['account/billing', 'account/multiple-gmail-accounts', 'account/workspaces-and-teams'],
  },
  {
    title: 'Free Gmail tools and guides',
    ids: [
      'recipes/gmail-filter-builder',
      'recipes/gmail-filter-templates',
      'recipes/gmail-rules-for-freelancers',
      'recipes/sort-client-emails-automatically-gmail',
      'recipes/stop-missing-client-emails-gmail',
      'help/superhuman-alternative-gmail',
      'help/gmail-email-tools-compared',
    ],
  },
  {
    title: 'Optional',
    ids: ['integrations/overview', 'help/troubleshooting', 'help/glossary'],
  },
];

/** The pages whose full text goes into llms-full.txt, in this order. */
export const FULL_TEXT_IDS: readonly string[] = [
  'about',
  'founders-and-freelancers',
  'recipes/sort-client-emails-automatically-gmail',
  'help/gmail-email-tools-compared',
  'ai/auto-sort-gmail-with-ai',
  'recipes/stop-missing-client-emails-gmail',
  'account/plans',
  'help/faq',
  'getting-started/quick-start',
  'getting-started/connecting-gmail',
  'rules/overview',
  'ai/overview',
  'ai/privacy-and-consent',
  'tracking/overview',
  'help/privacy-security',
];

/** Every doc id the two files name, without repeats. */
export function namedIds(): string[] {
  return [...new Set([...SECTIONS.flatMap((s) => s.ids), ...FULL_TEXT_IDS])];
}

function byId(docs: readonly DocInfo[]): Map<string, DocInfo> {
  return new Map(docs.map((doc) => [doc.id, doc]));
}

function need(map: Map<string, DocInfo>, id: string): DocInfo {
  const doc = map.get(id);
  if (!doc) throw new Error(`llms.txt names "${id}", but the docs have no such page.`);
  return doc;
}

/** A Markdown link title can't hold "]" or a line break. */
function oneLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

export function llmsTxt(docs: readonly DocInfo[]): string {
  const map = byId(docs);
  const out: string[] = ['# MailPrism', '', `> ${SUMMARY}`, ''];
  for (const paragraph of DETAILS) out.push(paragraph, '');
  for (const section of SECTIONS) {
    out.push(`## ${section.title}`, '');
    for (const id of section.ids) {
      const doc = need(map, id);
      const title = oneLine(doc.title).replace(/[[\]]/g, '');
      const note = oneLine(doc.description);
      out.push(`- [${title}](${SITE}${doc.permalink})${note ? `: ${note}` : ''}`);
    }
    out.push('');
  }
  return out.join('\n');
}

/** Where a relative Markdown link from one source file points, as a site address. */
function resolveLink(target: string, fromSource: string, bySource: Map<string, DocInfo>): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#')) return target;
  const [path, hash = ''] = target.split('#');
  if (path.startsWith('/')) return `${SITE}${path}${hash ? `#${hash}` : ''}`;
  const parts = fromSource.split('/').slice(0, -1);
  for (const piece of path.split('/')) {
    if (piece === '..') parts.pop();
    else if (piece !== '.' && piece !== '') parts.push(piece);
  }
  const doc = bySource.get(parts.join('/'));
  if (!doc) return target;
  return `${SITE}${doc.permalink}${hash ? `#${hash}` : ''}`;
}

/**
 * A page's Markdown, readable without the site: no front matter, imports,
 * <head> or layout components; admonitions as bold lines; relative links as
 * full addresses. Code blocks stay as written.
 */
export function plainMarkdown(source: string, sourcePath: string, bySource: Map<string, DocInfo>): string {
  let text = source.replace(/^---\n[\s\S]*?\n---\n/, '');
  const out: string[] = [];
  let inFence = false;
  let inHead = false;
  let inTag = false;
  for (const raw of text.split('\n')) {
    const line = raw;
    const trimmed = line.trim();
    if (/^(```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }
    if (inHead) {
      if (trimmed === '</head>') inHead = false;
      continue;
    }
    if (trimmed === '<head>') {
      inHead = true;
      continue;
    }
    if (inTag) {
      if (/\/?>$/.test(trimmed)) inTag = false;
      continue;
    }
    if (/^import\s.+from\s/.test(trimmed) || /^export\s/.test(trimmed)) continue;
    // An MDX comment on a line of its own.
    if (/^\{\/\*.*\*\/\}$/.test(trimmed)) continue;
    // The waitlist box: its link, as text.
    if (/^<JoinWaitlist\b/.test(trimmed)) {
      out.push(`[Join the free waitlist](${WAITLIST_URL})`);
      continue;
    }
    if (/^<WatchingNote\b/.test(trimmed)) {
      out.push(WATCHING_NOTE);
      continue;
    }
    // A component on lines of its own: <Intro>, </Step>, <Screenshot />, or a
    // <Step with its attributes on the lines that follow.
    if (/^<\/?[A-Z]/.test(trimmed)) {
      if (!/>$/.test(trimmed)) inTag = true;
      continue;
    }
    const admonition = trimmed.match(/^:::(\w+)\s*(.*)$/);
    if (admonition) {
      const title = admonition[2] || admonition[1].charAt(0).toUpperCase() + admonition[1].slice(1);
      out.push(`**${title}**`);
      continue;
    }
    if (trimmed === ':::') continue;
    out.push(
      line
        // Images and screenshots carry nothing an assistant can read here.
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        // Inline tags (pills, <OpenInApp>): keep their words.
        .replace(/<\/?[A-Za-z][^>]*>/g, '')
        .replace(/\]\(([^)\s]+)\)/g, (_m, target: string) => `](${resolveLink(target, sourcePath, bySource)})`),
    );
  }
  text = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return text;
}

export function llmsFullTxt(docs: readonly DocInfo[], readSource: (doc: DocInfo) => string): string {
  const map = byId(docs);
  const bySource = new Map(docs.map((doc) => [doc.sourcePath, doc]));
  const out: string[] = ['# MailPrism', '', `> ${SUMMARY}`, ''];
  for (const id of FULL_TEXT_IDS) {
    const doc = need(map, id);
    out.push('---', '', `Source: ${SITE}${doc.permalink}`, '');
    let body = plainMarkdown(readSource(doc), doc.sourcePath, bySource);
    // Pages whose source has no H1 of its own get their title.
    if (!/^# /m.test(body)) body = `# ${oneLine(doc.title)}\n\n${body}`;
    out.push(body, '');
  }
  return out.join('\n');
}
