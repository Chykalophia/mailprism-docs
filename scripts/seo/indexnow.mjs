// Runs after `docusaurus build` on Vercel (see the build:deploy script).
//
// 1. If the clone is still shallow (git-history.mjs couldn't fetch the
//    history), it removes <lastmod> from build/sitemap.xml, since those dates
//    would be wrong. Any environment.
// 2. On a production build only (VERCEL_ENV=production), it tells search
//    engines which pages changed, through IndexNow (https://www.indexnow.org),
//    the shared protocol Bing, Yandex, Seznam, Naver and others accept; one
//    call reaches them all. "Changed" means: compared with the sitemap the
//    live site serves now (the previous production deploy), a page that is
//    new, gone, or has a newer <lastmod>.
//
// It never fails the build: every error is logged and the build goes on.
// Every line it prints starts with [indexnow], so the Vercel build log shows
// what was sent and what IndexNow answered.
//
// For a local look without sending anything:
//   VERCEL_ENV=production INDEXNOW_DRY_RUN=1 node scripts/seo/indexnow.mjs

import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isShallow, runGit} from './git-history.mjs';

export const SITE_URL = 'https://docs.mailprism.ai';
export const HOST = new URL(SITE_URL).host;
// IndexNow keys are public by design: the same key is served as a text file at
// the site root (static/<key>.txt), which proves we own the host.
// Replaced 18 Dec 2026: from 17 Dec IndexNow refused every call with the old
// key (HTTP 403 UserForbiddedToAccessSite), though its file was served by
// then. Its first call went out during the build that added the file, before
// the file was live. A deploy whose key the live site doesn't serve yet now
// sends nothing; see main() and sendLive().
export const INDEXNOW_KEY = '3846f764d0cd72f5804f6daac813fd13';
export const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
export const ENDPOINT = 'https://api.indexnow.org/indexnow';
// The protocol allows up to 10,000 addresses per call.
export const MAX_URLS_PER_CALL = 10_000;
// The first deploy after the sitemap gained dates finds no dates in the live
// sitemap to compare with. It then sends only pages changed in this many days.
export const CATCH_UP_DAYS = 14;
// If the live sitemap can't be read, pages changed in this many hours go.
export const FALLBACK_HOURS = 48;

const PREFIX = '[indexnow]';
const FETCH_TIMEOUT_MS = 10_000;
const DAY_MS = 24 * 60 * 60 * 1000;

