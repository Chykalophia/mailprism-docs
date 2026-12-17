import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {ensureFullHistory, fetchSources, firstError, isShallow, runGit} from './git-history.mjs';

const git = (cwd, ...args) => execFileSync('git', args, {cwd, encoding: 'utf8'}).trim();

/** A source repository with 12 commits, one a month, and a shallow clone of it. */
function setup() {
  const dir = mkdtempSync(join(tmpdir(), 'git-history-'));
  const source = join(dir, 'source');
  execFileSync('git', ['init', '-q', '-b', 'main', source]);
  git(source, 'config', 'user.email', 'test@example.com');
  git(source, 'config', 'user.name', 'Test');
  for (let i = 1; i <= 12; i++) {
    // The first page changes only in the first commit; the second in every one.
    if (i === 1) writeFileSync(join(source, 'old-page.md'), 'old\n');
    writeFileSync(join(source, 'busy-page.md'), `edit ${i}\n`);
    git(source, 'add', '.');
    const date = `2026-${String(i).padStart(2, '0')}-01T12:00:00Z`;
    execFileSync('git', ['commit', '-q', '-m', `commit ${i}`], {
      cwd: source,
      env: {...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date},
    });
  }
  const clone = join(dir, 'clone');
  execFileSync('git', ['clone', '-q', '--depth', '3', pathToFileURL(source).href, clone]);
  return {dir, source, clone, cleanup: () => rmSync(dir, {recursive: true, force: true})};
}

const lastChange = (cwd, file) => new Date(Number(git(cwd, 'log', '-1', '--format=%ct', '--', file)) * 1000).toISOString();

test('a shallow clone gives an old page the wrong date; after the fetch it is true', async () => {
  const {clone, cleanup} = setup();
  try {
    assert.equal(await isShallow(runGit, clone), true);
    // The bug on Vercel today: the oldest fetched commit's date, not the page's own.
    assert.equal(lastChange(clone, 'old-page.md'), '2026-10-01T12:00:00.000Z');
    const lines = [];
    const outcome = await ensureFullHistory({cwd: clone, env: {}, log: (l) => lines.push(l)});
    assert.equal(outcome, 'unshallowed');
    assert.equal(await isShallow(runGit, clone), false);
    assert.equal(lastChange(clone, 'old-page.md'), '2026-01-01T12:00:00.000Z');
    assert.equal(git(clone, 'rev-list', '--count', 'HEAD'), '12');
    assert.match(lines.at(-1), /Fetched the full git history from origin \(12 commits\)/);
  } finally {
    cleanup();
  }
});

test('without a working origin it tries the GitHub address Vercel names, then gives up quietly', async () => {
  const {clone, cleanup} = setup();
  try {
    git(clone, 'remote', 'remove', 'origin');
    const calls = [];
    const run = async (args, opts) => {
      calls.push(args);
      // Stand in for github.com, which tests must not reach.
      if (args[0] === 'fetch') return {ok: false, stdout: '', stderr: 'fatal: could not read from remote'};
      return runGit(args, opts);
    };
    const lines = [];
    const outcome = await ensureFullHistory({
      cwd: clone,
      run,
      log: (l) => lines.push(l),
      env: {
        VERCEL_GIT_PROVIDER: 'github',
        VERCEL_GIT_REPO_OWNER: 'Chykalophia',
        VERCEL_GIT_REPO_SLUG: 'mailprism-docs',
        VERCEL_GIT_COMMIT_SHA: 'f9770772a24ccd1f6555bcca656f941c129e8a3e',
      },
    });
    assert.equal(outcome, 'still-shallow');
    assert.deepEqual(
      calls.filter((a) => a[0] === 'fetch'),
      [
        ['fetch', '--unshallow', '--quiet', '--no-tags', 'origin'],
        [
          'fetch',
          '--unshallow',
          '--quiet',
          '--no-tags',
          'https://github.com/Chykalophia/mailprism-docs.git',
          'f9770772a24ccd1f6555bcca656f941c129e8a3e',
        ],
      ],
    );
    assert.match(lines.at(-1), /WARNING: the clone is still shallow/);
  } finally {
    cleanup();
  }
});

test('a full checkout is left alone', async () => {
  const {source, cleanup} = setup();
  try {
    const calls = [];
    const run = (args, opts) => {
      calls.push(args[0]);
      return runGit(args, opts);
    };
    assert.equal(await ensureFullHistory({cwd: source, env: {}, run, log: () => {}}), 'full');
    assert.ok(!calls.includes('fetch'));
  } finally {
    cleanup();
  }
});

test('outside a git checkout it says so and does nothing', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'no-git-'));
  try {
    assert.equal(await ensureFullHistory({cwd: dir, env: {}, log: () => {}}), 'not-a-repo');
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});

test('fetchSources only builds a GitHub address from safe Vercel values', () => {
  assert.deepEqual(fetchSources({}), [{label: 'origin', remote: 'origin', ref: undefined}]);
  assert.equal(fetchSources({VERCEL_GIT_PROVIDER: 'gitlab', VERCEL_GIT_REPO_OWNER: 'a', VERCEL_GIT_REPO_SLUG: 'b'}).length, 1);
  assert.equal(
    fetchSources({VERCEL_GIT_PROVIDER: 'github', VERCEL_GIT_REPO_OWNER: 'a b', VERCEL_GIT_REPO_SLUG: 'x'}).length,
    1,
  );
  assert.equal(
    fetchSources({VERCEL_GIT_PROVIDER: 'github', VERCEL_GIT_REPO_OWNER: 'a', VERCEL_GIT_REPO_SLUG: '--upload-pack=x'}).length,
    1,
  );
  const [, github] = fetchSources({
    VERCEL_GIT_PROVIDER: 'github',
    VERCEL_GIT_REPO_OWNER: 'Chykalophia',
    VERCEL_GIT_REPO_SLUG: 'mailprism-docs',
    VERCEL_GIT_COMMIT_SHA: 'not-a-sha',
  });
  assert.deepEqual(github, {
    label: 'github.com/Chykalophia/mailprism-docs',
    remote: 'https://github.com/Chykalophia/mailprism-docs.git',
    ref: undefined,
  });
});

test('firstError gives the reason git printed, in one line', () => {
  // What Vercel's build machine printed: its clone has no origin remote.
  const vercel =
    "fatal: 'origin' does not appear to be a git repository\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.\n";
  assert.equal(firstError(vercel), "fatal: 'origin' does not appear to be a git repository");
  assert.equal(firstError('timed out\n'), 'timed out');
  assert.equal(firstError(''), 'unknown error');
});

test('runGit keeps the error message when git prints nothing', async () => {
  const result = await runGit(['--version'], {cwd: '/nonexistent-dir-for-test'});
  assert.equal(result.ok, false);
  assert.notEqual(result.stderr, '');
});
