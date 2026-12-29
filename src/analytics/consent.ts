/**
 * Google Analytics 4 and the iubenda consent banner for the help site, the same
 * property and the same consent handling as the marketing site (mailprism.ai).
 *
 * GA4 loads from iubenda's preference callback, only when
 * analyticsConsentGranted() allows it: at once outside the EEA, UK and
 * Switzerland, and only after the visitor accepts Measurement inside them, so
 * no request reaches Google before that. The Consent Mode v2 defaults still go
 * into the dataLayer first, and iubenda (googleConsentMode: true in its site
 * settings) sends gtag('consent', 'update') when the visitor chooses or a
 * stored choice loads.
 *
 * Page views after the first are client-side route changes; GA4's enhanced
 * measurement counts them from the browser history, as on the marketing site,
 * so nothing here sends page_view by hand.
 *
 * Used by docusaurus.config.ts at build time: everything here ends up as plain
 * <script> tags in each page's <head>, in this order.
 */

export const IUBENDA_SITE_ID = 4769468;
export const IUBENDA_POLICY_ID = 74169270;
export const GA4_ID = 'G-6GT30S8LW0';

/**
 * The only address whose visits are counted. A copy opened anywhere else, such
 * as a local build or a vercel.app address, shows the banner and follows every
 * choice, but loads no counter.
 *
 * To see counting work on a local build, let a test browser serve that build as
 * https://docs.mailprism.ai, and block the requests that count.
 */
export const LIVE_HOST = 'docs.mailprism.ai';

/**
 * Whether a build carries the banner and GA4 at all: not on previews or in
 * development. A missing value never disables production, so a local production
 * build passes too; LIVE_HOST is what keeps that one from counting.
 */
export function isTrackingEnvironment(
  vercelEnv: string | undefined,
  nodeEnv: string | undefined,
): boolean {
  return nodeEnv === 'production' && vercelEnv !== 'preview' && vercelEnv !== 'development';
}

/**
 * Regions where analytics needs opt-in consent (EEA, UK, Switzerland).
 * Everywhere else is opt-out, matching iubenda's settings for this site.
 */
export const OPT_IN_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS',
  'LI', 'NO', 'GB', 'CH',
];

/** What iubenda passes to its preference callbacks and returns from getPreferences(). */
export interface IubendaPreference {
  consent?: boolean;
  purposes?: Record<string, boolean>;
  /** US state laws: sale (s), sharing (sh), targeted advertising (adv); false is an opt-out. */
  uspr?: Record<string, boolean>;
  /** When the visitor made a choice; absent from iubenda's US default. */
  timestamp?: string;
}

/**
 * Whether GA4 may load, from iubenda's preference.
 *
 * - No preference: no consent is required here (outside the EEA/UK/CH).
 * - US opt-out of sale, sharing or targeted advertising, on the panel or by the
 *   browser's Global Privacy Control signal: no, whatever `consent` says (with
 *   only one of them switched off, iubenda still reports `consent: true`).
 * - GDPR with per-purpose consent: purpose 4 (Measurement) must be granted.
 * - US visitor who chose nothing: yes. iubenda reports `consent: false` for
 *   them too, but with no opt-out and no timestamp. US users are granted until
 *   they opt out: https://www.iubenda.com/en/help/27137-google-consent-mode-2/
 * - A single consent: the visitor's yes or no.
 *
 * Kept free of outside references and of TypeScript-only syntax in its body:
 * consentScript() inlines it with toString().
 */
export function analyticsConsentGranted(
  preference: IubendaPreference | null | undefined,
): boolean {
  if (!preference) return true;
  const us = preference.uspr;
  if (us && (us.s === false || us.sh === false || us.adv === false)) return false;
  const purposes = preference.purposes;
  if (purposes) return purposes['4'] === true;
  if (us && !preference.timestamp) return true;
  if (typeof preference.consent === 'boolean') return preference.consent;
  return true;
}

