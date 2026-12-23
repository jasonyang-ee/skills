import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, readlinkSync, realpathSync, rmSync,
  symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { applyPlan } from '../installer/apply.mjs';
import { loadPackage } from '../installer/catalog.mjs';
import { main } from '../installer/cli.mjs';
import { MANIFEST_NAME } from '../installer/manifest.mjs';
import { buildPlan } from '../installer/plan.mjs';
import { readSnapshot } from '../installer/snapshot.mjs';

const AGENTS = '.agents/skills';
const CLAUDE = '.claude/skills';
const BOTH = ['agents', 'claude'];

const linkProblem = (() => {
  const dir = mkdtempSync(join(tmpdir(), 'skills-link-probe-'));
  try {
    symlinkSync(dir, join(dir, 'link'), 'dir');
    return false;
  } catch (error) {
    return `this system cannot create symlinks (${error.code})`;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
})();
const needsLinks = { skip: linkProblem };

function put(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

/** Every path below dir with identity, time, and content, without following links. */
function fingerprint(dir) {
  return readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = join(dir, entry.name);
    const { ino, mtimeMs, mode } = lstatSync(path);
    const content = entry.isSymbolicLink() ? readlinkSync(path) : entry.isFile() ? readFileSync(path, 'utf8') : '';
    return [{ path, ino, mtimeMs, mode, content }, ...(entry.isDirectory() ? fingerprint(path) : [])];
  });
}

function sandbox(t) {
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'skills-installer-')));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const [cwd, home, packageRoot, outside] = ['cwd', 'home', 'package', 'outside'].map((name) => join(base, name));
  for (const dir of [cwd, home, packageRoot, outside]) mkdirSync(dir);
  put(join(packageRoot, 'package.json'), '{"version":"1.2.3"}');
  for (const name of ['alpha', 'beta']) {
    put(join(packageRoot, 'skills', name, 'SKILL.md'), `---\nname: ${name}\ndescription: About ${name}.\n---\nv1\n`);
  }
  put(join(packageRoot, 'skills/alpha/references/deep/notes.md'), 'notes');

  const run = async (argv, overrides = {}) => {
    const out = { stdout: '', stderr: '' };
    const stream = (name) => ({ isTTY: overrides.tty === true, columns: 45, write: (text) => { out[name] += text; } });
    const code = await main(argv, {
      stdin: { isTTY: overrides.tty === true },
      stdout: stream('stdout'),
      stderr: stream('stderr'),
      env: overrides.env ?? {},
      cwd,
      home: overrides.home ?? home,
      packageRoot,
      runWizard: overrides.runWizard ?? (() => assert.fail('the wizard must not start')),
    });
    return { code, ...out };
  };
  const at = (...parts) => join(cwd, ...parts);
  const publish = (name, text) => put(join(packageRoot, 'skills', name, 'extra.md'), text);
  const states = async (name) => JSON.parse((await run(['list', '--json'])).stdout).skills.find((skill) => skill.name === name).states;
  return { cwd, home, packageRoot, outside, run, at, publish, states };
}

test('copy install writes full, independent copies to the chosen targets only', async (t) => {
  for (const [target, present, missing] of [['agents', [AGENTS], [CLAUDE]], ['claude', [CLAUDE], [AGENTS]], ['both', [AGENTS, CLAUDE], []]]) {
    const { run, at } = sandbox(t);
    const { code, stdout } = await run(['-y', '-t', target]);
    assert.equal(code, 0);
    assert.match(stdout, /To uninstall: /);
    for (const dir of present) {
      assert.ok(lstatSync(at(dir, 'alpha')).isDirectory());
      assert.equal(readFileSync(at(dir, 'alpha/references/deep/notes.md'), 'utf8'), 'notes');
      assert.ok(existsSync(at(dir, 'beta/SKILL.md')));
      assert.deepEqual(readdirSync(at(dir)).sort(), [MANIFEST_NAME, 'alpha', 'beta'], 'no staging leftovers');
      if (process.platform !== 'win32') {
        assert.equal(lstatSync(at(dir, 'alpha/SKILL.md')).mode & 0o777, 0o644);
        assert.equal(lstatSync(at(dir, 'alpha/references')).mode & 0o777, 0o755);
      }
    }
    for (const dir of missing) assert.ok(!existsSync(at(dir)));
  }
});

