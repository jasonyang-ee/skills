import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expectedError } from './errors.mjs';
import { hash, isSkillName, lstatOrNull } from './paths.mjs';

/**
 * @typedef {object} BundledSkill
 * @property {string} name
 * @property {string} description
 * @property {Map<string, Buffer>} contents  Relative path ('/' separated) -> bytes.
 * @property {Map<string, string>} files     Relative path -> SHA-256.
 */

/** @returns {{version: string, skills: BundledSkill[]}} */
export function loadPackage(packageRoot) {
  const { version } = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8'));
  const skillsDir = join(packageRoot, 'skills');
  const skills = readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && lstatOrNull(join(skillsDir, entry.name, 'SKILL.md')))
    .map((entry) => loadSkill(join(skillsDir, entry.name), entry.name))
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  if (skills.length === 0) throw expectedError(`No bundled skills found in ${skillsDir}`);
  return { version, skills };
}

function loadSkill(dir, dirName) {
  const contents = readTree(dir);
  const fields = parseFrontmatter(contents.get('SKILL.md').toString('utf8'), dirName);
  if (!fields.name) throw expectedError(`Bundled skill "${dirName}" has no name in SKILL.md`);
  if (fields.name !== dirName) {
    throw expectedError(`Bundled skill "${dirName}" is named "${fields.name}" in SKILL.md; the two must match`);
  }
  if (!isSkillName(dirName)) throw expectedError(`Bundled skill "${dirName}" has an invalid name`);
  if (!fields.description) throw expectedError(`Bundled skill "${dirName}" has no description in SKILL.md`);
  const files = new Map([...contents].map(([path, data]) => [path, hash(data)]));
  return { name: dirName, description: fields.description, contents, files };
}

function readTree(dir, prefix = '', contents = new Map()) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) readTree(path, `${prefix}${entry.name}/`, contents);
    else if (entry.isFile()) contents.set(prefix + entry.name, readFileSync(path));
    else throw expectedError(`Bundled skill contains a symlink or special file, refusing to install it: ${path}`);
  }
  return contents;
}

/**
 * Reads only `name` and `description` from the frontmatter. Covers the YAML
 * scalar styles skills use: plain, quoted, and block (| and >).
 */
export function parseFrontmatter(raw, label = 'SKILL.md') {
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(raw.replace(/^\u{feff}/u, ''));
  if (!match) throw expectedError(`${label}: no YAML frontmatter`);
  const fields = {};
  let current = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (current && (/^[ \t]/.test(line) || line === '')) {
      current.more.push(line);
      continue;
    }
    const key = /^([\w-]+):(?:[ \t]+(.*))?$/.exec(line);
    current = key ? { first: (key[2] ?? '').trim(), more: [] } : null;
    if (key) fields[key[1]] = current;
  }
  const read = (key) => (Object.hasOwn(fields, key) ? collapse(parseScalar(fields[key], `${label}: ${key}`)) : '');
  return { name: read('name'), description: read('description') };
}

function collapse(text) {
  return text.replace(/[\r\n]+/g, ' ').trim();
}

function parseScalar({ first, more }, label) {
  const block = /^[|>](?:[+-]?([1-9])?|([1-9])[+-])(?:\s+#.*)?$/.exec(first);
  if (block) {
    const firstLine = more.find((line) => line.trim() !== '') ?? '';
    const indent = Number(block[1] ?? block[2] ?? /^ */.exec(firstLine)[0].length);
    // Folding (>) and literal (|) only differ in line breaks, which collapse() removes.
    return more.map((line) => line.slice(indent)).join('\n');
  }
  const text = [first, ...more.map((line) => line.trim())].filter(Boolean).join(' ');
  if (text.startsWith("'")) {
    const quoted = /^'((?:[^']|'')*)'(?:\s+#.*)?$/.exec(text);
    if (quoted) return quoted[1].replaceAll("''", "'");
  } else if (text.startsWith('"')) {
    const quoted = /^"((?:[^"\\]|\\.)*)"(?:\s+#.*)?$/.exec(text);
    try {
      if (quoted) return JSON.parse(`"${quoted[1]}"`);
    } catch {
      // Falls through: an escape that JSON does not share with YAML.
    }
  } else if (!/^[[\]{}&*!%@`|>]/.test(text)) {
    return text.replace(/(?:^|\s+)#.*$/, '');
  }
  throw expectedError(`${label}: unsupported YAML value`);
}
