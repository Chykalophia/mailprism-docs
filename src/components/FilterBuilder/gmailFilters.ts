/**
 * Builds Gmail filters: the file Gmail's "Import filters" accepts
 * (mailFilters.xml) and the matching Gmail search string.
 *
 * The file is the Atom feed Gmail itself writes under Settings → Filters and
 * Blocked Addresses → Export: one <entry> per filter, each a list of
 * <apps:property name="…" value="…"/>. Property names and values follow
 * Gmail's own exports as recorded by three public tools that write files Gmail
 * imports: gmailctl (Go), gmail-britta (Ruby) and gmail_filter_manager
 * (Python), whose test file is a real Gmail export.
 *
 * Everything here is pure and runs in the browser: nothing is sent anywhere.
 * No forwarding: this page never writes forwardTo.
 */

export type SizeOperator = '' | 'larger' | 'smaller';

/** One filter as the visitor fills it in. */
export type FilterSpec = {
  from: string;
  to: string;
  subject: string;
  hasWords: string;
  doesNotHave: string;
  hasAttachment: boolean;
  sizeOperator: SizeOperator;
  /** Whole megabytes, as typed. Used only with a sizeOperator. */
  sizeMb: string;
  skipInbox: boolean;
  markRead: boolean;
  star: boolean;
  applyLabel: boolean;
  label: string;
  delete: boolean;
  neverSpam: boolean;
  markImportant: boolean;
};

export const EMPTY_FILTER: FilterSpec = {
  from: '',
  to: '',
  subject: '',
  hasWords: '',
  doesNotHave: '',
  hasAttachment: false,
  sizeOperator: '',
  sizeMb: '',
  skipInbox: false,
  markRead: false,
  star: false,
  applyLabel: false,
  label: '',
  delete: false,
  neverSpam: false,
  markImportant: false,
};

/** Gmail's own label names, which a filter can't create as a label of yours. */
export const RESERVED_LABELS = [
  'inbox',
  'starred',
  'snoozed',
  'important',
  'sent',
  'sent mail',
  'scheduled',
  'drafts',
  'all mail',
  'spam',
  'trash',
  'bin',
  'chats',
  'unread',
  // Inbox categories.
  'primary',
  'social',
  'promotions',
  'updates',
  'forums',
];

/**
 * Searches longer than this may be refused or cut by Gmail. Google publishes
 * no limit; reports put it between 1,500 and 2,000 characters, so warn early.
 */
export const LONG_SEARCH = 1500;

/** Characters XML 1.0 does not allow at all, even escaped. Lone surrogates are handled below. */
// eslint-disable-next-line no-control-regex
const INVALID_XML_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

/** Drops characters XML refuses, including halves of broken emoji (lone surrogates). */
function xmlSafe(value: string): string {
  let out = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        out += value[i] + value[i + 1];
        i++;
      }
      continue;
    }
    if (code >= 0xdc00 && code <= 0xdfff) continue;
    out += value[i];
  }
  return out.replace(INVALID_XML_CHARS, '');
}

/** One line of text: no characters XML refuses, runs of white space made one space, trimmed. */
export function cleanText(value: string): string {
  return xmlSafe(value).replace(/\s+/g, ' ').trim();
}

/** How many unescaped double quotes the text holds (a \" doesn't count). */
export function quoteCount(value: string): number {
  let count = 0;
  let backslashes = 0;
  for (const ch of value) {
    if (ch === '"' && backslashes % 2 === 0) count += 1;
    backslashes = ch === '\\' ? backslashes + 1 : 0;
  }
  return count;
}

const OPENERS: Record<string, string> = {'(': ')', '{': '}'};
const CLOSERS: Record<string, string> = {')': '(', '}': '{'};

/** What is wrong with a field's search text: see searchFault. */
export type SearchFault =
  | {kind: 'quote'}
  | {kind: 'unclosed'; bracket: string}
  | {kind: 'stray'; bracket: string}
  | {kind: 'mismatch'; bracket: string; opener: string};

/**
 * Whether a field's text would break the Gmail search it goes into: a double
 * quote that isn't closed, a ( or { that isn't closed, a ) or } with
 * nothing to close, or a closer that doesn't match the opener before it,
 * as in (a}. Gmail uses
 * (a b) to group and {a b} for "any of", so brackets are fine when they
 * pair up; inside a "quoted phrase" they are plain text. A \" doesn't count,
 * as in quoteCount. Returns the first fault found, or null.
 */
export function searchFault(value: string): SearchFault | null {
  const open: string[] = [];
  let quoted = false;
  let backslashes = 0;
  for (const ch of value) {
    if (ch === '"' && backslashes % 2 === 0) {
      quoted = !quoted;
    } else if (!quoted && ch in OPENERS) {
      open.push(ch);
    } else if (!quoted && ch in CLOSERS) {
      const opener = open.pop();
      if (opener === undefined) return {kind: 'stray', bracket: ch};
      if (opener !== CLOSERS[ch]) return {kind: 'mismatch', bracket: ch, opener};
    }
    backslashes = ch === '\\' ? backslashes + 1 : 0;
  }
  if (quoted) return {kind: 'quote'};
  if (open.length) return {kind: 'unclosed', bracket: open[open.length - 1]};
  return null;
}

