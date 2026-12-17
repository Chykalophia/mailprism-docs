import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {consentScript, currentPreferences} from './consent.ts';
import {DOWNLOAD_EVENT, trackFilterDownload} from '../components/FilterBuilder/track.ts';

/**
 * Runs the real inline consent script, as a page's <head> would, in a sandbox
 * with a fake document and a fake iubenda. GA4's gtag is the script's own
 * (it pushes to dataLayer), so a sent download event shows up there.
 */
type Pref = {consent?: boolean; purposes?: Record<string, boolean>} | undefined;

function loadPage(stored: Pref = undefined) {
  const appended: unknown[] = [];
  const page: Record<string, any> = {
    document: {
      createElement: () => ({}),
      head: {appendChild: (el: unknown) => appended.push(el)},
    },
  };
  page.window = page;
  vm.createContext(page);
  vm.runInContext(consentScript(), page);
  // What iubenda's own script adds once it loads: its public JS API.
  const iubenda = {stored};
  page._iub.cs = {api: {getPreferences: () => iubenda.stored}};
  const callbacks = page._iub.csConfiguration.callback;
  const downloadEvents = () =>
    page.dataLayer.filter((args: unknown[]) => args[0] === 'event' && args[1] === DOWNLOAD_EVENT);
  const download = () => trackFilterDownload(2, page as never);
  return {page, callbacks, iubenda, appended, downloadEvents, download};
}

const ACCEPT = {consent: true, purposes: {'1': true, '4': true, '5': true}};
const WITHDRAWN = {consent: false, purposes: {'1': true, '4': false, '5': false}};

test('no choice yet where consent is needed: GA4 stays off and nothing is sent', () => {
  const p = loadPage();
  assert.equal(p.download(), false);
  assert.equal(p.page.__mpAnalyticsLoaded, undefined);
  assert.equal(p.appended.length, 0);
  assert.equal(p.downloadEvents().length, 0);
});

test('first acceptance on the banner loads GA4 and the download is counted', () => {
  const p = loadPage();
  p.iubenda.stored = ACCEPT;
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  assert.equal(p.page.__mpAnalyticsLoaded, true);
  assert.equal(p.download(), true);
  assert.equal(p.downloadEvents().length, 1);
});

test('first rejection on the banner: GA4 stays off and nothing is sent', () => {
  const p = loadPage();
  p.iubenda.stored = WITHDRAWN;
  p.callbacks.onConsentFirstRejected();
  p.callbacks.onPreferenceExpressedOrNotNeeded(WITHDRAWN);
  assert.equal(p.page.__mpAnalyticsLoaded, undefined);
  assert.equal(p.download(), false);
  assert.equal(p.downloadEvents().length, 0);
});

/** Each way iubenda may report a later withdrawal, on its own. */
const WITHDRAWAL_ROUTES: Array<[string, (cb: any) => void]> = [
  ['onPreferenceExpressedOrNotNeeded, with the new choice', (cb) => cb.onPreferenceExpressedOrNotNeeded(WITHDRAWN)],
  ['onPreferenceExpressed, with the new choice', (cb) => cb.onPreferenceExpressed(WITHDRAWN)],
  ['onPreferenceExpressed, with no argument', (cb) => cb.onPreferenceExpressed()],
  ['onPreferenceFirstExpressed (a preferences update)', (cb) => cb.onPreferenceFirstExpressed(WITHDRAWN)],
  ['onPreferenceChange, with no argument', (cb) => cb.onPreferenceChange()],
  ['onPreferenceChange, with the previous and the new choice', (cb) => cb.onPreferenceChange(ACCEPT, WITHDRAWN)],
  ['onPreferenceExpressedOrNotNeeded, with no argument', (cb) => cb.onPreferenceExpressedOrNotNeeded()],
  ['onConsentFirstRejected (reject all, later)', (cb) => cb.onConsentFirstRejected()],
  ['onConsentRejected', (cb) => cb.onConsentRejected()],
  ['no callback at all: only the stored choice changed', () => {}],
];

for (const [route, withdraw] of WITHDRAWAL_ROUTES) {
  test(`after a withdrawal reported by ${route}, the download is not counted`, () => {
    const p = loadPage();
    p.iubenda.stored = ACCEPT;
    p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
    assert.equal(p.download(), true);

    p.iubenda.stored = WITHDRAWN;
    withdraw(p.callbacks);
    assert.equal(p.download(), false);
    assert.equal(p.downloadEvents().length, 1, 'only the download made before the withdrawal');
  });
}

