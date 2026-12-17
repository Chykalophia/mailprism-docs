// Runs before `docusaurus build` on Vercel (see the build:deploy script).
//
// Vercel clones only the newest few commits. Docusaurus reads each page's
// "Last updated" date, and the sitemap's <lastmod>, from `git log`, so in that
// shallow clone every page last changed before the oldest fetched commit gets
// that commit's date instead of its own. This fetches the rest of the history
// first, so those dates are true.
//
// It never fails the build: if the fetch can't run, it logs why and the build
// goes on. indexnow.mjs then sees the clone is still shallow and leaves
// <lastmod> out of the sitemap rather than publish wrong dates.

import {execFile} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const PREFIX = '[git-history]';
const FETCH_TIMEOUT_MS = 120_000;

/** Runs git and resolves to {ok, stdout, stderr}; never rejects. */
export function runGit(args, {cwd = process.cwd(), timeout = FETCH_TIMEOUT_MS} = {}) {
  return new Promise((resolve) => {
    execFile('git', args, {cwd, timeout, maxBuffer: 10 * 1024 * 1024}, (error, stdout, stderr) => {
      resolve({ok: !error, stdout: String(stdout ?? ''), stderr: String(stderr ?? error?.message ?? '')});
    });
  });
}

/** True when the checkout at cwd is a shallow clone; null when git can't say. */
export async function isShallow(run = runGit, cwd) {
  const result = await run(['rev-parse', '--is-shallow-repository'], {cwd});
  if (!result.ok) return null;
  return result.stdout.trim() === 'true';
}

/**
 * Where to fetch the missing history from, in order: the clone's own origin,
 * then the GitHub repository Vercel names in its system environment variables.
 */
export function fetchSources(env) {
  const sources = [{label: 'origin', remote: 'origin', ref: undefined}];
  const owner = env.VERCEL_GIT_REPO_OWNER;
  const slug = env.VERCEL_GIT_REPO_SLUG;
  if (env.VERCEL_GIT_PROVIDER === 'github' && owner && slug && /^[\w.-]+$/.test(owner) && /^[\w.-]+$/.test(slug)) {
    const sha = env.VERCEL_GIT_COMMIT_SHA;
    sources.push({
      label: `github.com/${owner}/${slug}`,
      remote: `https://github.com/${owner}/${slug}.git`,
      // Asking for the deployed commit itself deepens its own history, also
      // on a preview branch that main doesn't contain.
      ref: sha && /^[0-9a-f]{40}$/.test(sha) ? sha : undefined,
    });
  }
  return sources;
}

/** git's own "fatal:" line, or its last line: the reason, in one line. */
export function firstError(stderr) {
  const lines = String(stderr ?? '').split('\n').map((l) => l.trim()).filter(Boolean);
  return lines.find((l) => /^(fatal|error):/.test(l)) ?? lines.at(-1) ?? 'unknown error';
}

/**
 * Makes the checkout at cwd a full clone if it is shallow. Resolves to one of
 * 'not-a-repo', 'full', 'unshallowed', 'still-shallow'. Never throws.
 */
export async function ensureFullHistory({cwd = process.cwd(), env = process.env, run = runGit, log = console.log} = {}) {
  const shallow = await isShallow(run, cwd);
  if (shallow === null) {
    log(`${PREFIX} Not a git checkout; page dates come from Docusaurus's fallback.`);
    return 'not-a-repo';
  }
  if (!shallow) {
    log(`${PREFIX} Full git history present; page dates are read from it.`);
    return 'full';
  }
  for (const source of fetchSources(env)) {
    const args = ['fetch', '--unshallow', '--quiet', '--no-tags', source.remote];
    if (source.ref) args.push(source.ref);
    const result = await run(args, {cwd});
    if (result.ok && (await isShallow(run, cwd)) === false) {
      const count = await run(['rev-list', '--count', 'HEAD'], {cwd});
      log(`${PREFIX} Fetched the full git history from ${source.label} (${count.stdout.trim() || '?'} commits), so page dates are true.`);
      return 'unshallowed';
    }
    log(`${PREFIX} Could not fetch history from ${source.label}: ${firstError(result.stderr)}`);
  }
  log(`${PREFIX} WARNING: the clone is still shallow. Page dates may be wrong; the sitemap will carry no <lastmod>.`);
  return 'still-shallow';
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    await ensureFullHistory();
  } catch (error) {
    console.log(`${PREFIX} WARNING: skipped after an unexpected error: ${error?.message ?? error}`);
  }
  process.exitCode = 0;
}
