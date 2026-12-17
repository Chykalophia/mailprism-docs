/**
 * Builds Gmail filter files and reads them back with a strict XML parser
 * (sax), to prove the file is well-formed and every value survives exactly.
 * Run: npm test
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import sax from 'sax';
import {
  EMPTY_FILTER,
  LONG_SEARCH,
  addressList,
  quoteCount,
  buildFiltersXml,
  escapeXml,
  gmailSearchUrl,
  isReady,
  problems,
  properties,
  searchFault,
  searchQuery,
  warnings,
  type FilterSpec,
} from './gmailFilters.ts';

type ParsedFilter = {category: string | undefined; title: string; props: Record<string, string>; order: string[]};
type ParsedFeed = {root: string; ns: Record<string, string>; title: string; filters: ParsedFilter[]};

/** Parses a mailFilters.xml strictly; throws on any XML error. */
function parse(xml: string): ParsedFeed {
  const parser = sax.parser(true, {xmlns: false});
  const feed: ParsedFeed = {root: '', ns: {}, title: '', filters: []};
  const stack: string[] = [];
  let current: ParsedFilter | null = null;
  let text = '';
  parser.onerror = (e: Error) => {
    throw e;
  };
  parser.onopentag = (tag: sax.Tag | sax.QualifiedTag) => {
    // xmlns: false, so every attribute is a plain string.
    const node = tag as sax.Tag;
    stack.push(node.name);
    text = '';
    if (stack.length === 1) {
      feed.root = node.name;
      for (const [k, v] of Object.entries(node.attributes)) if (k.startsWith('xmlns')) feed.ns[k] = v;
    }
    if (node.name === 'entry') current = {category: undefined, title: '', props: {}, order: []};
    if (node.name === 'category' && current) current.category = node.attributes.term;
    if (node.name === 'apps:property' && current) {
      const {name, value} = node.attributes;
      assert.ok(!(name in current.props), `property ${name} appears twice`);
      current.props[name] = value;
      current.order.push(name);
    }
  };
  parser.ontext = (t: string) => {
    text += t;
  };
  parser.onclosetag = (name: string) => {
    if (name === 'title') {
      if (stack.length === 2) feed.title = text;
      else if (current) current.title = text;
    }
    if (name === 'entry' && current) {
      feed.filters.push(current);
      current = null;
    }
    stack.pop();
  };
  parser.write(xml).close();
  return feed;
}

const f = (over: Partial<FilterSpec>): FilterSpec => ({...EMPTY_FILTER, ...over});

test('an empty filter is not ready and is left out of the file', () => {
  assert.equal(isReady(EMPTY_FILTER), false);
  assert.deepEqual(problems(EMPTY_FILTER), [
    'Add at least one thing to match, like a sender or a word.',
    'Pick at least one thing for Gmail to do.',
  ]);
  const feed = parse(buildFiltersXml([EMPTY_FILTER]));
  assert.equal(feed.filters.length, 0);
});

test('the file is a Gmail filter feed with the Atom and apps namespaces', () => {
  const xml = buildFiltersXml([f({from: 'boss@example.com', star: true})], new Date('2026-12-17T01:02:03.456Z'));
  assert.ok(xml.startsWith("<?xml version='1.0' encoding='UTF-8'?><feed "));
  const feed = parse(xml);
  assert.equal(feed.root, 'feed');
  assert.deepEqual(feed.ns, {
    xmlns: 'http://www.w3.org/2005/Atom',
    'xmlns:apps': 'http://schemas.google.com/apps/2006',
  });
  assert.equal(feed.title, 'Mail Filters');
  assert.match(xml, /<updated>2026-12-17T01:02:03Z<\/updated>/);
  assert.equal(feed.filters.length, 1);
  assert.equal(feed.filters[0].category, 'filter');
  assert.equal(feed.filters[0].title, 'Mail Filter');
});

test('every condition and action maps to Gmail\u2019s property names', () => {
  const spec = f({
    from: 'news@example.com',
    to: 'me@example.com',
    subject: 'weekly digest',
    hasWords: 'unsubscribe',
    doesNotHave: 'invoice',
    hasAttachment: true,
    sizeOperator: 'larger',
    sizeMb: '10',
    applyLabel: true,
    label: 'Reading/Later',
    skipInbox: true,
    markRead: true,
    star: true,
    delete: true,
    neverSpam: true,
    markImportant: true,
  });
  const [only] = parse(buildFiltersXml([spec])).filters;
  assert.deepEqual(only.props, {
    from: 'news@example.com',
    to: 'me@example.com',
    subject: 'weekly digest',
    hasTheWord: 'unsubscribe',
    doesNotHaveTheWord: 'invoice',
    hasAttachment: 'true',
    label: 'Reading/Later',
    shouldArchive: 'true',
    shouldMarkAsRead: 'true',
    shouldStar: 'true',
    shouldTrash: 'true',
    shouldNeverSpam: 'true',
    shouldAlwaysMarkAsImportant: 'true',
    size: '10',
    sizeOperator: 's_sl',
    sizeUnit: 's_smb',
  });
});