function unescapeXml(text) {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

/** Reads a sitemap's <url> entries into a Map of address -> lastmod (or null). */
export function parseSitemap(xml) {
  const entries = new Map();
  if (typeof xml !== 'string') return entries;
  for (const [, body] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>([\s\S]*?)<\/loc>/.exec(body);
    if (!loc) continue;
    const lastmod = /<lastmod>([\s\S]*?)<\/lastmod>/.exec(body);
    entries.set(unescapeXml(loc[1]), lastmod ? unescapeXml(lastmod[1]) : null);
  }
  return entries;
}

/** The sitemap without its <lastmod> elements. */
export function stripLastmod(xml) {
  return xml.replace(/<lastmod>[\s\S]*?<\/lastmod>/g, '');
}

// A date counts as recent if it lies in this window before now. The hour's
// grace allows for clocks a little apart; a date further ahead is not trusted.
function isRecent(ms, now, windowMs) {
  return ms <= now + 60 * 60 * 1000 && now - ms <= windowMs;
}

function time(value) {
  if (!value) return null;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? null : ms;
}

/** Only https addresses on our own host. */
export function isOwnUrl(address, host = HOST) {
  try {
    const url = new URL(address);
    return url.protocol === 'https:' && url.host === host;
  } catch {
    return false;
  }
}

/**
 * Which addresses to send. `previous` is the live sitemap's Map, or null when
 * it couldn't be read. `datesTrue` is false when the build's dates can't be
 * trusted (shallow clone), so only new and removed pages count.
 */
export function selectChanged({previous, next, now = Date.now(), datesTrue = true, host = HOST}) {
  const added = [];
  const modified = [];
  const removed = [];
  let basis;
  if (previous && previous.size > 0) {
    basis = 'compared with the live sitemap';
    for (const [url, lastmod] of next) {
      if (!previous.has(url)) {
        added.push(url);
        continue;
      }
      if (!datesTrue) continue;
      const nextTime = time(lastmod);
      if (nextTime === null) continue;
      const prevTime = time(previous.get(url));
      if (prevTime === null) {
        // The live sitemap has no date for it yet: send it only if it changed lately.
        if (isRecent(nextTime, now, CATCH_UP_DAYS * DAY_MS)) modified.push(url);
      } else if (nextTime > prevTime) {
        modified.push(url);
      }
    }
    for (const url of previous.keys()) {
      if (!next.has(url)) removed.push(url);
    }
  } else {
    basis = `live sitemap unreadable; pages changed in the last ${FALLBACK_HOURS} hours`;
    if (datesTrue) {
      for (const [url, lastmod] of next) {
        const nextTime = time(lastmod);
        if (nextTime !== null && isRecent(nextTime, now, FALLBACK_HOURS * 60 * 60 * 1000)) modified.push(url);
      }
    }
  }
  const own = (list) => [...new Set(list.filter((url) => isOwnUrl(url, host)))].sort();
  const result = {added: own(added), modified: own(modified), removed: own(removed), basis};
  result.urls = [...new Set([...result.added, ...result.modified, ...result.removed])].sort();
  return result;
}

async function fetchWithTimeout(fetchImpl, url, init = {}) {
  return fetchImpl(url, {...init, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)});
}

/**
 * What the live site (the previous production deploy) serves at this build's
 * key file: 'match' when it serves this key, 'new' when it plainly doesn't
 * (404 or another key), 'unknown' when that can't be told.
 */
export async function liveKeyState({fetchImpl = fetch, log = console.log} = {}) {
  try {
    const response = await fetchWithTimeout(fetchImpl, KEY_LOCATION, {headers: {'cache-control': 'no-cache'}});
    if (response.status === 404) return 'new';
    if (!response.ok) {
      log(`${PREFIX} Could not read the live key file (HTTP ${response.status}).`);
      return 'unknown';
    }
    return (await response.text()).trim() === INDEXNOW_KEY ? 'match' : 'new';
  } catch (error) {
    log(`${PREFIX} Could not read the live key file: ${error?.message ?? error}`);
    return 'unknown';
  }
}

/**
 * True when the live site plainly doesn't serve this build's key file, so the
 * key is new and its file not live yet. False when it serves it, or when that
 * can't be told.
 */
export async function liveKeyIsNew(options = {}) {
  return (await liveKeyState(options)) === 'new';
}

/** The live sitemap's entries, or null when it can't be read. */
export async function fetchPreviousSitemap({fetchImpl = fetch, log = console.log} = {}) {
  try {
    const response = await fetchWithTimeout(fetchImpl, `${SITE_URL}/sitemap.xml`, {
      headers: {'cache-control': 'no-cache'},
    });
    if (!response.ok) {
      log(`${PREFIX} Could not read the live sitemap (HTTP ${response.status}).`);
      return null;
    }
    const entries = parseSitemap(await response.text());
    if (entries.size === 0) {
      log(`${PREFIX} The live sitemap had no pages in it.`);
      return null;
    }
    return entries;
  } catch (error) {
    log(`${PREFIX} Could not read the live sitemap: ${error?.message ?? error}`);
    return null;
  }
}

