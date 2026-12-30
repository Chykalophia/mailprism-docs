import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

// ThemedImage puts a light and a dark copy of a picture in the page, and hides one with
// `display: none` on a single class until the page's script starts. A `display` of our own
// on the picture beats that, and readers see both copies, one under the other.
const SRC = new URL('./', import.meta.url);
const files = (readdirSync(SRC, {recursive: true}) as string[]).map((path) => path.replaceAll('\\', '/'));
const read = (path: string) => readFileSync(new URL(path, SRC), 'utf8');

/** Classes given to a ThemedImage. */
const classes = new Set<string>();
for (const path of files.filter((f) => f.endsWith('.tsx'))) {
  for (const [, name] of read(path).matchAll(/<ThemedImage\b[^>]*?\bclassName=\{styles\.(\w+)\}/g)) {
    classes.add(name);
  }
}

/** The `img` element, or one of those classes, as a whole name. */
const picture = new RegExp(`(^|[(,\\s])img(?![\\w-])|\\.(${[...classes].join('|')})(?![\\w-])`);

/** Selectors of the rules in `css` that set `display` on a picture. */
function displayRules(css: string): string[] {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g);
  // Commas and spaces inside brackets, as in `:is(.a, .b)`, don't separate anything.
  return [...rules]
    .filter(([, , body]) => /(^|[;\s])display\s*:/.test(body))
    .flatMap(([, selectors]) => selectors.split(/,(?![^(]*\))/).map((s) => s.trim()))
    .filter((selector) => picture.test(selector.split(/[\s>+~]+(?![^(]*\))/).pop() ?? ''));
}

test('no style sheet sets display on a picture that has a light and a dark copy', () => {
  assert.ok(classes.has('img'), "the Screenshot component's class is found");
  for (const path of files.filter((f) => f.endsWith('.css'))) {
    assert.deepEqual(displayRules(read(path)), [], path);
  }
});

test('the check finds such a rule', () => {
  assert.deepEqual(displayRules('.shot a { display: block; } .shot img { display: block; width: 100%; }'), ['.shot img']);
  assert.deepEqual(displayRules('.a, .img:hover { display: block; }'), ['.img:hover']);
  assert.deepEqual(displayRules('.a :is(.img, .b) { display: block; }'), ['.a :is(.img, .b)']);
  assert.deepEqual(displayRules('.imgRow { display: flex; }'), []);
});
