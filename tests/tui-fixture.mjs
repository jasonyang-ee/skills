/** Fake engine data shared by the terminal UI tests. */
export const NAMES = ['cook', 'garnish', 'prep', 'setup'];

/** states: { project: { agents: {...}, claude: {...} }, global: ... }, absent unless given. */
export function fakeOptions({ states = {}, names = NAMES, ...overrides } = {}) {
  const calls = [];
  const target = (scope, name) => ({
    dir: '/' + scope + '/.' + name + '/skills',
    skills: { ...Object.fromEntries(names.map((skill) => [skill, 'absent'])), ...states[scope]?.[name] },
  });
  return {
    version: '9.9.9',
    skills: names.map((name) => ({ name, description: 'About ' + name + '. ' + 'Useful words to wrap. '.repeat(12) })),
    scopes: { project: { root: '/work/app' }, global: { root: '/home/me' } },
    status: (scope) => ({ root: '/', targets: { agents: target(scope, 'agents'), claude: target(scope, 'claude') } }),
    preview(selection) {
      calls.push(selection);
      const lines = selection.skills.map((name) => ({
        tone: name === 'garnish' && !selection.force ? 'conflict' : 'add',
        text: name + ' in a folder',
      }));
      const conflicts = lines.filter((line) => line.tone === 'conflict').length;
      return { lines, changes: lines.length - conflicts, conflicts };
    },
    calls,
    ...overrides,
  };
}