/**
 * The visitor's stored choice as iubenda holds it right now, from its public
 * JS API (_iub.cs.api.getPreferences()), or null when iubenda hasn't loaded,
 * offers no such call or fails. Used by the consent callbacks below and, at the
 * moment of an event, by analytics/events.ts.
 *
 * Kept free of outside references and of TypeScript-only syntax in its body:
 * consentScript() inlines it with toString().
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function currentPreferences(w: any): IubendaPreference | null {
  try {
    var iub = w && w._iub;
    var api = iub && iub.cs && iub.cs.api;
    if (!api || typeof api.getPreferences !== 'function') return null;
    var pref = api.getPreferences();
    return pref && typeof pref === 'object' ? pref : null;
  } catch (e) {
    return null;
  }
}

/** The inline script: consent defaults, the GA4 loader and iubenda's configuration. */
export function consentScript(): string {
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  region: ${JSON.stringify(OPT_IN_REGIONS)},
  wait_for_update: 500
});
gtag('consent', 'default', {
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted',
  analytics_storage: 'granted'
});
// Copies of the site on any other address load no counter.
var ON_LIVE_HOST = window.location.hostname === ${JSON.stringify(LIVE_HOST)};
var GA4_ID = ${JSON.stringify(GA4_ID)};
var analyticsConsentGranted = (${analyticsConsentGranted.toString()});
function loadAnalytics() {
  if (!ON_LIVE_HOST || window.__mpAnalyticsLoaded) return;
  window.__mpAnalyticsLoaded = true;
  gtag('js', new Date());
  gtag('config', GA4_ID);
  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  document.head.appendChild(ga);
}
var currentPreferences = (${currentPreferences.toString()});
// A refusal holds in every country until a newer yes. iubenda alone forgets it:
// on a first US visit it drops an EU choice, and outside the US it reports a US
// opt-out as a yes, with the opt-out's own timestamp. So the time of the last
// refusal is kept in this site's storage, or for this page if that is blocked or
// can't be written (what it still holds is then out of date).
var REFUSED_KEY = 'mp_analytics_refused_at';
var refusedAt = null;
var pageOnly = false;
function lastRefusal() {
  if (pageOnly) return refusedAt;
  try {
    var saved = localStorage.getItem(REFUSED_KEY);
    refusedAt = saved === null ? null : Number(saved) || 0;
  } catch (e) {}
  return refusedAt;
}
// Only a choice the visitor made has a timestamp: iubenda's US default and the
// Global Privacy Control signal have none, and are not remembered.
function rememberChoice(choice) {
  if (!choice || !choice.timestamp) return;
  var at = Date.parse(choice.timestamp) || 0;
  var last = lastRefusal();
  if (!analyticsConsentGranted(choice)) refusedAt = Math.max(last || 0, at);
  else if (last !== null && at > last) refusedAt = null;
  else return;
  pageOnly = true;
  try {
    if (refusedAt === null) localStorage.removeItem(REFUSED_KEY);
    else localStorage.setItem(REFUSED_KEY, String(refusedAt));
    pageOnly = false;
  } catch (e) {}
}
function iubendaCookie(suffix) {
  try {
    var value = ('; ' + document.cookie).split('; _iub_cs-${IUBENDA_POLICY_ID}' + suffix + '=')[1];
    var held = value ? JSON.parse(decodeURIComponent(value.split(';')[0])) : null;
    return held && typeof held === 'object' ? held : null;
  } catch (e) {
    return null;
  }
}
// iubenda's cookies are shared with mailprism.ai, so they hold a choice made
// there or in another tab. A choice made under US law has a 'consent' value, and
// its opt-outs are in the second cookie; an EU choice has only purposes.
function rememberSharedChoice() {
  var choice = iubendaCookie('');
  if (choice && 'consent' in choice) {
    choice = {timestamp: choice.timestamp, consent: choice.consent, uspr: iubendaCookie('-uspr')};
  }
  rememberChoice(choice);
}
// Now, before iubenda's own script can drop a refusal made there.
rememberSharedChoice();
// Whatever iubenda reports, a remembered refusal means no, and so does the
// browser's Global Privacy Control signal, which iubenda applies only in the
// US, unless the visitor accepted Measurement here.
function refusalHolds(purposes) {
  if (lastRefusal() !== null) return true;
  return !!window.navigator && navigator.globalPrivacyControl === true &&
    !(purposes && purposes['4'] === true);
}
function allowAnalytics(granted) {
  window.__mpAnalyticsConsent = granted;
  if (granted) loadAnalytics();
}
// Google's own off switch: after a later "no", the GA4 already loaded on this
// page records nothing more, not even cookieless page views. An event it had
// already queued may still go out. GA4 reads the switch at each event, so each
// one looks for a refusal made elsewhere first, even on a page that stays in
// view beside another window and so gets none of the events listed below.
Object.defineProperty(window, 'ga-disable-' + GA4_ID, {
  configurable: true,
  get: function () {
    if (window.__mpAnalyticsConsent) recheckRefusal();
    return window.__mpAnalyticsConsent !== true;
  }
});
// The visitor's current choice, kept for page events (analytics/events.ts):
// a later "no" turns them off even though GA4 stays loaded. Every callback
// iubenda documents for a choice, a change of it or a rejection lands here, so
// a withdrawal counts whichever of them iubenda calls: on the banner, in the
// preferences panel behind the "Cookie preferences" link, by rejecting all, or
// from a stored choice read when a page loads.
//   'notNeeded': onPreferenceExpressedOrNotNeeded. With no preference passed,
//                the stored one decides; with none stored either, no consent
//                is needed here, so analytics may run, as before.
//   'expressed': a choice was made. The preference passed and the stored one
//                must both allow it, where readable; with neither, stay off.
//   'rejected':  stay off unless iubenda's stored choice grants Measurement,
//                with no US opt-out in it. Its US default is not a grant here.
// __mpConsentExpressed tells analytics/events.ts that iubenda held a preference
// (passed or stored, its US default included), so one it can't read at event
// time means no, not "none needed".
function syncAnalyticsConsent(kind, preference) {
  var pref = preference && typeof preference === 'object' ? preference : null;
  var stored = currentPreferences(window);
  var granted;
  if (kind === 'notNeeded') {
    if (pref || stored) window.__mpConsentExpressed = true;
    granted = analyticsConsentGranted(pref || stored);
  } else {
    window.__mpConsentExpressed = true;
    if (kind === 'rejected') {
      pref = stored || pref;
      granted = !!(pref && (pref.purposes ? pref.purposes['4'] === true : pref.consent === true)) &&
        analyticsConsentGranted(pref);
    } else {
      granted = !!(pref || stored) &&
        (!pref || analyticsConsentGranted(pref)) &&
        (!stored || analyticsConsentGranted(stored));
    }
  }
  rememberChoice(pref);
  rememberChoice(stored);
  allowAnalytics(granted && !refusalHolds((stored || pref || {}).purposes));
}
// iubenda tells an open page nothing about a refusal made in another tab, here
// or on mailprism.ai, or a privacy signal switched on since. So look again when
// the visitor comes back to the page, by the Back button too, and when another
// tab saves a refusal. This only ever switches off: a yes given elsewhere counts
// from the next page load.
function recheckRefusal() {
  rememberSharedChoice();
  if (refusalHolds((currentPreferences(window) || {}).purposes)) allowAnalytics(false);
}
window.addEventListener('focus', recheckRefusal);
window.addEventListener('pageshow', recheckRefusal);
window.addEventListener('storage', recheckRefusal);
document.addEventListener('visibilitychange', recheckRefusal);
// The last object among a callback's arguments: onPreferenceChange may pass
// the previous choice before the new one.
function lastPreference(args) {
  for (var i = args.length - 1; i >= 0; i--) {
    if (args[i] && typeof args[i] === 'object') return args[i];
  }
  return null;
}
var _iub = _iub || [];
_iub.csConfiguration = {
  siteId: ${IUBENDA_SITE_ID},
  cookiePolicyId: ${IUBENDA_POLICY_ID},
  lang: 'en',
  callback: {
    onPreferenceExpressedOrNotNeeded: function (preference) { syncAnalyticsConsent('notNeeded', preference); },
    onPreferenceExpressed: function (preference) { syncAnalyticsConsent('expressed', preference); },
    onPreferenceFirstExpressed: function (preference) { syncAnalyticsConsent('expressed', preference); },
    onPreferenceChange: function () { syncAnalyticsConsent('expressed', lastPreference(arguments)); },
    onConsentRejected: function () { syncAnalyticsConsent('rejected'); },
    onConsentFirstRejected: function () { syncAnalyticsConsent('rejected'); }
  }
};
`;
}

type HeadTag = {
  tagName: string;
  attributes: Record<string, string | boolean>;
  innerHTML?: string;
};

/**
 * The <head> tags, in the order iubenda's install guide wants: configuration,
 * its sync script and the GPP stub (both blocking, so they run before the
 * banner), then the banner itself, async. An async script further down the
 * document can't run before the blocking ones above it.
 */
export function consentHeadTags(enabled: boolean): HeadTag[] {
  if (!enabled) return [];
  return [
    {tagName: 'script', attributes: {id: 'consent-defaults'}, innerHTML: consentScript()},
    {
      tagName: 'script',
      attributes: {id: 'iubenda-sync', src: `https://cs.iubenda.com/sync/${IUBENDA_SITE_ID}.js`},
    },
    {
      tagName: 'script',
      attributes: {id: 'iubenda-gpp-stub', src: 'https://cdn.iubenda.com/cs/gpp/stub.js'},
    },
    {
      tagName: 'script',
      attributes: {id: 'iubenda-cs', src: 'https://cdn.iubenda.com/cs/iubenda_cs.js', async: true},
    },
  ];
}