// A busy or failing IndexNow (HTTP 429 or 5xx, or no answer) is tried again
// after these waits. The next deploy can't resend what failed: by then the
// live sitemap already has the new dates.
export const RETRY_DELAYS_MS = [5_000, 20_000];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** One IndexNow call, tried again on a passing failure. Resolves to true if accepted. */
async function sendBatch({urlList, fetchImpl, log, sleep}) {
  for (let attempt = 0; ; attempt++) {
    let retryable;
    try {
      const response = await fetchWithTimeout(fetchImpl, ENDPOINT, {
        method: 'POST',
        headers: {'content-type': 'application/json; charset=utf-8'},
        body: JSON.stringify({host: HOST, key: INDEXNOW_KEY, keyLocation: KEY_LOCATION, urlList}),
      });
      // 200: received. 202: received, key check still pending (normal the first time).
      if (response.status === 200 || response.status === 202) {
        log(`${PREFIX} IndexNow accepted ${urlList.length} page address(es) (HTTP ${response.status}).`);
        return true;
      }
      let detail = '';
      try {
        detail = (await response.text()).replace(/\s+/g, ' ').slice(0, 200);
      } catch {}
      log(`${PREFIX} WARNING: IndexNow refused ${urlList.length} page address(es) (HTTP ${response.status})${detail ? `: ${detail}` : ''}`);
      retryable = response.status === 429 || response.status >= 500;
    } catch (error) {
      log(`${PREFIX} WARNING: could not reach IndexNow: ${error?.message ?? error}`);
      retryable = true;
    }
    if (!retryable || attempt >= RETRY_DELAYS_MS.length) return false;
    log(`${PREFIX} Trying again in ${RETRY_DELAYS_MS[attempt] / 1000} seconds.`);
    await sleep(RETRY_DELAYS_MS[attempt]);
  }
}

/** Sends the addresses to IndexNow. Resolves to {sent, failed}; never throws. */
export async function submit({urls, fetchImpl = fetch, log = console.log, sleep = wait}) {
  let sent = 0;
  let failed = 0;
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_CALL) {
    const urlList = urls.slice(i, i + MAX_URLS_PER_CALL);
    if (await sendBatch({urlList, fetchImpl, log, sleep})) sent += urlList.length;
    else failed += urlList.length;
  }
  return {sent, failed};
}

/**
 * The whole post-build step. Resolves to a short outcome word for tests;
 * never throws.
 */
