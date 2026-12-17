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

/** Trackers stay off on previews and in development; a missing value never disables production. */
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

/** What iubenda passes to `onPreferenceExpressedOrNotNeeded`. */
export interface IubendaPreference {
  consent?: boolean;
  purposes?: Record<string, boolean>;
}

/**
 * Whether GA4 may load, from iubenda's preference.
 *
 * - No preference: no consent is required here (outside the EEA/UK/CH).
 * - GDPR with per-purpose consent: purpose 4 (Measurement) must be granted.
 * - GDPR with a single consent: the visitor's yes or no.
 *
 * Kept free of outside references and of TypeScript-only syntax in its body:
 * consentScript() inlines it with toString().
 */
export function analyticsConsentGranted(
  preference: IubendaPreference | null | undefined,
): boolean {
  if (!preference) return true;
  const purposes = preference.purposes;
  if (purposes) return purposes['4'] === true;
  if (typeof preference.consent === 'boolean') return preference.consent;
  return true;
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
var GA4_ID = ${JSON.stringify(GA4_ID)};
var analyticsConsentGranted = (${analyticsConsentGranted.toString()});
function loadAnalytics() {
  if (window.__mpAnalyticsLoaded) return;
  window.__mpAnalyticsLoaded = true;
  gtag('js', new Date());
  gtag('config', GA4_ID);
  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
  document.head.appendChild(ga);
}
var _iub = _iub || [];
_iub.csConfiguration = {
  siteId: ${IUBENDA_SITE_ID},
  cookiePolicyId: ${IUBENDA_POLICY_ID},
  lang: 'en',
  callback: {
    onPreferenceExpressedOrNotNeeded: function (preference) {
      // The visitor's current choice, kept for page events (FilterBuilder/track.ts):
      // a later "no" turns them off even though GA4 stays loaded.
      window.__mpAnalyticsConsent = analyticsConsentGranted(preference);
      if (window.__mpAnalyticsConsent) loadAnalytics();
    }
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
