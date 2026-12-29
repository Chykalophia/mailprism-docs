/**
 * Sends one GA4 event from a page of the help site, only when the visitor's
 * choice allows it. Shared by the filter builder's download count and the
 * waitlist form's lead count.
 *
 * It sends only while GA4 is loaded and the visitor's current choice allows
 * analytics (both set by consent.ts), so nothing waits in the queue for a
 * later yes, and a later no stops it, even though GA4 stays loaded on the
 * page. As a second guard it asks iubenda for the visitor's stored choice at
 * the moment of the event, so a withdrawal counts even if no consent callback
 * has run since; after a choice was made, a stored choice it can't read
 * counts as no. On previews and in development there is no gtag at all, and on
 * any address but the live one GA4 never loads, so there this does nothing.
 */

import {analyticsConsentGranted, currentPreferences} from './consent.ts';

export type AnalyticsWindow = {
  gtag?: (...args: unknown[]) => void;
  __mpAnalyticsLoaded?: boolean;
  __mpAnalyticsConsent?: boolean;
  __mpConsentExpressed?: boolean;
  _iub?: unknown;
};

/** The page's window, or undefined at build time. */
export function pageWindow(): AnalyticsWindow | undefined {
  return typeof window === 'undefined' ? undefined : (window as unknown as AnalyticsWindow);
}

/** Sends the event if allowed; true when it went to gtag. Never throws. */
export function sendAnalyticsEvent(
  name: string,
  params: Record<string, string | number>,
  w: AnalyticsWindow | undefined = pageWindow(),
): boolean {
  if (!w || w.__mpAnalyticsLoaded !== true || w.__mpAnalyticsConsent !== true) return false;
  if (typeof w.gtag !== 'function') return false;
  const stored = currentPreferences(w);
  // Once the visitor has made a choice, one that can't be read counts as no.
  if (stored ? !analyticsConsentGranted(stored) : w.__mpConsentExpressed === true) return false;
  try {
    w.gtag('event', name, params);
    return true;
  } catch {
    return false;
  }
}
