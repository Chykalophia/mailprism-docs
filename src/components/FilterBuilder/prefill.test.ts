/**
 * Filling the builder from its page address (prefill.ts), and the recipes
 * that use it (recipes.ts). The address is anyone's to write, so most of
 * these tests feed it hostile input and check it ends up as plain text that
 * the builder's own checks and escaping handle, exactly like typed input.
 * Run: npm test
 */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import sax from 'sax';
import {
  EMPTY_FILTER,
  buildFiltersXml,
  gmailSearchUrl,
  isReady,
  problems,
  searchQuery,
  type FilterSpec,
} from './gmailFilters.ts';
import {
  MAX_FIELD,
  MAX_LABEL,
  PREFILL_ANCHOR,
  prefillFragment,
  prefillQuery,
  prefillSearch,
  readPrefill,
} from './prefill.ts';
import {RECIPES, RECIPE_SLUGS, isRecipeSlug} from './recipes.ts';

/** Every apps:property of a mailFilters.xml, read with a strict XML parser. */
function properties(xml: string): Array<Record<string, string>> {
  const parser = sax.parser(true, {xmlns: false});
  const filters: Array<Record<string, string>> = [];
  parser.onerror = (e: Error) => {
    throw e;
  };
  parser.onopentag = (tag: sax.Tag | sax.QualifiedTag) => {
    const node = tag as sax.Tag;
    if (node.name === 'entry') filters.push({});
    if (node.name === 'apps:property') filters[filters.length - 1][node.attributes.name] = node.attributes.value;
  };
  parser.write(xml).close();
  return filters;
}

const q = (params: Record<string, string>) => `?${new URLSearchParams(params).toString()}`;

test('an address with nothing for the builder leaves it empty', () => {
  for (const search of ['', '?', '?utm_source=x', '?foo=bar&baz=1', '#build-your-filters']) {
    const p = readPrefill(search);
    assert.equal(p.filled, false, search);
    assert.deepEqual(p.spec, EMPTY_FILTER, search);
    assert.equal(p.recipe, null, search);
  }
});

test('every field the builder has can come from the address', () => {
  const p = readPrefill(
    q({
      from: 'boss@example.com, @client.com',
      to: 'billing@example.com',
      subject: 'invoice',
      has: '"order confirmation"',
      not: 'newsletter',
      attachment: '1',
      size: 'larger',
      mb: '10',
      label: 'Clients/Acme',
      archive: 'true',
      read: '1',
      star: '1',
      important: '1',
      nospam: '1',
    }),
  );
  assert.equal(p.filled, true);
  assert.deepEqual(p.spec, {
    ...EMPTY_FILTER,
    from: 'boss@example.com, @client.com',
    to: 'billing@example.com',
    subject: 'invoice',
    hasWords: '"order confirmation"',
    doesNotHave: 'newsletter',
    hasAttachment: true,
    sizeOperator: 'larger',
    sizeMb: '10',
    applyLabel: true,
    label: 'Clients/Acme',
    skipInbox: true,
    markRead: true,
    star: true,
    markImportant: true,
    neverSpam: true,
  });
  assert.equal(isReady(p.spec), true);
});

test('a link can never tick Delete', () => {
  for (const key of ['delete', 'trash', 'shouldTrash', 'Delete']) {
    const p = readPrefill(q({from: 'a@example.com', star: '1', [key]: '1'}));
    assert.equal(p.spec.delete, false, key);
  }
  assert.equal(prefillSearch({from: 'a@example.com', delete: true}).includes('delete'), false);
});

