import {test} from 'node:test';
import assert from 'node:assert/strict';
import {START_FREE, pageSlug, signupUrl, startFreeCopy, toAudience} from './copy.ts';

test('the link goes to the app\u2019s sign-up page, tagged with the page', () => {
  assert.equal(START_FREE, 'Start free');
  assert.equal(
    signupUrl(pageSlug('recipes/large-emails-gmail')),
    'https://app.mailprism.ai/signup?utm_source=docs-large-emails-gmail&utm_medium=guide',
  );
  // The app keeps a tag only when it has this form.
  assert.match(new URL(signupUrl(pageSlug('about'))).searchParams.get('utm_source') ?? '', /^[a-z0-9][a-z0-9._-]{0,63}$/);
});

test('a page whose steps need MailPrism asks whether the reader uses it yet', () => {
  assert.equal(toAudience(undefined), 'prospect');
  assert.equal(toAudience('anything'), 'prospect');
  assert.equal(startFreeCopy(toAudience('user')).title, 'Not using MailPrism yet?');
});

test('both boxes say that anyone can sign up with no card, and name no date, price or offer', () => {
  for (const audience of ['prospect', 'user'] as const) {
    const text = Object.values(startFreeCopy(audience)).join(' ');
    assert.match(text, /Anyone can sign up, and your account starts on the Free plan, with no card\./);
    assert.doesNotMatch(text, /\$|\d|%|January|February|invit|waitlist|beta|founder|offer|discount|trial/i);
  }
});
