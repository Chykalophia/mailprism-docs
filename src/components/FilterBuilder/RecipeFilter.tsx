import React from 'react';
import Link from '@docusaurus/Link';
import {EMPTY_FILTER, searchQuery, sizeValue, type FilterSpec} from './gmailFilters';
import {prefillSearch} from './prefill';
import {RECIPES, type RecipeSlug} from './recipes';
import styles from './styles.module.css';

/** The builder page, and the heading its builder sits under. */
const BUILDER_PATH = '/recipes/gmail-filter-builder';
const BUILDER_ANCHOR = '#build-your-filters';

/** The link that opens the builder with this recipe's filter filled in. */
export function builderHref(slug: RecipeSlug): string {
  return `${BUILDER_PATH}${prefillSearch(RECIPES[slug].spec, slug)}${BUILDER_ANCHOR}`;
}

/** What the filter does, in the words of Gmail's own filter box. */
function actions(spec: FilterSpec): string[] {
  const out: string[] = [];
  if (spec.skipInbox) out.push('Skip the Inbox (Archive it)');
  if (spec.markRead) out.push('Mark as read');
  if (spec.star) out.push('Star it');
  if (spec.applyLabel && spec.label) out.push(`Apply the label: ${spec.label}`);
  if (spec.neverSpam) out.push('Never send it to Spam');
  if (spec.markImportant) out.push('Always mark it as important');
  return out;
}

/**
 * One recipe's filter, shown box by box as in Gmail, with its Gmail search and
 * a button that opens the builder already filled in. For the recipe pages:
 * <RecipeFilter id="large-emails-gmail" />
 */
export default function RecipeFilter({id}: {id: RecipeSlug}) {
  const recipe = RECIPES[id];
  if (!recipe) throw new Error(`Unknown filter recipe: ${id}`);
  const spec: FilterSpec = {...EMPTY_FILTER, ...recipe.spec};
  const size = sizeValue(spec);
  const rows: Array<[string, string]> = [];
  if (spec.from) rows.push(['From', spec.from]);
  if (spec.to) rows.push(['To', spec.to]);
  if (spec.subject) rows.push(['Subject', spec.subject]);
  if (spec.hasWords) rows.push(['Has the words', spec.hasWords]);
  if (spec.doesNotHave) rows.push(['Doesn\u2019t have', spec.doesNotHave]);
  if (spec.hasAttachment) rows.push(['Has attachment', 'Ticked']);
  if (size !== null) {
    rows.push(['Size', `${spec.sizeOperator === 'smaller' ? 'less than' : 'greater than'} ${size} MB`]);
  }

  return (
    <div className={styles.recipe}>
      <table>
        <thead>
          <tr>
            <th scope="col">Box in Gmail</th>
            <th scope="col">What to put in it</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([box, value]) => (
            <tr key={box}>
              <th scope="row">{box}</th>
              <td>{value === 'Ticked' ? value : <code>{value}</code>}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">Then</th>
            <td>{actions(spec).join(' \u00b7 ')}</td>
          </tr>
        </tbody>
      </table>
      <p className={styles.recipeSearch}>
        The same search in Gmail: <code>{searchQuery(spec)}</code>
      </p>
      <Link className={`${styles.primary} ${styles.recipeButton}`} to={builderHref(id)}>
        Open this filter in the free builder
      </Link>
    </div>
  );
}