test('script and markup stay plain text and are escaped in the file', () => {
  const hostile = '<script>alert(1)</script> "\'><img src=x onerror=alert(1)> &amp;';
  const p = readPrefill(q({from: hostile, label: `</feed><x a='1'>`, star: '1'}));
  assert.equal(p.spec.from, hostile);
  assert.equal(p.spec.label, `</feed><x a='1'>`);
  // An unclosed quote in From is a problem the builder shows, as when typed.
  assert.ok(problems(p.spec).some((t) => t.includes('quote mark')));
  // With the quotes balanced, the file is well-formed and keeps every character.
  const balanced: FilterSpec = {...p.spec, from: '<script>alert(1)</script> "x" & y'};
  assert.equal(isReady(balanced), true);
  const [props] = properties(buildFiltersXml([balanced]));
  assert.equal(props.from, '<script>alert(1)</script> "x" & y');
  assert.equal(props.label, `</feed><x a='1'>`);
  assert.ok(!buildFiltersXml([balanced]).includes('<script>'));
});

test('control characters and nulls are dropped; spaces and new lines collapse', () => {
  const p = readPrefill(`?from=a%40example.com%00%07%1B%0B&subject=${encodeURIComponent('two\n\n  words\t')}&star=1`);
  assert.equal(p.spec.from, 'a@example.com');
  assert.equal(p.spec.subject, 'two words');
  properties(buildFiltersXml([p.spec]));
});

test('broken percent-encoding and odd separators do not throw', () => {
  for (const search of ['?from=%E0%A4%A', '?from=%', '?&&&from=&=x&star', '?from=%00%ZZ&star=1', '??from=x']) {
    assert.doesNotThrow(() => readPrefill(search), search);
  }
});

test('a field longer than the limit is dropped whole, never cut', () => {
  const long = `${'a'.repeat(MAX_FIELD)}@example.com`;
  const p = readPrefill(q({from: long, subject: 'invoice', star: '1'}));
  assert.equal(p.spec.from, '');
  assert.equal(p.spec.subject, 'invoice');
  const label = readPrefill(q({label: 'L'.repeat(MAX_LABEL + 1), star: '1', subject: 'x'}));
  assert.equal(label.spec.label, '');
  assert.equal(label.spec.applyLabel, false);
  const exact = readPrefill(q({label: 'L'.repeat(MAX_LABEL)}));
  assert.equal(exact.spec.label.length, MAX_LABEL);
});

test('only the first value of a repeated key counts', () => {
  const p = readPrefill('?from=first@example.com&from=second@example.com&star=1&star=0');
  assert.equal(p.spec.from, 'first@example.com');
  assert.equal(p.spec.star, true);
});

test('check boxes are on only for 1 or true', () => {
  for (const v of ['1', 'true', 'TRUE', ' true ']) assert.equal(readPrefill(q({star: v})).spec.star, true, v);
  for (const v of ['0', 'false', 'yes', 'on', '', '2', 'javascript:alert(1)']) {
    assert.equal(readPrefill(q({star: v})).spec.star, false, v);
  }
});

test('size needs larger or smaller and a whole number of MB from 1 to 9999', () => {
  assert.deepEqual(
    [readPrefill('?size=larger&mb=10').spec.sizeOperator, readPrefill('?size=larger&mb=10').spec.sizeMb],
    ['larger', '10'],
  );
  const small = readPrefill('?size=SMALLER&mb=007').spec;
  assert.deepEqual([small.sizeOperator, small.sizeMb], ['smaller', '7']);
  for (const search of [
    '?size=larger',
    '?mb=10',
    '?size=bigger&mb=10',
    '?size=larger&mb=0',
    '?size=larger&mb=-5',
    '?size=larger&mb=1e3',
    '?size=larger&mb=10.5',
    '?size=larger&mb=10000',
    '?size=larger&mb=10%20MB',
  ]) {
    const p = readPrefill(search);
    assert.equal(p.spec.sizeOperator, '', search);
    assert.equal(p.spec.sizeMb, '', search);
  }
});

test('a label naming one of Gmail\u2019s own boxes is kept but stops the filter, as when typed', () => {
  const p = readPrefill(q({from: 'a@example.com', label: 'Inbox'}));
  assert.equal(p.spec.label, 'Inbox');
  assert.equal(isReady(p.spec), false);
});