test('no forwarding property is ever written', () => {
  const xml = buildFiltersXml([f({from: 'a@example.com', hasWords: 'forwardTo', star: true})]);
  const [only] = parse(xml).filters;
  assert.ok(!('forwardTo' in only.props));
});

test('smaller than writes s_ss; no size writes Gmail\u2019s default operator and unit only', () => {
  const small = parse(buildFiltersXml([f({hasWords: 'x', star: true, sizeOperator: 'smaller', sizeMb: '2'})])).filters[0];
  assert.equal(small.props.size, '2');
  assert.equal(small.props.sizeOperator, 's_ss');
  const none = parse(buildFiltersXml([f({hasWords: 'x', star: true})])).filters[0];
  assert.ok(!('size' in none.props));
  assert.equal(none.props.sizeOperator, 's_sl');
  assert.equal(none.props.sizeUnit, 's_smb');
});

test('awkward text round-trips exactly: quotes, ampersands, angle brackets, accents, emoji', () => {
  const nasty = {
    from: '"Bob & Co" <bob@big-client.io>',
    subject: `it's <urgent> & "now" \u2014 caf\u00e9 \u{1F680}`,
    hasWords: `"exact phrase" OR {a b} -c 'quoted'`,
    doesNotHave: 'x&amp;y',
    label: `Clients/A&B "Ltd" <2026> \u00e9t\u00e9 \u{1F4E7}`,
  };
  const spec = f({...nasty, applyLabel: true, skipInbox: true});
  const [only] = parse(buildFiltersXml([spec])).filters;
  assert.equal(only.props.from, nasty.from);
  assert.equal(only.props.subject, nasty.subject);
  assert.equal(only.props.hasTheWord, nasty.hasWords);
  assert.equal(only.props.doesNotHaveTheWord, nasty.doesNotHave);
  assert.equal(only.props.label, nasty.label);
});

test('escapeXml escapes all five XML specials', () => {
  assert.equal(escapeXml(`&<>"'`), '&amp;&lt;&gt;&quot;&apos;');
});

test('characters XML forbids, and broken emoji halves, are dropped so the file still parses', () => {
  const spec = f({subject: 'a\u0000b\u0007c\u000Bd\uD800e\uDC00f\uFFFF', star: true});
  const [only] = parse(buildFiltersXml([spec])).filters;
  assert.equal(only.props.subject, 'abcdef');
});

test('new lines and tabs in a field become single spaces', () => {
  const [only] = parse(buildFiltersXml([f({subject: '  hello\n\tworld  ', star: true})])).filters;
  assert.equal(only.props.subject, 'hello world');
});

