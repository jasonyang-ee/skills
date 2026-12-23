import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clean, stripAnsi, truncate, truncateStart, visibleWidth, wrap } from '../installer/tui/ansi.mjs';
import { render } from '../installer/tui/render.mjs';
import { createState, reduce } from '../installer/tui/state.mjs';
import { fakeOptions } from './tui-fixture.mjs';

const WIDE = '\u{65e5}\u{672c}';
const names = Array.from({ length: 20 }, (_, i) => 'skill-number-' + i);
const enter = (state) => reduce(state, { name: 'enter' });
const type = (state, char) => reduce(state, { name: 'char', char });
const text = (state, view) => render(state, { columns: 80, rows: 24, color: false, ...view }).join('\n');

/** One state per screen, with long lists, long paths, and wide characters. */
function screens() {
  const root = '/very/long' + '/path'.repeat(30) + '/' + WIDE;
  const preview = ({ force }) => ({
    lines: [{ tone: 'warn', text: root.repeat(5) }, ...names.map((name) => ({ tone: 'add', text: name + ' ' + root }))],
    changes: 20,
    conflicts: force ? 0 : 2,
  });
  const options = fakeOptions({ names, preview, defaults: { targets: ['agents', 'claude'] }, scopes: { project: { root }, global: { root } } });
  const all = [createState(options)];
  while (all.at(-1).step !== 'review') all.push(enter(all.at(-1)));
  const skills = all.at(-2);
  all.push(type(all.at(-1), 'f'), reduce(all.at(-1), { name: 'end' }), reduce(skills, { name: 'end' }), enter(type(skills, 'n')));
  let empty = createState({ ...options, defaults: { action: 'uninstall' } });
  for (let i = 0; i < 3; i++) empty = enter(empty);
  return [...all, empty];
}

describe('rendering', () => {
  it('never exceeds the terminal, at any size and in any style', () => {
    const states = screens();
    for (const columns of [1, 10, 39, 40, 50, 59, 60, 73, 80, 120, 200]) {
      for (const rows of [1, 5, 11, 12, 13, 15, 16, 24, 60]) {
        for (const color of [true, false]) {
          for (const unicode of [true, false]) {
            for (const state of states) {
              const lines = render(state, { columns, rows, color, unicode });
              const where = [state.step, columns, rows, color, unicode].join(' ');
              assert.ok(lines.length <= rows, 'too many lines: ' + where);
              for (const line of lines) {
                assert.ok(visibleWidth(line) <= columns, 'too wide: ' + where + ': ' + line);
                if (!color) assert.ok(!line.includes('\x1b'), 'escape without color: ' + where);
              }
            }
          }
        }
      }
    }
  });

  it('has the same text with and without color', () => {
    for (const state of screens()) {
      const view = { columns: 80, rows: 24, unicode: true };
      assert.deepEqual(render(state, { ...view, color: true }).map(stripAnsi), render(state, { ...view, color: false }));
    }
  });

  it('shows the choice and the picks without color, and in plain ASCII', () => {
    const [action, , , , skills] = screens();
    const ascii = text(action, { unicode: false });
    assert.match(ascii, /> \(\*\) Install/);
    assert.match(ascii, / {2}\( \) Uninstall/);
    assert.match(ascii, /^[\x20-\x7e\n]*$/);
    const toggled = text(reduce(skills, { name: 'space' }), { unicode: false });
    assert.match(toggled, /> \[ \] skill-number-0/);
    assert.match(toggled, /\[x\] skill-number-1/);
    assert.match(toggled, /19 of 20 selected/);
  });

  it('keeps the highlighted entry in view when the list scrolls', () => {
    const skills = screens().find((state) => state.step === 'skills');
    const at = reduce(skills, { name: 'end' });
    for (const rows of [12, 16, 24]) assert.match(text(at, { rows, unicode: false }), /> \[x\] skill-number-19/);
  });

  it('says so when the terminal is too small', () => {
    assert.match(text(screens()[0], { columns: 30, rows: 8 }).replace(/\n/g, ' '), /too small.*q to quit/);
  });

  it('explains an uninstall with nothing installed', () => {
    assert.match(text(screens().at(-1)), /Nothing to uninstall here/);
  });

  it('says there is nothing to do when the plan has no changes', () => {
    const preview = () => ({ lines: [{ tone: 'same', text: 'cook' }], changes: 0, conflicts: 0 });
    let state = createState(fakeOptions({ preview }));
    while (state.step !== 'review') state = enter(state);
    assert.match(text(state), /Nothing to do\./);
    assert.match(text(state), /enter finish/);
  });
});

describe('text helpers', () => {
  it('measures and cuts by visible width', () => {
    assert.equal(visibleWidth('\x1b[1;38;5;166mab\x1b[0m' + WIDE + 'e\u{301}'), 7);
    assert.equal(stripAnsi(truncate('\x1b[1mabcdef\x1b[0m', 5)), 'ab...');
    assert.ok(truncate('\x1b[1mabcdef\x1b[0m', 5).endsWith('\x1b[0m'));
    assert.equal(truncateStart('/a/b/c/d', 6), '...c/d');
    assert.deepEqual(wrap('one two three', 7), ['one two', 'three']);
    assert.deepEqual(wrap('abcdefgh', 3), ['abc', 'def', 'gh']);
  });

  it('neutralizes control characters from outside', () => {
    assert.equal(clean('a\x1b[2Jb\nc\x9bd'), 'a [2Jb c d');
  });
});

describe('outside text', () => {
  it('cannot smuggle control or direction-override characters onto the screen', () => {
    const hostile = 'a' + String.fromCodePoint(0x1b) + '[2J' + String.fromCodePoint(0x202e) + 'b' + String.fromCodePoint(0x0a) + 'c';
    assert.equal(clean(hostile), 'a [2Jb c');
  });
});
