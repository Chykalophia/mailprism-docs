import {test, beforeEach} from 'node:test';
import assert from 'node:assert/strict';
import {
  WAITLIST_URL,
  attributionFor,
  forgetLanding,
  joinBody,
  joinWaitlist,
  leadEventParams,
  pageSlug,
  rememberLanding,
  resultOf,
  siteSignupUrl,
} from './join.ts';
import {sendAnalyticsEvent} from '../../analytics/events.ts';

beforeEach(() => forgetLanding());

test('posts to the app waitlist endpoint the marketing site uses', () => {
  assert.equal(WAITLIST_URL, 'https://app.mailprism.ai/api/beta/waitlist/site-join');
});

test('the page slug is the doc file name, as in the page links utm_source=docs-<slug>', () => {
  assert.equal(pageSlug('recipes/tax-forms-gmail'), 'tax-forms-gmail');
  assert.equal(pageSlug('recipes/gmail-filter-builder'), 'gmail-filter-builder');
  assert.equal(pageSlug('index'), 'index');
});

test('a visitor with no landing tags is counted under the page', () => {
  rememberLanding('');
  assert.deepEqual(attributionFor('tax-forms-gmail', '/recipes/tax-forms-gmail'), {
    utmSource: 'docs-tax-forms-gmail',
    utmMedium: 'guide',
    referralSource: 'docs:/recipes/tax-forms-gmail',
  });
});

test('tags the visitor landed with win, first touch, after moving to another page', () => {
  rememberLanding('?utm_source=reddit&utm_medium=social&utm_campaign=filters');
  rememberLanding('?utm_source=later');
  assert.deepEqual(attributionFor('large-emails-gmail', '/recipes/large-emails-gmail', ''), {
    utmSource: 'reddit',
    utmMedium: 'social',
    utmCampaign: 'filters',
    referralSource: 'docs:/recipes/large-emails-gmail',
  });
});

test('before the landing module ran, the current address counts as the landing one', () => {
  assert.deepEqual(attributionFor('x', '/x', '?utm_source=newsletter').utmSource, 'newsletter');
  assert.deepEqual(attributionFor('x', '/x', '').utmSource, 'docs-x');
});

test('values are cut to the app limit of 100 characters', () => {
  rememberLanding(`?utm_source=${'a'.repeat(300)}`);
  const a = attributionFor('x', `/${'p'.repeat(300)}`);
  assert.equal(a.utmSource?.length, 100);
  assert.equal(a.referralSource?.length, 100);
});

test('the body carries the address, the tags and a known mail answer only', () => {
  const attribution = {utmSource: 'docs-x', utmMedium: 'guide', referralSource: 'docs:/x'};
  assert.deepEqual(joinBody(' a@example.com ', attribution, 'microsoft'), {
    email: 'a@example.com',
    ...attribution,
    mailProvider: 'microsoft',
  });
  assert.equal('mailProvider' in joinBody('a@example.com', attribution, ''), false);
  assert.equal('mailProvider' in joinBody('a@example.com', attribution, 'yahoo'), false);
});

test('reads the app answers', () => {
  assert.equal(resultOf(200), 'joined');
  assert.equal(resultOf(400), 'invalid');
  assert.equal(resultOf(403), 'closed');
  assert.equal(resultOf(429), 'busy');
  assert.equal(resultOf(500), 'failed');
});

test('sends one JSON post without cookies, and a network error is failed, never a throw', async () => {
  const calls: Array<{url: string; init: RequestInit}> = [];
  const ok = await joinWaitlist('a@example.com', {utmSource: 'docs-x'}, {
    mailProvider: 'gmail',
    doFetch: async (url, init) => {
      calls.push({url, init});
      return new Response('{"success":true}', {status: 200});
    },
  });
  assert.equal(ok, 'joined');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, WAITLIST_URL);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.credentials, 'omit');
  assert.deepEqual(JSON.parse(String(calls[0].init.body)), {
    email: 'a@example.com',
    utmSource: 'docs-x',
    mailProvider: 'gmail',
  });

  const failed = await joinWaitlist('a@example.com', {}, {
    doFetch: async () => {
      throw new TypeError('Failed to fetch');
    },
  });
  assert.equal(failed, 'failed');
});

test('the fallback link keeps the page tags', () => {
  assert.equal(
    siteSignupUrl('tax-forms-gmail'),
    'https://mailprism.ai/?utm_source=docs-tax-forms-gmail&utm_medium=guide#signup',
  );
});

test('the lead event names the page, never the address', () => {
  const calls: unknown[][] = [];
  const w = {__mpAnalyticsLoaded: true, __mpAnalyticsConsent: true, gtag: (...a: unknown[]) => calls.push(a)};
  assert.equal(sendAnalyticsEvent('generate_lead', leadEventParams('tax-forms-gmail'), w), true);
  assert.deepEqual(calls, [['event', 'generate_lead', {form_name: 'waitlist', source: 'docs-tax-forms-gmail'}]]);
});

test('no lead event without consent', () => {
  const calls: unknown[][] = [];
  const w = {__mpAnalyticsLoaded: true, __mpAnalyticsConsent: false, gtag: (...a: unknown[]) => calls.push(a)};
  assert.equal(sendAnalyticsEvent('generate_lead', leadEventParams('x'), w), false);
  assert.equal(calls.length, 0);
});
