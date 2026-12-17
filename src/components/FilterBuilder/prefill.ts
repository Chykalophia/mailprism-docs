/**
 * Fills the Gmail filter builder from its page address, so a link can open it
 * with one filter already set up: the recipe pages use this.
 *
 *   /recipes/gmail-filter-builder?recipe=large-emails-gmail&size=larger&mb=10&label=Large%20emails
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
 * - the recipe name counts only if it is one of ours (RECIPE_SLUGS).
 *
 * Pure: no window, no React. Runs in node:test (npm test).
 */

import {EMPTY_FILTER, cleanText, type FilterSpec, type SizeOperator} from './gmailFilters.ts';
import {isRecipeSlug} from './recipes.ts';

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

/**
 * Reads a filter from a page address's query string (window.location.search,
 * with or without its leading "?"). Unknown keys are ignored.
 */
export function readPrefill(search: string): Prefill {
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(search);
  } catch {
    return {spec: {...EMPTY_FILTER}, recipe: null, filled: false};
  }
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

  const recipeRaw = first(params, RECIPE_KEY).trim();
  const recipe = isRecipeSlug(recipeRaw) ? recipeRaw : null;
  const filled = JSON.stringify(spec) !== JSON.stringify(EMPTY_FILTER);
  return {spec, recipe, filled};
}

/**
 * The query string ("?…") that opens the builder with this filter, for a
 * recipe's button. Only fields that are set go in; Delete is never written.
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
