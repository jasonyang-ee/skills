import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, readlinkSync, realpathSync, renameSync,
  rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { applyPlan } from '../installer/apply.mjs';
import { loadPackage } from '../installer/catalog.mjs';
import { main } from '../installer/cli.mjs';
import { MANIFEST_NAME } from '../installer/manifest.mjs';
import { sameFolder } from '../installer/paths.mjs';
import { buildPlan } from '../installer/plan.mjs';
import { readSnapshot } from '../installer/snapshot.mjs';
import { printable } from '../installer/text.mjs';

// Damage, interruption, and hostile input. Links are plain symlinks here, which Windows may refuse.
const posix = { skip: process.platform === 'win32' && 'creating symlinks needs privileges on Windows' };
const AGENTS = '.agents/skills';
const CLAUDE = '.claude/skills';

function put(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

function sandbox(t) {
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'skills-safety-')));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const [cwd, home, packageRoot, outside] = ['cwd', 'home', 'package', 'outside'].map((name) => join(base, name));
  for (const dir of [cwd, home, packageRoot, outside]) mkdirSync(dir);
  put(join(packageRoot, 'package.json'), '{"version":"1.2.3"}');
  for (const name of ['alpha', 'beta']) {
    put(join(packageRoot, 'skills', name, 'SKILL.md'), `---\nname: ${name}\ndescription: About ${name}.\n---\n`);
  }
  const run = async (argv, { tty = false, ...overrides } = {}) => {
    const out = { stdout: '', stderr: '' };
    const stream = (name) => ({ isTTY: tty, columns: 200, write: (text) => { out[name] += text; } });
    const code = await main(argv, {
      stdin: { isTTY: tty }, stdout: stream('stdout'), stderr: stream('stderr'), env: {}, cwd, home, packageRoot, ...overrides,
    });
    return { code, ...out };
  };
  const at = (...parts) => join(cwd, ...parts);
  const manifestAt = (dir) => at(dir, MANIFEST_NAME);
  const plan = (selection) => {
    const bundle = loadPackage(packageRoot);
    const snapshot = readSnapshot(cwd, bundle.skills);
    const full = { action: 'install', scope: 'project', targets: ['agents'], mode: 'copy', skills: ['alpha'], force: false, ...selection };
    return () => applyPlan(buildPlan(full, snapshot), snapshot, bundle);
  };
  const publish = (text) => put(join(packageRoot, 'skills/alpha/extra.md'), text);
  return { base, cwd, home, outside, run, at, manifestAt, plan, publish };
}

test('a link record only covers the exact link we would create', posix, async (t) => {
  const { run, at, manifestAt, outside } = sandbox(t);
  await run(['-y', '-m', 'link']);
  put(join(outside, 'alpha/SKILL.md'), 'theirs');
  for (const link of [join(outside, 'alpha'), '../../.agents/skills/beta', '../../.agents/../.agents/skills/alpha', at(AGENTS, 'alpha')]) {
    rmSync(at(CLAUDE, 'alpha'));
    symlinkSync(link, at(CLAUDE, 'alpha'));
    writeFileSync(manifestAt(CLAUDE), JSON.stringify({ schema: 1, skills: { alpha: { mode: 'link', link } } }));
    const { stdout } = await run(['uninstall', '-yf', '-t', 'claude']);
    assert.match(stdout, /alpha was not installed by this tool/, link);
    assert.equal(readlinkSync(at(CLAUDE, 'alpha')), link);
  }
});

