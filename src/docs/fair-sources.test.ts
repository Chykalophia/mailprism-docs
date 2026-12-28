import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';

/**
 * The rules of these makers bar automated reading of their sites, which is how
 * our facts about other tools are read and rechecked. A page may name them and
 * link to their home page, so a reader can look for themselves. It may not say
 * what they cost or do. Before you compare a new tool, read its maker's terms
 * and the policies they link to. To compare one of these, a person has to read
 * its pages by hand; then change this list.
 *
 * These tests catch a link to an inner page and a dollar price beside a name.
 * They can't catch a feature claim, so read any new sentence that names a maker.
 */
const BARRED = [
  {name: /superhuman/i, site: 'superhuman.com'},
  {name: /shortwave/i, site: 'shortwave.com'},
  {name: /\bClean ?Email\b/, site: 'clean.email'},
  {name: /\bCora\b/, site: 'cora.computer'},
];

const root = new URL('../../', import.meta.url);
const files = (folder: string, ending: RegExp) =>
  readdirSync(new URL(folder, root), {recursive: true, encoding: 'utf8'})
    .filter((path) => ending.test(path) && !path.endsWith('.test.ts'))
    .map((path) => ({path: `${folder}${path}`, text: readFileSync(new URL(`${folder}${path}`, root), 'utf8')}));
const sources = [...files('docs/', /\.mdx?$/), ...files('src/', /\.tsx?$/)];

test('pages link only to the home page of a maker that bars automated reading', () => {
  assert.ok(sources.length > 80);
  for (const {path, text} of sources) {
    for (const [url] of text.matchAll(/https?:\/\/[^\s)"'<>\]]+/g)) {
      const {hostname, pathname} = new URL(url.replace(/[.,;:]+$/, ''));
      const barred = BARRED.some(({site}) => hostname === site || hostname.endsWith(`.${site}`));
      if (barred) assert.equal(pathname, '/', `${path}: ${url}`);
    }
  }
});

test('no sentence or table row gives a price next to one of those makers', () => {
  for (const {path, text} of sources) {
    // A link's address isn't what the page says, so only its words count.
    const pieces = text.replace(/\]\([^)]*\)/g, ']').split(/\n\s*\n|\n(?=[|#-])|(?<=[.!?])\s+/);
    for (const piece of pieces) {
      if (BARRED.some(({name}) => name.test(piece))) assert.doesNotMatch(piece, /\$\d/, `${path}: ${piece}`);
    }
  }
});
