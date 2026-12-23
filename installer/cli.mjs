import { homedir } from 'node:os';
import { dirname, isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyPlan } from './apply.mjs';
import { HELP, NPX_COMMAND, parseArguments } from './args.mjs';
import { loadPackage } from './catalog.mjs';
import { expectedError, usageError } from './errors.mjs';
import { buildPlan, describePlan } from './plan.mjs';
import { readSnapshot, scopeStatus } from './snapshot.mjs';
import { printable } from './text.mjs';
import { SCOPES, TARGETS } from './types.mjs';

const COLORS = { add: 32, update: 36, remove: 33, same: 2, conflict: 31, skip: 2, info: 2, warn: 33 };

/**
 * @param {string[]} argv  Arguments after the script name.
 * @param {object} [deps]  Overrides for the process: stdin, stdout, stderr, env,
 *   cwd, home, packageRoot, runWizard.
 * @returns {Promise<number>} Exit code.
 */
export async function main(argv, deps = {}) {
  const context = {
    stdin: process.stdin,
    stdout: process.stdout,
    stderr: process.stderr,
    env: process.env,
    cwd: deps.cwd ?? process.cwd(),
    home: deps.home ?? homedir(),
    packageRoot: resolve(dirname(fileURLToPath(import.meta.url)), '..'),
    runWizard: async (options) => (await import('./tui/wizard.mjs')).runWizard(options),
    ...deps,
  };
  try {
    return await run(parseArguments(argv), context);
  } catch (error) {
    // Filesystem errors carry a syscall; anything else unexpected is a bug worth a stack trace.
    if (!error.exitCode && !error.syscall) throw error;
    context.stderr.write(`Error: ${printable(error.message)}\n`);
    if (error.exitCode === 2) context.stderr.write(`Run "${NPX_COMMAND} --help" for usage.\n`);
    return error.exitCode ?? 1;
  }
}

async function run(args, context) {
  const { stdin, stdout, stderr, env } = context;
  if (args.help) {
    stdout.write(HELP);
    return 0;
  }
  const { version, skills } = loadPackage(context.packageRoot);
  if (args.version) {
    stdout.write(`${version}\n`);
    return 0;
  }
  const roots = { project: resolve(context.cwd), global: context.home };
  const snapshotOf = (scope) => readSnapshot(roots[scope], skills);
  const scope = args.scope ?? 'project';
  if (scope === 'global' && !isAbsolute(roots.global)) {
    throw expectedError(`Cannot use --global: the home directory is "${roots.global}", not an absolute path. Check HOME.`);
  }
  const interactive = args.command !== 'list' && !args.yes && !args.dryRun;
  if (interactive && !(stdin.isTTY && stdout.isTTY)) {
    throw usageError('This needs an interactive terminal. Add --yes to run without questions, or --dry-run to see the plan.');
  }

  const bundledNames = skills.map((skill) => skill.name);
  const known = args.command === 'uninstall' ? withTracked(bundledNames, snapshotOf(scope)) : bundledNames;
  const named = args.skills?.filter((name) => name !== '*');
  const unknown = named?.find((name) => !known.includes(name));
  if (unknown !== undefined) throw usageError(`Unknown skill "${unknown}"`);
  const chosenNames = args.skills?.includes('*') ? [...new Set([...bundledNames, ...named])] : named ?? bundledNames;

  const useColor = Boolean(stdout.isTTY) && !env.NO_COLOR && args.color;
  const paint = (code, text) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);

  if (args.command === 'list') {
    const status = scopeStatus(snapshotOf(scope));
    const chosen = skills.filter(({ name }) => chosenNames.includes(name));
    stdout.write(formatList({ version, scope, status, skills: chosen, targets: args.targets ?? TARGETS, json: args.json, width: stdout.isTTY ? stdout.columns : undefined }));
    return 0;
  }

  const review = (choice) => {
    const snapshot = snapshotOf(choice.scope);
    const plan = buildPlan(choice, snapshot);
    return { key: selectionKey(choice), snapshot, plan, preview: describePlan(plan, snapshot) };
  };
  let selection;
  let reviewed;
  if (interactive) {
    selection = await context.runWizard({
      version,
      skills: skills.map(({ name, description }) => ({ name, description })),
      scopes: Object.fromEntries(SCOPES.map((name) => [name, { root: roots[name] }])),
      defaults: wizardDefaults({ ...args, skills: args.skills && chosenNames }, bundledNames),
      status: (name) => scopeStatus(snapshotOf(name)),
      preview: (choice) => {
        reviewed = review(choice);
        return reviewed.preview;
      },
      stdin,
      stdout,
      env,
    });
    if (selection === null) {
      stderr.write('Cancelled. Nothing was changed.\n');
      return 130;
    }
  } else {
    const targets = args.targets ?? [...TARGETS];
    selection = {
      action: args.command,
      scope,
      targets,
      mode: args.mode ?? recordedMode(targets, snapshotOf(scope)),
      skills: chosenNames,
      force: args.force === true,
    };
  }

  // Apply what the user saw; applyPlan stops if the folders have changed since.
  const { snapshot, plan, preview } = reviewed?.key === selectionKey(selection) ? reviewed : review(selection);
  const print = (tone, text) => stdout.write(`  ${paint(COLORS[tone], tone.padEnd(8))}  ${printable(text)}\n`);
  for (const { tone, text } of preview.lines) print(tone, text);
  stdout.write('\n');

  if (args.dryRun) {
    stdout.write(`Dry run, nothing was written: ${count(preview.changes, 'change')}, ${count(preview.conflicts, 'conflict')}.\n`);
  } else {
    const { warnings } = applyPlan(plan, snapshot, { skills, version });
    for (const warning of warnings) print('warn', warning);
    stdout.write(summary(selection, plan, preview, snapshot));
  }
  if (preview.conflicts === 0) return 0;
  stderr.write(`${count(preview.conflicts, 'conflict')} left untouched. Review the lines above; --force overrides them where possible.\n`);
  return 1;
}