test('a withdrawal reported with no readable choice stays off (fails closed)', () => {
  const p = loadPage();
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  p.page._iub.cs.api = {}; // no getPreferences
  p.callbacks.onConsentRejected();
  assert.equal(p.page.__mpAnalyticsConsent, false);
  assert.equal(p.download(), false);
});

test('onPreferenceChange with the previous and the new choice uses the new one', () => {
  const p = loadPage();
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  p.page._iub.cs.api = {}; // stored choice unreadable: only the arguments count
  p.callbacks.onPreferenceChange(ACCEPT, WITHDRAWN);
  assert.equal(p.page.__mpAnalyticsConsent, false);
  p.callbacks.onPreferenceChange(WITHDRAWN, ACCEPT);
  assert.equal(p.page.__mpAnalyticsConsent, true);
});

test('a passed yes does not override a stored no', () => {
  const p = loadPage();
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  p.iubenda.stored = WITHDRAWN;
  p.callbacks.onPreferenceExpressed(ACCEPT);
  assert.equal(p.page.__mpAnalyticsConsent, false);
  assert.equal(p.download(), false);
});

test('after a choice, a stored choice that cannot be read at download time counts as no', () => {
  const p = loadPage();
  p.iubenda.stored = ACCEPT;
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  assert.equal(p.download(), true);
  p.page._iub.cs.api = {getPreferences: () => { throw new Error('storage blocked'); }};
  assert.equal(p.download(), false);
  assert.equal(p.downloadEvents().length, 1);
});

test('reload with a stored choice and no preference passed: one that later cannot be read counts as no', () => {
  const p = loadPage(ACCEPT);
  p.callbacks.onPreferenceExpressedOrNotNeeded(undefined);
  assert.equal(p.page.__mpConsentExpressed, true);
  assert.equal(p.download(), true);
  p.page._iub.cs.api = {getPreferences: () => { throw new Error('storage blocked'); }};
  assert.equal(p.download(), false);
  assert.equal(p.downloadEvents().length, 1);
});

test('a rejection of other purposes keeps Measurement when the visitor granted it', () => {
  const p = loadPage();
  const measurementOnly = {consent: false, purposes: {'1': true, '4': true, '5': false}};
  p.iubenda.stored = measurementOnly;
  p.callbacks.onConsentRejected();
  p.callbacks.onPreferenceExpressedOrNotNeeded(measurementOnly);
  assert.equal(p.download(), true);
});

test('reload with a stored withdrawal: GA4 never loads and nothing is sent', () => {
  const p = loadPage(WITHDRAWN);
  p.callbacks.onConsentRejected();
  p.callbacks.onPreferenceExpressed(WITHDRAWN);
  p.callbacks.onPreferenceExpressedOrNotNeeded(WITHDRAWN);
  assert.equal(p.page.__mpAnalyticsLoaded, undefined);
  assert.equal(p.appended.length, 0);
  assert.equal(p.download(), false);
});

test('reload with a stored acceptance counts the download', () => {
  const p = loadPage(ACCEPT);
  p.callbacks.onPreferenceExpressed(ACCEPT);
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  assert.equal(p.download(), true);
});

test('where no consent is needed, GA4 loads and the download is counted, as before', () => {
  const p = loadPage();
  p.callbacks.onPreferenceExpressedOrNotNeeded(undefined);
  assert.equal(p.page.__mpAnalyticsLoaded, true);
  assert.equal(p.download(), true);
});

test('a withdrawal and a later yes again turn the count back on', () => {
  const p = loadPage();
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  p.iubenda.stored = WITHDRAWN;
  p.callbacks.onPreferenceChange(WITHDRAWN);
  assert.equal(p.download(), false);
  p.iubenda.stored = ACCEPT;
  p.callbacks.onPreferenceChange(ACCEPT);
  assert.equal(p.download(), true);
});

test('currentPreferences reads iubenda safely', () => {
  assert.equal(currentPreferences(undefined), null);
  assert.equal(currentPreferences({}), null);
  assert.equal(currentPreferences({_iub: []}), null);
  assert.equal(currentPreferences({_iub: {cs: {api: {getPreferences: () => { throw new Error('x'); }}}}}), null);
  assert.equal(currentPreferences({_iub: {cs: {api: {getPreferences: () => 'yes'}}}}), null);
  assert.deepEqual(currentPreferences({_iub: {cs: {api: {getPreferences: () => ACCEPT}}}}), ACCEPT);
});
