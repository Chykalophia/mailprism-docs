/**
 * The help site's waitlist form: what it sends to the app's beta waitlist,
 * and how it reads the answer.
 *
 * It posts to the same endpoint as the marketing site's form
 * (app.mailprism.ai/api/beta/waitlist/site-join), straight from the visitor's
 * browser, so the app's per-visitor rate limit counts the visitor. No key or
 * secret is involved: the app accepts the post because of the page's Origin
 * (docs.mailprism.ai must be on its list of site origins).
 *
 * Attribution follows the marketing site's rules: tags the visitor landed on
 * the help site with win (first touch, kept in memory only, never stored);
 * with none, the signup is counted under the page it came from, as
 * utm_source=docs-<page> and utm_medium=guide, the same tags the page's own
 * links to mailprism.ai carry. referralSource says it was this form:
 * "docs:<path of the page>".
 */

import {APP_ORIGIN} from '../Guide/appUrl.ts';

export const WAITLIST_URL = `${APP_ORIGIN}/api/beta/waitlist/site-join`;

/** Where to join instead, if this form can't save: the marketing site's form. */
export function siteSignupUrl(slug: string): string {
  return `https://mailprism.ai/?utm_source=docs-${encodeURIComponent(slug)}&utm_medium=guide#signup`;
}

/** The answers of the optional "Which mail do you use?", as the app stores them. */
export const MAIL_PROVIDERS = ['gmail', 'microsoft', 'other'] as const;
export type MailProvider = (typeof MAIL_PROVIDERS)[number];

/** The select's choices, worded as on the app's and the marketing site's forms. */
export const MAIL_PROVIDER_OPTIONS: ReadonlyArray<{value: '' | MailProvider; label: string}> = [
  {value: '', label: 'Choose one'},
  {value: 'gmail', label: 'Gmail or Google Workspace'},
  {value: 'microsoft', label: 'Outlook or Microsoft 365'},
  {value: 'other', label: 'Something else'},
];

export function toMailProvider(value: unknown): MailProvider | undefined {
  return (MAIL_PROVIDERS as readonly unknown[]).includes(value) ? (value as MailProvider) : undefined;
}

export interface Attribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referralSource?: string;
}

type UtmTags = Pick<Attribution, 'utmSource' | 'utmMedium' | 'utmCampaign'>;

const MAX = 100;

function clean(value: string | null): string | undefined {
  const v = value?.trim();
  return v ? v.slice(0, MAX) : undefined;
}

/** The utm tags of one query string; undefined when it carries none. */
export function readUtm(search: string): UtmTags | undefined {
  const params = new URLSearchParams(search);
  const tags: UtmTags = {
    utmSource: clean(params.get('utm_source')),
    utmMedium: clean(params.get('utm_medium')),
    utmCampaign: clean(params.get('utm_campaign')),
  };
  return tags.utmSource || tags.utmMedium || tags.utmCampaign ? tags : undefined;
}

let landing: UtmTags | undefined;
let landed = false;

/** Keep the tags of the address the visitor landed on. First call wins. */
export function rememberLanding(search: string): void {
  if (landed) return;
  landed = true;
  landing = readUtm(search);
}

/** Test hook. */
export function forgetLanding(): void {
  landing = undefined;
  landed = false;
}

/** The page's slug from its doc id: "recipes/tax-forms-gmail" gives "tax-forms-gmail". */
export function pageSlug(docId: string): string {
  const last = docId.split('/').pop() ?? '';
  return last.replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'page';
}

/** What a signup from this page is counted under. */
export function attributionFor(slug: string, pathname: string, current = ''): Attribution {
  // Before the landing module ran (it always runs first in the browser), the
  // current address is the landing address.
  const tags = landed ? landing : readUtm(current);
  const referralSource = `docs:${pathname}`.slice(0, MAX);
  return tags
    ? {...tags, referralSource}
    : {utmSource: `docs-${slug}`.slice(0, MAX), utmMedium: 'guide', referralSource};
}

/** The JSON body for the app; an unknown mail answer is left out. */
export function joinBody(email: string, attribution: Attribution, mailProvider?: string) {
  const provider = toMailProvider(mailProvider);
  return {email: email.trim(), ...attribution, ...(provider ? {mailProvider: provider} : {})};
}

export type JoinResult = 'joined' | 'invalid' | 'closed' | 'busy' | 'failed';

type Fetch = (input: string, init: RequestInit) => Promise<Response>;

const TIMEOUT_MS = 8000;

/** Reads the app's answer. */
export function resultOf(status: number): JoinResult {
  if (status >= 200 && status < 300) return 'joined';
  if (status === 400) return 'invalid';
  // The app's 403 here is "not taking new signups": a refused origin never
  // reaches the page, since the browser blocks the answer (a network error).
  if (status === 403) return 'closed';
  if (status === 429) return 'busy';
  return 'failed';
}

/** Posts the signup. Never throws: a network error or a refused origin is "failed". */
export async function joinWaitlist(
  email: string,
  attribution: Attribution,
  {mailProvider, doFetch = (input, init) => fetch(input, init)}: {mailProvider?: string; doFetch?: Fetch} = {},
): Promise<JoinResult> {
  const controller = typeof AbortController === 'undefined' ? undefined : new AbortController();
  const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT_MS) : undefined;
  try {
    const res = await doFetch(WAITLIST_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(joinBody(email, attribution, mailProvider)),
      credentials: 'omit',
      signal: controller?.signal,
    });
    return resultOf(res.status);
  } catch {
    return 'failed';
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** The lead event, as the marketing site sends it: no address, only where it came from. */
export const LEAD_EVENT = 'generate_lead';
export function leadEventParams(slug: string): {form_name: string; source: string} {
  return {form_name: 'waitlist', source: `docs-${slug}`.slice(0, MAX)};
}
