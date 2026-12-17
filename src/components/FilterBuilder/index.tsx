import React, {useEffect, useId, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import {
  EMPTY_FILTER,
  buildFiltersXml,
  gmailSearchUrl,
  isReady,
  problems,
  searchQuery,
  warnings,
  type FilterSpec,
  type SizeOperator,
} from './gmailFilters';
import {PREFILL_ANCHOR, prefillQuery, readPrefill} from './prefill';
import {RECIPES} from './recipes';
import styles from './styles.module.css';
import {trackFilterDownload} from './track';

type Row = {key: number; spec: FilterSpec};

/** Gmail's own name for the file it exports, so the import screen looks familiar. */
const FILE_NAME = 'mailFilters.xml';

/** What the page says, and the status region announces, after a prefill. */
function prefillMessage(recipe: string | null): string {
  const title = recipe ? RECIPES[recipe as keyof typeof RECIPES]?.title : undefined;
  return title
    ? `Filter 1 is filled in from the recipe \u201c${title}\u201d.`
    : 'Filter 1 is filled in from the link you followed.';
}

/**
 * The Gmail filter builder. Everything stays in this page's memory: nothing is
 * sent, stored or put in an address. No <form> and no link carries what the
 * visitor types, so page analytics have nothing of it to pick up. A download
 * sends GA4 one event with the number of filters in the file and, while the
 * filter a recipe page filled in is still there, that recipe's name (see
 * track.ts).
 *
 * A link can open the builder with one filter filled in, from the page
 * address's fragment (see prefill.ts): the recipe pages do. The fragment is
 * read, never written: what the visitor changes afterwards stays out of it.
 * Page analytics record the page address without its fragment, so the
 * filter a link carries never reaches them either.
 */
export default function FilterBuilder() {
  const next = useRef(2);
  const [rows, setRows] = useState<Row[]>([{key: 1, spec: {...EMPTY_FILTER}}]);
  const [notice, setNotice] = useState('');
  const [focusKey, setFocusKey] = useState<number | null>(null);
  const [recipe, setRecipe] = useState<string | null>(null);
  // The filter filled in from the address, while it is still on the page.
  const [prefilledKey, setPrefilledKey] = useState<number | null>(null);
  const prefilledRef = useRef<number | null>(null);
  // The fragments' filters already put on the page, so going back to one,
  // after a jump to a heading or to another link, doesn't undo the visitor's
  // edits. Leaving the page starts afresh.
  const appliedRef = useRef(new Set<string>());
  const query = prefillQuery(useLocation().hash);

  // Fill the first filter from the address's fragment, once the page runs in
  // the browser. A fragment with no filter in it, like a jump to a heading on
  // this page, leaves the builder as it is; a new link whose filter is empty
  // clears a filter an earlier link filled. The recipe's name comes only with
  // that recipe's own filter (readPrefill).
  useEffect(() => {
    if (query === '' || appliedRef.current.has(query)) return;
    appliedRef.current.add(query);
    const p = readPrefill(query);
    setRecipe(p.recipe);
    if (!p.filled) {
      if (prefilledRef.current !== null) {
        prefilledRef.current = null;
        setPrefilledKey(null);
        setRows([{key: next.current++, spec: {...EMPTY_FILTER}}]);
        setNotice('');
      }
      return;
    }
    const key = next.current++;
    prefilledRef.current = key;
    setPrefilledKey(key);
    setRows([{key, spec: p.spec}]);
    setNotice(prefillMessage(p.recipe));
    // The fragment names no element the page can scroll to on its own: bring
    // the builder's heading into view, as a plain #build-your-filters would.
    document.getElementById(PREFILL_ANCHOR)?.scrollIntoView();
  }, [query]);

  // After "Add another filter", move focus to the new filter's first box.
  useEffect(() => {
    if (focusKey === null) return;
    document.getElementById(`fb-${focusKey}-from`)?.focus();
    setFocusKey(null);
  }, [focusKey]);

  const update = (key: number, change: Partial<FilterSpec>) =>
    setRows((rs) => rs.map((r) => (r.key === key ? {...r, spec: {...r.spec, ...change}} : r)));
  const add = () => {
    const key = next.current++;
    setRows((rs) => [...rs, {key, spec: {...EMPTY_FILTER}}]);
    setNotice(`Filter ${rows.length + 1} added.`);
    setFocusKey(key);
  };
  const addButton = useRef<HTMLButtonElement>(null);
  const remove = (key: number, n: number) => {
    setRows((rs) => rs.filter((r) => r.key !== key));
    setNotice(`Filter ${n} removed.`);
    // The removed card took focus with it: put it on a control that stays.
    addButton.current?.focus();
  };

  // The notice, and the recipe on the download count, last only while the
  // filled-in filter is still there (it is always Filter 1). Edits to it keep
  // both: the visitor still started from that recipe.
  const showPrefilled = prefilledKey !== null && rows.some((r) => r.key === prefilledKey);

  const ready = rows.filter((r) => isReady(r.spec)).length;
  const download = () => {
    const xml = buildFiltersXml(rows.map((r) => r.spec));
    const url = URL.createObjectURL(new Blob([xml], {type: 'application/xml'}));
    // A link that isn't on the page: click tracking never sees it.
    const a = document.createElement('a');
    a.href = url;
    a.download = FILE_NAME;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    // Counts the download in GA4, with the number of filters and nothing typed.
    trackFilterDownload(ready, undefined, showPrefilled ? recipe : null);
    setNotice(`Downloaded ${FILE_NAME} with ${ready} filter${ready === 1 ? '' : 's'}.`);
  };

  return (
    <div className={styles.builder}>
      {showPrefilled && (
        <p className={styles.prefilled}>
          {prefillMessage(recipe)} Check each box and change what you like before you download:
          nothing reaches Gmail until you import the file yourself.
        </p>
      )}
      {rows.map((r, i) => (
        <FilterCard
          key={r.key}
          id={r.key}
          n={i + 1}
          spec={r.spec}
          onChange={(c) => update(r.key, c)}
          onRemove={rows.length > 1 ? () => remove(r.key, i + 1) : undefined}
        />
      ))}

      <button type="button" ref={addButton} className={styles.secondary} onClick={add}>
        + Add another filter
      </button>

      <section className={styles.result} aria-labelledby="fb-result-title">
        <h3 id="fb-result-title" className={styles.resultTitle}>
          Your filter file
        </h3>
        <p className={styles.resultLine}>
          {ready === 0
            ? 'No filter is ready yet. Each filter needs something to match and something to do.'
            : `${ready} of ${rows.length} filter${rows.length === 1 ? '' : 's'} ready to go in the file.`}
          {ready > 0 && ready < rows.length && ' The others are left out until they\u2019re finished.'}
        </p>
        <button type="button" className={styles.primary} onClick={download} disabled={ready === 0}>
          Download {FILE_NAME}
        </button>
        <p className={styles.privacy}>
          This builder runs in your browser. It doesn&rsquo;t send what you type to MailPrism or
          anyone else, and doesn&rsquo;t keep it: reload the page and it&rsquo;s gone. The file
          you download stays on your computer, and &ldquo;Try it in Gmail&rdquo; opens the search
          in your own Gmail, at Google.
        </p>
      </section>
      <p className={styles.srOnly} role="status" aria-live="polite">
        {notice}
      </p>
    </div>
  );
}

type CardProps = {
  id: number;
  n: number;
  spec: FilterSpec;
  onChange: (change: Partial<FilterSpec>) => void;
  onRemove?: () => void;
};

function FilterCard({id, n, spec, onChange, onRemove}: CardProps) {
  const base = `fb-${id}`;
  const query = searchQuery(spec);
  const issues = problems(spec);
  const notes = warnings(spec);
  const touched = JSON.stringify(spec) !== JSON.stringify(EMPTY_FILTER);

  return (
    <section className={styles.card} aria-labelledby={`${base}-title`}>
      <div className={styles.cardHead}>
        <h3 id={`${base}-title`} className={styles.cardTitle}>
          Filter {n}
          {isReady(spec) ? (
            <span className="mp-pill mp-pill--green">Ready</span>
          ) : (
            <span className="mp-pill mp-pill--gray">Not ready</span>
          )}
        </h3>
        {onRemove && (
          <button type="button" className={styles.link} onClick={onRemove}>
            Remove filter {n}
          </button>
        )}
      </div>

      <fieldset className={styles.group}>
        <legend>Match email that</legend>
        <Text id={`${base}-from`} label="From" value={spec.from} onChange={(v) => onChange({from: v})}
          hint="Addresses or domains, separated by commas: boss@example.com, @client.com" />
        <Text id={`${base}-to`} label="To" value={spec.to} onChange={(v) => onChange({to: v})}
          hint="Useful for an alias or a shared address: billing@yourcompany.com" />
        <Text id={`${base}-subject`} label="Subject" value={spec.subject} onChange={(v) => onChange({subject: v})}
          hint="Words in the subject line: invoice" />
        <Text id={`${base}-has`} label="Has the words" value={spec.hasWords} onChange={(v) => onChange({hasWords: v})}
          hint={'Anywhere in the email. Use quotes for a phrase: "order confirmation"'} />
        <Text id={`${base}-not`} label={"Doesn\u2019t have"} value={spec.doesNotHave}
          onChange={(v) => onChange({doesNotHave: v})}
          hint="Email with any of these words is left out: receipt invoice" />
        <div className={styles.inline}>
          <Check id={`${base}-att`} label="Has attachment" checked={spec.hasAttachment}
            onChange={(v) => onChange({hasAttachment: v})} />
        </div>
        <div className={styles.sizeRow}>
          <label htmlFor={`${base}-sizeop`} className={styles.label}>
            Size
          </label>
          <select
            id={`${base}-sizeop`}
            className={styles.select}
            value={spec.sizeOperator}
            onChange={(e) => onChange({sizeOperator: e.target.value as SizeOperator})}
          >
            <option value="">Any size</option>
            <option value="larger">Larger than</option>
            <option value="smaller">Smaller than</option>
          </select>
          {spec.sizeOperator && (
            <>
              <input
                id={`${base}-size`}
                className={styles.number}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={spec.sizeMb}
                onChange={(e) => onChange({sizeMb: e.target.value})}
                aria-label="Size in MB"
              />
              <span aria-hidden="true">MB</span>
            </>
          )}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Then</legend>
        <div className={styles.checks}>
          <div className={styles.wide}>
            <Check id={`${base}-labelon`} label="Apply the label" checked={spec.applyLabel}
              onChange={(v) => onChange({applyLabel: v})} />
            {spec.applyLabel && (
              <div className={styles.nested}>
                <Text id={`${base}-label`} label="Label name" value={spec.label}
                  onChange={(v) => onChange({label: v})}
                  hint="A slash makes a nested label: Clients/Acme" />
              </div>
            )}
          </div>
          <Check id={`${base}-archive`} label="Skip the Inbox (Archive it)" checked={spec.skipInbox}
            onChange={(v) => onChange({skipInbox: v})} />
          <Check id={`${base}-read`} label="Mark as read" checked={spec.markRead}
            onChange={(v) => onChange({markRead: v})} />
          <Check id={`${base}-star`} label="Star it" checked={spec.star} onChange={(v) => onChange({star: v})} />
          <Check id={`${base}-important`} label="Always mark it as important" checked={spec.markImportant}
            onChange={(v) => onChange({markImportant: v})} />
          <Check id={`${base}-spam`} label="Never send it to Spam" checked={spec.neverSpam}
            onChange={(v) => onChange({neverSpam: v})} />
          <Check id={`${base}-delete`} label="Delete it" checked={spec.delete}
            onChange={(v) => onChange({delete: v})} />
        </div>
      </fieldset>

      {query && <SearchBox base={base} spec={spec} query={query} />}

      {touched && issues.length > 0 && (
        <ul className={styles.issues} aria-label={`What filter ${n} still needs`}>
          {issues.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      {notes.length > 0 && (
        <ul className={styles.notes} aria-label={`Notes on filter ${n}`}>
          {notes.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

function SearchBox({base, spec, query}: {base: string; spec: FilterSpec; query: string}) {
  const [copied, setCopied] = useState(false);
  const outId = `${base}-search`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(query);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard access: select the text so the visitor can copy it.
      const el = document.getElementById(outId);
      const range = document.createRange();
      if (el) {
        range.selectNodeContents(el);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
    }
  };
  // window.open, not a link: the search never appears in a link on the page.
  const tryIt = () => window.open(gmailSearchUrl(spec), '_blank', 'noopener,noreferrer');

  return (
    <div className={styles.search}>
      <p className={styles.label} id={`${outId}-label`}>
        The same search in Gmail
      </p>
      <code id={outId} className={styles.query} aria-labelledby={`${outId}-label`}>
        {query}
      </code>
      <div className={styles.searchActions}>
        <button type="button" className={styles.secondary} onClick={copy}>
          {copied ? 'Copied' : 'Copy search'}
        </button>
        <button type="button" className={styles.secondary} onClick={tryIt}>
          Try it in Gmail
          <span className={styles.srOnly}> (opens in a new tab)</span>
        </button>
      </div>
    </div>
  );
}

function Text({
  id,
  label,
  value,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  const hintId = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        className={styles.input}
        type="text"
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? hintId : undefined}
      />
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}

function Check({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label htmlFor={id} className={styles.check}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
