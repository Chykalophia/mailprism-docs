/**
 * Fills the Gmail filter builder from its page address, so a link can open it
 * with one filter already set up: the recipe pages use this.
 *
 *   /recipes/gmail-filter-builder#build-your-filters?recipe=large-emails-gmail&size=larger&mb=10&label=Large%20emails
 *
 * The filter rides in the address's fragment (after #), not its query string.
 * Browsers never send the fragment to a server or in a Referer, and Google
 * Analytics leaves it out of the page address it records (page_location), so
 * whatever a link puts in the filter stays out of page views as well as out of
 * server logs. A query string on the builder is ignored.
 *
 * Everything read here is treated like text a visitor typed: it becomes a
 * plain string in a FilterSpec and goes through the same cleaning, checks and
 * XML escaping as typed input (gmailFilters.ts). Nothing from the address is
 * ever put into the page as HTML, into a link, or sent anywhere.
 *
 * On top of that, the address is held to a short list:
 * - only the keys in PREFILL_KEYS are read, each once (the first value wins);
 * - a text field longer than MAX_FIELD characters is dropped, not cut, so a
 *   filter never comes out different from what the link said;
 * - check boxes are on only for 1 or true;
 * - "Delete it" is never read from an address: a link can't tick it for you;
 * - the recipe name counts only if it is one of ours (RECIPE_SLUGS) and the
 *   address fills in exactly that recipe's filter: a hand-made link can't
 *   pass another filter off as ours, on the page or in the download count.
 *
 * Pure: no window, no React. Runs in node:test (npm test).
 */

import {EMPTY_FILTER, cleanText, type FilterSpec, type SizeOperator} from './gmailFilters.ts';
import {RECIPES, isRecipeSlug, type RecipeSlug} from './recipes.ts';

/** The address keys the builder reads, and the field each one fills. */
export const PREFILL_KEYS = {
  from: 'from',
  to: 'to',
  subject: 'subject',
  has: 'hasWords',
  not: 'doesNotHave',
  label: 'label',
  attachment: 'hasAttachment',
  archive: 'skipInbox',
  read: 'markRead',
  star: 'star',
  important: 'markImportant',
  nospam: 'neverSpam',
  size: 'sizeOperator',
  mb: 'sizeMb',
} as const;

/** The recipe name's key: it says which recipe page the visitor came from. */
export const RECIPE_KEY = 'recipe';

/** The builder's heading anchor, which a prefill fragment starts with. */
export const PREFILL_ANCHOR = 'build-your-filters';

/** Longest text a field may take from an address. Longer is dropped. */
export const MAX_FIELD = 500;

/** Longest label name taken from an address. Longer is dropped. */
export const MAX_LABEL = 225;

const TEXT_KEYS = ['from', 'to', 'subject', 'has', 'not'] as const;
const CHECK_KEYS = ['attachment', 'archive', 'read', 'star', 'important', 'nospam'] as const;

export type Prefill = {
  /** The filter the address describes. EMPTY_FILTER when it describes none. */
  spec: FilterSpec;
  /** Our recipe's name, or null when there is none or it isn't ours. */
  recipe: string | null;
  /** Whether the address set anything at all in the filter. */
  filled: boolean;
};

/** The first value of a key, or '' when it is missing. */
function first(params: URLSearchParams, key: string): string {
  return params.get(key) ?? '';
}

/** A text field as the builder keeps it: cleaned, and '' if too long. */
function textValue(raw: string, max: number): string {
  if (raw.length > max) return '';
  const text = cleanText(raw);
  return text.length > max ? '' : text;
}

function checkValue(raw: string): boolean {
  const v = raw.trim().toLowerCase();
  return v === '1' || v === 'true';
}

