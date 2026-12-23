import { parseArgs } from 'node:util';
import { usageError } from './errors.mjs';
import { MODES, TARGETS } from './types.mjs';

// npm 12+ refuses git packages unless allowed. "all" is the one value npm 10, 11, and 12 all accept
// here (11 rejects "root" for npx), and with no dependencies it admits nothing but this package.
export const NPX_COMMAND = 'npx --allow-git=all github:jasonyang-ee/skills';

export const HELP = `Install the bundled agent skills into .agents/skills and .claude/skills.

Usage: ${NPX_COMMAND} [command] [options]

Commands:
  install              Install or update skills (default)
  uninstall, remove    Remove skills this tool installed
  list                 Show the bundled skills and where they are installed

Options:
  -p, --project        Use the current directory (default)
  -g, --global         Use your home directory
  -t, --target <name>  agents, claude, or both (default: both)
  -m, --mode <mode>    copy: a real copy in every target
                       link: copy in .agents/skills, symlink in .claude/skills
                       (default: copy, or link where links are already installed)
  -s, --skill <name>   Only this skill; repeat or separate with commas
  -f, --force          Replace or remove conflicting entries, and write through
                       a skills folder that is a symlink
  -n, --dry-run        Print the plan, write nothing
  -y, --yes            Ask nothing; use the given options and defaults
      --json           Machine-readable output for list
      --no-color       Plain output
  -h, --help           Show this help
  -v, --version        Show the version
`;

const OPTIONS = {
  project: { type: 'boolean', short: 'p' },
  global: { type: 'boolean', short: 'g' },
  target: { type: 'string', short: 't', multiple: true },
  mode: { type: 'string', short: 'm' },
  skill: { type: 'string', short: 's', multiple: true },
  force: { type: 'boolean', short: 'f' },
  'dry-run': { type: 'boolean', short: 'n' },
  yes: { type: 'boolean', short: 'y' },
  json: { type: 'boolean' },
  'no-color': { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'v' },
};

const COMMANDS = { install: 'install', uninstall: 'uninstall', remove: 'uninstall', list: 'list' };

/**
 * Options the user left out stay undefined, so the wizard can tell a choice
 * from a default. `skills` may hold '*' for all; names are checked later,
 * against the catalog.
 */
export function parseArguments(argv) {
  let parsed;
  try {
    parsed = parseArgs({ args: argv, options: OPTIONS, allowPositionals: true });
  } catch (error) {
    if (!error.code?.startsWith('ERR_PARSE_ARGS')) throw error;
    throw usageError(error.message.split(/\. |\n/)[0]);
  }
  const { values, positionals } = parsed;
  const [word = 'install', ...rest] = positionals;
  if (!Object.hasOwn(COMMANDS, word)) throw usageError(`Unknown command "${word}"`);
  if (rest.length) throw usageError(`Unexpected argument "${rest[0]}"; choose skills with --skill`);
  const command = COMMANDS[word];

  if (values.project && values.global) throw usageError('Use either --project or --global, not both');
  if (values.json && command !== 'list') throw usageError('--json only works with list');
  if (values.mode !== undefined && !MODES.includes(values.mode)) {
    throw usageError(`Unknown mode "${values.mode}"; use ${MODES.join(' or ')}`);
  }
  const targets = parseTargets(values.target);
  if (values.mode === 'link' && targets?.length === 1) {
    throw usageError(`--mode link always uses both targets, so it cannot be combined with --target ${targets[0]}`);
  }
  return {
    command,
    scope: values.global ? 'global' : values.project ? 'project' : undefined,
    targets: values.mode === 'link' ? [...TARGETS] : targets,
    mode: values.mode,
    skills: splitList(values.skill),
    force: values.force,
    dryRun: values['dry-run'] === true,
    yes: values.yes === true,
    json: values.json === true,
    color: !values['no-color'],
    help: values.help === true,
    version: values.version === true,
  };
}

function splitList(values) {
  return values && [...new Set(values.flatMap((value) => value.split(',')).map((value) => value.trim()))];
}

function parseTargets(values) {
  const names = splitList(values);
  if (!names) return undefined;
  const unknown = names.find((name) => name !== 'both' && !TARGETS.includes(name));
  if (unknown !== undefined) throw usageError(`Unknown target "${unknown}"; use ${TARGETS.join(', ')}, or both`);
  return names.includes('both') ? [...TARGETS] : TARGETS.filter((target) => names.includes(target));
}