test('an edit made after planning stops the run, for tracked and foreign entries', posix, async (t) => {
  const { run, at, plan } = sandbox(t);
  await run(['-y', '-t', 'agents']);
  put(at(AGENTS, 'alpha/mine.md'), 'first');
  const modified = plan({ force: true });
  writeFileSync(at(AGENTS, 'alpha/mine.md'), 'second');
  assert.throws(modified, /changed while/);

  put(at(CLAUDE, 'alpha/own.md'), 'first');
  const foreign = plan({ targets: ['claude'], force: true });
  writeFileSync(at(CLAUDE, 'alpha/own.md'), 'second');
  assert.throws(foreign, /changed while/);

  put(at(CLAUDE, 'beta'), 'first');
  const plainFile = plan({ targets: ['claude'], skills: ['beta'], force: true });
  writeFileSync(at(CLAUDE, 'beta'), 'second');
  assert.throws(plainFile, /changed while/);
  for (const path of [at(AGENTS, 'alpha/mine.md'), at(CLAUDE, 'alpha/own.md'), at(CLAUDE, 'beta')]) {
    assert.equal(readFileSync(path, 'utf8'), 'second');
  }
});

test('a skills folder that became a symlink after planning is not written through', posix, (t) => {
  const { at, plan, outside } = sandbox(t);
  const apply = plan();
  symlinkSync(outside, at('.agents'));
  assert.throws(apply, /changed while/);
  assert.deepEqual(readdirSync(outside), []);
});

test('a later apply keeps records another run added meanwhile', async (t) => {
  const { run, manifestAt, plan } = sandbox(t);
  const apply = plan();
  await run(['-y', '-t', 'agents', '-s', 'beta']);
  apply();
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(manifestAt(AGENTS), 'utf8')).skills), ['alpha', 'beta']);
});

test('the wizard flow applies the reviewed plan, not a new one', async (t) => {
  const { run, at, publish } = sandbox(t);
  await run(['-y', '-t', 'agents']);
  publish('v2');
  const selection = { action: 'install', scope: 'project', targets: ['agents'], mode: 'copy', skills: ['alpha'], force: true };
  const wizard = (last) => async ({ preview }) => {
    preview(last);
    put(at(AGENTS, 'alpha/late.md'), 'late');
    return { ...selection };
  };
  const { code, stderr } = await run([], { tty: true, runWizard: wizard(selection) });
  assert.equal(code, 1);
  assert.match(stderr, /changed while/);
  assert.equal(readFileSync(at(AGENTS, 'alpha/late.md'), 'utf8'), 'late');
  // A selection that was not the last one previewed gets a fresh plan.
  assert.equal((await run([], { tty: true, runWizard: wizard({ ...selection, skills: ['beta'] }) })).code, 0);
  assert.ok(!existsSync(at(AGENTS, 'alpha/late.md')));
});

test('a manifest path that is not a file blocks the folder, even with force', async (t) => {
  const { run, at, manifestAt } = sandbox(t);
  mkdirSync(manifestAt(AGENTS), { recursive: true });
  put(at(AGENTS, 'alpha/mine'), 'user');
  const { code, stdout } = await run(['-yf', '-t', 'agents']);
  assert.equal(code, 1);
  assert.match(stdout, /not a regular file \(force does not help\)/);
  assert.match((await run(['uninstall', '-yf'])).stdout, /not a regular file/);
  assert.deepEqual(readdirSync(at(AGENTS)).sort(), [MANIFEST_NAME, 'alpha']);
  assert.equal(readFileSync(at(AGENTS, 'alpha/mine'), 'utf8'), 'user');
});

test('an entry is undone when its manifest write fails', async (t) => {
  const { run, at, manifestAt, plan } = sandbox(t);
  const breakManifest = () => {
    rmSync(manifestAt(AGENTS), { recursive: true, force: true });
    mkdirSync(manifestAt(AGENTS), { recursive: true });
  };
  const added = plan();
  breakManifest();
  assert.throws(added);
  assert.deepEqual(readdirSync(at(AGENTS)), [MANIFEST_NAME]);

  rmSync(manifestAt(AGENTS), { recursive: true });
  await run(['-y', '-t', 'agents', '-s', 'alpha']);
  put(at(AGENTS, 'alpha/mine.md'), 'mine');
  for (const action of ['install', 'uninstall']) {
    const apply = plan({ action, force: true });
    const saved = readFileSync(manifestAt(AGENTS), 'utf8');
    breakManifest();
    assert.throws(apply);
    assert.deepEqual(readdirSync(at(AGENTS)).sort(), [MANIFEST_NAME, 'alpha'], action);
    assert.equal(readFileSync(at(AGENTS, 'alpha/mine.md'), 'utf8'), 'mine', action);
    rmSync(manifestAt(AGENTS), { recursive: true });
    writeFileSync(manifestAt(AGENTS), saved);
  }
});

