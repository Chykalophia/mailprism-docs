/**
 * Counts filter-file downloads in the help site's Google Analytics (GA4): the
 * builder's own files and the ready-made starter pack. GA4 doesn't count the
 * starter pack by itself: .xml isn't among the file types it looks for. The
 * event's page address tells the two apart.
 *
 * The event carries one number, how many filters went into the file, and,
 * when the visitor came from one of our recipe pages, that recipe's name from
 * our own list (recipes.ts). Nothing the visitor typed goes in: no address,
 * word, subject or label, and no name from the address that isn't ours. The
 * consent guard is in analytics/events.ts: it sends only while GA4 is loaded
 * and the visitor's current choice allows analytics.
 */

import {type AnalyticsWindow, pageWindow, sendAnalyticsEvent} from '../../analytics/events.ts';
import {isRecipeSlug} from './recipes.ts';

export const DOWNLOAD_EVENT = 'filter_file_download';

/** The ready-made file on recipes/gmail-filter-templates, and how many filters it holds. */
export const STARTER_PACK = {
  href: '/downloads/gmail-filter-starter-pack.xml',
  fileName: 'gmail-filter-starter-pack.xml',
  filterCount: 10,
};

/**
 * What the download event sends: the filter count, as a whole number, and the
 * recipe page the visitor came from, only if it is one of ours.
 */
export function downloadEventParams(
  filterCount: number,
  recipe: string | null = null,
): {filter_count: number; recipe?: string} {
  const n = Number.isFinite(filterCount) ? Math.max(0, Math.floor(filterCount)) : 0;
  return isRecipeSlug(recipe) ? {filter_count: n, recipe} : {filter_count: n};
}

/** Sends the download event if GA4 is loaded; otherwise does nothing. Never throws. */
export function trackFilterDownload(
  filterCount: number,
  w: AnalyticsWindow | undefined = pageWindow(),
  recipe: string | null = null,
): boolean {
  return sendAnalyticsEvent(DOWNLOAD_EVENT, downloadEventParams(filterCount, recipe), w);
}
