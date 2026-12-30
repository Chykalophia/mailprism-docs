import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';

// ThemedImage puts a light and a dark copy of a picture in the page, and hides one with
// `display: none` on a single class until the page's script starts. A `display` of our own
// on the picture beats that, and readers see both copies, one under the other.
const SRC = new URL('./', import.meta.url);
const files = (readdirSync(SRC, {recursive: true}) as string[]).map((path) => path.replaceAll('\\', '/'));
const read = (path: string) => readFileSync(new URL(path, SRC), 'utf8');

/** Classes given to a ThemedImage, plus the `img` element itself. */
const pictures = new Set(['img']);
for (const path of files.filter((f) => f.endsWith('.tsx'))) {
  for (const [, name] of read(path).matchAll(/<ThemedImage\b[^>]*?\bclassName=\{styles\.(\w+)\}/g)) {
    pictures.add(`.${name}`);
  }
}

/** Selectors of the rules in `css` that set `display` on a picture. */
function displayRules(css: string): string[] {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g);
  return [...rules]
    .filter(([, , body]) => /(^|[;\s])display\s*:/.test(body))
    .flatMap(([, selectors]) => selectors.split(',').map((s) => s.trim()))
    .filter((selector) => {
      const last = selector.split(/[\s>+~]+/).pop() ?? '';
      return [...pictures].some((p) => last === p || (last.startsWith(p) && /^[.:[#]/.test(last.slice(p.length))));
    });
}

test('no style sheet sets display on a picture that has a light and a dark copy', () => {
  assert.ok(pictures.has('.img'), "the Screenshot component's class is found");
  for (const path of files.filter((f) => f.endsWith('.css'))) {
    assert.deepEqual(displayRules(read(path)), [], path);
  }
});

test('the check finds such a rule', () => {
  assert.deepEqual(displayRules('.shot a { display: block; } .shot img { display: block; width: 100%; }'), ['.shot img']);
  assert.deepEqual(displayRules('.a, .img:hover { display: block; }'), ['.img:hover']);
  assert.deepEqual(displayRules('.imgRow { display: flex; }'), []);
});