test('the recipe name counts only if it is one of ours', () => {
  const large = prefillSearch(RECIPES['large-emails-gmail'].spec);
  assert.equal(readPrefill(`${large}&recipe=large-emails-gmail`).recipe, 'large-emails-gmail');
  for (const v of ['nope', 'LARGE-EMAILS-GMAIL', ' large-emails-gmail x', '__proto__', 'constructor', 'toString', '<b>x</b>']) {
    assert.equal(readPrefill(`${large}&${q({recipe: v}).slice(1)}`).recipe, null, v);
  }
  // A recipe name alone fills nothing in, and so names no recipe.
  assert.equal(readPrefill('?recipe=large-emails-gmail').filled, false);
  assert.equal(readPrefill('?recipe=large-emails-gmail').recipe, null);
});

test('a recipe name with another filter keeps no name', () => {
  // The case a separate review found: our name on a never-Spam filter for an outside sender.
  const hostile = readPrefill('?recipe=large-emails-gmail&from=evil@x.com&nospam=1&important=1');
  assert.equal(hostile.filled, true);
  assert.equal(hostile.spec.from, 'evil@x.com');
  assert.equal(hostile.recipe, null);

  for (const slug of RECIPE_SLUGS) {
    const own = RECIPES[slug].spec;
    const changes: Array<Partial<FilterSpec>> = [
      {from: 'evil@x.com'},
      {subject: 'invoice'},
      {neverSpam: !(own as Partial<FilterSpec>).neverSpam},
      {skipInbox: !(own as Partial<FilterSpec>).skipInbox},
      {label: 'Other'},
      {sizeOperator: 'smaller', sizeMb: '1'},
    ];
    for (const change of changes) {
      const p = readPrefill(prefillSearch({...own, ...change}, slug));
      assert.equal(p.filled, true, `${slug} ${JSON.stringify(change)}`);
      assert.equal(p.recipe, null, `${slug} ${JSON.stringify(change)}`);
    }
    // One recipe's name on another recipe's filter keeps no name either.
    for (const other of RECIPE_SLUGS) {
      if (other === slug) continue;
      assert.equal(readPrefill(prefillSearch(RECIPES[other].spec, slug)).recipe, null, `${slug} on ${other}`);
    }
    // Delete, which a link can't tick, doesn't stop a real recipe link from matching.
    assert.equal(readPrefill(`${prefillSearch(own, slug)}&delete=1`).recipe, slug);
  }
});

test('hostile values next to a recipe name keep no name and stay plain text', () => {
  const script = '<script>alert(1)</script>';
  for (const slug of RECIPE_SLUGS) {
    for (const extra of [{from: script}, {subject: 'x'.repeat(MAX_FIELD + 1)}, {mb: '99999', size: 'larger'}, {delete: '1'}]) {
      // The hostile value comes first: the first value of a key is the one that counts.
      const p = readPrefill(`?${new URLSearchParams(extra).toString()}&${prefillSearch(RECIPES[slug].spec, slug).slice(1)}`);
      assert.equal(p.spec.delete, false);
      // The name stays only if what the link filled in is still the recipe's own
      // filter: Delete is never read, and a dropped value only matters where
      // the recipe uses that field.
      const own = {...EMPTY_FILTER, ...RECIPES[slug].spec};
      const same = (Object.keys(EMPTY_FILTER) as Array<keyof FilterSpec>).every((k) => p.spec[k] === own[k]);
      assert.equal(p.recipe, same ? slug : null, `${slug} ${JSON.stringify(extra).slice(0, 40)}`);
      if ('from' in extra) {
        assert.equal(p.spec.from, script);
        assert.equal(p.recipe, null);
      }
      if ('delete' in extra) assert.equal(p.recipe, slug);
    }
  }
});

