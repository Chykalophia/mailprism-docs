/**
 * What the help site's waitlist box says and does, kept apart from the
 * component so it can be tested.
 *
 * The switch: with INLINE_FORM off, the box links to the marketing site's
 * waitlist form (mailprism.ai/#signup), which saves today. With it on, the
 * box shows its own form, which posts straight to the app's waitlist. Turn it
 * on only once the app accepts posts from https://docs.mailprism.ai in
 * production (MailPrism pull request #3684, merged and released): before
 * that, every signup from the form fails.
 */
export const INLINE_FORM = false;

/**
 * Who the page is for. "prospect" (the default): the builder, recipes and
 * Gmail guides, read mostly by people who don't use MailPrism. "user": a page
 * whose steps need MailPrism, so the reader may already have an account.
 */
export type Audience = 'prospect' | 'user';

export function toAudience(value: unknown): Audience {
  return value === 'user' ? 'user' : 'prospect';
}

export interface BoxCopy {
  title: string;
  /** The lead paragraph. For "user", the component adds the Launch offers link after it. */
  lead: string;
  /** The call to action: the form's button, or the link to the marketing site's form. */
  action: string;
  /** The small print under the box, before the Privacy Policy link. */
  privacy: string;
}

/** Where the launch offers are explained on the help site (docs/account/billing.md). */
export const LAUNCH_OFFERS_PATH = '/account/billing#launch-offers-private-beta-and-founder-price';

const WHAT_IT_IS =
  'MailPrism connects to your Gmail, runs your rules on new mail, and keeps track of the emails waiting on a reply.';

export function boxCopy(audience: Audience, inline: boolean = INLINE_FORM): BoxCopy {
  const lead =
    audience === 'user'
      ? 'MailPrism is in a private beta, by invite. Joining the waitlist is free, with no card. We\u2019ll email you when your invite is ready; each invite comes with one of two launch offers.'
      : `${WHAT_IT_IS} Joining the waitlist is free, with no card. We\u2019ll email you when your invite is ready, and tell you about the launch offers then.`;
  return {
    title: audience === 'user' ? 'Not using MailPrism yet?' : 'Get your invite to MailPrism',
    lead,
    action: inline ? 'Join the waitlist' : 'Join the waitlist on mailprism.ai',
    // The marketing site's form also puts every signup on the newsletter list;
    // the app's waitlist, which the inline form posts to, doesn't.
    privacy: inline
      ? 'We use your address for your invite and won\u2019t add you to our newsletter unless you ask.'
      : 'The sign-up form is on mailprism.ai. Joining there also adds your address to our newsletter.',
  };
}