/** The filter a set of address keys describes, cleaned as typed input. */
function readSpec(params: URLSearchParams): FilterSpec {
  const spec: FilterSpec = {...EMPTY_FILTER};

  for (const key of TEXT_KEYS) {
    spec[PREFILL_KEYS[key]] = textValue(first(params, key), MAX_FIELD);
  }
  for (const key of CHECK_KEYS) {
    spec[PREFILL_KEYS[key]] = checkValue(first(params, key));
  }

  const label = textValue(first(params, 'label'), MAX_LABEL);
  spec.label = label;
  spec.applyLabel = label !== '';

  const size = first(params, 'size').trim().toLowerCase();
  const mb = first(params, 'mb').trim();
  if ((size === 'larger' || size === 'smaller') && /^\d{1,4}$/.test(mb) && Number(mb) >= 1) {
    spec.sizeOperator = size as SizeOperator;
    spec.sizeMb = String(Number(mb));
  }

  // Never from an address: a link can't make the builder delete mail.
  spec.delete = false;
  return spec;
}

/** Whether two filters are the same in every field. */
function sameSpec(a: FilterSpec, b: FilterSpec): boolean {
  return (Object.keys(EMPTY_FILTER) as Array<keyof FilterSpec>).every((k) => a[k] === b[k]);
}

/** A recipe's filter exactly as its own link fills it in. */
function recipeSpec(slug: RecipeSlug): FilterSpec {
  return readSpec(new URLSearchParams(prefillSearch(RECIPES[slug].spec)));
}

/**
 * Reads a filter from a query string ("?from=…", with or without its "?"):
 * the part of the builder's fragment after PREFILL_ANCHOR (see prefillQuery).
 * Unknown keys are ignored.
 */
export function readPrefill(search: string): Prefill {
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(search);
  } catch {
    return {spec: {...EMPTY_FILTER}, recipe: null, filled: false};
  }
  const spec = readSpec(params);
  const filled = !sameSpec(spec, EMPTY_FILTER);

  // The recipe's name counts only when the link filled in that recipe's own
  // filter, field for field. Any other filter keeps no name.
  const recipeRaw = first(params, RECIPE_KEY).trim();
  const recipe =
    filled && isRecipeSlug(recipeRaw) && sameSpec(spec, recipeSpec(recipeRaw)) ? recipeRaw : null;
  return {spec, recipe, filled};
}

/**
 * The prefill part of the builder's fragment ("#build-your-filters?from=…"),
 * as a query string for readPrefill, or '' when the fragment holds none.
 * Takes location.hash, with or without its "#".
 */
export function prefillQuery(hash: string): string {
  const fragment = hash.startsWith('#') ? hash.slice(1) : hash;
  const prefix = `${PREFILL_ANCHOR}?`;
  return fragment.startsWith(prefix) ? fragment.slice(prefix.length) : '';
}

/**
 * The query string ("?…") of a filter: the builder's fragment carries it after
 * PREFILL_ANCHOR (see prefillFragment). Only fields that are set go in; Delete
 * is never written.
 */
export function prefillSearch(spec: Partial<FilterSpec>, recipe?: string): string {
  const params = new URLSearchParams();
  if (recipe) params.set(RECIPE_KEY, recipe);
  for (const key of TEXT_KEYS) {
    const value = spec[PREFILL_KEYS[key]];
    if (value) params.set(key, value);
  }
  if (spec.applyLabel !== false && spec.label) params.set('label', spec.label);
  for (const key of CHECK_KEYS) {
    if (spec[PREFILL_KEYS[key]]) params.set(key, '1');
  }
  if (spec.sizeOperator && spec.sizeMb) {
    params.set('size', spec.sizeOperator);
    params.set('mb', spec.sizeMb);
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}

/**
 * The fragment ("#build-your-filters?…") that opens the builder with this
 * filter filled in, for a recipe's button.
 */
export function prefillFragment(spec: Partial<FilterSpec>, recipe?: string): string {
  return `#${PREFILL_ANCHOR}${prefillSearch(spec, recipe)}`;
}
