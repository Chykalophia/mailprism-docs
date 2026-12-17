/**
 * Counts filter-file downloads in the help site's Google Analytics (GA4).
 *
 * The event carries one number, how many filters went into the file, and
 * nothing the visitor typed: no address, word, subject or label. It is sent
 * only while GA4 is loaded and the visitor's current choice allows analytics
 * (both set by consent.ts), so nothing waits in the queue for a later yes, and
 * a later no stops it, even though GA4 stays loaded on the page. As a second
 * guard it asks iubenda for the visitor's stored choice at the moment of the
 * download, so a withdrawal counts even if no consent callback has run since;
 * after a choice was made, a stored choice it can't read counts as no.
 * On previews and in development there is no gtag at all, and this does nothing.
 */

import {analyticsConsentGranted, currentPreferences} from '../../analytics/consent.ts';

export const DOWNLOAD_EVENT = 'filter_file_download';

/** What the download event sends: the filter count, as a whole number. */
export function downloadEventParams(filterCount: number): {filter_count: number} {
  const n = Number.isFinite(filterCount) ? Math.max(0, Math.floor(filterCount)) : 0;
  return {filter_count: n};
}

type AnalyticsWindow = {
  gtag?: (...args: unknown[]) => void;
  __mpAnalyticsLoaded?: boolean;
  __mpAnalyticsConsent?: boolean;
  __mpConsentExpressed?: boolean;
  _iub?: unknown;
};

/** Sends the download event if GA4 is loaded; otherwise does nothing. Never throws. */
export function trackFilterDownload(
  filterCount: number,
  w: AnalyticsWindow | undefined = typeof window === 'undefined'
    ? undefined
    : (window as unknown as AnalyticsWindow),
): boolean {
  if (!w || w.__mpAnalyticsLoaded !== true || w.__mpAnalyticsConsent !== true) return false;
  if (typeof w.gtag !== 'function') return false;
  const stored = currentPreferences(w);
  // Once the visitor has made a choice, one that can't be read counts as no.
  if (stored ? !analyticsConsentGranted(stored) : w.__mpConsentExpressed === true) return false;
  try {
    w.gtag('event', DOWNLOAD_EVENT, downloadEventParams(filterCount));
    return true;
  } catch {
    return false;
  }
}
