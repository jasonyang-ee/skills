import { readdirSync, readFileSync, readlinkSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { MANIFEST_NAME, readManifest } from './manifest.mjs';
import { childPath, hash, isSkillName, locate, lstatOrNull, sameFolder } from './paths.mjs';
import { TARGETS } from './types.mjs';

/**
 * Read-only picture of one scope; plans and status are computed from it alone.
 * Each target holds locate()'s fields plus `records` (the manifest),
 * `leftovers` of interrupted runs, and `entries`: a Map covering every bundled
 * or tracked skill name.
 */
export function readSnapshot(root, skills) {
  const targets = {};
  const bundled = new Map(skills.map((skill) => [skill.name, skill]));
  for (const target of TARGETS) {
    const location = locate(root, target);
    const manifest = location.real && lstatOrNull(join(location.real, MANIFEST_NAME));
    if (manifest && !manifest.isFile()) {
      location.problem = `${join(location.dir, MANIFEST_NAME)} is not a regular file`;
    }
    const records = location.real ? readManifest(location.real) : new Map();
    const agentsDir = target === 'agents' ? location.real : targets.agents.real;
    const entries = new Map();
    for (const name of new Set([...bundled.keys(), ...records.keys()])) {
      entries.set(name, location.real
        ? inspectEntry(location.real, name, records.get(name), bundled.get(name), agentsDir)
        : { state: 'absent' });
    }
    targets[target] = { ...location, records, entries, leftovers: location.real ? findLeftovers(location.real) : [] };
  }
  const { agents, claude } = targets;
  return {
    root,
    skillNames: skills.map((skill) => skill.name),
    targets,
    sameFolder: agents.real !== null && claude.real !== null && sameFolder(agents.real, claude.real),
  };
}

/** Temporary entries of our own that a killed run left in a skills folder. */
export function findLeftovers(dir) {
  if (!lstatOrNull(dir)) return [];
  return readdirSync(dir).flatMap((file) => {
    const [, name, label] = /^\.(.+)\.(new|old)-[0-9a-f]{12}$/.exec(file) ?? [];
    return isSkillName(name) ? [{ file, name, label }] : [];
  });
}

/**
 * State of one entry on its own. For a tracked link that is the link itself
 * ('installed' while it is the one we made), not the files behind it.
 *   digest     changes whenever the entry does; undefined when absent
 *   identical  for a folder: same content as the bundled skill
 */
export function inspectEntry(dir, name, record, bundled, agentsDir) {
  const path = childPath(dir, name);
  const stat = lstatOrNull(path);
  if (!stat) return { state: 'absent' };
  if (stat.isSymbolicLink()) {
    const link = readlinkSync(path);
    const digest = `link:${link}`;
    const ours = record?.mode === 'link' && record.link === link && isOurLink(dir, name, link, agentsDir);
    return ours ? { state: 'installed', mode: 'link', digest } : { state: 'foreign', digest };
  }
  if (!stat.isDirectory()) return { state: 'foreign', digest: stat.isFile() ? `file:${hashFile(path)}` : 'special' };
  const files = hashTree(path);
  const digest = hash(JSON.stringify([...files].sort()));
  const identical = bundled !== undefined && sameFiles(files, bundled.files);
  if (record?.mode !== 'copy') return { state: 'foreign', identical, digest };
  const recorded = sameFiles(files, record.files);
  // Identical but recorded differently: a run was killed before it could update the manifest.
  const state = identical && recorded ? 'installed' : identical || recorded ? 'outdated' : 'modified';
  return { state, mode: 'copy', linkFallback: record.linkFallback === true, identical, digest };
}

/** True for exactly the link we would create: .agents/skills/<same name>, in our spelling. */
function isOurLink(dir, name, link, agentsDir) {
  if (!agentsDir || sameFolder(dir, agentsDir)) return false;
  const destination = resolve(dir, link);
  const spelled = process.platform === 'win32' ? isAbsolute(link) : link === relative(dir, destination);
  return spelled && basename(destination) === name && sameFolder(dirname(destination), agentsDir);
}

function hashFile(path) {
  try {
    return hash(readFileSync(path));
  } catch {
    return 'unreadable';
  }
}

/** Anything that cannot be hashed gets a marker, so it counts as a local change. */
function hashTree(dir, prefix = '', files = new Map()) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return files.set(prefix, 'unreadable');
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    const key = prefix + entry.name;
    if (entry.isDirectory()) hashTree(path, `${key}/`, files);
    else if (entry.isFile()) files.set(key, hashFile(path));
    else files.set(key, entry.isSymbolicLink() ? `link:${readlinkSync(path)}` : 'special');
  }
  return files;
}

function sameFiles(a, b) {
  return a.size === b.size && [...a].every(([path, sum]) => b.get(path) === sum);
}

/** @returns {import('./types.mjs').ScopeStatus} */
export function scopeStatus(snapshot) {
  const targets = {};
  for (const target of TARGETS) {
    const { dir, entries } = snapshot.targets[target];
    targets[target] = {
      dir,
      skills: Object.fromEntries(snapshot.skillNames.map((name) => [name, shownState(snapshot, entries.get(name), name)])),
    };
  }
  return { root: snapshot.root, targets };
}

/** An intact link is only as current as the copy it points at. */
function shownState(snapshot, entry, name) {
  if (entry.mode !== 'link') return entry.state;
  const behind = snapshot.targets.agents.entries.get(name).state;
  return behind === 'installed' || behind === 'modified' ? behind : 'outdated';
}
