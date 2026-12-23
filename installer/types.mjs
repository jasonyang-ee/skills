/**
 * Shared shapes between the install engine (installer/*.mjs) and the terminal
 * UI (installer/tui/*.mjs). The two halves only meet through these shapes, so
 * the UI never touches the filesystem and the engine never touches the screen.
 *
 * JSDoc typedefs plus a few frozen constants; no behavior lives here.
 */

/** Where to install: the current directory or the user's home directory. */
export const SCOPES = Object.freeze(['project', 'global']);

/**
 * Skill folders the installer can write to, relative to the scope root
 * (the current directory for `project`, the home directory for `global`).
 */
export const TARGET_DIRS = Object.freeze({
  agents: '.agents/skills',
  claude: '.claude/skills',
});

export const TARGETS = Object.freeze(Object.keys(TARGET_DIRS));

/**
 * copy = every chosen target gets its own real copy of each skill.
 * link = one real copy lives in `.agents/skills/<name>` and
 *        `.claude/skills/<name>` is a symlink to it. Link therefore always
 *        means both targets; it is not offered for a single target.
 */
export const MODES = Object.freeze(['copy', 'link']);

export const ACTIONS = Object.freeze(['install', 'uninstall']);

/** Agent Skills spec name rule; also the only names the engine will write. */
export const SKILL_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const SKILL_NAME_MAX = 64;

/**
 * @typedef {'project'|'global'} Scope
 * @typedef {'agents'|'claude'} Target
 * @typedef {'copy'|'link'} Mode
 * @typedef {'install'|'uninstall'} Action
 */

/**
 * A skill bundled in this package.
 * @typedef {object} Skill
 * @property {string} name         Directory name == frontmatter name.
 * @property {string} description  Frontmatter description collapsed to one line.
 */

/**
 * Everything the user decided. Produced by the wizard or by CLI flags, and the
 * only input the engine needs to build a plan.
 * @typedef {object} Selection
 * @property {Action} action
 * @property {Scope} scope
 * @property {Target[]} targets   Non-empty, no duplicates. ['agents','claude'] when mode is 'link'.
 * @property {Mode} mode
 * @property {string[]} skills    Non-empty list of skill names.
 * @property {boolean} force      true = replace/remove conflicting entries (foreign or locally modified).
 */

/**
 * What currently sits at <scope root>/<target dir>/<skill name>.
 *   absent    nothing there
 *   installed put there by this installer, untouched, same content as the bundled skill
 *   outdated  put there by this installer, untouched, but the bundled skill has changed
 *   modified  put there by this installer, then edited locally
 *   foreign   something this installer did not put there (directory, file, or symlink)
 * @typedef {'absent'|'installed'|'outdated'|'modified'|'foreign'} SkillState
 */

/**
 * @typedef {object} TargetStatus
 * @property {string} dir                          Absolute path of the target skills folder.
 * @property {Record<string, SkillState>} skills   One entry per bundled skill name.
 */

/**
 * @typedef {object} ScopeStatus
 * @property {string} root                          Absolute scope root.
 * @property {Record<Target, TargetStatus>} targets
 */

/**
 * One line of the human-readable plan shown before anything is written.
 *   add | update | remove   a change that will happen
 *   same                    already up to date, nothing to do
 *   conflict                blocked unless Selection.force is true
 *   skip                    deliberately not done (for example nothing to uninstall)
 *   info | warn             commentary
 * @typedef {object} PreviewLine
 * @property {'add'|'update'|'remove'|'same'|'conflict'|'skip'|'info'|'warn'} tone
 * @property {string} text   Plain text, no ANSI, no newlines.
 */

/**
 * @typedef {object} Preview
 * @property {PreviewLine[]} lines
 * @property {number} changes     Filesystem changes that will be made with the given selection.
 * @property {number} conflicts   Entries blocked because Selection.force is false.
 */

/**
 * Input to the wizard. Everything is injected so the UI can be driven in tests
 * with fake streams and fake engine callbacks.
 * @typedef {object} WizardOptions
 * @property {string} version                            Package version, for the header.
 * @property {Skill[]} skills                            Bundled skills, already sorted.
 * @property {Record<Scope, {root: string}>} scopes      Absolute roots, for display.
 * @property {Partial<Selection>} [defaults]             Pre-selected answers (from CLI flags).
 * @property {(scope: Scope) => ScopeStatus} status      Synchronous, read-only.
 * @property {(selection: Selection) => Preview} preview Synchronous, read-only.
 * @property {import('node:tty').ReadStream} [stdin]     Defaults to process.stdin.
 * @property {import('node:tty').WriteStream} [stdout]   Defaults to process.stdout.
 * @property {NodeJS.ProcessEnv} [env]                   Defaults to process.env.
 */

/**
 * The wizard's entry point, exported from installer/tui/wizard.mjs:
 *
 *   export async function runWizard(options: WizardOptions): Promise<Selection | null>
 *
 * Resolves with the confirmed selection, or null when the user quits. It must
 * leave the terminal exactly as it found it (raw mode off, cursor visible,
 * alternate screen left) on every exit path, including errors and signals, and
 * it performs no filesystem writes itself.
 */