test('an update without --mode keeps a link install linked', needsLinks, async (t) => {
  const { run, at, publish } = sandbox(t);
  await run(['-y', '-m', 'link']);
  publish('alpha', 'new in v2');
  assert.equal((await run(['-y'])).code, 0);
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isSymbolicLink());
  assert.equal(readFileSync(at(CLAUDE, 'alpha/extra.md'), 'utf8'), 'new in v2');
  await run(['-y', '-m', 'copy']);
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isDirectory(), 'an explicit --mode copy still converts');
});

test('--global uses the home directory and --skill limits the install', async (t) => {
  const { run, home, cwd } = sandbox(t);
  assert.equal((await run(['-yg', '-s', 'beta'])).code, 0);
  assert.ok(existsSync(join(home, AGENTS, 'beta/SKILL.md')));
  assert.ok(!existsSync(join(home, AGENTS, 'alpha')));
  assert.deepEqual(readdirSync(cwd), []);
});

test('reinstalling writes nothing', async (t) => {
  const { run, cwd } = sandbox(t);
  for (const mode of linkProblem ? ['copy'] : ['copy', 'link']) {
    await run(['-y', '-m', mode]);
    const before = fingerprint(cwd);
    const { code, stdout } = await run(['-y', '-m', mode]);
    assert.equal(code, 0);
    assert.match(stdout, /2 skills already up to date/);
    assert.deepEqual(fingerprint(cwd), before);
  }
});

test('link install points .claude at .agents, and switching shape is an update', needsLinks, async (t) => {
  const { run, at, states } = sandbox(t);
  assert.equal((await run(['-y', '-m', 'link'])).code, 0);
  assert.ok(lstatSync(at(AGENTS, 'alpha')).isDirectory());
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isSymbolicLink());
  assert.equal(realpathSync(at(CLAUDE, 'alpha')), at(AGENTS, 'alpha'));
  assert.deepEqual(await states('alpha'), { agents: 'installed', claude: 'installed' });

  assert.equal((await run(['-y', '-m', 'copy'])).code, 0);
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isDirectory());
  assert.equal((await run(['-y', '-m', 'link'])).code, 0);
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isSymbolicLink());
});

test('link install resolves when .claude is itself a symlink', needsLinks, async (t) => {
  const { run, at, outside } = sandbox(t);
  mkdirSync(join(outside, 'deep/config'), { recursive: true });
  symlinkSync(join(outside, 'deep/config'), at('.claude'), 'dir');
  const blocked = await run(['-y', '-m', 'link']);
  assert.equal(blocked.code, 1);
  assert.ok(blocked.stdout.includes(join(outside, 'deep/config/skills')), 'names the real path');
  assert.deepEqual(readdirSync(join(outside, 'deep/config')), []);

  assert.equal((await run(['-yf', '-m', 'link'])).code, 0);
  assert.equal(realpathSync(at(CLAUDE, 'alpha')), at(AGENTS, 'alpha'));
});

test('two names for one folder never produce a self-referencing link', needsLinks, async (t) => {
  for (const [real, alias] of [['.agents', '.claude'], ['.claude', '.agents']]) {
    const { run, at } = sandbox(t);
    mkdirSync(at(real));
    symlinkSync(real, at(alias), 'dir');
    assert.equal((await run(['-y', '-m', 'link'])).code, 1);
    assert.equal((await run(['-yf', '-m', 'link'])).code, 0);
    assert.ok(lstatSync(at(real, 'skills/alpha')).isDirectory());
    assert.ok(existsSync(at(alias, 'skills/alpha/SKILL.md')));
    assert.equal((await run(['uninstall', '-yf'])).code, 0);
    assert.ok(!existsSync(at(real, 'skills/alpha')));
  }
});

