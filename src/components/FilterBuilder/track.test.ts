import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DOWNLOAD_EVENT, downloadEventParams, trackFilterDownload} from './track.ts';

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
