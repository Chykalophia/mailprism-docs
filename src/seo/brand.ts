/**
 * The site-wide brand record (schema.org JSON-LD) in every page's <head>: who
 * makes MailPrism (an Organization) and what this site is (a WebSite), so
 * search engines tie both spellings of the name, "MailPrism" and "Mail Prism",
 * to mailprism.ai and to this help site, and not to another company of that
 * name.
 *
 * The Organization is the same one the marketing site (mailprism.ai) describes
 * on its home page, under the same @id, name and alternate name, so engines
 * read the two sites as one brand. Pages that name a publisher in their own
 * JSON-LD point at it by ORGANIZATION_ID instead of describing it again, so
 * each page carries exactly one Organization and one WebSite record
 * (brand.test.ts checks the built pages).
 *
 * The Organization names its parent company, Chykalophia, as the marketing
 * site's record does; that inline parent is the only other Organization
 * object on a page.
 *
 * Facts only: names, addresses and the logo this site ships. No sameAs: neither
 * site links to a profile of the brand's own (social or directory) yet; add
 * one here when a page of ours links to it.
 */

import type {HtmlTagObject} from '@docusaurus/types';

export const MARKETING_URL = 'https://mailprism.ai';
export const DOCS_URL = 'https://docs.mailprism.ai';

/** The brand, written as one word, as on every page of both sites. */
export const BRAND_NAME = 'MailPrism';
/** The two-word spelling people also search for. */
export const BRAND_ALTERNATE_NAME = 'Mail Prism';

/** The marketing site's own @id for the Organization: one brand, one id. */
export const ORGANIZATION_ID = `${MARKETING_URL}/#organization`;
export const WEBSITE_ID = `${DOCS_URL}/#website`;

/** 180 x 180 PNG in static/img; Google wants a logo of at least 112 px. */
export const LOGO_URL = `${DOCS_URL}/img/apple-touch-icon.png`;

/**
 * The company behind MailPrism, word for word as the marketing site's
 * Organization record gives it (MailPrism-Marketing, src/lib/seo.ts), so the
 * two records match. Described inline, with no @id of its own.
 */
export const PARENT_ORGANIZATION = {
  '@type': 'Organization',
  name: 'Chykalophia',
  url: 'https://chykalophia.com',
} as const;

export const brandStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAME,
      url: MARKETING_URL,
      logo: LOGO_URL,
      parentOrganization: PARENT_ORGANIZATION,
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: BRAND_NAME,
      alternateName: BRAND_ALTERNATE_NAME,
      url: DOCS_URL,
      description: 'Help and guides for MailPrism, an email assistant for Gmail and Google Workspace.',
      inLanguage: 'en',
      publisher: {'@id': ORGANIZATION_ID},
    },
  ],
} as const;

/** The JSON for the <script type="application/ld+json">, safe to inline in HTML. */
export function brandStructuredDataJson(): string {
  return JSON.stringify(brandStructuredData).replace(/</g, '\\u003c');
}

/** The head tag docusaurus.config.ts adds to every page. */
export function brandHeadTag(): HtmlTagObject {
  return {
    tagName: 'script',
    attributes: {type: 'application/ld+json'},
    innerHTML: brandStructuredDataJson(),
  };
}
