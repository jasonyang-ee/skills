import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { REPO_ROOT } from './helpers.mjs';

/**
 * The installer runs on a user's machine straight from this repository, so
 * what it is allowed to pull in is a security boundary, not a style choice.
 * These checks keep that boundary from eroding one convenient import at a time.
 */
const pkg = JSON.parse(readFileSync(join(REPO_ROOT, 'package.json'), 'utf8'));

// npm runs a nested install (devDependencies and lifecycle scripts included)
// inside a git dependency when any of these scripts, or workspaces, is present.
const NESTED_INSTALL_TRIGGERS = ['preinstall', 'install', 'postinstall', 'build', 'prepack', 'prepare'];

const ALLOWED_BUILTINS = new Set([
  'node:crypto',
  'node:fs',
  'node:os',
  'node:path',
  'node:process',
  'node:string_decoder',
  'node:url',
  'node:util',
]);

/** Comments mention modules in type annotations; only real code counts. */
function code(path) {
  return readFileSync(path, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return entry.name.endsWith('.mjs') ? [path] : [];
  });
}

const shipped = ['bin', 'installer'].flatMap((dir) => sourceFiles(join(REPO_ROOT, dir)));

describe('the package is safe to run with npx from git', () => {
  it('stays unpublishable and free of runtime dependencies', () => {
    assert.equal(pkg.private, true);
    for (const field of ['dependencies', 'optionalDependencies', 'peerDependencies', 'bundleDependencies', 'bundledDependencies']) {
      assert.deepEqual(Object.keys(pkg[field] ?? {}), [], `package.json must not declare ${field}`);
    }
  });

  it('declares nothing that makes npm install devDependencies on the user machine', () => {
    const present = NESTED_INSTALL_TRIGGERS.filter((name) => name in (pkg.scripts ?? {}));
    assert.deepEqual(present, [], `scripts trigger a nested install: ${present.join(', ')}`);
    assert.equal(pkg.workspaces, undefined);
  });

  it('exposes exactly one executable, and it exists', () => {
    const bins = Object.values(pkg.bin ?? {});
    assert.equal(bins.length, 1, 'npx picks the executable unambiguously only when there is one');
    const source = readFileSync(join(REPO_ROOT, bins[0]), 'utf8');
    assert.match(source, /^#!\/usr\/bin\/env node\r?\n/);
  });

  it('packs the installer and the skills it installs', () => {
    const files = (pkg.files ?? []).map((entry) => entry.replace(/\/$/, ''));
    for (const required of ['bin', 'installer', 'skills']) {
      assert.ok(files.includes(required), `package.json files must include ${required}`);
    }
    const missing = files.filter((entry) => !existsSync(join(REPO_ROOT, entry)));
    assert.deepEqual(missing, [], `package.json files entries do not exist: ${missing.join(', ')}`);
  });
});

describe('installer source stays inside its sandbox', () => {
  it('imports only relative modules and allowed Node builtins', () => {
    assert.ok(shipped.length > 0, 'no installer source found');
    const offenders = [];
    for (const path of shipped) {
      const source = code(path);
      const specifiers = [
        // Statements start a line and hold no quote before their specifier.
        ...source.matchAll(/^\s*(?:import|export)\b[^'"]*?\bfrom\s*['"]([^'"]+)['"]/gm),
        ...source.matchAll(/^\s*import\s*['"]([^'"]+)['"]/gm),
        ...source.matchAll(/\bimport\s*\(\s*['"]([^'"]+)['"]/g),
        ...source.matchAll(/\brequire\s*\(\s*['"]([^'"]+)['"]/g),
      ].map((match) => match[1]);
      for (const specifier of specifiers) {
        if (specifier.startsWith('./') || specifier.startsWith('../')) continue;
        if (!ALLOWED_BUILTINS.has(specifier)) offenders.push(`${relative(REPO_ROOT, path)}: ${specifier}`);
      }
    }
    assert.deepEqual(offenders, [], `disallowed imports: ${offenders.join('; ')}`);
  });

  it('uses no network API that needs no import', () => {
    const offenders = shipped.filter((path) => /\b(?:fetch|WebSocket|EventSource|XMLHttpRequest)\s*\(/.test(code(path)));
    assert.deepEqual(offenders.map((path) => relative(REPO_ROOT, path)), []);
  });

  it('never builds code from strings or imports a computed specifier', () => {
    const offenders = shipped.filter((path) => {
      const source = code(path);
      return /\beval\s*\(|\bnew\s+Function\b|\bimport\s*\(\s*[^'"\s]|\brequire\s*\(\s*[^'"\s]/.test(source);
    });
    assert.deepEqual(offenders.map((path) => relative(REPO_ROOT, path)), []);
  });
});
