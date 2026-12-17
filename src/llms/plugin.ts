import {readFileSync, writeFileSync} from 'node:fs';
import {join, relative} from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {type DocInfo, llmsFullTxt, llmsTxt, namedIds} from './build.ts';

interface LoadedDoc {
  id: string;
  title: string;
  description: string;
  permalink: string;
  source: string;
}

/**
 * Writes llms.txt and llms-full.txt to the site's root at build time, from the
 * docs as Docusaurus loaded them (see build.ts). The build fails if a page the
 * files name is missing, or isn't among the built pages.
 */
export default function llmsTxtPlugin(context: LoadContext): Plugin {
  let docs: DocInfo[] = [];
  return {
    name: 'mailprism-llms-txt',

    async allContentLoaded({allContent}) {
      const content = allContent['docusaurus-plugin-content-docs']?.default as
        | {loadedVersions: {docs: LoadedDoc[]}[]}
        | undefined;
      const loaded = content?.loadedVersions?.[0]?.docs ?? [];
      docs = loaded.map((doc) => ({
        id: doc.id,
        title: doc.title,
        description: doc.description,
        permalink: doc.permalink,
        // "@site/docs/account/plans.md" -> "docs/account/plans.md"
        sourcePath: doc.source.replace(/^@site\//, ''),
      }));
    },

    async postBuild({outDir, routesPaths}) {
      const routes = new Set(routesPaths);
      const byId = new Map(docs.map((doc) => [doc.id, doc]));
      for (const id of namedIds()) {
        const doc = byId.get(id);
        if (!doc || !routes.has(doc.permalink)) {
          throw new Error(`llms.txt names "${id}", but the build has no page for it.`);
        }
      }
      const read = (doc: DocInfo) => readFileSync(join(context.siteDir, doc.sourcePath), 'utf8');
      writeFileSync(join(outDir, 'llms.txt'), llmsTxt(docs));
      writeFileSync(join(outDir, 'llms-full.txt'), llmsFullTxt(docs, read));
      console.log(`[llms.txt] wrote llms.txt and llms-full.txt to ${relative(context.siteDir, outDir) || '.'}`);
    },
  };
}