test('several filters keep their order, and filters that aren\u2019t ready are skipped', () => {
  const specs = [
    f({from: 'one@example.com', star: true}),
    f({from: 'two@example.com'}), // no action: skipped
    f({subject: 'three', applyLabel: true, label: 'Three'}),
    f({to: 'four@example.com', markRead: true}),
  ];
  const feed = parse(buildFiltersXml(specs, new Date('2026-01-01T00:00:00Z')));
  assert.deepEqual(
    feed.filters.map((x) => x.props.from ?? x.props.subject ?? x.props.to),
    ['one@example.com', 'three', 'four@example.com'],
  );
  const xml = buildFiltersXml(specs, new Date('2026-01-01T00:00:00Z'));
  const ids = [...xml.matchAll(/<id>tag:mail\.google\.com,2008:filter:(\d+)<\/id>/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, 3, 'each filter has its own id');
});

test('many filters in one file all parse', () => {
  const specs = Array.from({length: 40}, (_, i) => f({from: `sender${i}@example.com`, applyLabel: true, label: `L${i}`}));
  const feed = parse(buildFiltersXml(specs));
  assert.equal(feed.filters.length, 40);
  assert.equal(feed.filters[39].props.label, 'L39');
});

test('senders separated by commas, semicolons or lines become an OR list', () => {
  assert.equal(addressList('a@x.com, b@y.com;c@z.com\n@client.io'), 'a@x.com OR b@y.com OR c@z.com OR @client.io');
  assert.equal(addressList(' a@x.com ,, '), 'a@x.com');
  assert.equal(addressList('a@x.com OR b@y.com'), 'a@x.com OR b@y.com');
  assert.equal(addressList('{a@x.com b@y.com}'), '{a@x.com b@y.com}');
  assert.equal(addressList('"Doe, Jane"'), '"Doe, Jane"');
  assert.equal(addressList('boss@x.com, "Doe, Jane"'), 'boss@x.com OR "Doe, Jane"');
  assert.equal(addressList('"Doe, Jane"; a@x.com'), '"Doe, Jane" OR a@x.com');
  // An escaped quote inside a quoted name doesn't end it.
  assert.equal(addressList('"Jane \\" Doe, CFO", a@x.com'), '"Jane \\" Doe, CFO" OR a@x.com');
});

test('an unclosed quote in From or To keeps the filter out of the file', () => {
  const spec = f({from: 'boss@x.com, "Doe, Jane, cfo@x.com', star: true});
  assert.equal(isReady(spec), false);
  assert.ok(problems(spec).some((p) => p.includes('From') && p.includes('closed')));
  assert.equal(parse(buildFiltersXml([spec])).filters.length, 0);
  assert.equal(isReady(f({to: '"Doe, Jane", a@x.com', star: true})), true);
  assert.equal(isReady(f({to: 'a@x.com "', star: true})), false);
  assert.equal(quoteCount('"a \\" b"'), 2);
});

const TEXT_FIELDS = [
  ['from', 'From'],
  ['to', 'To'],
  ['subject', 'Subject'],
  ['hasWords', 'Has the words'],
  ['doesNotHave', 'Doesn\u2019t have'],
] as const;

/** A filter with this text in one field, plus enough to be ready otherwise. */
const withText = (field: (typeof TEXT_FIELDS)[number][0], text: string): FilterSpec =>
  f({hasAttachment: true, star: true, [field]: text});

for (const [field, name] of TEXT_FIELDS) {
  test(`a broken quote or bracket in \u201c${name}\u201d keeps the filter out of the file`, () => {
    const cases: Array<[string, string]> = [
      ['"order confirmation', `A quote mark in \u201c${name}\u201d isn\u2019t closed. Add the closing " or take the open one out.`],
      ['(a OR b', `A ( in \u201c${name}\u201d isn\u2019t closed. Add the closing ) or take the ( out.`],
      ['{a b', `A { in \u201c${name}\u201d isn\u2019t closed. Add the closing } or take the { out.`],
      ['a OR b)', `A ) in \u201c${name}\u201d has no matching ( before it. Take the ) out, or put the words in quotes.`],
      ['a b}', `A } in \u201c${name}\u201d has no matching { before it. Take the } out, or put the words in quotes.`],
      ['{a (b} c)', `The } in \u201c${name}\u201d doesn\u2019t match the ( before it. Put the brackets in order, or put the words in quotes.`],
      ['(a}', `The } in \u201c${name}\u201d doesn\u2019t match the ( before it. Put the brackets in order, or put the words in quotes.`],
      ['(a "b c) d', `A quote mark in \u201c${name}\u201d isn\u2019t closed. Add the closing " or take the open one out.`],
    ];
    for (const [text, message] of cases) {
      const spec = withText(field, text);
      assert.equal(isReady(spec), false, text);
      assert.deepEqual(problems(spec), [message], text);
      assert.equal(parse(buildFiltersXml([spec])).filters.length, 0, text);
    }
  });

  test(`balanced quotes and brackets in \u201c${name}\u201d stay ready`, () => {
    for (const text of [
      '"order confirmation"',
      '(a OR b) c',
      '{a b} -c',
      '{(a b) c} ("d e" OR f)',
      '"(not a group"',
      '"thanks :)"',
      '"a \\" b"',
      'plain words',
    ]) {
      const spec = withText(field, text);
      assert.deepEqual(problems(spec), [], text);
      assert.equal(parse(buildFiltersXml([spec])).filters.length, 1, text);
    }
  });
}

test('one broken filter is left out while the others still go in the file', () => {
  const feed = parse(
    buildFiltersXml([
      f({subject: 'invoice', star: true}),
      f({hasWords: '"order confirmation', star: true}),
      f({doesNotHave: 'draft)', hasWords: 'paid', star: true}),
      f({to: 'me@example.com', markRead: true}),
    ]),
  );
  assert.deepEqual(
    feed.filters.map((x) => x.props.subject ?? x.props.to),
    ['invoice', 'me@example.com'],
  );
});

test('each broken field gets its own message', () => {
  assert.deepEqual(problems(f({subject: '"a', hasWords: '(b', star: true})), [
    'A quote mark in \u201cSubject\u201d isn\u2019t closed. Add the closing " or take the open one out.',
    'A ( in \u201cHas the words\u201d isn\u2019t closed. Add the closing ) or take the ( out.',
  ]);
});

test('searchFault checks balance, not presence', () => {
  assert.equal(searchFault(''), null);
  assert.equal(searchFault('{a b} (c d) "e f"'), null);
  assert.equal(searchFault('"a ) b"'), null);
  assert.deepEqual(searchFault('"a'), {kind: 'quote'});
  assert.deepEqual(searchFault('(a'), {kind: 'unclosed', bracket: '('});
  assert.deepEqual(searchFault('a)'), {kind: 'stray', bracket: ')'});
  assert.deepEqual(searchFault('(a}'), {kind: 'mismatch', bracket: '}', opener: '('});
  assert.deepEqual(searchFault('{a (b}'), {kind: 'mismatch', bracket: '}', opener: '('});
  assert.deepEqual(searchFault('(a) b)'), {kind: 'stray', bracket: ')'});
  // An escaped quote doesn't open or close a phrase.
  assert.equal(searchFault('"a \\" b"'), null);
  assert.equal(searchFault('a \\"'), null);
});

test('the search string matches the filter', () => {
  const spec = f({
    from: 'a@x.com, b@y.com',
    to: 'me@example.com',
    subject: 'invoice',
    hasWords: 'paid',
    doesNotHave: 'draft reminder',
    hasAttachment: true,
    sizeOperator: 'larger',
    sizeMb: '5',
    star: true,
  });
  assert.equal(
    searchQuery(spec),
    'from:(a@x.com OR b@y.com) to:(me@example.com) subject:(invoice) paid -{draft reminder} has:attachment larger:5M',
  );
  assert.equal(searchQuery(f({hasWords: 'x', sizeOperator: 'smaller', sizeMb: '1'})), 'x smaller:1M');
  assert.equal(
    gmailSearchUrl(f({from: 'a@x.com'})),
    'https://mail.google.com/mail/u/0/#search/from%3A(a%40x.com)',
  );
});

test('problems name what is missing', () => {
  assert.deepEqual(problems(f({from: 'a@x.com', applyLabel: true})), ['Type a name for the label.']);
  assert.deepEqual(problems(f({from: 'a@x.com', applyLabel: true, label: 'Inbox'})), [
    '\u201cInbox\u201d is one of Gmail\u2019s own names. Pick another label name.',
  ]);
  assert.deepEqual(problems(f({from: 'a@x.com', applyLabel: true, label: 'Promotions'})), [
    '\u201cPromotions\u201d is one of Gmail\u2019s own names. Pick another label name.',
  ]);
  assert.deepEqual(problems(f({from: 'a@x.com', star: true, sizeOperator: 'larger', sizeMb: '2.5'})), [
    'Type the size as a whole number of MB, like 10.',
  ]);
  assert.deepEqual(problems(f({doesNotHave: 'x', star: true})), [
    'Add something the email has, too. With only \u201cDoesn\u2019t have\u201d, the filter would catch almost all your email.',
  ]);
  assert.deepEqual(problems(f({hasAttachment: true, delete: true})), []);
  assert.deepEqual(problems(f({sizeOperator: 'larger', sizeMb: '20', skipInbox: true})), []);
  // A label box that is ticked but empty isn't counted as an action twice.
  assert.equal(problems(f({from: 'a@x.com', applyLabel: true, label: '   '})).length, 1);
  // An unticked label box writes no label.
  assert.ok(!properties(f({from: 'a@x.com', star: true, label: 'Ignored'})).some(([n]) => n === 'label'));
});

test('warnings: delete and very long searches', () => {
  assert.deepEqual(warnings(f({from: 'a@x.com', delete: true})), [
    'Delete sends matching email to Trash, which Gmail empties after 30 days.',
  ]);
  const many = Array.from({length: 80}, (_, i) => `someone${i}@example-company.com`).join(', ');
  assert.ok(searchQuery(f({from: many})).length > LONG_SEARCH);
  assert.equal(warnings(f({from: many, star: true})).length, 1);
  // A long search still goes in the file: Gmail decides.
  assert.equal(parse(buildFiltersXml([f({from: many, star: true})])).filters.length, 1);
});

test('the help site\u2019s starter pack parses with the same reader', async () => {
  const {readFile} = await import('node:fs/promises');
  const xml = await readFile(new URL('../../../static/downloads/gmail-filter-starter-pack.xml', import.meta.url), 'utf8');
  const feed = parse(xml);
  assert.equal(feed.filters.length, 10);
  assert.equal(feed.filters[1].props.label, 'Receipts & Invoices');
});

test('the reader is strict: broken XML fails', () => {
  assert.throws(() => parse('<feed><entry></feed>'));
  assert.throws(() => parse("<feed><entry><apps:property name='a' value='b & c'/></entry></feed>"));
});