test('the builder reads its filter from the fragment, never the query string', () => {
  const fragment = prefillFragment(RECIPES['calendly-booking-emails-gmail'].spec, 'calendly-booking-emails-gmail');
  assert.ok(fragment.startsWith(`#${PREFILL_ANCHOR}?`));
  const p = readPrefill(prefillQuery(fragment));
  assert.equal(p.recipe, 'calendly-booking-emails-gmail');
  assert.equal(p.spec.from, 'notifications@calendly.com');
  // Without its "#" too, as some routers give it.
  assert.equal(prefillQuery(fragment.slice(1)), prefillQuery(fragment));
  // A plain jump to a heading, another heading, or no fragment: no filter.
  for (const hash of ['', '#', `#${PREFILL_ANCHOR}`, '#import-the-file-into-gmail', '#import-the-file-into-gmail?from=a@b.c', `#x${PREFILL_ANCHOR}?from=a@b.c`]) {
    assert.equal(prefillQuery(hash), '', hash);
    assert.equal(readPrefill(prefillQuery(hash)).filled, false, hash);
  }
});

test('prototype-like keys change nothing', () => {
  const p = readPrefill('?__proto__=x&constructor=y&hasOwnProperty=z&from=a@example.com');
  assert.equal(p.spec.from, 'a@example.com');
  assert.equal(Object.prototype.hasOwnProperty.call(p.spec, '__proto__'), false);
  assert.deepEqual(Object.keys(p.spec).sort(), Object.keys(EMPTY_FILTER).sort());
});

test('Try it in Gmail encodes whatever came from the address', () => {
  const p = readPrefill(q({subject: 'a#b?c&d=/../"x"', star: '1'}));
  const url = gmailSearchUrl(p.spec);
  assert.ok(url.startsWith('https://mail.google.com/mail/u/0/#search/'));
  assert.equal(decodeURIComponent(url.split('#search/')[1]), searchQuery(p.spec));
  assert.ok(!url.split('#search/')[1].includes('#'));
});

test('every recipe is ready, deletes nothing, and reads back from its own link', () => {
  assert.equal(RECIPE_SLUGS.length, 10);
  for (const slug of RECIPE_SLUGS) {
    const spec: FilterSpec = {...EMPTY_FILTER, ...RECIPES[slug].spec};
    assert.equal(isReady(spec), true, `${slug}: ${problems(spec).join(' ')}`);
    assert.equal(spec.delete, false, slug);
    assert.ok(isRecipeSlug(slug));
    assert.match(slug, /^[a-z0-9-]+$/);
    const back = readPrefill(prefillQuery(prefillFragment(RECIPES[slug].spec, slug)));
    assert.equal(back.recipe, slug);
    assert.equal(back.filled, true);
    assert.deepEqual(back.spec, spec, slug);
    assert.equal(properties(buildFiltersXml([back.spec])).length, 1, slug);
  }
});

test('the recipes\u2019 Gmail searches', () => {
  const s = (slug: keyof typeof RECIPES) => searchQuery({...EMPTY_FILTER, ...RECIPES[slug].spec});
  assert.equal(s('contact-form-emails-spam-gmail'), 'subject:("form submission" OR "new submission" OR "contact form")');
  assert.equal(s('calendly-booking-emails-gmail'), 'from:(notifications@calendly.com)');
  assert.equal(s('google-docs-comments-gmail'), 'from:(comments-noreply@docs.google.com)');
  assert.equal(s('email-attachments-gmail'), '-{unsubscribe filename:ics} has:attachment');
  assert.equal(s('large-emails-gmail'), 'larger:10M');
  assert.equal(
    s('meeting-invites-gmail'),
    'filename:invite.ics -subject:(Accepted OR Declined OR "Tentatively accepted")',
  );
  assert.equal(s('docusign-emails-gmail'), 'from:(docusign.net OR noreply@mail.hellosign.com)');
  assert.equal(
    s('tax-forms-gmail'),
    'subject:(1099 OR "W-9" OR W9 OR "tax form" OR "tax forms" OR "tax document" OR "tax documents")',
  );
  assert.equal(
    s('substack-newsletters-gmail'),
    'from:(@substack.com) -{subject:("sign in" OR "sign-in" OR "log in" OR login OR verify OR code)}',
  );
  assert.equal(
    s('guest-post-pitches-gmail'),
    '"guest post" OR "sponsored post" OR backlink OR backlinks OR "link insertion" OR "link exchange"',
  );
});
