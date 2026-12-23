import { printable } from './text.mjs';
import { TARGET_DIRS, TARGETS } from './types.mjs';

/**
 * @typedef {object} Operation
 * @property {import('./types.mjs').Target} target
 * @property {string} name
 * @property {'add'|'update'|'remove'|'same'|'conflict'|'skip'} kind
 * @property {'copy'|'link'} [mode]  Shape to write, for installs.
 * @property {'foreign'|'modified'|'identical'|'redirect'|'problem'|'no-copy'|'dangling'|'linked'} [reason]
 */

const CHANGES = new Set(['add', 'update', 'remove']);

export function isChange(operation) {
  return CHANGES.has(operation.kind);
}

/**
 * Pure. Operations come in the order they must be applied.
 * @param {import('./types.mjs').Selection} selection
 * @returns {{selection: object, operations: Operation[], sameFolder: boolean}}
 */
export function buildPlan(selection, snapshot) {
  const targets = TARGETS.filter((target) => selection.targets.includes(target));
  // One folder reached by two names: with force, handle it once.
  const sameFolder = selection.force && targets.length === 2 && snapshot.sameFolder;
  if (sameFolder) targets.pop();
  const operations = selection.action === 'install'
    ? planInstall(selection, snapshot, targets)
    : planUninstall(selection, snapshot, targets);
  return { selection, operations, sameFolder };
}

function planInstall({ mode, skills, force }, snapshot, targets) {
  const operations = [];
  const copies = new Set();
  for (const target of targets) {
    const folder = snapshot.targets[target];
    for (const name of skills) {
      const shape = mode === 'link' && target === 'claude' ? 'link' : 'copy';
      const base = { target, name, mode: shape };
      let operation = folder.problem
        ? { ...base, kind: 'conflict', reason: 'problem' }
        : guardFolder({ ...base, ...installKind(folder.entries.get(name), shape, force) }, folder, force);
      if (shape === 'link' && isChange(operation) && !copies.has(name)) {
        operation = { ...base, kind: 'conflict', reason: 'no-copy' };
      }
      if (target === 'agents' && operation.kind !== 'conflict') copies.add(name);
      operations.push(operation);
    }
  }
  return operations;
}

function installKind(entry, shape, force) {
  if (entry.state === 'absent') return { kind: 'add' };
  if (entry.state === 'foreign' && entry.identical) return { kind: 'update', reason: 'identical' };
  if (entry.state === 'foreign' || entry.state === 'modified') {
    return { kind: force ? 'update' : 'conflict', reason: entry.state };
  }
  const shapeMatches = entry.mode === shape || (shape === 'link' && entry.linkFallback);
  return { kind: entry.state === 'installed' && shapeMatches ? 'same' : 'update' };
}

function planUninstall({ skills, force }, snapshot, targets) {
  const { claude } = snapshot.targets;
  const plan = (target) => skills.map((name) => {
    const { state } = snapshot.targets[target].entries.get(name) ?? { state: 'absent' };
    return guardFolder({ target, name, ...uninstallKind(state, force) }, snapshot.targets[target], force);
  });
  const isLinked = (name) => claude.entries.get(name)?.mode === 'link';
  const agentsOperations = targets.includes('agents') ? plan('agents') : [];
  // Links go first so none ever points at a copy that is already gone.
  const claudeOperations = targets.includes('claude')
    ? plan('claude')
    : agentsOperations
      .filter(({ kind, name }) => kind === 'remove' && isLinked(name))
      .map(({ name }) => guardFolder(
        { target: 'claude', name, kind: 'remove', reason: 'dangling' }, claude, force,
      ));
  const stays = new Set(claudeOperations.filter(({ kind, name }) => kind !== 'remove' && isLinked(name)).map(({ name }) => name));
  return [...claudeOperations, ...agentsOperations.map((operation) => (
    operation.kind === 'remove' && stays.has(operation.name)
      ? { ...operation, kind: 'conflict', reason: 'linked' }
      : operation
  ))];
}

