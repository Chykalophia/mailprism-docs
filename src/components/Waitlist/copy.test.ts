import {test} from 'node:test';
import assert from 'node:assert/strict';
import {INLINE_FORM, LAUNCH_OFFERS_PATH, boxCopy, toAudience} from './copy.ts';
import {siteSignupUrl} from './join.ts';

test('the inline form stays off until the app accepts the help site (MailPrism #3684 live)', () => {
  assert.equal(INLINE_FORM, false);
});

test('off: the box links to the marketing form, tagged with the page', () => {
  const copy = boxCopy('prospect', false);
  assert.equal(copy.action, 'Join the waitlist on mailprism.ai');
  assert.equal(
    siteSignupUrl('large-emails-gmail'),
    'https://mailprism.ai/?utm_source=docs-large-emails-gmail&utm_medium=guide#signup',
  );
});

test('the newsletter line is true for where the signup goes', () => {
  // The marketing form puts every signup on the newsletter list too.
  assert.match(boxCopy('prospect', false).privacy, /mailprism\.ai.*also adds your address to our newsletter/);
  assert.doesNotMatch(boxCopy('prospect', false).privacy, /won\u2019t add you/);
  // The app's waitlist, which the inline form posts to, adds no one to it.
  assert.match(boxCopy('prospect', true).privacy, /won\u2019t add you to our newsletter/);
  assert.equal(boxCopy('prospect', true).action, 'Join the waitlist');
});

test('pages for people who may already use MailPrism offer no invite in the title', () => {
  const user = boxCopy('user');
  assert.equal(user.title, 'Not using MailPrism yet?');
  assert.doesNotMatch(user.title, /invite/i);
  assert.match(user.lead, /private beta, by invite/);
  assert.match(user.lead, /one of two launch offers/);
  assert.equal(LAUNCH_OFFERS_PATH, '/account/billing#launch-offers-private-beta-and-founder-price');
});

test('the default is the prospect copy', () => {
  assert.equal(toAudience(undefined), 'prospect');
  assert.equal(toAudience('anything'), 'prospect');
  assert.equal(toAudience('user'), 'user');
  assert.equal(boxCopy('prospect').title, 'Get your invite to MailPrism');
});

test('no copy names a launch date or a price', () => {
  for (const audience of ['prospect', 'user'] as const) {
    for (const inline of [true, false]) {
      const text = Object.values(boxCopy(audience, inline)).join(' ');
      assert.doesNotMatch(text, /\$|\d+%|January|Jan\b|2027/);
    }
  }
});