function selectionKey({ action, scope, targets, mode, skills, force }) {
  return JSON.stringify([action, scope, targets, mode, skills, force]);
}

/** Uninstall also accepts, by name, skills that an older version installed and this one no longer ships. */
function withTracked(names, snapshot) {
  return [...new Set([...names, ...TARGETS.flatMap((target) => [...snapshot.targets[target].records.keys()])])];
}

/** Without --mode, updating a link install keeps it linked rather than turning the links into copies. */
function recordedMode(targets, snapshot) {
  const records = [...snapshot.targets.claude.records.values()];
  const linked = records.every((record) => record.mode === 'link' || record.linkFallback);
  return records.length > 0 && linked && targets.length === TARGETS.length ? 'link' : 'copy';
}

function wizardDefaults({ command, scope, targets, mode, skills, force }, bundledNames) {
  const given = { action: command, scope, targets, mode, skills: skills?.filter((name) => bundledNames.includes(name)), force };
  return Object.fromEntries(Object.entries(given).filter(([, value]) => value !== undefined));
}

function count(number, noun) {
  return `${number} ${noun}${number === 1 ? '' : 's'}`;
}

function summary({ action, scope, targets }, plan, { changes }, snapshot) {
  if (changes === 0) return 'Nothing to change.\n';
  if (action === 'uninstall') return `Done, ${count(changes, 'skill folder')} removed.\n`;
  const written = plan.operations.filter(({ kind }) => kind === 'add' || kind === 'update');
  const lines = TARGETS.map((target) => [target, written.filter((operation) => operation.target === target).length])
    .filter(([, number]) => number > 0)
    .map(([target, number]) => `Installed ${count(number, 'skill')} in ${printable(snapshot.targets[target].dir)}\n`);
  const flags = `${scope === 'global' ? ' --global' : ''}${targets.length === 1 ? ` --target ${targets[0]}` : ''}`;
  return `${lines.join('')}To uninstall: ${NPX_COMMAND} uninstall${flags}\n`;
}

function formatList({ version, scope, status, skills, targets, json, width }) {
  if (json) {
    return `${JSON.stringify({
      version,
      scope,
      root: status.root,
      targets: Object.fromEntries(targets.map((target) => [target, status.targets[target].dir])),
      skills: skills.map(({ name, description }) => ({
        name,
        description,
        states: Object.fromEntries(targets.map((target) => [target, status.targets[target].skills[name]])),
      })),
    }, null, 2)}\n`;
  }
  const nameWidth = Math.max(5, ...skills.map(({ name }) => name.length));
  const row = (name, states, description) => {
    const line = [name.padEnd(nameWidth), ...states.map((state) => state.padEnd(9)), description].join('  ');
    return width && line.length > width ? `${line.slice(0, Math.max(0, width - 3))}...` : line;
  };
  return [
    `Skills ${version}, ${scope} scope: ${printable(status.root)}`,
    '',
    row('skill', targets, 'description'),
    ...skills.map(({ name, description }) => row(name, targets.map((target) => status.targets[target].skills[name]), printable(description))),
    '',
  ].join('\n');
}
