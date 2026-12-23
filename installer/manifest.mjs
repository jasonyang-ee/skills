import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { join, posix, win32 } from 'node:path';
import { isSkillName, lstatOrNull } from './paths.mjs';

export const MANIFEST_NAME = '.jasonyang-ee-skills.json';
const SCHEMA = 1;

/**
 * @typedef {{mode: 'copy', files: Map<string, string>, linkFallback?: boolean}
 *   | {mode: 'link', link: string}} ManifestRecord
 * linkFallback marks a copy written because the system refused to create a link.
 */

/**
 * The file is user-writable, so anything unexpected in it means "not tracked".
 * @returns {Map<string, ManifestRecord>}
 */
export function readManifest(dir) {
  const path = join(dir, MANIFEST_NAME);
  const records = new Map();
  let json;
  try {
    if (!lstatOrNull(path)?.isFile()) return records;
    json = JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return records;
  }
  if (json?.schema !== SCHEMA || !isObject(json.skills)) return records;
  for (const [name, value] of Object.entries(json.skills)) {
    const record = isSkillName(name) && parseRecord(value);
    if (record) records.set(name, record);
  }
  return records;
}

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseRecord(value) {
  if (!isObject(value)) return null;
  if (value.mode === 'link') {
    return typeof value.link === 'string' && value.link ? { mode: 'link', link: value.link } : null;
  }
  if (value.mode !== 'copy' || !isObject(value.files)) return null;
  const files = Object.entries(value.files);
  // Every skill has a SKILL.md, so a record without one describes something else.
  if (!Object.hasOwn(value.files, 'SKILL.md')) return null;
  if (!files.every(([path, sum]) => isSafeRelative(path) && /^[0-9a-f]{64}$/.test(sum))) return null;
  return { mode: 'copy', files: new Map(files), ...(value.linkFallback === true && { linkFallback: true }) };
}

function isSafeRelative(path) {
  return !posix.isAbsolute(path) && !win32.isAbsolute(path) && !/^[a-z]:/i.test(path)
    && !path.split(/[\\/]/).some((part) => part === '' || part === '.' || part === '..');
}

/** Atomic; an empty manifest removes the file. */
export function writeManifest(dir, records, version) {
  const path = join(dir, MANIFEST_NAME);
  if (records.size === 0) {
    rmSync(path, { force: true });
    return;
  }
  const skills = Object.fromEntries([...records].sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, record]) => [
    name,
    record.files ? { ...record, files: Object.fromEntries(record.files) } : record,
  ]));
  const temp = `${path}.${randomBytes(6).toString('hex')}`;
  try {
    writeFileSync(temp, `${JSON.stringify({ schema: SCHEMA, version, skills }, null, 2)}\n`, { flag: 'wx' });
    renameSync(temp, path);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
}
