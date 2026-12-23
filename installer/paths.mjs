import { createHash } from 'node:crypto';
import { lstatSync, realpathSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { expectedError } from './errors.mjs';
import { SKILL_NAME_MAX, SKILL_NAME_PATTERN, TARGET_DIRS } from './types.mjs';

export function isSkillName(name) {
  return typeof name === 'string' && name.length <= SKILL_NAME_MAX && SKILL_NAME_PATTERN.test(name);
}

export function hash(data) {
  return createHash('sha256').update(data).digest('hex');
}

/** lstat, so a symlink is reported as itself and never followed. */
export function lstatOrNull(path) {
  try {
    return lstatSync(path);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null;
    throw error;
  }
}

/** Path of a direct child of a skills folder; throws if it would land anywhere else. */
export function childPath(dir, name) {
  const path = resolve(dir, name);
  if (dirname(path) !== resolve(dir)) throw expectedError(`Refusing to touch a path outside ${dir}: ${name}`);
  return path;
}

/** Compares identity, since one folder can have several spellings; by name if either is missing. */
export function sameFolder(a, b) {
  if (a === b) return true;
  const [first, second] = [a, b].map((path) => statSync(path, { bigint: true, throwIfNoEntry: false }));
  return Boolean(first && second) && first.dev === second.dev && first.ino === second.ino;
}

/**
 * Finds a target skills folder without creating it.
 *   dir       path as the user knows it
 *   real      the same folder with every symlink resolved; null when unusable
 *   redirect  true when a folder below the scope root is a symlink
 *   problem   why the folder can never be used, or null
 */
export function locate(root, target) {
  const segments = TARGET_DIRS[target].split('/');
  const dir = join(root, ...segments);
  let shown = root;
  let real;
  let redirect = false;
  if (!isAbsolute(root)) return { dir, real: null, redirect, problem: `"${root}" is not an absolute path` };
  try {
    real = realpathSync(root);
  } catch (error) {
    if (error.code !== 'ENOENT' && error.code !== 'ENOTDIR') throw error;
    return { dir, real: null, redirect, problem: `${root} does not exist` };
  }
  if (!statSync(real).isDirectory()) return { dir, real: null, redirect, problem: `${root} is not a folder` };
  for (const segment of segments) {
    shown = join(shown, segment);
    real = join(real, segment);
    const stat = lstatOrNull(real);
    if (!stat) continue;
    if (stat.isSymbolicLink()) redirect = true;
    try {
      real = realpathSync(real);
    } catch {
      return { dir, real: null, redirect, problem: `${shown} is a broken symlink` };
    }
    if (!statSync(real).isDirectory()) {
      return { dir, real: null, redirect, problem: `${shown} is not a folder` };
    }
  }
  return { dir, real, redirect, problem: null };
}
