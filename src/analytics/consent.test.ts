import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {consentScript, currentPreferences, GA4_ID, IUBENDA_POLICY_ID, LIVE_HOST} from './consent.ts';
import {DOWNLOAD_EVENT, trackFilterDownload} from '../components/FilterBuilder/track.ts';

/**
 * Runs the real inline consent script, as a page's <head> would, in a sandbox
 * with a fake document and a fake iubenda. GA4's gtag is the script's own
 * (it pushes to dataLayer), so a sent download event shows up there.
 */
type Pref =
  | {
      consent?: boolean;
      purposes?: Record<string, boolean>;
      uspr?: Record<string, boolean>;
      timestamp?: string;
      ccpa?: string;
    }
  | undefined;

/** What outlives a page: this site's storage, iubenda's cookies and the browser's privacy signal. */
type Browser = {
  storage?: Map<string, string>;
  choiceCookie?: NonNullable<Pref>;
  usprCookie?: Record<string, boolean>;
  gpc?: boolean;
  /** The address the page is open on; the live one unless a test says otherwise. */
  host?: string;
};

function loadPage(stored: Pref = undefined, browser: Browser = {}) {
  const appended: unknown[] = [];
  const storage = browser.storage ?? new Map<string, string>();
  const cookie = (name: string, value: unknown) =>
    value ? [`${name}=${encodeURIComponent(JSON.stringify(value))}`] : [];
  const listeners: Record<string, () => void> = {};
  const addEventListener = (type: string, listener: () => void) => { listeners[type] = listener; };
  const page: Record<string, any> = {
    addEventListener,
    location: {hostname: browser.host ?? 'docs.mailprism.ai'},
    navigator: {globalPrivacyControl: browser.gpc},
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, String(value)),
      removeItem: (key: string) => storage.delete(key),
    },
    document: {
      addEventListener,
      // Read afresh each time, as a browser does: another tab may change them.
      get cookie() {
        return [
          'theme=dark',
          ...cookie(`_iub_cs-${IUBENDA_POLICY_ID}-uspr`, browser.usprCookie),
          ...cookie(`_iub_cs-${IUBENDA_POLICY_ID}`, browser.choiceCookie),
        ].join('; ');
      },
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
  return {page, callbacks, iubenda, listeners, appended, downloadEvents, download};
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

/**
 * What iubenda (1.112.0, 22 December 2026) really holds for a US visitor, read
 * in a browser. `consent` alone can't tell them apart: it is false for someone
 * who chose nothing and true for someone who switched off only the sale.
 */
const CHOSEN = '2026-12-22T00:10:44.544Z';
const LATER = '2026-12-22T00:39:14.068Z';
const US_DEFAULT = {consent: false, ccpa: '1YN-', uspr: {s: true, sh: true, adv: true}};
const US_REJECT_ALL = {timestamp: CHOSEN, consent: false, ccpa: '1YY-', uspr: {s: false, sh: false, adv: false}};
const US_ACCEPT_ALL = {timestamp: LATER, consent: true, ccpa: '1YY-', uspr: {s: true, sh: true, adv: true}};
const US_OPT_OUTS: Array<[string, NonNullable<Pref>]> = [
  ['reject all', US_REJECT_ALL],
  ['the Global Privacy Control signal, with no choice made', {consent: false, ccpa: '1YN-', uspr: {s: false, sh: false, adv: false}}],
  ['only the sale switched off', {timestamp: CHOSEN, consent: true, ccpa: '1YN-', uspr: {s: false, sh: true, adv: true}}],
  ['only the sharing switched off', {timestamp: CHOSEN, consent: true, ccpa: '1YN-', uspr: {s: true, sh: false, adv: true}}],
  ['only targeted advertising switched off', {timestamp: CHOSEN, consent: true, ccpa: '1YN-', uspr: {s: true, sh: true, adv: false}}],
];

test('US visitor who made no choice: GA4 loads and the download is counted', () => {
  const p = loadPage(US_DEFAULT);
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assert.equal(p.page.__mpAnalyticsLoaded, true);
  assert.equal(p.page['ga-disable-' + GA4_ID], false);
  assert.equal(p.appended.length, 1);
  assert.equal(p.download(), true);
});

for (const [how, optedOut] of US_OPT_OUTS) {
  test(`US opt-out by ${how}: GA4 never loads on the next page and nothing is sent`, () => {
    const p = loadPage(optedOut);
    p.callbacks.onPreferenceExpressedOrNotNeeded();
    assert.equal(p.page.__mpAnalyticsLoaded, undefined);
    assert.equal(p.appended.length, 0);
    assert.equal(p.download(), false);
  });

  test(`US opt-out by ${how}, after the page was counted: GA4 is switched off at once`, () => {
    const p = loadPage(US_DEFAULT);
    p.callbacks.onPreferenceExpressedOrNotNeeded();
    assert.equal(p.download(), true);
    p.iubenda.stored = optedOut;
    // Each callback on its own must switch it off, and none may switch it back on.
    for (const report of [
      () => p.callbacks.onPreferenceExpressed(optedOut),
      () => p.callbacks.onConsentRejected(),
      () => p.callbacks.onPreferenceExpressedOrNotNeeded(),
    ]) {
      p.page.__mpAnalyticsConsent = true;
      report();
      assert.equal(p.page.__mpAnalyticsConsent, false);
      assert.equal(p.page['ga-disable-' + GA4_ID], true);
      assert.equal(p.download(), false);
    }
    assert.equal(p.downloadEvents().length, 1);
  });
}

test('a reported rejection stays a no when iubenda still holds only its default, or nothing', () => {
  for (const stored of [US_DEFAULT, {}]) {
    const p = loadPage(stored);
    p.callbacks.onConsentRejected();
    assert.equal(p.page.__mpAnalyticsConsent, false);
    assert.equal(p.page.__mpAnalyticsLoaded, undefined);
  }
});

test('US visitor who opts back in is counted again', () => {
  const p = loadPage(US_REJECT_ALL);
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assert.equal(p.download(), false);
  p.iubenda.stored = US_ACCEPT_ALL;
  p.callbacks.onPreferenceExpressed(US_ACCEPT_ALL);
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assert.equal(p.page['ga-disable-' + GA4_ID], false);
  assert.equal(p.download(), true);
});

test('a recorded refusal stays a no even with every US switch on', () => {
  const p = loadPage({...US_DEFAULT, timestamp: CHOSEN});
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assert.equal(p.page.__mpAnalyticsLoaded, undefined);
  assert.equal(p.download(), false);
});

test('a stored Measurement refusal beats the US default, and a US opt-out beats a stored Measurement yes', () => {
  for (const stored of [{...US_DEFAULT, ...WITHDRAWN}, {...US_REJECT_ALL, ...ACCEPT}]) {
    const p = loadPage(stored);
    p.callbacks.onPreferenceExpressedOrNotNeeded();
    assert.equal(p.page.__mpAnalyticsLoaded, undefined);
    assert.equal(p.download(), false);
  }
});

test('EU withdrawal after the page was counted: GA4 is switched off, and a later yes turns it on', () => {
  const p = loadPage();
  p.iubenda.stored = ACCEPT;
  p.callbacks.onPreferenceExpressedOrNotNeeded(ACCEPT);
  assert.equal(p.page['ga-disable-' + GA4_ID], false);
  p.iubenda.stored = WITHDRAWN;
  p.callbacks.onPreferenceExpressed(WITHDRAWN);
  assert.equal(p.page['ga-disable-' + GA4_ID], true);
  p.iubenda.stored = ACCEPT;
  p.callbacks.onPreferenceExpressed(ACCEPT);
  assert.equal(p.page['ga-disable-' + GA4_ID], false);
});

/**
 * One browser, several countries. iubenda reports a choice differently under
 * each country's law, and drops an EU choice on a first US visit; these are the
 * values it really returned for each step (1.112.0, 22 December 2026).
 */
const EU_YES = {'1': true, '2': true, '4': true};
const EU_REFUSED = {timestamp: CHOSEN, purposes: {'1': true, '2': false, '4': false}};
const EU_ACCEPTED_LATER = {timestamp: LATER, purposes: EU_YES};
const US_SALE_OFF = {timestamp: CHOSEN, consent: true, ccpa: '1YN-', uspr: {s: false, sh: true, adv: true}};

/** Opens a page where iubenda holds `stored`, and reports it as iubenda does on load. */
function visit(stored: Pref, browser: Browser) {
  const p = loadPage(stored, browser);
  p.callbacks.onPreferenceExpressedOrNotNeeded(stored?.purposes ? stored : undefined);
  if (stored?.purposes) p.callbacks.onPreferenceExpressed(stored);
  return p;
}

function assertCounted(p: ReturnType<typeof loadPage>, counted: boolean) {
  assert.equal(p.page.__mpAnalyticsLoaded, counted ? true : undefined);
  assert.equal(p.page['ga-disable-' + GA4_ID], !counted);
  assert.equal(p.download(), counted);
}

const REFUSED_THEN_ABROAD: Array<[string, NonNullable<Pref>, string, Pref]> = [
  ['the EU', EU_REFUSED, 'the US', US_DEFAULT],
  ['the EU', EU_REFUSED, 'Canada', {}],
  ['the US (only the sale)', US_SALE_OFF, 'Canada', {timestamp: CHOSEN, consent: true}],
  ['the US (only the sale)', US_SALE_OFF, 'the EU', {timestamp: CHOSEN, purposes: EU_YES}],
  ['the US (reject all)', US_REJECT_ALL, 'Canada', {timestamp: CHOSEN, consent: false}],
];

for (const [from, refusal, to, reported] of REFUSED_THEN_ABROAD) {
  test(`refused in ${from}, then a visit from ${to}: still not counted, on every page`, () => {
    const browser = {storage: new Map<string, string>()};
    assertCounted(visit(refusal, browser), false);
    assertCounted(visit(reported, browser), false);
    assertCounted(visit(reported, browser), false);
  });

  test(`refused on mailprism.ai in ${from}, then a first help page from ${to}: not counted`, () => {
    // iubenda's cookies are shared by both sites; `consent` marks a choice under US law.
    const {uspr, ccpa: _, ...choiceCookie} = refusal;
    const browser = {storage: new Map<string, string>(), choiceCookie, usprCookie: uspr};
    assertCounted(visit(reported, browser), false);
    // iubenda has dropped the cookie by the next page.
    assertCounted(visit(reported, {storage: browser.storage}), false);
  });
}

test('a yes given after a refusal counts again, wherever it is given', () => {
  for (const yes of [EU_ACCEPTED_LATER, US_ACCEPT_ALL]) {
    const browser = {storage: new Map<string, string>()};
    assertCounted(visit(EU_REFUSED, browser), false);
    const p = visit(US_DEFAULT, browser);
    assertCounted(p, false);
    p.iubenda.stored = yes;
    p.callbacks.onPreferenceExpressed(yes);
    assertCounted(p, true);
    assertCounted(visit(yes, browser), true);
    assert.equal(browser.storage.size, 0);
  }
});

test('an EU yes given after a US opt-out counts, though the opt-out cookie is still there', () => {
  const browser = {
    storage: new Map<string, string>(),
    choiceCookie: EU_ACCEPTED_LATER,
    usprCookie: US_SALE_OFF.uspr,
  };
  assertCounted(visit(EU_ACCEPTED_LATER, browser), true);
});

test('no choice, or a yes, leaves nothing behind and is counted', () => {
  for (const [stored, choiceCookie] of [[US_DEFAULT, undefined], [{}, undefined], [EU_ACCEPTED_LATER, EU_ACCEPTED_LATER]] as const) {
    const storage = new Map<string, string>();
    assertCounted(visit(stored, {storage, choiceCookie, usprCookie: US_DEFAULT.uspr}), true);
    assert.equal(storage.size, 0);
  }
});

test('Global Privacy Control means no in any country, unless the visitor accepted Measurement', () => {
  const usWithSignal = {consent: false, uspr: {s: false, sh: false, adv: false}};
  assertCounted(visit({}, {gpc: true}), false);
  assertCounted(visit(undefined, {gpc: true}), false);
  assertCounted(visit(usWithSignal, {gpc: true}), false);
  assertCounted(visit(EU_ACCEPTED_LATER, {gpc: true}), true);
});

test('Global Privacy Control is not remembered once it is switched off', () => {
  const storage = new Map<string, string>();
  assertCounted(visit({}, {storage, gpc: true}), false);
  assertCounted(visit({}, {storage}), true);
});

/** What the browser fires in an open page when the visitor comes back to it, or another tab saves a refusal. */
const LOOK_AGAIN = ['focus', 'pageshow', 'visibilitychange', 'storage'];

/** iubenda's cookies as a choice made in another tab leaves them. */
function chooseInAnotherTab(browser: Browser, {uspr, ccpa: _, ...choiceCookie}: NonNullable<Pref>) {
  browser.choiceCookie = choiceCookie;
  browser.usprCookie = uspr;
}

function assertSwitchedOff(p: ReturnType<typeof loadPage>) {
  assert.equal(p.page.__mpAnalyticsLoaded, true); // it was counted before
  assert.equal(p.page.__mpAnalyticsConsent, false); // read first: reading Google's switch looks again
  assert.equal(p.page['ga-disable-' + GA4_ID], true);
  assert.equal(p.download(), false);
}

const REFUSED_IN_ANOTHER_TAB: Array<[string, Pref, NonNullable<Pref>]> = [
  ['US, reject all', US_DEFAULT, US_REJECT_ALL],
  ['US, only the sale', US_DEFAULT, US_SALE_OFF],
  ['EU, a yes withdrawn', {timestamp: CHOSEN, purposes: EU_YES}, {...EU_REFUSED, timestamp: LATER}],
];

for (const event of LOOK_AGAIN) {
  for (const [name, before, refusal] of REFUSED_IN_ANOTHER_TAB) {
    test(`refused in another tab (${name}): the open page is switched off on ${event}, and stays off`, () => {
      const browser: Browser = {storage: new Map<string, string>()};
      const p = visit(before, browser);
      assertCounted(p, true);
      chooseInAnotherTab(browser, refusal);
      p.listeners[event]();
      assertSwitchedOff(p); // though iubenda still holds the old choice in this tab
      p.callbacks.onPreferenceExpressedOrNotNeeded();
      assertSwitchedOff(p);
      assertCounted(visit(before, {storage: browser.storage}), false);
    });
  }

  test(`Global Privacy Control switched on while a page is open: switched off on ${event}, unless Measurement was accepted`, () => {
    for (const [stored, counted] of [[US_DEFAULT, false], [{}, false], [EU_ACCEPTED_LATER, true]] as const) {
      const p = visit(stored, {});
      assertCounted(p, true);
      p.page.navigator.globalPrivacyControl = true;
      p.listeners[event]();
      if (counted) assertCounted(p, true);
      else assertSwitchedOff(p);
    }
  });

  test(`no refusal in another tab: on ${event} an open page stays as it was`, () => {
    for (const elsewhere of [undefined, US_ACCEPT_ALL, EU_ACCEPTED_LATER]) {
      for (const [stored, counted] of [[US_DEFAULT, true], [{}, true], [EU_REFUSED, false]] as const) {
        const browser: Browser = {};
        const p = visit(stored, browser);
        if (elsewhere) chooseInAnotherTab(browser, elsewhere);
        p.listeners[event]();
        assertCounted(p, counted);
      }
    }
  });
}

for (const [name, before, refusal] of REFUSED_IN_ANOTHER_TAB) {
  test(`refused in another window (${name}) beside a page that stays in view: off when GA4 next reads its switch`, () => {
    const browser: Browser = {};
    const p = visit(before, browser);
    assertCounted(p, true);
    chooseInAnotherTab(browser, refusal);
    // No event reaches the page: Google's code reading the switch is all that happens.
    assert.equal(p.page['ga-disable-' + GA4_ID], true);
    assertSwitchedOff(p);
  });
}

test("Google's switch is off until a choice allows Analytics, and reading it never turns Analytics on", () => {
  const browser: Browser = {};
  const p = loadPage(US_DEFAULT, browser);
  assert.equal(p.page['ga-disable-' + GA4_ID], true);
  chooseInAnotherTab(browser, US_ACCEPT_ALL);
  assert.equal(p.page['ga-disable-' + GA4_ID], true);
  assert.equal(p.page.__mpAnalyticsLoaded, undefined);
});

test('coming back before iubenda has loaded: a refusal keeps GA4 off, and nothing else is decided', () => {
  const browser: Browser = {};
  const p = loadPage(US_DEFAULT, browser);
  p.listeners.pageshow();
  assert.equal(p.page.__mpAnalyticsConsent, undefined);
  chooseInAnotherTab(browser, US_REJECT_ALL);
  p.listeners.focus();
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assertCounted(p, false);
});

test('storage that can be read but not written: a refusal still holds on its page, until a newer yes', () => {
  // An older refusal it still holds must not hide a newer one, or outlive a yes on this page.
  for (const held of [[], [['mp_analytics_refused_at', '1']]] as Array<Array<[string, string]>>) {
    const storage = new Map(held);
    storage.set = storage.delete = () => { throw new Error('quota exceeded'); };
    const browser: Browser = {storage, choiceCookie: EU_REFUSED};
    const p = visit(US_DEFAULT, browser);
    assertCounted(p, false);
    p.callbacks.onPreferenceExpressedOrNotNeeded();
    assertCounted(p, false);
    p.iubenda.stored = browser.choiceCookie = EU_ACCEPTED_LATER; // iubenda saves it before it reports it
    p.callbacks.onPreferenceExpressed(EU_ACCEPTED_LATER);
    assertCounted(p, true);
    p.callbacks.onPreferenceExpressedOrNotNeeded();
    assertCounted(p, true);
  }
});

test('blocked storage and unreadable cookies break nothing, and a refusal still holds on its page', () => {
  const blocked = () => { throw new Error('storage blocked'); };
  const p = loadPage(US_DEFAULT);
  p.page.localStorage = {getItem: blocked, setItem: blocked, removeItem: blocked};
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assert.equal(p.download(), true);
  p.callbacks.onPreferenceExpressed(EU_REFUSED);
  p.callbacks.onPreferenceExpressedOrNotNeeded();
  assert.equal(p.page.__mpAnalyticsConsent, false);

  for (const value of ['%7Bbroken', '5', '']) {
    const addEventListener = () => {};
    const page: Record<string, any> = {
      addEventListener,
      location: {hostname: LIVE_HOST},
      document: {addEventListener, cookie: `_iub_cs-${IUBENDA_POLICY_ID}=${value}`},
    };
    page.window = page;
    vm.createContext(page);
    vm.runInContext(consentScript(), page); // no storage or navigator either
    assert.equal(typeof page._iub.csConfiguration.callback, 'object');
  }
});

test('currentPreferences reads iubenda safely', () => {
  assert.equal(currentPreferences(undefined), null);
  assert.equal(currentPreferences({}), null);
  assert.equal(currentPreferences({_iub: []}), null);
  assert.equal(currentPreferences({_iub: {cs: {api: {getPreferences: () => { throw new Error('x'); }}}}}), null);
  assert.equal(currentPreferences({_iub: {cs: {api: {getPreferences: () => 'yes'}}}}), null);
  assert.deepEqual(currentPreferences({_iub: {cs: {api: {getPreferences: () => ACCEPT}}}}), ACCEPT);
});

test('only the live address counts: a copy of the help site loads no GA4 and sends no event', () => {
  assert.equal(LIVE_HOST, 'docs.mailprism.ai');
  const copies = [
    'localhost',
    '127.0.0.1',
    'mailprism-docs.vercel.app',
    'mailprism-docs-git-some-branch.vercel.app',
    'mailprism.ai',
    'docs.mailprism.ai.example.com',
  ];
  for (const host of copies) {
    // A US or Canadian visitor who chose nothing, and a yes on the banner.
    for (const choice of [undefined, ACCEPT]) {
      const p = loadPage(choice, {host});
      p.callbacks.onPreferenceExpressedOrNotNeeded(choice);
      assert.equal(p.page.__mpAnalyticsLoaded, undefined, host);
      assert.equal(p.appended.length, 0, host);
      assert.equal(p.download(), false, host);
      // The choice itself is followed as on the live site.
      assert.equal(p.page.__mpAnalyticsConsent, true, host);
    }
  }
  const live = loadPage();
  live.callbacks.onPreferenceExpressedOrNotNeeded(undefined);
  assert.equal(live.appended.length, 1);
  assert.equal(live.download(), true);
});
