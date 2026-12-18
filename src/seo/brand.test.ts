import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {
  BRAND_ALTERNATE_NAME,
  BRAND_NAME,
  DOCS_URL,
  LOGO_URL,
  MARKETING_URL,
  ORGANIZATION_ID,
  PARENT_ORGANIZATION,
  WEBSITE_ID,
  brandHeadTag,
  brandStructuredDataJson,
} from './brand.ts';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(join(root, path), 'utf8');

type Node = {[key: string]: unknown};

/** Every object in a JSON-LD value, nested ones included. */
function nodes(value: unknown, out: Node[] = []): Node[] {
  if (Array.isArray(value)) value.forEach((v) => nodes(v, out));
  else if (value && typeof value === 'object') {
    out.push(value as Node);
    Object.values(value).forEach((v) => nodes(v, out));
  }
  return out;
}

const ofType = (all: Node[], type: string) =>
  all.filter((n) => n['@type'] === type || (Array.isArray(n['@type']) && n['@type'].includes(type)));

test('the brand record names MailPrism both ways and points at both sites', () => {
  const all = nodes(JSON.parse(brandStructuredDataJson()));
  const [org] = ofType(all, 'Organization');
  const [site] = ofType(all, 'WebSite');
  assert.equal(org['@id'], ORGANIZATION_ID);
  assert.equal(org.name, BRAND_NAME);
  assert.equal(org.alternateName, BRAND_ALTERNATE_NAME);
  assert.equal(org.url, MARKETING_URL);
  assert.equal(site['@id'], WEBSITE_ID);
  assert.equal(site.name, BRAND_NAME);
  assert.equal(site.alternateName, BRAND_ALTERNATE_NAME);
  assert.equal(site.url, DOCS_URL);
  assert.deepEqual(site.publisher, {'@id': ORGANIZATION_ID});
  assert.equal(BRAND_NAME, 'MailPrism');
  assert.equal(BRAND_ALTERNATE_NAME, 'Mail Prism');
});

// The marketing site's Organization (MailPrism-Marketing, src/lib/seo.ts) names
// this parent, inline and with no @id; keep the two records equal.
test('the Organization names Chykalophia as its parent, as the marketing site does', () => {
  const all = nodes(JSON.parse(brandStructuredDataJson()));
  const [org] = ofType(all, 'Organization');
  assert.deepEqual(org.parentOrganization, {
    '@type': 'Organization',
    name: 'Chykalophia',
    url: 'https://chykalophia.com',
  });
  assert.deepEqual(org.parentOrganization, PARENT_ORGANIZATION);
});

// The marketing site (Chykalophia/MailPrism-Marketing, src/lib/seo.ts) uses
// this @id, name and alternate name for the same Organization; keep them equal.
test('the Organization uses the marketing site\u2019s id, so both sites describe one brand', () => {
  assert.equal(ORGANIZATION_ID, 'https://mailprism.ai/#organization');
});

test('the logo is a file this site ships, at least 112 px square', () => {
  assert.ok(LOGO_URL.startsWith(`${DOCS_URL}/`));
  const png = readFileSync(join(root, 'static', LOGO_URL.slice(DOCS_URL.length)));
  assert.equal(png.toString('latin1', 1, 4), 'PNG');
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  assert.equal(width, height);
  assert.ok(width >= 112, `${width}px`);
});

test('it claims nothing beyond names, addresses and the logo', () => {
  const all = nodes(JSON.parse(brandStructuredDataJson()));
  for (const key of ['sameAs', 'aggregateRating', 'review', 'award', 'foundingDate', 'numberOfEmployees']) {
    assert.ok(all.every((n) => !(key in n)), key);
  }
});

test('it cannot close the script tag it sits in', () => {
  assert.equal(brandStructuredDataJson().includes('<'), false);
});

test('docusaurus.config.ts adds it to every page as a JSON-LD script', () => {
  assert.match(read('docusaurus.config.ts'), /^\s*brandHeadTag\(\),$/m);
  const tag = brandHeadTag();
  assert.equal(tag.tagName, 'script');
  assert.deepEqual(tag.attributes, {type: 'application/ld+json'});
  assert.equal(tag.innerHTML, brandStructuredDataJson());
});

/** Every .ts, .tsx, .md and .mdx file under a folder. */
function sources(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(join(root, dir))) {
    const path = join(dir, name);
    if (statSync(join(root, path)).isDirectory()) sources(path, out);
    else if (/\.(tsx?|mdx?)$/.test(name) && !name.endsWith('.test.ts')) out.push(path);
  }
  return out;
}

test('no page describes an Organization or WebSite of its own: they point at the site-wide one', () => {
  for (const path of [...sources('src'), ...sources('docs')]) {
    if (path === join('src', 'seo', 'brand.ts')) continue;
    const text = read(path);
    assert.doesNotMatch(text, /'@type':\s*'(Organization|WebSite)'/, path);
    assert.doesNotMatch(text, /"@type":\s*"(Organization|WebSite)"/, path);
  }
});

// After `npm run build`: every built page holds exactly one Organization and one
// WebSite record, the site-wide ones, and its other JSON-LD points at them.
const buildDir = join(root, 'build');

function htmlFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) htmlFiles(path, out);
    else if (name.endsWith('.html')) out.push(path);
  }
  return out;
}

test(
  'each built page has exactly one Organization and one WebSite record',
  {skip: existsSync(buildDir) ? false : 'no build/ folder: run npm run build first'},
  () => {
    const pages = htmlFiles(buildDir);
    assert.ok(pages.length > 100, `${pages.length} pages`);
    for (const page of pages) {
      const html = readFileSync(page, 'utf8');
      const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
      const all = scripts.flatMap(([, json]) => nodes(JSON.parse(json)));
      // The brand's parent company, nested inside its record, isn't a second
      // description of the brand: leave it out of the count.
      const parents = new Set(all.map((n) => n.parentOrganization).filter(Boolean));
      const orgs = ofType(all, 'Organization').filter((n) => !parents.has(n));
      const sites = ofType(all, 'WebSite');
      const where = page.slice(buildDir.length);
      assert.equal(orgs.length, 1, `${where}: ${orgs.length} Organization records`);
      assert.equal(sites.length, 1, `${where}: ${sites.length} WebSite records`);
      assert.equal(orgs[0]['@id'], ORGANIZATION_ID, where);
      assert.equal(sites[0]['@id'], WEBSITE_ID, where);
      for (const ref of all.filter((n) => n['@id'] === ORGANIZATION_ID && n !== orgs[0])) {
        assert.deepEqual(Object.keys(ref), ['@id'], `${where}: a second description of the Organization`);
      }
    }
  },
);
