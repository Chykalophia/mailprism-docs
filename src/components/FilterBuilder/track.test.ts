import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {DOWNLOAD_EVENT, STARTER_PACK, downloadEventParams, trackFilterDownload} from './track.ts';

function fakeWindow(loaded: boolean, consent = loaded) {
  const calls: unknown[][] = [];
  return {
    calls,
    w: {
      __mpAnalyticsLoaded: loaded,
      __mpAnalyticsConsent: consent,
      gtag: (...args: unknown[]) => calls.push(args),
    },
  };
}

test('sends one event with only the filter count once GA4 has loaded', () => {
  const {calls, w} = fakeWindow(true);
  assert.equal(trackFilterDownload(3, w), true);
  assert.deepEqual(calls, [['event', DOWNLOAD_EVENT, {filter_count: 3}]]);
});

test('the event carries no other field', () => {
  assert.deepEqual(Object.keys(downloadEventParams(2)), ['filter_count']);
});

test('sends nothing before GA4 has loaded, as before consent', () => {
  const {calls, w} = fakeWindow(false);
  assert.equal(trackFilterDownload(2, w), false);
  assert.equal(calls.length, 0);
});

test('sends nothing after the visitor withdraws consent, though GA4 stays loaded', () => {
  const {calls, w} = fakeWindow(true, false);
  assert.equal(trackFilterDownload(2, w), false);
  assert.equal(calls.length, 0);
});

test('does nothing without gtag or a window, as on previews and at build time', () => {
  assert.equal(trackFilterDownload(1, {__mpAnalyticsLoaded: true, __mpAnalyticsConsent: true}), false);
  assert.equal(trackFilterDownload(1, undefined), false);
});

test('a failing gtag never breaks the download', () => {
  const w = {
    __mpAnalyticsLoaded: true,
    __mpAnalyticsConsent: true,
    gtag: () => { throw new Error('blocked'); },
  };
  assert.equal(trackFilterDownload(1, w), false);
});

test('the count is a whole number, never negative', () => {
  assert.deepEqual(downloadEventParams(2.7), {filter_count: 2});
  assert.deepEqual(downloadEventParams(-1), {filter_count: 0});
  assert.deepEqual(downloadEventParams(Number.NaN), {filter_count: 0});
});

test('names the recipe page the visitor came from, only if it is one of ours', () => {
  const {calls, w} = fakeWindow(true);
  assert.equal(trackFilterDownload(1, w, 'large-emails-gmail'), true);
  assert.deepEqual(calls, [['event', DOWNLOAD_EVENT, {filter_count: 1, recipe: 'large-emails-gmail'}]]);
  assert.deepEqual(downloadEventParams(1, 'someone@example.com'), {filter_count: 1});
  assert.deepEqual(downloadEventParams(1, '<script>'), {filter_count: 1});
  assert.deepEqual(downloadEventParams(1, null), {filter_count: 1});
});

test('a recipe name changes nothing about consent: no event after a withdrawal', () => {
  const {calls, w} = fakeWindow(true, false);
  assert.equal(trackFilterDownload(1, w, 'large-emails-gmail'), false);
  assert.equal(calls.length, 0);
});

const site = (path: string) => new URL(`../../../${path}`, import.meta.url);

test('the starter pack is where its link points, with as many filters as the count says', () => {
  const file = site(`static${STARTER_PACK.href}`);
  assert.ok(existsSync(file));
  assert.equal(STARTER_PACK.href.split('/').pop(), STARTER_PACK.fileName);
  assert.equal(readFileSync(file, 'utf8').match(/<entry>/g)?.length, STARTER_PACK.filterCount);
});

test('every link to the starter pack on its page is the counted one', () => {
  const page = readFileSync(site('docs/recipes/gmail-filter-templates.md'), 'utf8');
  assert.equal(page.match(/<StarterPackLink>/g)?.length, 2);
  assert.ok(!page.includes(STARTER_PACK.href));
});

test('the link stays a plain download, and a click only adds the count', () => {
  const link = readFileSync(site('src/components/FilterBuilder/StarterPackLink.tsx'), 'utf8');
  assert.match(link, /href=\{STARTER_PACK\.href\}/);
  assert.match(link, /download=\{STARTER_PACK\.fileName\}/);
  assert.match(link, /onClick=\{\(\) => trackFilterDownload\(STARTER_PACK\.filterCount\)\}/);
  assert.doesNotMatch(link, /preventDefault/);
});