function uninstallKind(state, force) {
  if (state === 'absent') return { kind: 'skip' };
  if (state === 'foreign') return { kind: 'skip', reason: 'foreign' };
  if (state === 'modified') return { kind: force ? 'remove' : 'conflict', reason: 'modified' };
  return { kind: 'remove' };
}

/** Blocks changes in a folder that is a symlink leading elsewhere. */
function guardFolder(operation, folder, force) {
  if (isChange(operation) && folder.redirect && !force) return { ...operation, kind: 'conflict', reason: 'redirect' };
  return operation;
}

/** Pure. @returns {import('./types.mjs').Preview} */
export function describePlan({ selection, operations, sameFolder }, snapshot) {
  const install = selection.action === 'install';
  const lines = [{ tone: 'info', text: `${selection.scope === 'global' ? 'Global' : 'Project'} scope: ${snapshot.root}` }];
  if (sameFolder) {
    lines.push({ tone: 'info', text: `${TARGET_DIRS.claude} and ${TARGET_DIRS.agents} are the same folder; handling it once` });
  }
  for (const target of TARGETS) {
    const folder = snapshot.targets[target];
    const label = TARGET_DIRS[target];
    const own = operations.filter((operation) => operation.target === target);
    if (folder.redirect && own.some(isChange)) {
      lines.push({ tone: 'warn', text: `${label} is reached through a symlink; writing to ${folder.real}` });
    }
    if (folder.leftovers.length && own.some(isChange)) {
      lines.push({ tone: 'warn', text: `${label} holds files from an interrupted earlier run; they are repaired or cleaned up first` });
    }
    if (folder.problem && own.length && !install) {
      lines.push({ tone: 'warn', text: `${label}: ${folder.problem}` });
    }
    for (const operation of own) {
      const text = operationText(operation, install);
      if (text !== null) lines.push({ tone: operation.kind, text: `${label}/${operation.name}${text}` });
    }
    const group = (kind, reason, describe) => {
      const count = own.filter((operation) => operation.kind === kind && operation.reason === reason).length;
      if (count) lines.push({ tone: kind, text: describe(count === 1 ? '1 skill' : `${count} skills`) });
    };
    group('same', undefined, (count) => `${label}: ${count} already up to date`);
    group('skip', undefined, (count) => `${label}: ${count} not installed`);
    group('conflict', 'redirect', (count) => `${label} is a symlink to ${folder.real}: ${count} blocked, force is needed to write there`);
    group('conflict', 'problem', (count) => `${label}: ${count} blocked, ${folder.problem} (force does not help)`);
  }
  return {
    lines: lines.map(({ tone, text }) => ({ tone, text: printable(text) })),
    changes: operations.filter(isChange).length,
    conflicts: operations.filter(({ kind }) => kind === 'conflict').length,
  };
}

/** Text after the path, or null for operations that are summarized per folder. */
function operationText({ kind, mode, name, reason }, install) {
  const why = { foreign: 'was not installed by this tool', modified: 'has local changes' }[reason];
  if (kind === 'conflict') {
    if (reason === 'no-copy') return ` needs ${TARGET_DIRS.agents}/${name}, which is blocked`;
    if (reason === 'linked') return ` is still in use: the link ${TARGET_DIRS.claude}/${name} is blocked and would be left dangling`;
    return why ? ` ${why}; force is needed to ${install ? 'replace' : 'remove'} it` : null;
  }
  if (kind === 'skip') return why ? ` ${why}; left alone` : null;
  if (kind === 'remove') {
    if (reason === 'dangling') return ` (link to ${TARGET_DIRS.agents}/${name}, which is being removed)`;
    return why ? ` (${why})` : '';
  }
  if (kind === 'same') return null;
  const shape = mode === 'link' ? ` -> ${TARGET_DIRS.agents}/${name} (link)` : ' (copy)';
  if (reason === 'identical') return `${shape}, identical content, now tracked`;
  return why ? `${shape}, replacing an entry that ${why}` : shape;
}