test('an update killed before its manifest write is completed by the next run', async (t) => {
  const { run, manifestAt, publish } = sandbox(t);
  await run(['-y', '-t', 'agents']);
  const stale = readFileSync(manifestAt(AGENTS), 'utf8');
  publish('v2');
  await run(['-y', '-t', 'agents']);
  writeFileSync(manifestAt(AGENTS), stale);
  assert.match((await run(['-y', '-t', 'agents'])).stdout, /update .*alpha/);
  publish('v3');
  assert.equal((await run(['-y', '-t', 'agents'])).code, 0);
});

test('an untracked identical folder is adopted by install but never uninstalled', async (t) => {
  const { run, at, manifestAt } = sandbox(t);
  await run(['-y', '-t', 'agents']);
  rmSync(manifestAt(AGENTS));
  await run(['uninstall', '-yf']);
  assert.ok(existsSync(at(AGENTS, 'alpha/SKILL.md')));
  const { code, stdout } = await run(['-y', '-t', 'agents']);
  assert.equal(code, 0);
  assert.match(stdout, /alpha \(copy\), identical content, now tracked/);
  assert.match((await run(['-y', '-t', 'agents'])).stdout, /2 skills already up to date/);
});

test('leftovers of a killed run are cleaned up or put back', async (t) => {
  const { run, at } = sandbox(t);
  const hex = 'a'.repeat(12);
  await run(['-y', '-t', 'agents', '-s', 'alpha']);
  const kept = [`.alpha.new-${hex}0`, `.Alpha.new-${hex}`, '.alpha.new-user', `alpha.old-${hex}`];
  for (const name of [...kept, `.alpha.new-${hex}`, `.alpha.old-${hex}`]) put(at(AGENTS, name, 'x'), 'x');
  const before = readdirSync(at(AGENTS));
  assert.match((await run(['-n', '-t', 'agents'])).stdout, /warn .*interrupted earlier run/);
  assert.deepEqual(readdirSync(at(AGENTS)), before, 'a dry run leaves them');
  assert.equal((await run(['-y', '-t', 'agents'])).code, 0);
  assert.deepEqual(readdirSync(at(AGENTS)).sort(), [...kept, MANIFEST_NAME, 'alpha', 'beta'].sort());

  put(at(AGENTS, 'alpha/mine.md'), 'mine');
  renameSync(at(AGENTS, 'alpha'), at(AGENTS, `.alpha.old-${hex}`));
  const repaired = await run(['-y', '-t', 'agents']);
  assert.equal(repaired.code, 1);
  assert.match(repaired.stderr, /interrupted earlier run.*Run the command again/);
  assert.equal(readFileSync(at(AGENTS, 'alpha/mine.md'), 'utf8'), 'mine');
  assert.match((await run(['-y', '-t', 'agents'])).stdout, /alpha has local changes/);
});