export async function main({
  env = process.env,
  buildDir = join(process.cwd(), 'build'),
  fetchImpl = fetch,
  run = runGit,
  log = console.log,
  sleep = wait,
  now = Date.now(),
  read = (path) => readFile(path, 'utf8'),
  write = (path, text) => writeFile(path, text, 'utf8'),
} = {}) {
  const sitemapPath = join(buildDir, 'sitemap.xml');
  let xml;
  try {
    xml = await read(sitemapPath);
  } catch {
    log(`${PREFIX} Skipped: no sitemap.xml in the build.`);
    return 'no-sitemap';
  }

  // Dates are trusted only from a full git history. A shallow clone gives
  // wrong ones; if git can't say, they can't be checked either.
  const shallow = await isShallow(run);
  const datesTrue = shallow === false;
  if (!datesTrue && /<lastmod>/.test(xml)) {
    xml = stripLastmod(xml);
    try {
      await write(sitemapPath, xml);
      log(`${PREFIX} ${shallow ? 'The git clone is shallow' : 'Git could not say if the clone is shallow'}, so page dates may be wrong: removed <lastmod> from the sitemap.`);
    } catch (error) {
      log(`${PREFIX} WARNING: could not remove <lastmod> from the sitemap: ${error?.message ?? error}`);
    }
  }

  if (env.VERCEL_ENV !== 'production') {
    log(`${PREFIX} Skipped: not a production deploy (VERCEL_ENV=${env.VERCEL_ENV || 'unset'}). Nothing sent.`);
    return 'not-production';
  }
  if (env.INDEXNOW_DISABLE === '1') {
    log(`${PREFIX} Skipped: INDEXNOW_DISABLE=1. Nothing sent.`);
    return 'disabled';
  }

  const next = parseSitemap(xml);
  if (next.size === 0) {
    // An empty sitemap would make every live page look removed.
    log(`${PREFIX} Skipped: the build's sitemap lists no pages. Nothing sent.`);
    return 'empty-sitemap';
  }
  const previous = await fetchPreviousSitemap({fetchImpl, log});
  if (await liveKeyIsNew({fetchImpl, log})) {
    // This build brings a new key, and its file goes live only after the
    // build. A call now would make IndexNow check a key file that isn't there
    // yet and refuse the key. Send nothing; once this deploy is live, run
    //   INDEXNOW_SEND_LIVE=1 node scripts/seo/indexnow.mjs
    // to send every live page under the new key.
    log(`${PREFIX} The live site doesn't serve this build's key file yet (a new key): nothing sent. After this deploy, send every page with INDEXNOW_SEND_LIVE=1 node scripts/seo/indexnow.mjs`);
    return 'new-key';
  }
  const changes = selectChanged({previous, next, now, datesTrue});
  log(
    `${PREFIX} ${changes.urls.length} changed page(s), ${changes.basis}: ` +
      `${changes.added.length} new, ${changes.modified.length} updated, ${changes.removed.length} removed.`,
  );
  if (changes.urls.length === 0) {
    log(`${PREFIX} Nothing to send.`);
    return 'nothing-changed';
  }
  for (const url of changes.urls.slice(0, 50)) log(`${PREFIX}   ${url}`);
  if (changes.urls.length > 50) log(`${PREFIX}   ... and ${changes.urls.length - 50} more`);

  if (env.INDEXNOW_DRY_RUN === '1') {
    log(`${PREFIX} Dry run (INDEXNOW_DRY_RUN=1): nothing sent.`);
    return 'dry-run';
  }
  const {sent, failed} = await submit({urls: changes.urls, fetchImpl, log, sleep});
  log(`${PREFIX} Done: ${sent} sent to IndexNow, ${failed} not sent.`);
  return failed === 0 ? 'sent' : 'failed';
}

/**
 * Sends every page of the live sitemap, once the live site serves this key.
 * For the first send after a new key. Resolves to an outcome word; never throws.
 */
export async function sendLive({env = process.env, fetchImpl = fetch, log = console.log, sleep = wait} = {}) {
  if (env.INDEXNOW_DISABLE === '1') {
    log(`${PREFIX} Skipped: INDEXNOW_DISABLE=1. Nothing sent.`);
    return 'disabled';
  }
  // Send only once the live site is confirmed to serve this key: a call
  // before that would make IndexNow refuse it.
  const keyState = await liveKeyState({fetchImpl, log});
  if (keyState !== 'match') {
    log(`${PREFIX} The live site isn't confirmed to serve the key file ${KEY_LOCATION}: nothing sent.`);
    return keyState === 'new' ? 'key-not-live' : 'key-unknown';
  }
  const live = await fetchPreviousSitemap({fetchImpl, log});
  if (!live) return 'no-sitemap';
  const urls = [...new Set([...live.keys()].filter((url) => isOwnUrl(url)))].sort();
  if (env.INDEXNOW_DRY_RUN === '1') {
    log(`${PREFIX} Dry run (INDEXNOW_DRY_RUN=1): would send all ${urls.length} live page(s); nothing sent.`);
    return 'dry-run';
  }
  log(`${PREFIX} Sending all ${urls.length} live page(s).`);
  const {sent, failed} = await submit({urls, fetchImpl, log, sleep});
  log(`${PREFIX} Done: ${sent} sent to IndexNow, ${failed} not sent.`);
  return failed === 0 ? 'sent' : 'failed';
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    if (process.env.INDEXNOW_SEND_LIVE === '1') await sendLive();
    else await main();
  } catch (error) {
    console.log(`${PREFIX} WARNING: skipped after an unexpected error: ${error?.message ?? error}`);
  }
  process.exitCode = 0;
}
