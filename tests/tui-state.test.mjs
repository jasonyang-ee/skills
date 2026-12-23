import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { candidates, combinedState, createState, pickedNames, reduce, selectionOf, stepsOf } from '../installer/tui/state.mjs';
import { NAMES, fakeOptions } from './tui-fixture.mjs';

/** Space-separated keys; single characters are typed, the rest are key names. */
const press = (state, keys) =>
  keys.split(' ').reduce((s, key) => reduce(s, key.length === 1 ? { name: 'char', char: key } : { name: key }), state);
const start = (options) => createState(fakeOptions(options));

describe('wizard flow', () => {
  it('installs everything into both folders of the project by default', () => {
    const state = press(start(), 'enter enter enter enter enter enter');
    assert.deepEqual(state.outcome.selection, {
      action: 'install', scope: 'project', targets: ['agents', 'claude'], mode: 'copy', skills: NAMES, force: false,
    });
  });

  it('asks How only for an install into both folders', () => {
    assert.equal(press(start(), 'enter enter 1 enter').step, 'skills');
    assert.equal(press(start(), 'enter enter 3 enter').step, 'how');
    assert.ok(!stepsOf(press(start(), '2 enter enter 3')).includes('how'));
  });

  it('returns link with both targets, and falls back to copy when Both is undone', () => {
    const linked = press(start(), 'enter enter 3 enter 2 enter enter');
    assert.equal(linked.step, 'review');
    assert.equal(selectionOf(linked).mode, 'link');
    assert.deepEqual(selectionOf(linked).targets, ['agents', 'claude']);
    const single = press(linked, 'b b b 2 enter enter');
    assert.equal(single.step, 'review');
    assert.equal(selectionOf(single).mode, 'copy');
    assert.deepEqual(selectionOf(single).targets, ['claude']);
  });

  it('goes back with every back key, keeps answers, and stays put on the first step', () => {
    const review = press(start(), 'enter down enter 1 enter space enter');
    assert.equal(review.step, 'review');
    const again = press(review, 'left backspace b');
    assert.equal(again.step, 'scope');
    assert.equal(again.cursor.scope, 1);
    assert.deepEqual(pickedNames(press(again, 'right right')), ['garnish', 'prep', 'setup']);
    assert.equal(press(start(), 'b').step, 'action');
  });

  it('starts from the given defaults and lets the user change them', () => {
    const defaults = { scope: 'global', targets: ['claude'], skills: ['prep'], force: true };
    const state = press(start({ defaults }), 'enter enter enter enter');
    assert.deepEqual(selectionOf(state), { action: 'install', mode: 'copy', ...defaults });
    assert.equal(selectionOf(press(start({ defaults }), 'enter 1 enter enter enter')).scope, 'project');
    assert.deepEqual(selectionOf(start({ defaults: { mode: 'link', targets: ['agents'] } })).targets, ['agents', 'claude']);
    assert.equal(selectionOf(start({ defaults: { action: 'uninstall', mode: 'link' } })).mode, 'copy');
  });

  it('quits on q, Esc, and Ctrl+C', () => {
    for (const key of ['q', 'escape', 'ctrl-c']) assert.deepEqual(press(start(), key).outcome, { selection: null });
  });

  it('does not mutate the state it is given', () => {
    const state = press(start(), 'enter enter 1 enter');
    const before = structuredClone({ ...state, getPreview: null });
    press(state, 'space n down enter');
    assert.deepEqual({ ...state, getPreview: null }, before);
  });
});

describe('skills step', () => {
  const skills = () => press(start(), 'enter enter 1 enter');

  it('moves within the list bounds', () => {
    assert.equal(press(skills(), 'up').cursor.skills, 0);
    assert.equal(press(skills(), 'j j k').cursor.skills, 1);
    assert.equal(press(skills(), 'end down').cursor.skills, 3);
    assert.equal(press(skills(), 'end home').cursor.skills, 0);
    assert.equal(reduce(skills(), { name: 'pagedown', page: 2 }).cursor.skills, 2);
    assert.equal(press(skills(), 'pagedown pageup').cursor.skills, 0);
  });

  it('toggles, clears, and selects all in bundled order', () => {
    assert.deepEqual(pickedNames(press(skills(), 'n end space home space')), ['cook', 'setup']);
    assert.deepEqual(pickedNames(press(skills(), 'n a')), NAMES);
  });

  it('refuses to continue with nothing selected', () => {
    const state = press(skills(), 'n enter');
    assert.equal(state.step, 'skills');
    assert.equal(state.refused, true);
    assert.equal(press(state, 'space').refused, false);
  });

  it('sums up a skill across both targets', () => {
    const states = { project: { agents: { cook: 'installed', prep: 'installed' }, claude: { cook: 'installed', garnish: 'foreign' } } };
    const state = press(start({ states }), 'enter enter 3 enter');
    assert.deepEqual(NAMES.map((name) => combinedState(state, name)), ['installed', 'foreign', 'partial', 'absent']);
  });
});

describe('uninstall', () => {
  const states = {
    project: { agents: { cook: 'installed', garnish: 'foreign', prep: 'modified' }, claude: { setup: 'outdated' } },
  };

  it('offers and preselects only skills this installer put there', () => {
    const state = press(start({ states }), '2 enter enter 1 enter');
    assert.deepEqual(candidates(state).map((skill) => skill.name), ['cook', 'prep']);
    assert.deepEqual(pickedNames(state), ['cook', 'prep']);
  });

  it('keeps picks for the same place and starts over for another one', () => {
    const state = press(start({ states }), '2 enter enter 1 enter space');
    assert.deepEqual(pickedNames(press(state, 'b enter')), ['prep']);
    assert.deepEqual(pickedNames(press(state, 'b 3 enter')), ['cook', 'prep', 'setup']);
  });

  it('cannot continue when nothing is installed, but can go back', () => {
    const state = press(start(), '2 enter enter enter');
    assert.deepEqual(candidates(state), []);
    assert.equal(press(state, 'a space enter').step, 'skills');
    assert.equal(press(state, 'b').step, 'where');
  });
});

describe('review step', () => {
  it('asks the engine again when force is toggled', () => {
    const options = fakeOptions();
    let state = press(createState(options), 'enter enter 1 enter enter');
    assert.equal(options.calls.length, 1);
    assert.equal(state.preview.conflicts, 1);
    state = press(state, 'f');
    assert.equal(options.calls.at(-1).force, true);
    assert.equal(state.preview.conflicts, 0);
    assert.equal(press(state, 'f').preview.conflicts, 1);
    assert.equal(options.calls.length, 3);
    assert.equal(press(state, 'enter').outcome.selection.force, true);
  });

  it('drops force when leaving the plan it was agreed to for', () => {
    const state = press(start(), 'enter enter 1 enter enter f b enter');
    assert.equal(state.step, 'review');
    assert.equal(state.force, false);
  });

  it('ignores force when there is no conflict', () => {
    const state = press(start({ defaults: { skills: ['cook'] } }), 'enter enter 1 enter enter f');
    assert.equal(state.force, false);
  });

  it('applies on enter only, so a stray arrow cannot start the install', () => {
    const review = press(start(), 'enter enter 1 enter enter');
    assert.equal(review.step, 'review');
    assert.equal(press(review, 'right').outcome, null);
    assert.notEqual(press(review, 'enter').outcome, null);
  });
});