test('a broken symlink or a file in place of a folder is reported, even with force', needsLinks, async (t) => {
  const { run, at } = sandbox(t);
  symlinkSync('nowhere', at('.claude'), 'dir');
  put(at('.agents'), 'a file');
  const { code, stdout } = await run(['-yf']);
  assert.equal(code, 1);
  assert.match(stdout, /broken symlink/);
  assert.match(stdout, /not a folder/);
  assert.equal(readFileSync(at('.agents'), 'utf8'), 'a file');
});

/** Plans an install directly, for behavior the command line cannot trigger. */
function planned({ cwd, packageRoot }, overrides) {
  const bundle = loadPackage(packageRoot);
  const snapshot = readSnapshot(cwd, bundle.skills);
  const selection = { action: 'install', scope: 'project', targets: BOTH, mode: 'copy', skills: ['alpha'], force: false, ...overrides };
  return { bundle, snapshot, plan: buildPlan(selection, snapshot) };
}

test('falls back to a copy when links are refused, and stays idempotent', (t) => {
  const box = sandbox(t);
  const symlink = () => { throw Object.assign(new Error('refused'), { code: 'EPERM' }); };
  const { bundle, snapshot, plan } = planned(box, { mode: 'link' });
  const { warnings } = applyPlan(plan, snapshot, { ...bundle, symlink });
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /copy instead/);
  assert.ok(lstatSync(box.at(CLAUDE, 'alpha')).isDirectory());
  assert.deepEqual(planned(box, { mode: 'link' }).plan.operations.map(({ kind }) => kind), ['same', 'same']);
});

test('Windows links are junctions with an absolute target', (t) => {
  const box = sandbox(t);
  const calls = [];
  const symlink = (target, path, type) => {
    calls.push([target, type]);
    throw Object.assign(new Error('refused'), { code: 'EPERM' });
  };
  const { bundle, snapshot, plan } = planned(box, { mode: 'link' });
  applyPlan(plan, snapshot, { ...bundle, platform: 'win32', symlink });
  assert.deepEqual(calls, [[box.at(AGENTS, 'alpha'), 'junction']]);
});

test('an entry that changed after planning is not touched', (t) => {
  const box = sandbox(t);
  const { bundle, snapshot, plan } = planned(box, { force: true });
  put(box.at(AGENTS, 'alpha/mine.md'), 'mine');
  assert.throws(() => applyPlan(plan, snapshot, bundle), /changed while/);
  assert.equal(readFileSync(box.at(AGENTS, 'alpha/mine.md'), 'utf8'), 'mine');
});

test('a failure midway keeps the manifest truthful and leaves no staging folder', (t) => {
  const box = sandbox(t);
  const { bundle, snapshot, plan } = planned(box, { targets: ['agents'], skills: ['alpha', 'beta'] });
  bundle.skills[1].contents.set('zz', 42);
  assert.throws(() => applyPlan(plan, snapshot, bundle), TypeError);
  assert.deepEqual(readdirSync(box.at(AGENTS)).sort(), [MANIFEST_NAME, 'alpha']);
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(box.at(AGENTS, MANIFEST_NAME), 'utf8')).skills), ['alpha']);
});

test('a new bundled version updates untouched skills', async (t) => {
  const { run, at, publish, states } = sandbox(t);
  await run(['-y']);
  publish('alpha', 'v2');
  assert.equal((await states('alpha')).agents, 'outdated');
  assert.equal((await states('beta')).agents, 'installed');
  assert.equal((await run(['-y'])).code, 0);
  assert.equal(readFileSync(at(CLAUDE, 'alpha/extra.md'), 'utf8'), 'v2');
});

