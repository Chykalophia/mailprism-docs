/**
 * Structured data (schema.org JSON-LD) for the Gmail filter builder page, so
 * search engines can read it as a free web tool. Every field states a fact
 * about the builder itself: free, in the browser, no sign-up. No rating,
 * review or usage count goes here: there are no reviews, and the download
 * count in GA4 (track.ts) is ours to read, not a public claim.
 */

import {ORGANIZATION_ID} from '../../seo/brand.ts';

export const BUILDER_URL = 'https://docs.mailprism.ai/recipes/gmail-filter-builder';

export const filterBuilderStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Bulk Gmail Filter Generator',
  alternateName: ['Gmail Filter XML Generator', 'Gmail Filter Builder'],
  url: BUILDER_URL,
  description:
    'Create Gmail filters in bulk, free. Choose your own senders, recipients, subject words, attachments or size for each filter, pick what Gmail does with the email, and download every filter in one mailFilters.xml file that Gmail imports, with the matching Gmail search for each filter.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Runs in a web browser with JavaScript. No sign-up.',
  isAccessibleForFree: true,
  offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
  featureList: [
    'Match by From, To, Subject, words, words to leave out, attachments and size',
    'Apply a label, skip the inbox, mark as read, star, delete, never send to Spam, mark as important',
    'Download every filter in one mailFilters.xml file for Gmail\u2019s Import filters',
    'See each filter as a Gmail search and try it in Gmail first',
  ],
  // The site-wide Organization (src/seo/brand.ts), by reference: one per page.
  publisher: {'@id': ORGANIZATION_ID},
} as const;

/** The JSON for the page's <script type="application/ld+json">, safe to inline in HTML. */
export function structuredDataJson(): string {
  return JSON.stringify(filterBuilderStructuredData).replace(/</g, '\\u003c');
}
