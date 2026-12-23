/**
 * The wizard as plain data. reduce() is pure apart from calling the injected
 * read-only preview callback; state.outcome is set once the user is finished.
 */
import { SCOPES, TARGETS, TARGET_DIRS } from '../types.mjs';

const MANAGED = ['installed', 'outdated', 'modified'];
const WHERE = [['agents'], ['claude'], [...TARGETS]];

export const plural = (count, word) => count + ' ' + word + (count === 1 ? '' : 's');

export function createState(options) {
  const defaults = options.defaults ?? {};
  const uninstall = defaults.action === 'uninstall';
  const targets = defaults.mode === 'link' && !uninstall ? TARGETS : (defaults.targets ?? TARGETS);
  return {
    version: options.version,
    skills: options.skills,
    scopes: options.scopes,
    defaults,
    status: { project: options.status('project'), global: options.status('global') },
    getPreview: options.preview,
    step: 'action',
    // On single-choice steps the cursor position is the answer.
    cursor: {
      action: uninstall ? 1 : 0,
      scope: defaults.scope === 'global' ? 1 : 0,
      where: targets.length > 1 ? 2 : targets[0] === 'claude' ? 1 : 0,
      how: defaults.mode === 'link' ? 1 : 0,
      skills: 0,
      review: 0,
    },
    // Picks are kept per action. Uninstall picks belong to one scope and set of
    // targets, remembered in uninstallFor, because the candidates differ.
    picked: { install: defaults.skills ?? options.skills.map((skill) => skill.name), uninstall: [] },
    uninstallFor: null,
    force: defaults.force === true,
    preview: null,
    refused: false,
    outcome: null,
  };
}

export const actionOf = (state) => (state.cursor.action === 1 ? 'uninstall' : 'install');
export const scopeOf = (state) => SCOPES[state.cursor.scope];
export const targetsOf = (state) => [...WHERE[state.cursor.where]];
const asksHow = (state) => actionOf(state) === 'install' && targetsOf(state).length > 1;
export const modeOf = (state) => (asksHow(state) && state.cursor.how === 1 ? 'link' : 'copy');

export const stepsOf = (state) => [
  'action',
  'scope',
  'where',
  ...(asksHow(state) ? ['how'] : []),
  'skills',
  'review',
];

export function targetState(state, name, target, scope = scopeOf(state)) {
  return state.status[scope].targets[target].skills[name] ?? 'absent';
}

/** One state for a skill across the chosen targets, most noteworthy first. */
export function combinedState(state, name) {
  const states = targetsOf(state).map((target) => targetState(state, name, target));
  const worst = ['foreign', 'modified', 'outdated'].find((value) => states.includes(value));
  if (worst) return worst;
  if (states.every((value) => value === 'installed')) return 'installed';
  return states.includes('installed') ? 'partial' : 'absent';
}

const isManaged = (state, name, targets, scope) =>
  targets.some((target) => MANAGED.includes(targetState(state, name, target, scope)));

/** Skills offered on the skills step. */
export function candidates(state) {
  if (actionOf(state) === 'install') return state.skills;
  return state.skills.filter((skill) => isManaged(state, skill.name, targetsOf(state), scopeOf(state)));
}

/** Names picked for the current action, in bundled order. */
export function pickedNames(state) {
  const picked = new Set(state.picked[actionOf(state)]);
  return candidates(state).map((skill) => skill.name).filter((name) => picked.has(name));
}

export function selectionOf(state) {
  return {
    action: actionOf(state),
    scope: scopeOf(state),
    targets: targetsOf(state),
    mode: modeOf(state),
    skills: pickedNames(state),
    force: state.force,
  };
}

/** What is already in the given folders, in one short line. */
function summary(state, scope, targets) {
  const count = (test) => state.skills.filter(({ name }) => test(name)).length;
  const having = (value) =>
    count((name) => targets.some((target) => targetState(state, name, target, scope) === value));
  const installed = count((name) => isManaged(state, name, targets, scope));
  const outdated = having('outdated');
  const modified = having('modified');
  const foreign = having('foreign');
  const parts = [];
  if (installed) parts.push(installed + ' of ' + state.skills.length + ' installed');
  if (outdated) parts.push(plural(outdated, 'update') + ' available');
  if (modified) parts.push(modified + ' modified');
  if (foreign) parts.push(foreign + ' from elsewhere');
  return parts.join(', ') || 'Nothing installed yet';
}

