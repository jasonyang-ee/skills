import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArguments } from '../installer/args.mjs';
import { loadPackage, parseFrontmatter } from '../installer/catalog.mjs';
import { collapse, loadSkills, REPO_ROOT } from './helpers.mjs';

test('arguments: defaults, aliases, lists, and short groups', () => {
  assert.equal(parseArguments([]).command, 'install');
  assert.equal(parseArguments(['remove']).command, 'uninstall');
  const args = parseArguments(['-gfy', '--target=claude,agents', '-s', 'a,b', '--skill', 'c', '-m', 'copy']);
  assert.equal(args.scope, 'global');
  assert.equal(args.force, true);
  assert.equal(args.yes, true);
  assert.deepEqual(args.targets, ['agents', 'claude']);
  assert.deepEqual(args.skills, ['a', 'b', 'c']);
  assert.deepEqual(parseArguments(['-t', 'both']).targets, ['agents', 'claude']);
  assert.deepEqual(parseArguments(['-m', 'link']).targets, ['agents', 'claude']);
});

test('arguments: usage errors name the bad value and exit 2', () => {
  for (const [argv, pattern] of [
    [['-p', '-g'], /--project or --global/],
    [['--bogus'], /--bogus/],
    [['frobnicate'], /frobnicate/],
    [['install', 'cook'], /cook/],
    [['--', '--global'], /--global/],
    [['-t', 'cursor'], /cursor/],
    [['-t', ''], /target/],
    [['-m', 'hard'], /hard/],
    [['-m', 'link', '-t', 'claude'], /both targets/],
    [['--json'], /--json/],
    [['--mode'], /mode/],
  ]) {
    assert.throws(() => parseArguments(argv), (error) => error.exitCode === 2 && pattern.test(error.message), argv.join(' '));
  }
});

test('catalog: agrees with js-yaml for every bundled skill', () => {
  const expected = loadSkills().map(({ dirName, parsed }) => ({ name: dirName, description: collapse(parsed.data.description) }));
  const actual = loadPackage(REPO_ROOT).skills.map(({ name, description }) => ({ name, description }));
  assert.deepEqual(actual, expected.sort((a, b) => (a.name < b.name ? -1 : 1)));
});

test('catalog: reads each scalar style', () => {
  const description = (yaml) => parseFrontmatter(`---\nname: x\ndescription: ${yaml}\nother: y\n---\n`).description;
  assert.equal(description('plain: text # comment'), 'plain: text');
  assert.equal(description('plain\n  continued'), 'plain continued');
  assert.equal(description("'it''s # fine'"), "it's # fine");
  assert.equal(description('"a \\"b\\" \\/" # note'), 'a "b" /');
  for (const style of ['|', '|-', '|+', '>', '>-', '>+', '|2-']) {
    assert.equal(description(`${style}\n  one\n  two: #2`), 'one two: #2', style);
  }
  assert.throws(() => description('[a, b]'), /unsupported/);
  assert.equal(parseFrontmatter('\u{feff}---\nname: x\n---\n').name, 'x', 'byte order mark');
});

test('catalog: rejects unusable bundled skills', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'skills-catalog-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, 'package.json'), '{"version":"1.0.0"}');
  const check = (dirName, frontmatter, pattern, prepare = () => {}) => {
    const dir = join(root, 'skills', dirName);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), `---\n${frontmatter}\n---\n`);
    prepare(dir);
    assert.throws(() => loadPackage(root), pattern);
    rmSync(dir, { recursive: true });
  };
  check('a', 'description: d', /no name/);
  check('a', 'name: b\ndescription: d', /must match/);
  check('Bad_Name', 'name: Bad_Name\ndescription: d', /invalid name/);
  check('x'.repeat(65), `name: ${'x'.repeat(65)}\ndescription: d`, /invalid name/);
  if (process.platform !== 'win32') {
    check('a', 'name: a\ndescription: d', /symlink/, (dir) => symlinkSync('SKILL.md', join(dir, 'extra')));
  }
});
