/**
 * The filter recipes: one Gmail filter per page under docs/recipes/, each
 * with a button that opens the builder with that filter filled in.
 *
 * The key of each recipe is its page's slug. It names the page in the
 * builder's address (#build-your-filters?recipe=…) and in the download count
 * (track.ts), and it
 * matches the page's utm_source=docs-<slug> on links to mailprism.ai.
 *
 * Every value here is a plain FilterSpec field, so it goes through the same
 * cleaning, checks and XML escaping as typed input. No recipe deletes mail.
 */

import type {FilterSpec} from './gmailFilters.ts';

export type Recipe = {
  /** The page's title, for the builder's list of recipes. */
  title: string;
  /** What the filter does, in a few words, for the builder's list. */
  summary: string;
  spec: Partial<FilterSpec>;
};

export const RECIPES = {
  'contact-form-emails-spam-gmail': {
    title: 'Keep contact form emails out of Spam',
    summary: 'Never sends form submissions to Spam, and labels and stars them',
    spec: {
      subject: '"form submission" OR "new submission" OR "contact form"',
      applyLabel: true,
      label: 'Leads',
      star: true,
      markImportant: true,
      neverSpam: true,
    },
  },
  'calendly-booking-emails-gmail': {
    title: 'Label Calendly booking emails',
    summary: 'Labels and stars the emails Calendly sends when someone books',
    spec: {
      from: 'notifications@calendly.com',
      applyLabel: true,
      label: 'Bookings',
      star: true,
    },
  },
  'google-docs-comments-gmail': {
    title: 'Label Google Docs comment emails',
    summary: 'Puts comment notifications from Google Docs under one label',
    spec: {
      from: 'comments-noreply@docs.google.com',
      applyLabel: true,
      label: 'Doc comments',
    },
  },
  'email-attachments-gmail': {
    title: 'Label emails with attachments',
    summary: 'Labels mail that carries files, leaving out newsletters and invites',
    spec: {
      hasAttachment: true,
      doesNotHave: 'unsubscribe filename:ics',
      applyLabel: true,
      label: 'Attachments',
    },
  },
  'large-emails-gmail': {
    title: 'Label large emails',
    summary: 'Labels every email over 10 MB, to find what fills your storage',
    spec: {
      sizeOperator: 'larger',
      sizeMb: '10',
      applyLabel: true,
      label: 'Large emails',
    },
  },
  'meeting-invites-gmail': {
    title: 'Label meeting invites',
    summary: 'Labels and stars new calendar invitations, leaving out the replies',
    spec: {
      hasWords: 'filename:invite.ics -subject:(Accepted OR Declined OR "Tentatively accepted")',
      applyLabel: true,
      label: 'Meeting invites',
      star: true,
    },
  },
  'docusign-emails-gmail': {
    title: 'Label DocuSign emails',
    summary: 'Stars and labels DocuSign and Dropbox Sign requests to sign',
    spec: {
      from: 'docusign.net OR noreply@mail.hellosign.com',
      applyLabel: true,
      label: 'Contracts',
      star: true,
    },
  },
  'tax-forms-gmail': {
    title: 'Find tax forms (1099, W-9)',
    summary: 'Stars and labels emails about 1099s, W-9 requests and tax forms',
    spec: {
      subject: '1099 OR "W-9" OR W9 OR "tax form" OR "tax forms" OR "tax document" OR "tax documents"',
      applyLabel: true,
      label: 'Taxes',
      star: true,
    },
  },
  'substack-newsletters-gmail': {
    title: 'Move Substack newsletters out of the inbox',
    summary: 'Sends Substack posts to a Read later label, unread, but not sign-in emails',
    spec: {
      from: '@substack.com',
      doesNotHave: 'subject:("sign in" OR "sign-in" OR "log in" OR login OR verify OR code)',
      applyLabel: true,
      label: 'Read later',
      skipInbox: true,
    },
  },
  'guest-post-pitches-gmail': {
    title: 'Filter guest post and backlink pitches',
    summary: 'Moves guest post, sponsored post and backlink pitches to a Pitches label',
    spec: {
      hasWords: '"guest post" OR "sponsored post" OR backlink OR backlinks OR "link insertion" OR "link exchange"',
      applyLabel: true,
      label: 'Pitches',
      skipInbox: true,
    },
  },
} as const satisfies Record<string, Recipe>;

export type RecipeSlug = keyof typeof RECIPES;

export const RECIPE_SLUGS = Object.keys(RECIPES) as RecipeSlug[];

/** Whether a text is exactly one of our recipes' names. */
export function isRecipeSlug(value: unknown): value is RecipeSlug {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(RECIPES, value);
}