test('local changes are kept unless forced', async (t) => {
  const { run, at, states } = sandbox(t);
  await run(['-y']);
  writeFileSync(at(AGENTS, 'alpha/SKILL.md'), 'edited');
  put(at(CLAUDE, 'beta/mine.md'), 'added');
  assert.equal((await states('alpha')).agents, 'modified');
  assert.equal((await states('beta')).claude, 'modified');
  for (const argv of [['-y'], ['uninstall', '-y', '-t', 'agents', '-s', 'alpha']]) {
    const { code, stdout } = await run(argv);
    assert.equal(code, 1);
    assert.match(stdout, /conflict .*alpha has local changes/);
    assert.equal(readFileSync(at(AGENTS, 'alpha/SKILL.md'), 'utf8'), 'edited');
  }
  assert.equal((await run(['-yf'])).code, 0);
  assert.match(readFileSync(at(AGENTS, 'alpha/SKILL.md'), 'utf8'), /^---/);
  assert.ok(!existsSync(at(CLAUDE, 'beta/mine.md')));
});

test('a foreign folder is a conflict on install and never uninstalled', async (t) => {
  const { run, at } = sandbox(t);
  put(at(AGENTS, 'alpha/own.md'), 'own');
  assert.equal((await run(['-y', '-t', 'agents'])).code, 1);
  assert.deepEqual(readdirSync(at(AGENTS, 'alpha')), ['own.md']);
  assert.ok(existsSync(at(AGENTS, 'beta/SKILL.md')), 'other skills still install');

  const removed = await run(['uninstall', '-yf']);
  assert.equal(removed.code, 0);
  assert.match(removed.stdout, /skip .*alpha was not installed by this tool/);
  assert.deepEqual(readdirSync(at(AGENTS)), ['alpha']);

  assert.equal((await run(['-yf', '-t', 'agents'])).code, 0);
  assert.deepEqual(readdirSync(at(AGENTS, 'alpha')).sort(), ['SKILL.md', 'references']);
});

test('a foreign symlink is replaced as a link; its target is never written or deleted', needsLinks, async (t) => {
  const { run, at, outside } = sandbox(t);
  put(join(outside, 'theirs/SKILL.md'), 'theirs');
  mkdirSync(at(CLAUDE), { recursive: true });
  symlinkSync(join(outside, 'theirs'), at(CLAUDE, 'alpha'), 'dir');
  const before = fingerprint(outside);

  assert.equal((await run(['-y', '-t', 'claude'])).code, 1);
  assert.equal((await run(['uninstall', '-yf'])).code, 0);
  assert.equal(readlinkSync(at(CLAUDE, 'alpha')), join(outside, 'theirs'));
  assert.equal((await run(['-yf', '-t', 'claude'])).code, 0);
  assert.ok(lstatSync(at(CLAUDE, 'alpha')).isDirectory());
  assert.deepEqual(fingerprint(outside), before);
});

test('a tracked skill swapped for a symlink becomes foreign', needsLinks, async (t) => {
  const { run, at, outside, states } = sandbox(t);
  await run(['-y']);
  put(join(outside, 'theirs/SKILL.md'), 'theirs');
  rmSync(at(AGENTS, 'alpha'), { recursive: true });
  symlinkSync(join(outside, 'theirs'), at(AGENTS, 'alpha'), 'dir');
  assert.equal((await states('alpha')).agents, 'foreign');
  assert.equal((await run(['uninstall', '-yf'])).code, 0);
  assert.ok(lstatSync(at(AGENTS, 'alpha')).isSymbolicLink());
  assert.ok(existsSync(join(outside, 'theirs/SKILL.md')));
});

test('link mode does not link to a blocked copy', needsLinks, async (t) => {
  const { run, at } = sandbox(t);
  put(at(AGENTS, 'alpha/own.md'), 'own');
  const { code, stdout } = await run(['-y', '-m', 'link', '-s', 'alpha']);
  assert.equal(code, 1);
  assert.match(stdout, /which is blocked/);
  assert.ok(!existsSync(at(CLAUDE, 'alpha')));
});