test('control and reordering characters never reach the terminal', posix, async (t) => {
  assert.equal(printable('a\n\tb\x1b[2J\x07\x7f\x9b\u{202e}\u{2066}c'), 'a b[2Jc');
  const { base, outside, run } = sandbox(t);
  const evil = join(base, 'x\x1b[2J\x9b\u{202e}\n  same  fine');
  mkdirSync(evil);
  const outputs = [
    await run(['-n'], { cwd: evil }),
    await run(['-y'], { cwd: evil }),
    await run(['list'], { cwd: evil }),
    await run(['-y', '-s', '\x1b[2J']),
    await run(['\x9b\u{202e}']),
  ];
  symlinkSync(evil, join(outside, '.claude'));
  outputs.push(await run(['-n'], { cwd: outside }));
  for (const { stdout, stderr } of outputs) {
    assert.doesNotMatch(stdout + stderr, /[\x00-\x09\x0b-\x1f\x7f-\x9f\u{202a}-\u{202e}]|^ +same +fine/mu);
  }
});

test('a copy stays while the link to it cannot be removed', posix, async (t) => {
  for (const target of ['both', 'agents']) {
    const { run, at, outside } = sandbox(t);
    symlinkSync(outside, at('.claude'));
    assert.equal((await run(['-yf', '-m', 'link'])).code, 0);
    const { code, stdout } = await run(['uninstall', '-y', '-t', target]);
    assert.equal(code, 1);
    assert.match(stdout, /conflict .*\.agents\/skills\/alpha is still in use: the link/);
    assert.ok(existsSync(at(CLAUDE, 'alpha/SKILL.md')));
    assert.equal((await run(['uninstall', '-yf', '-t', target])).code, 0);
    assert.equal(lstatSync(at(CLAUDE, 'alpha'), { throwIfNoEntry: false }), undefined);
    assert.ok(!existsSync(at(AGENTS, 'alpha')));
  }
});

test('folders are compared by identity, and by name when one is missing', posix, (t) => {
  const { base, cwd, home } = sandbox(t);
  symlinkSync(cwd, join(base, 'alias'));
  assert.equal(sameFolder(cwd, join(base, 'alias')), true);
  assert.equal(sameFolder(cwd, home), false);
  assert.equal(sameFolder(join(base, 'no'), join(base, 'no')), true);
  assert.equal(sameFolder(cwd, join(base, 'no')), false);
});

test('an unusable home is refused for --global and harmless for a project', async (t) => {
  const { base, run, at } = sandbox(t);
  for (const home of ['', 'relative/home']) {
    const { code, stderr } = await run(['-y', '-g'], { home });
    assert.equal(code, 1);
    assert.match(stderr, /home directory is ".*", not an absolute path/);
  }
  const missing = join(base, 'missing');
  const blocked = await run(['-yf', '-g'], { home: missing });
  assert.equal(blocked.code, 1);
  assert.match(blocked.stdout, /missing does not exist/);
  assert.ok(!existsSync(missing));
  const selection = { action: 'install', scope: 'project', targets: ['agents'], mode: 'copy', skills: ['alpha'], force: false };
  for (const home of [missing, '']) {
    const runWizard = async ({ status }) => {
      assert.equal(status('global').targets.agents.skills.alpha, 'absent');
      return selection;
    };
    assert.equal((await run([], { tty: true, home, runWizard })).code, 0);
  }
  assert.ok(existsSync(at(AGENTS, 'alpha/SKILL.md')));
});

test('--help says that --force writes through a symlinked folder', async (t) => {
  assert.match((await sandbox(t).run(['--help'])).stdout, /--force[^-]*symlink/);
});

test("'*' does not hide an unknown skill name", async (t) => {
  const { run } = sandbox(t);
  const { code, stderr } = await run(['-n', '-s', '*,nope']);
  assert.equal(code, 2);
  assert.match(stderr, /nope/);
  assert.match((await run(['-n', '-s', '*', '-t', 'agents'])).stdout, /2 changes/);
});

test('a scope with both links and copies defaults to copy', posix, async (t) => {
  const { run, at } = sandbox(t);
  await run(['-y', '-m', 'link', '-s', 'alpha']);
  await run(['-y', '-m', 'copy', '-s', 'beta']);
  await run(['-y']);
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isDirectory());
  assert.ok(lstatSync(at(CLAUDE, 'beta')).isDirectory());
});