/** The plain-words problem for a field's search fault, naming the field. */
function faultMessage(fault: SearchFault, name: string): string {
  if (fault.kind === 'quote') {
    return `A quote mark in \u201c${name}\u201d isn\u2019t closed. Add the closing " or take the open one out.`;
  }
  if (fault.kind === 'unclosed') {
    return `A ${fault.bracket} in \u201c${name}\u201d isn\u2019t closed. Add the closing ${OPENERS[fault.bracket]} or take the ${fault.bracket} out.`;
  }
  if (fault.kind === 'mismatch') {
    return `The ${fault.bracket} in \u201c${name}\u201d doesn\u2019t match the ${fault.opener} before it. Put the brackets in order, or put the words in quotes.`;
  }
  return `A ${fault.bracket} in \u201c${name}\u201d has no matching ${CLOSERS[fault.bracket]} before it. Take the ${fault.bracket} out, or put the words in quotes.`;
}

/**
 * Senders or recipients typed with commas, semicolons or new lines between
 * them become Gmail's "a OR b", but a comma inside a "quoted name" stays part
 * of it. Text that already uses OR, braces or parentheses is left as typed.
 */
export function addressList(value: string): string {
  const text = xmlSafe(value);
  // Grouped or already-joined input is left as typed.
  if (/[{}()]|\bOR\b/.test(text)) return cleanText(text);
  // Split on commas, semicolons and new lines, but not inside "quoted names".
  const parts: string[] = [];
  let current = '';
  let quoted = false;
  let backslashes = 0;
  for (const ch of text) {
    if (ch === '"' && backslashes % 2 === 0) quoted = !quoted;
    backslashes = ch === '\\' ? backslashes + 1 : 0;
    if (!quoted && (ch === ',' || ch === ';' || ch === '\n')) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts
    .map((p) => cleanText(p))
    .filter(Boolean)
    .join(' OR ');
}

/** Escapes text for an XML attribute in single or double quotes. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** The size as a whole number of megabytes, or null if it isn't one. */
export function sizeValue(spec: FilterSpec): number | null {
  if (!spec.sizeOperator) return null;
  const text = spec.sizeMb.trim();
  if (!/^\d{1,4}$/.test(text)) return null;
  const n = Number(text);
  return n >= 1 ? n : null;
}

type Clean = {
  from: string;
  to: string;
  subject: string;
  hasWords: string;
  doesNotHave: string;
  label: string;
};

function clean(spec: FilterSpec): Clean {
  return {
    from: addressList(spec.from),
    to: addressList(spec.to),
    subject: cleanText(spec.subject),
    hasWords: cleanText(spec.hasWords),
    doesNotHave: cleanText(spec.doesNotHave),
    label: spec.applyLabel ? cleanText(spec.label) : '',
  };
}

function hasCondition(spec: FilterSpec, c: Clean): boolean {
  return Boolean(
    c.from || c.to || c.subject || c.hasWords || spec.hasAttachment || sizeValue(spec) !== null,
  );
}

function hasAction(spec: FilterSpec, c: Clean): boolean {
  return Boolean(
    spec.skipInbox ||
      spec.markRead ||
      spec.star ||
      c.label ||
      spec.delete ||
      spec.neverSpam ||
      spec.markImportant,
  );
}

/**
 * What stops this filter from going in the file, in plain words. An empty
 * list means it is ready.
 */
export function problems(spec: FilterSpec): string[] {
  const c = clean(spec);
  const out: string[] = [];
  if (spec.sizeOperator && sizeValue(spec) === null) {
    out.push('Type the size as a whole number of MB, like 10.');
  }
  if (!hasCondition(spec, c)) {
    out.push(
      c.doesNotHave
        ? 'Add something the email has, too. With only \u201cDoesn\u2019t have\u201d, the filter would catch almost all your email.'
        : 'Add at least one thing to match, like a sender or a word.',
    );
  }
  // Every text field goes into the Gmail search, so each must have its
  // quotes closed and its brackets paired, or Gmail may misread the search.
  for (const [field, name] of [
    [spec.from, 'From'],
    [spec.to, 'To'],
    [spec.subject, 'Subject'],
    [spec.hasWords, 'Has the words'],
    [spec.doesNotHave, 'Doesn\u2019t have'],
  ] as const) {
    const fault = searchFault(xmlSafe(field));
    if (fault) out.push(faultMessage(fault, name));
  }
  if (spec.applyLabel && !c.label) out.push('Type a name for the label.');
  if (c.label && RESERVED_LABELS.includes(c.label.toLowerCase())) {
    out.push(`\u201c${c.label}\u201d is one of Gmail\u2019s own names. Pick another label name.`);
  }
  if (!hasAction(spec, c) && !(spec.applyLabel && !c.label)) {
    out.push('Pick at least one thing for Gmail to do.');
  }
  return out;
}

/** Things worth knowing that don't stop the filter. */
export function warnings(spec: FilterSpec): string[] {
  const out: string[] = [];
  if (spec.delete) {
    out.push('Delete sends matching email to Trash, which Gmail empties after 30 days.');
  }
  if (searchQuery(spec).length > LONG_SEARCH) {
    out.push(
      'This search is very long. Gmail may refuse it: split the senders or words into two filters.',
    );
  }
  return out;
}

export function isReady(spec: FilterSpec): boolean {
  return problems(spec).length === 0;
}

/**
 * The Gmail search that matches the same email, as Gmail shows it for a
 * filter: from:(…) to:(…) subject:(…) words -{…} has:attachment larger:10M.
 */
export function searchQuery(spec: FilterSpec): string {
  const c = clean(spec);
  const parts: string[] = [];
  if (c.from) parts.push(`from:(${c.from})`);
  if (c.to) parts.push(`to:(${c.to})`);
  if (c.subject) parts.push(`subject:(${c.subject})`);
  if (c.hasWords) parts.push(c.hasWords);
  if (c.doesNotHave) parts.push(`-{${c.doesNotHave}}`);
  if (spec.hasAttachment) parts.push('has:attachment');
  const size = sizeValue(spec);
  if (size !== null) parts.push(`${spec.sizeOperator === 'smaller' ? 'smaller' : 'larger'}:${size}M`);
  return parts.join(' ');
}

/** A Gmail web address that runs the search, to check what it catches. */
export function gmailSearchUrl(spec: FilterSpec): string {
  return `https://mail.google.com/mail/u/0/#search/${encodeURIComponent(searchQuery(spec))}`;
}

/** [name, value] pairs for one filter, in the order Gmail writes them. */
export function properties(spec: FilterSpec): Array<[string, string]> {
  const c = clean(spec);
  const out: Array<[string, string]> = [];
  if (c.from) out.push(['from', c.from]);
  if (c.to) out.push(['to', c.to]);
  if (c.subject) out.push(['subject', c.subject]);
  if (c.hasWords) out.push(['hasTheWord', c.hasWords]);
  if (c.doesNotHave) out.push(['doesNotHaveTheWord', c.doesNotHave]);
  if (spec.hasAttachment) out.push(['hasAttachment', 'true']);
  if (c.label) out.push(['label', c.label]);
  if (spec.skipInbox) out.push(['shouldArchive', 'true']);
  if (spec.markRead) out.push(['shouldMarkAsRead', 'true']);
  if (spec.star) out.push(['shouldStar', 'true']);
  if (spec.delete) out.push(['shouldTrash', 'true']);
  if (spec.neverSpam) out.push(['shouldNeverSpam', 'true']);
  if (spec.markImportant) out.push(['shouldAlwaysMarkAsImportant', 'true']);
  // Gmail's own export always carries an operator and a unit, and the size
  // only when the filter has one: s_sl is "greater than", s_ss "less than",
  // s_smb megabytes.
  const size = sizeValue(spec);
  if (size !== null) out.push(['size', String(size)]);
  out.push(['sizeOperator', spec.sizeOperator === 'smaller' ? 's_ss' : 's_sl']);
  out.push(['sizeUnit', 's_smb']);
  return out;
}

/** Gmail's timestamps carry no milliseconds: 2026-12-17T01:22:54Z. */
function stamp(now: Date): string {
  return now.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

/**
 * The whole mailFilters.xml for the filters that are ready, in the order
 * given. Filters that aren't ready are left out.
 */
export function buildFiltersXml(specs: FilterSpec[], now: Date = new Date()): string {
  const ready = specs.filter(isReady);
  const when = stamp(now);
  const base = now.getTime();
  const lines: string[] = [
    "<?xml version='1.0' encoding='UTF-8'?><feed xmlns='http://www.w3.org/2005/Atom' xmlns:apps='http://schemas.google.com/apps/2006'>",
    '\t<title>Mail Filters</title>',
    `\t<id>tag:mail.google.com,2008:filters:${ready.map((_, i) => base + i).join(',')}</id>`,
    `\t<updated>${when}</updated>`,
  ];
  ready.forEach((spec, i) => {
    lines.push(
      '\t<entry>',
      "\t\t<category term='filter'></category>",
      '\t\t<title>Mail Filter</title>',
      `\t\t<id>tag:mail.google.com,2008:filter:${base + i}</id>`,
      `\t\t<updated>${when}</updated>`,
      '\t\t<content></content>',
    );
    for (const [name, value] of properties(spec)) {
      lines.push(`\t\t<apps:property name='${name}' value='${escapeXml(value)}'/>`);
    }
    lines.push('\t</entry>');
  });
  lines.push('</feed>', '');
  return lines.join('\n');
}
