import { randomBytes } from 'node:crypto';
import {
  chmodSync, mkdirSync, readdirSync, readlinkSync, renameSync, rmdirSync, rmSync, symlinkSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { expectedError } from './errors.mjs';
import { readManifest, writeManifest } from './manifest.mjs';
import { childPath, locate, lstatOrNull } from './paths.mjs';
import { isChange } from './plan.mjs';
import { findLeftovers, inspectEntry } from './snapshot.mjs';
import { TARGET_DIRS } from './types.mjs';

const LINK_REFUSED = new Set(['EPERM', 'EACCES', 'ENOSYS', 'ENOTSUP', 'EOPNOTSUPP', 'UNKNOWN']);

/**
 * Carries out a plan built from this snapshot. Stops at the first failure, with
 * the manifest already matching everything done so far.
 * @returns {{warnings: string[]}}
 */
export function applyPlan(plan, snapshot, { skills, version, platform = process.platform, symlink = symlinkSync }) {
  const bundled = new Map(skills.map((skill) => [skill.name, skill]));
  const warnings = [];
  const agentsDir = snapshot.targets.agents.real;
  const changes = plan.operations.filter(isChange);

  const folders = new Map();
  for (const target of new Set(changes.map((change) => change.target))) {
    const dir = snapshot.targets[target].real;
    if (locate(snapshot.root, target).real !== dir) throw changedError(TARGET_DIRS[target]);
    const restored = repairFolder(dir);
    for (const name of restored) warnings.push(`${TARGET_DIRS[target]}/${name} was put back after an interrupted earlier run`);
    folders.set(target, { dir, restored, records: liveRecords(dir, bundled, agentsDir) });
  }

  for (const { target, name, kind, mode } of changes) {
    const { dir, restored, records } = folders.get(target);
    const label = `${TARGET_DIRS[target]}/${name}`;
    const planned = snapshot.targets[target].entries.get(name);
    if (inspectEntry(dir, name, records.get(name), bundled.get(name), agentsDir).digest !== planned.digest) {
      if (restored.has(name)) throw expectedError(`${label} was put back after an interrupted earlier run. Run the command again.`);
      throw changedError(label);
    }
    let replaced;
    if (kind === 'remove') {
      replaced = moveAside(dir, name);
      records.delete(name);
    } else {
      mkdirSync(dir, { recursive: true });
      const skill = bundled.get(name);
      const staged = temporaryPath(dir, name, 'new');
      let record = { mode: 'copy', files: skill.files };
      if (mode === 'link') {
        const refusal = stageLink(staged, childPath(agentsDir, name), { platform, symlink });
        if (refusal) {
          warnings.push(`${label}: could not create a link (${refusal}), installed a copy instead`);
          stageCopy(staged, skill);
          record.linkFallback = true;
        } else {
          // Windows may store the target in another spelling, so record what it reports back.
          record = { mode: 'link', link: readlinkSync(staged) };
        }
      } else {
        stageCopy(staged, skill);
      }
      replaced = swapIn(dir, name, staged);
      records.set(name, record);
    }
    try {
      writeManifest(dir, records, version);
    } catch (error) {
      undo(dir, name, kind !== 'remove', replaced);
      throw error;
    }
    if (replaced) {
      try {
        discard(dir, name, replaced);
      } catch (error) {
        warnings.push(`Could not delete the old copy at ${replaced}: ${error.message}`);
      }
    }
  }

  if (plan.selection.action === 'uninstall') {
    for (const target of folders.keys()) {
      const { real, redirect } = snapshot.targets[target];
      if (!redirect && readdirSync(real).length === 0) rmdirSync(real);
    }
  }
  return { warnings };
}

function changedError(label) {
  return expectedError(`${label} changed while this was running; nothing was done to it. Run the command again.`);
}

/**
 * Clears what a killed run left behind. A replaced entry goes back if the kill
 * came before its successor was in place. Returns the names put back.
 */
function repairFolder(dir) {
  const restored = new Set();
  for (const { file, name, label } of findLeftovers(dir)) {
    const path = childPath(dir, name);
    if (label === 'old' && !lstatOrNull(path)) {
      renameSync(childPath(dir, file), path);
      restored.add(name);
    } else {
      removeEntry(childPath(dir, file));
    }
  }
  return restored;
}

/**
 * Read afresh, as another run may have finished since the snapshot. Drops
 * records whose entry is gone or was replaced by something that is not ours.
 */
function liveRecords(dir, bundled, agentsDir) {
  return new Map([...readManifest(dir)].filter(([name, record]) => (
    !['absent', 'foreign'].includes(inspectEntry(dir, name, record, bundled.get(name), agentsDir).state)
  )));
}

function temporaryPath(dir, name, label) {
  return childPath(dir, `.${name}.${label}-${randomBytes(6).toString('hex')}`);
}

function stageCopy(staged, skill) {
  try {
    makeDir(staged);
    for (const [path, data] of skill.contents) {
      const parts = path.split('/');
      for (let depth = 1; depth < parts.length; depth += 1) {
        const parent = join(staged, ...parts.slice(0, depth));
        if (!lstatOrNull(parent)) makeDir(parent);
      }
      const file = join(staged, ...parts);
      writeFileSync(file, data, { flag: 'wx' });
      chmodSync(file, 0o644);
    }
  } catch (error) {
    rmSync(staged, { recursive: true, force: true });
    throw error;
  }
}

/** chmod as well, because the umask narrows the mode given to mkdir. */
function makeDir(path) {
  mkdirSync(path);
  chmodSync(path, 0o755);
}

/** Returns the error code when the system refuses to create links, else null. */
function stageLink(staged, destination, { platform, symlink }) {
  try {
    // Junctions need no privilege on Windows but only accept absolute targets.
    if (platform === 'win32') symlink(destination, staged, 'junction');
    else symlink(relative(dirname(staged), destination), staged, 'dir');
  } catch (error) {
    if (!LINK_REFUSED.has(error.code)) throw error;
    return error.code;
  }
  return null;
}

/** Puts a staged entry in place; returns where the previous one went, if any. */
function swapIn(dir, name, staged) {
  const path = childPath(dir, name);
  let previous = null;
  try {
    if (lstatOrNull(path)) previous = moveAside(dir, name);
    renameSync(staged, path);
  } catch (error) {
    if (previous) renameSync(previous, path);
    removeEntry(staged);
    throw error;
  }
  return previous;
}

/** Renaming acts on a symlink itself and makes the change visible in one step. */
function moveAside(dir, name) {
  const aside = temporaryPath(dir, name, 'old');
  renameSync(childPath(dir, name), aside);
  return aside;
}

/** Reverses one entry when it could not be recorded. */
function undo(dir, name, written, replaced) {
  const path = childPath(dir, name);
  const rejected = temporaryPath(dir, name, 'new');
  if (written) renameSync(path, rejected);
  if (replaced) renameSync(replaced, path);
  if (written) removeEntry(rejected);
}

/** Relabels first: repairFolder() must never put a half-deleted entry back. */
function discard(dir, name, replaced) {
  const doomed = temporaryPath(dir, name, 'new');
  renameSync(replaced, doomed);
  removeEntry(doomed);
}

function removeEntry(path) {
  if (lstatOrNull(path)?.isDirectory()) rmSync(path, { recursive: true });
  else unlinkSync(path);
}