/** Options of a single-choice step; null for the skills and review steps. */
export function choicesOf(state, step = state.step) {
  const install = actionOf(state) === 'install';
  const here = (target) => ({ text: summary(state, scopeOf(state), [target]) });
  switch (step) {
    case 'action':
      return [
        { label: 'Install or update skills', short: 'Install', hints: [{ text: 'Add skills to your agents, or refresh the ones already there.' }] },
        { label: 'Uninstall skills', short: 'Uninstall', hints: [{ text: 'Remove skills that this installer put in place.' }] },
      ];
    case 'scope':
      return [['This project', 'project'], ['Global', 'global']].map(([label, scope]) => ({
        label,
        short: label,
        hints: [{ text: state.scopes[scope].root, path: true }, { text: summary(state, scope, TARGETS) }],
      }));
    case 'where':
      return [
        { label: TARGET_DIRS.agents, short: '.agents', hints: [{ text: 'Shared by Codex, Gemini CLI, Copilot, OpenCode, and others.' }, here('agents')] },
        { label: TARGET_DIRS.claude, short: '.claude', hints: [{ text: 'Read by Claude Code.' }, here('claude')] },
        { label: 'Both', short: 'Both', hints: [{ text: install ? 'Every agent above. You choose copies or links next.' : 'Remove from both folders.' }] },
      ];
    case 'how':
      return [
        { label: 'Copy', short: 'Copy', hints: [{ text: 'Independent real copies in each folder.' }] },
        { label: 'Link', short: 'Link', hints: [{ text: 'One real copy in .agents/skills; .claude/skills entries are symlinks to it.' }] },
      ];
    default:
      return null;
  }
}

function enter(state, step) {
  const next = { ...state, step, refused: false };
  if (step === 'skills') {
    const names = candidates(next).map((skill) => skill.name);
    const context = scopeOf(next) + ':' + targetsOf(next);
    if (actionOf(next) === 'uninstall' && next.uninstallFor !== context) {
      const wanted = next.defaults.skills;
      const uninstall = wanted ? names.filter((name) => wanted.includes(name)) : names;
      next.picked = { ...next.picked, uninstall };
      next.uninstallFor = context;
    }
    next.cursor = { ...next.cursor, skills: Math.min(next.cursor.skills, Math.max(0, names.length - 1)) };
  }
  if (step === 'review') {
    next.preview = next.getPreview(selectionOf(next));
    next.cursor = { ...next.cursor, review: 0 };
  }
  return next;
}

function forward(state) {
  if (state.step === 'review') return { ...state, outcome: { selection: selectionOf(state) } };
  if (state.step === 'skills' && pickedNames(state).length === 0) return { ...state, refused: true };
  const steps = stepsOf(state);
  return enter(state, steps[steps.indexOf(state.step) + 1]);
}

function back(state) {
  const steps = stepsOf(state);
  const index = steps.indexOf(state.step);
  if (index === 0) return state;
  // Force was agreed to for the plan on screen, not for whatever comes next.
  const force = state.step === 'review' ? state.defaults.force === true : state.force;
  return enter({ ...state, force }, steps[index - 1]);
}

function itemCount(state) {
  if (state.step === 'review') return state.preview.lines.length;
  return (choicesOf(state) ?? candidates(state)).length;
}

function moveTo(state, index) {
  const last = Math.max(0, itemCount(state) - 1);
  const position = Math.max(0, Math.min(last, index));
  return { ...state, refused: false, cursor: { ...state.cursor, [state.step]: position } };
}

const pick = (state, names) => ({
  ...state,
  refused: false,
  picked: { ...state.picked, [actionOf(state)]: names },
});

export const canForce = (state) =>
  state.step === 'review' && (state.force || state.preview.conflicts > 0);

const LETTERS = { k: 'up', j: 'down', b: 'back' };

export const isQuit = (key) =>
  key.name === 'escape' || key.name === 'ctrl-c' || (key.name === 'char' && key.char === 'q');

/** Page keys may carry the number of visible items as key.page. */
export function reduce(state, key) {
  if (state.outcome) return state;
  if (isQuit(key)) return { ...state, outcome: { selection: null } };
  const cursor = state.cursor[state.step];
  switch (key.name === 'char' ? LETTERS[key.char] : key.name) {
    case 'up':
      return moveTo(state, cursor - 1);
    case 'down':
      return moveTo(state, cursor + 1);
    case 'home':
      return moveTo(state, 0);
    case 'end':
      return moveTo(state, Infinity);
    case 'pageup':
      return moveTo(state, cursor - (key.page ?? 10));
    case 'pagedown':
      return moveTo(state, cursor + (key.page ?? 10));
    case 'right':
      // A stray arrow must not start writing files; applying takes enter.
      return state.step === 'review' ? state : forward(state);
    case 'enter':
      return forward(state);
    case 'left':
    case 'backspace':
    case 'back':
      return back(state);
  }
  if (state.step === 'skills') {
    const names = candidates(state).map((skill) => skill.name);
    if (key.char === 'a') return pick(state, names);
    if (key.char === 'n') return pick(state, []);
    if (key.name === 'space' && names.length) {
      const picked = pickedNames(state);
      const name = names[cursor];
      return pick(state, picked.includes(name) ? picked.filter((other) => other !== name) : [...picked, name]);
    }
  } else if (key.char === 'f' && canForce(state)) {
    const next = { ...state, force: !state.force };
    next.preview = next.getPreview(selectionOf(next));
    return moveTo(next, cursor);
  } else if (/^[1-9]$/.test(key.char ?? '') && Number(key.char) <= (choicesOf(state)?.length ?? 0)) {
    return moveTo(state, Number(key.char) - 1);
  }
  return state;
}