test('uninstall removes only tracked entries, then empty folders', async (t) => {
  const { run, at } = sandbox(t);
  await run(['-y']);
  put(at(CLAUDE, 'unrelated/SKILL.md'), 'keep');
  const { code, stdout } = await run(['uninstall', '-y']);
  assert.equal(code, 0);
  assert.match(stdout, /remove +\.agents\/skills\/alpha/);
  assert.ok(!existsSync(at(AGENTS)));
  assert.deepEqual(readdirSync(at(CLAUDE)), ['unrelated']);
  assert.equal((await run(['uninstall', '-y'])).code, 0);
});

test('removing the copy also removes our link to it', needsLinks, async (t) => {
  const { run, at } = sandbox(t);
  await run(['-y', '-m', 'link']);
  const { code, stdout } = await run(['uninstall', '-y', '-t', 'agents', '-s', 'alpha']);
  assert.equal(code, 0);
  assert.match(stdout, /\.claude\/skills\/alpha \(link to/);
  assert.equal(lstatSync(at(CLAUDE, 'alpha'), { throwIfNoEntry: false }), undefined);
  assert.ok(existsSync(at(CLAUDE, 'beta/SKILL.md')));
});

test('a skill this version no longer bundles is uninstalled only by name', async (t) => {
  const { run, at, packageRoot } = sandbox(t);
  await run(['-y']);
  rmSync(join(packageRoot, 'skills/beta'), { recursive: true });
  assert.equal((await run(['uninstall', '-y'])).code, 0);
  assert.deepEqual(readdirSync(at(AGENTS)).sort(), [MANIFEST_NAME, 'beta']);
  assert.equal((await run(['uninstall', '-y', '-s', 'beta'])).code, 0);
  assert.ok(!existsSync(at(AGENTS)));
});

test('a corrupt or hostile manifest means nothing is tracked', async (t) => {
  const { run, at, outside } = sandbox(t);
  await run(['-y', '-t', 'agents']);
  put(join(outside, 'precious'), 'x');
  const sum = '0'.repeat(64);
  const manifest = (skills) => JSON.stringify({ schema: 1, version: '1.2.3', skills });
  for (const text of [
    '{', 'null', '[]', '{"schema":1,"skills":[]}', '{"schema":99,"skills":{}}',
    manifest({ alpha: null, beta: { mode: 'copy', files: 'x' } }),
    manifest({ '../../../outside': { mode: 'copy', files: {} } }),
    manifest({ alpha: { mode: 'copy', files: { '../../x': sum } } }),
    manifest({ alpha: { mode: 'copy', files: { '/etc/hosts': sum } } }),
    manifest({ alpha: { mode: 'copy', files: { 'SKILL.md': 7 } } }),
    manifest({ alpha: { mode: 'copy', files: {} } }),
    manifest({ alpha: { mode: 'copy', files: { 'other.md': sum } } }),
  ]) {
    writeFileSync(at(AGENTS, MANIFEST_NAME), text);
    const { code, stdout } = await run(['uninstall', '-yf']);
    assert.equal(code, 0, text);
    assert.match(stdout, /Nothing to change/, text);
    assert.ok(existsSync(at(AGENTS, 'alpha/SKILL.md')));
    assert.ok(existsSync(join(outside, 'precious')));
  }
});

test('--dry-run prints the plan and writes nothing', async (t) => {
  const { run, cwd } = sandbox(t);
  const fresh = await run(['-n']);
  assert.equal(fresh.code, 0);
  assert.match(fresh.stdout, /add +\.agents\/skills\/alpha/);
  assert.deepEqual(readdirSync(cwd), []);
  await run(['-y']);
  const before = fingerprint(cwd);
  await run(['uninstall', '-n']);
  assert.deepEqual(fingerprint(cwd), before);
});

test('without a terminal, --yes is required; bad skill names are usage errors', async (t) => {
  const { run, cwd } = sandbox(t);
  for (const argv of [[], ['uninstall']]) {
    const { code, stderr } = await run(argv);
    assert.equal(code, 2);
    assert.match(stderr, /--yes/);
  }
  const { code, stderr } = await run(['-y', '-s', 'constructor']);
  assert.equal(code, 2);
  assert.match(stderr, /constructor/);
  assert.deepEqual(readdirSync(cwd), []);
});

test('the wizard gets the flags as defaults, and cancelling exits 130', async (t) => {
  const { run, cwd, home } = sandbox(t);
  let options;
  const { code } = await run(['-g', '-s', 'beta'], { tty: true, runWizard: async (given) => { options = given; return null; } });
  assert.equal(code, 130);
  assert.equal(options.version, '1.2.3');
  assert.deepEqual(options.defaults, { action: 'install', scope: 'global', skills: ['beta'] });
  assert.deepEqual(options.scopes, { project: { root: cwd }, global: { root: home } });
  assert.deepEqual(options.skills[0], { name: 'alpha', description: 'About alpha.' });
  assert.equal(options.status('project').targets.agents.skills.alpha, 'absent');
  const preview = options.preview({ action: 'install', scope: 'project', targets: BOTH, mode: 'copy', skills: ['alpha'], force: false });
  assert.equal(preview.changes, 2);
  assert.equal(preview.conflicts, 0);
  assert.deepEqual([...readdirSync(cwd), ...readdirSync(home)], []);
});

test('the selection returned by the wizard is what gets applied', async (t) => {
  const { run, cwd, home } = sandbox(t);
  const selection = { action: 'install', scope: 'global', targets: ['claude'], mode: 'copy', skills: ['beta'], force: false };
  assert.equal((await run([], { tty: true, runWizard: async () => selection })).code, 0);
  assert.ok(existsSync(join(home, CLAUDE, 'beta/SKILL.md')));
  assert.ok(!existsSync(join(home, CLAUDE, 'alpha')));
  assert.ok(!existsSync(join(home, '.agents')));
  assert.deepEqual(readdirSync(cwd), []);
});

test('list prints JSON with a stable shape, and trims text to the terminal', async (t) => {
  const { run, cwd } = sandbox(t);
  await run(['-y', '-t', 'agents', '-s', 'alpha']);
  const { code, stdout } = await run(['list', '--json']);
  assert.equal(code, 0);
  assert.deepEqual(JSON.parse(stdout), {
    version: '1.2.3',
    scope: 'project',
    root: cwd,
    targets: { agents: join(cwd, AGENTS), claude: join(cwd, CLAUDE) },
    skills: [
      { name: 'alpha', description: 'About alpha.', states: { agents: 'installed', claude: 'absent' } },
      { name: 'beta', description: 'About beta.', states: { agents: 'absent', claude: 'absent' } },
    ],
  });
  assert.match((await run(['list'])).stdout, /alpha +installed +absent +About alpha\./);
  const row = (await run(['list'], { tty: true })).stdout.split('\n').find((line) => line.startsWith('alpha'));
  assert.ok(row.length <= 45);
  assert.match(row, /^alpha +installed +absent +About.*\.\.\.$|^alpha +installed +absent +About alpha\.$/);
});

test('color only on a terminal that allows it', async (t) => {
  const { run } = sandbox(t);
  const colored = async (argv, overrides) => (await run(argv, overrides)).stdout.includes('\x1b[');
  assert.equal(await colored(['-n'], { tty: true }), true);
  assert.equal(await colored(['-n'], { tty: false }), false);
  assert.equal(await colored(['-n', '--no-color'], { tty: true }), false);
  assert.equal(await colored(['-n'], { tty: true, env: { NO_COLOR: '1' } }), false);
});
