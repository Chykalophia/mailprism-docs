import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {
  CATCH_UP_DAYS,
  ENDPOINT,
  HOST,
  INDEXNOW_KEY,
  KEY_LOCATION,
  MAX_URLS_PER_CALL,
  RETRY_DELAYS_MS,
  SITE_URL,
  isOwnUrl,
  liveKeyIsNew,
  main,
  parseSitemap,
  sendLive,
  selectChanged,
  stripLastmod,
  submit,
} from './indexnow.mjs';

const root = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));
const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.parse('2026-12-17T12:00:00.000Z');

// Shaped like Docusaurus's own sitemap output.
function sitemap(entries) {
  const urls = entries
    .map(([loc, lastmod]) =>
      `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<changefreq>weekly</changefreq><priority>0.5</priority></url>`,
    )
    .join('');
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

const page = (path) => `${SITE_URL}${path}`;

/** A fake fetch: serves the live sitemap and records IndexNow calls. */
function fakeFetch({liveSitemap, liveStatus = 200, indexNowStatus = 200, throwOn, liveKey = INDEXNOW_KEY, liveKeyStatus = 200} = {}) {
  const calls = [];
  const impl = async (url, init = {}) => {
    calls.push({url, init});
    if (throwOn && url.startsWith(throwOn)) throw new Error('network down');
    if (url === `${SITE_URL}/sitemap.xml`) {
      return new Response(liveSitemap ?? '', {status: liveStatus});
    }
    if (url === KEY_LOCATION) return new Response(liveKey, {status: liveKeyStatus});
    if (url === ENDPOINT) return new Response('', {status: indexNowStatus});
    throw new Error(`unexpected fetch ${url}`);
  };
  return {impl, calls, posts: () => calls.filter((c) => c.url === ENDPOINT)};
}

const fullClone = async () => ({ok: true, stdout: 'false\n', stderr: ''});
const shallowClone = async () => ({ok: true, stdout: 'true\n', stderr: ''});

function harness({builtSitemap, run = fullClone, env = {VERCEL_ENV: 'production'}, ...fetchOptions}) {
  const fetch = fakeFetch(fetchOptions);
  const lines = [];
  const files = {'/b/sitemap.xml': builtSitemap};
  const go = () =>
    main({
      env,
      buildDir: '/b',
      fetchImpl: fetch.impl,
      run,
      log: (line) => lines.push(line),
      sleep: async () => {},
      now: NOW,
      read: async (path) => {
        if (!(path in files)) throw new Error('ENOENT');
        return files[path];
      },
      write: async (path, text) => {
        files[path] = text;
      },
    });
  return {go, fetch, lines, files};
}

test('the key file is served at the site root and holds the key', () => {
  assert.match(INDEXNOW_KEY, /^[a-zA-Z0-9-]{8,128}$/);
  assert.equal(readFileSync(root(`static/${INDEXNOW_KEY}.txt`), 'utf8').trim(), INDEXNOW_KEY);
  assert.equal(KEY_LOCATION, `https://docs.mailprism.ai/${INDEXNOW_KEY}.txt`);
});

test('the site address matches docusaurus.config.ts, and the sitemap carries dates', () => {
  const config = readFileSync(root('docusaurus.config.ts'), 'utf8');
  assert.match(config, new RegExp(`url: '${SITE_URL}'`));
  assert.match(config, /lastmod: 'datetime'/);
  assert.equal(HOST, 'docs.mailprism.ai');
});

test('Vercel builds run the deploy steps around the build', () => {
  const vercel = JSON.parse(readFileSync(root('vercel.json'), 'utf8'));
  const pkg = JSON.parse(readFileSync(root('package.json'), 'utf8'));
  assert.equal(vercel.buildCommand, 'npm run build:deploy');
  assert.equal(
    pkg.scripts['build:deploy'],
    'node scripts/seo/git-history.mjs && docusaurus build && node scripts/seo/indexnow.mjs',
  );
});

test('parseSitemap reads addresses and dates, unescaping XML', () => {
  const entries = parseSitemap(
    sitemap([
      [page('/a'), '2026-12-01T10:00:00.000Z'],
      [page('/b?x=1&amp;y=2'), null],
    ]),
  );
  assert.deepEqual([...entries], [
    [page('/a'), '2026-12-01T10:00:00.000Z'],
    [page('/b?x=1&y=2'), null],
  ]);
  assert.equal(parseSitemap('not xml').size, 0);
  assert.equal(parseSitemap(undefined).size, 0);
});

test('stripLastmod removes only the dates', () => {
  const xml = sitemap([[page('/a'), '2026-12-01T10:00:00.000Z']]);
  const stripped = stripLastmod(xml);
  assert.doesNotMatch(stripped, /lastmod/);
  assert.deepEqual([...parseSitemap(stripped)], [[page('/a'), null]]);
});

test('isOwnUrl accepts only https addresses on the docs host', () => {
  assert.equal(isOwnUrl(page('/a')), true);
  assert.equal(isOwnUrl('http://docs.mailprism.ai/a'), false);
  assert.equal(isOwnUrl('https://mailprism.ai/a'), false);
  assert.equal(isOwnUrl('https://docs.mailprism.ai.evil.example/a'), false);
  assert.equal(isOwnUrl('not a url'), false);
});

test('selectChanged: new, newer and removed pages go; unchanged ones stay', () => {
  const previous = parseSitemap(
    sitemap([
      [page('/same'), '2026-11-12T15:09:27.000Z'],
      [page('/edited'), '2026-11-12T15:09:27.000Z'],
      [page('/gone'), '2026-11-12T15:09:27.000Z'],
    ]),
  );
  const next = parseSitemap(
    sitemap([
      [page('/same'), '2026-11-12T15:09:27.000Z'],
      [page('/edited'), '2026-12-17T04:24:54.000Z'],
      [page('/new'), '2026-12-17T04:24:54.000Z'],
      ['https://elsewhere.example/x', '2026-12-17T04:24:54.000Z'],
    ]),
  );
  const changes = selectChanged({previous, next, now: NOW});
  assert.deepEqual(changes.added, [page('/new')]);
  assert.deepEqual(changes.modified, [page('/edited')]);
  assert.deepEqual(changes.removed, [page('/gone')]);
  assert.deepEqual(changes.urls, [page('/edited'), page('/gone'), page('/new')]);
});

test('selectChanged: the first deploy with dates sends only recent changes', () => {
  // Today's live sitemap has no <lastmod> at all.
  const previous = parseSitemap(sitemap([[page('/old'), null], [page('/recent'), null]]));
  const next = parseSitemap(
    sitemap([
      [page('/old'), new Date(NOW - (CATCH_UP_DAYS + 1) * DAY).toISOString()],
      [page('/recent'), new Date(NOW - 1 * DAY).toISOString()],
    ]),
  );
  assert.deepEqual(selectChanged({previous, next, now: NOW}).urls, [page('/recent')]);
});

test('selectChanged: with untrusted dates only new and removed pages count', () => {
  const previous = parseSitemap(sitemap([[page('/a'), null], [page('/gone'), null]]));
  const next = parseSitemap(sitemap([[page('/a'), new Date(NOW).toISOString()], [page('/b'), null]]));
  const changes = selectChanged({previous, next, now: NOW, datesTrue: false});
  assert.deepEqual(changes.urls, [page('/b'), page('/gone')]);
});

test('selectChanged: without the live sitemap, only pages changed lately go', () => {
  const next = parseSitemap(
    sitemap([
      [page('/today'), new Date(NOW - 2 * 60 * 60 * 1000).toISOString()],
      [page('/last-month'), new Date(NOW - 30 * DAY).toISOString()],
      [page('/no-date'), null],
    ]),
  );
  assert.deepEqual(selectChanged({previous: null, next, now: NOW}).urls, [page('/today')]);
  assert.deepEqual(selectChanged({previous: null, next, now: NOW, datesTrue: false}).urls, []);
});

test('a preview build sends nothing and reads nothing from the network', async () => {
  for (const VERCEL_ENV of ['preview', 'development', undefined]) {
    const h = harness({builtSitemap: sitemap([[page('/a'), new Date(NOW).toISOString()]]), env: {VERCEL_ENV}});
    assert.equal(await h.go(), 'not-production');
    assert.equal(h.fetch.calls.length, 0);
    assert.match(h.lines.at(-1), /Skipped: not a production deploy/);
  }
});

test('a production build posts the changed pages to IndexNow in the protocol shape', async () => {
  const h = harness({
    builtSitemap: sitemap([
      [page('/same'), '2026-11-12T15:09:27.000Z'],
      [page('/recipes/new'), '2026-12-17T04:24:54.000Z'],
    ]),
    liveSitemap: sitemap([[page('/same'), '2026-11-12T15:09:27.000Z']]),
  });
  assert.equal(await h.go(), 'sent');
  const [post] = h.fetch.posts();
  assert.equal(h.fetch.posts().length, 1);
  assert.equal(post.init.method, 'POST');
  assert.equal(post.init.headers['content-type'], 'application/json; charset=utf-8');
  assert.deepEqual(JSON.parse(post.init.body), {
    host: 'docs.mailprism.ai',
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: [page('/recipes/new')],
  });
  assert.ok(post.init.signal, 'the call has a timeout');
  assert.ok(h.lines.some((l) => /IndexNow accepted 1 page address\(es\) \(HTTP 200\)/.test(l)));
  assert.match(h.lines.at(-1), /Done: 1 sent to IndexNow, 0 not sent/);
});

test('nothing changed: no IndexNow call', async () => {
  const xml = sitemap([[page('/same'), '2026-11-12T15:09:27.000Z']]);
  const h = harness({builtSitemap: xml, liveSitemap: xml});
  assert.equal(await h.go(), 'nothing-changed');
  assert.equal(h.fetch.posts().length, 0);
});

test('a dry run lists the pages and sends nothing', async () => {
  const h = harness({
    builtSitemap: sitemap([[page('/new'), new Date(NOW).toISOString()]]),
    liveSitemap: sitemap([[page('/old'), null]]),
    env: {VERCEL_ENV: 'production', INDEXNOW_DRY_RUN: '1'},
  });
  assert.equal(await h.go(), 'dry-run');
  assert.equal(h.fetch.posts().length, 0);
  assert.ok(h.lines.includes(`[indexnow]   ${page('/new')}`));
});

test('INDEXNOW_DISABLE=1 turns it off', async () => {
  const h = harness({
    builtSitemap: sitemap([[page('/new'), null]]),
    env: {VERCEL_ENV: 'production', INDEXNOW_DISABLE: '1'},
  });
  assert.equal(await h.go(), 'disabled');
  assert.equal(h.fetch.calls.length, 0);
});

test('failures are logged and never thrown; only a busy or unreachable IndexNow is tried again', async () => {
  const built = sitemap([[page('/new'), new Date(NOW).toISOString()]]);
  const live = sitemap([[page('/old'), null]]);
  for (const indexNowStatus of [400, 403, 422]) {
    const h = harness({builtSitemap: built, liveSitemap: live, indexNowStatus});
    assert.equal(await h.go(), 'failed');
    assert.equal(h.fetch.posts().length, 1, `HTTP ${indexNowStatus} is not tried again`);
    assert.ok(h.lines.some((l) => l.includes(`WARNING: IndexNow refused 2 page address(es) (HTTP ${indexNowStatus})`)));
  }
  for (const indexNowStatus of [429, 500, 503]) {
    const h = harness({builtSitemap: built, liveSitemap: live, indexNowStatus});
    assert.equal(await h.go(), 'failed');
    assert.equal(h.fetch.posts().length, 1 + RETRY_DELAYS_MS.length, `HTTP ${indexNowStatus} is tried again`);
  }
  const down = harness({builtSitemap: built, liveSitemap: live, throwOn: ENDPOINT});
  assert.equal(await down.go(), 'failed');
  assert.equal(down.fetch.posts().length, 1 + RETRY_DELAYS_MS.length);
  assert.ok(down.lines.some((l) => /could not reach IndexNow: network down/.test(l)));
});

test('a busy IndexNow that then accepts counts as sent', async () => {
  const statuses = [429, 503, 202];
  const waits = [];
  const posts = [];
  const result = await submit({
    urls: [page('/a')],
    log: () => {},
    sleep: async (ms) => waits.push(ms),
    fetchImpl: async (url, init) => {
      posts.push(init);
      return new Response('', {status: statuses.shift()});
    },
  });
  assert.deepEqual(result, {sent: 1, failed: 0});
  assert.equal(posts.length, 3);
  assert.deepEqual(waits, RETRY_DELAYS_MS);
});

test('an unreadable live sitemap falls back to pages changed lately', async () => {
  const built = sitemap([
    [page('/today'), new Date(NOW - 60 * 60 * 1000).toISOString()],
    [page('/old'), '2026-11-12T15:09:27.000Z'],
  ]);
  for (const options of [{liveStatus: 500}, {throwOn: `${SITE_URL}/sitemap.xml`}, {liveSitemap: '<html>oops</html>'}]) {
    const h = harness({builtSitemap: built, ...options});
    assert.equal(await h.go(), 'sent');
    assert.deepEqual(JSON.parse(h.fetch.posts()[0].init.body).urlList, [page('/today')]);
  }
});

test('a shallow clone: dates leave the sitemap, and only new pages go', async () => {
  const h = harness({
    builtSitemap: sitemap([
      [page('/a'), new Date(NOW).toISOString()],
      [page('/b'), new Date(NOW).toISOString()],
    ]),
    liveSitemap: sitemap([[page('/a'), null]]),
    run: shallowClone,
  });
  assert.equal(await h.go(), 'sent');
  assert.doesNotMatch(h.files['/b/sitemap.xml'], /lastmod/);
  assert.deepEqual(JSON.parse(h.fetch.posts()[0].init.body).urlList, [page('/b')]);
});

test('a shallow preview build also loses its wrong dates, and sends nothing', async () => {
  const h = harness({
    builtSitemap: sitemap([[page('/a'), new Date(NOW).toISOString()]]),
    run: shallowClone,
    env: {VERCEL_ENV: 'preview'},
  });
  assert.equal(await h.go(), 'not-production');
  assert.doesNotMatch(h.files['/b/sitemap.xml'], /lastmod/);
  assert.equal(h.fetch.calls.length, 0);
});

test('no sitemap in the build: skipped, nothing sent', async () => {
  const h = harness({builtSitemap: undefined});
  delete h.files['/b/sitemap.xml'];
  assert.equal(await h.go(), 'no-sitemap');
  assert.equal(h.fetch.calls.length, 0);
});

test('more than 10,000 addresses go in several calls', async () => {
  const urls = Array.from({length: MAX_URLS_PER_CALL + 5}, (_, i) => page(`/p${i}`));
  const fetch = fakeFetch({indexNowStatus: 202});
  const result = await submit({urls, fetchImpl: fetch.impl, log: () => {}, sleep: async () => {}});
  assert.deepEqual(result, {sent: urls.length, failed: 0});
  assert.deepEqual(
    fetch.posts().map((p) => JSON.parse(p.init.body).urlList.length),
    [MAX_URLS_PER_CALL, 5],
  );
});

test('an empty build sitemap sends nothing, rather than every live page as removed', async () => {
  const h = harness({builtSitemap: sitemap([]), liveSitemap: sitemap([[page('/a'), null], [page('/b'), null]])});
  assert.equal(await h.go(), 'empty-sitemap');
  assert.equal(h.fetch.posts().length, 0);
});

test('when git cannot say whether the clone is shallow, dates leave the sitemap', async () => {
  const h = harness({
    builtSitemap: sitemap([[page('/a'), new Date(NOW).toISOString()]]),
    run: async () => ({ok: false, stdout: '', stderr: 'fatal: not a git repository'}),
    env: {VERCEL_ENV: 'preview'},
  });
  assert.equal(await h.go(), 'not-production');
  assert.doesNotMatch(h.files['/b/sitemap.xml'], /lastmod/);
  assert.ok(h.lines.some((l) => /Git could not say/.test(l)));
});

test('a date in the future does not count as a recent change', () => {
  const ahead = new Date(NOW + 3 * DAY).toISOString();
  const next = parseSitemap(sitemap([[page('/ahead'), ahead]]));
  assert.deepEqual(selectChanged({previous: null, next, now: NOW}).urls, []);
  const previous = parseSitemap(sitemap([[page('/ahead'), null]]));
  assert.deepEqual(selectChanged({previous, next, now: NOW}).urls, []);
  // A few minutes ahead (clocks apart) still counts.
  const soon = parseSitemap(sitemap([[page('/soon'), new Date(NOW + 5 * 60 * 1000).toISOString()]]));
  assert.deepEqual(selectChanged({previous: null, next: soon, now: NOW}).urls, [page('/soon')]);
});

test('a new key (the live site lacks its file) sends nothing during the build', async () => {
  const built = sitemap([[page('/new'), new Date(NOW).toISOString()]]);
  const live = sitemap([[page('/old'), null]]);
  for (const options of [{liveKeyStatus: 404}, {liveKey: 'some-older-key'}]) {
    const h = harness({builtSitemap: built, liveSitemap: live, ...options});
    assert.equal(await h.go(), 'new-key');
    assert.equal(h.fetch.posts().length, 0);
    assert.ok(h.lines.some((l) => /INDEXNOW_SEND_LIVE=1/.test(l)));
  }
});

test('sendLive sends every live page once the key is live, and nothing before', async () => {
  const live = sitemap([
    [page('/b'), null],
    [page('/a'), '2026-11-12T15:09:27.000Z'],
    ['https://elsewhere.example/x', null],
  ]);
  const ready = fakeFetch({liveSitemap: live, indexNowStatus: 202});
  assert.equal(await sendLive({env: {}, fetchImpl: ready.impl, log: () => {}, sleep: async () => {}}), 'sent');
  assert.deepEqual(JSON.parse(ready.posts()[0].init.body).urlList, [page('/a'), page('/b')]);
  const early = fakeFetch({liveSitemap: live, liveKeyStatus: 404});
  assert.equal(await sendLive({env: {}, fetchImpl: early.impl, log: () => {}, sleep: async () => {}}), 'key-not-live');
  assert.equal(early.posts().length, 0);
  for (const options of [{liveKeyStatus: 500}, {throwOn: KEY_LOCATION}]) {
    const unsure = fakeFetch({liveSitemap: live, ...options});
    assert.equal(await sendLive({env: {}, fetchImpl: unsure.impl, log: () => {}, sleep: async () => {}}), 'key-unknown');
    assert.equal(unsure.posts().length, 0);
  }
  for (const [env, outcome] of [[{INDEXNOW_DISABLE: '1'}, 'disabled'], [{INDEXNOW_DRY_RUN: '1'}, 'dry-run']]) {
    const f = fakeFetch({liveSitemap: live});
    assert.equal(await sendLive({env, fetchImpl: f.impl, log: () => {}, sleep: async () => {}}), outcome);
    assert.equal(f.posts().length, 0);
  }
});

test('a live key file that cannot be read changes nothing', async () => {
  const built = sitemap([
    [page('/same'), '2026-11-12T15:09:27.000Z'],
    [page('/new'), new Date(NOW).toISOString()],
  ]);
  const live = sitemap([[page('/same'), '2026-11-12T15:09:27.000Z']]);
  for (const options of [{liveKeyStatus: 500}, {throwOn: KEY_LOCATION}]) {
    const h = harness({builtSitemap: built, liveSitemap: live, ...options});
    assert.equal(await h.go(), 'sent');
    assert.deepEqual(JSON.parse(h.fetch.posts()[0].init.body).urlList, [page('/new')]);
  }
  assert.equal(await liveKeyIsNew({fetchImpl: async () => new Response(INDEXNOW_KEY), log: () => {}}), false);
});
