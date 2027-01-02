/**
 * The words and the link of the help site's sign-up box, kept apart from the
 * component so they can be tested. They say what mailprism.ai says: anyone can
 * sign up, and every account starts on the Free plan, with no card.
 */
import {APP_ORIGIN} from '../Guide/appUrl.ts';

/** The link's text, as on mailprism.ai. */
export const START_FREE = 'Start free';

/** The page's slug from its doc id: "recipes/tax-forms-gmail" gives "tax-forms-gmail". */
export function pageSlug(docId: string): string {
  const last = docId.split('/').pop() ?? '';
  return last.replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'page';
}

/** The app's sign-up page, tagged so that a signup counts under the page it came from. */
export function signupUrl(slug: string): string {
  return `${APP_ORIGIN}/signup?utm_source=docs-${encodeURIComponent(slug)}&utm_medium=guide`;
}

/**
 * Who the page is for. "prospect" (the default): the builder, recipes and
 * Gmail guides, read mostly by people who don't use MailPrism. "user": a page
 * whose steps need MailPrism, so the reader may already have an account.
 */
export type Audience = 'prospect' | 'user';

export function toAudience(value: unknown): Audience {
  return value === 'user' ? 'user' : 'prospect';
}

const NO_CARD = 'Anyone can sign up, and your account starts on the Free plan, with no card.';

export function startFreeCopy(audience: Audience): {title: string; lead: string} {
  return audience === 'user'
    ? {title: 'Not using MailPrism yet?', lead: NO_CARD}
    : {
        title: 'Try MailPrism on your own Gmail',
        lead: `MailPrism connects to your Gmail, runs your rules on new mail, and shows you which rule acted and why. ${NO_CARD}`,
      };
}
