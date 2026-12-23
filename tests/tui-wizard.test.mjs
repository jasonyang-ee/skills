import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { runWizard, wantsColor, wantsUnicode } from '../installer/tui/wizard.mjs';
import { NAMES, fakeOptions } from './tui-fixture.mjs';

const RESTORED = '\x1b[0m\x1b[?1049l\x1b[?25h';

function terminal({ columns = 80, rows = 24 } = {}) {
  const stdin = Object.assign(new EventEmitter(), {
    isTTY: true,
    isRaw: false,
    paused: true,
    setRawMode(value) { this.isRaw = value; },
    resume() { this.paused = false; },
    pause() { this.paused = true; },
  });
  const stdout = Object.assign(new EventEmitter(), {
    isTTY: true, columns, rows, written: '', writes: 0,
    write(data) { this.written += data; this.writes += 1; return true; },
  });
  return { stdin, stdout, env: { LANG: 'en_US.UTF-8' } };
}

function open(options, size) {
  const term = terminal(size);
  const result = runWizard({ ...fakeOptions(options), ...term });
  const type = (...chunks) => chunks.forEach((chunk) => term.stdin.emit('data', Buffer.from(chunk)));
  return { ...term, result, type };
}

function assertRestored({ stdin, stdout }) {
  assert.ok(stdout.written.startsWith('\x1b[?1049h\x1b[?25l'));
  assert.ok(stdout.written.endsWith(RESTORED));
  assert.equal(stdin.isRaw, false);
  assert.equal(stdin.paused, true);
  assert.deepEqual([...stdin.eventNames(), ...stdout.eventNames()], []);
}

// A wizard left waiting for a key would otherwise hang the whole run.
describe('runWizard', { timeout: 5000 }, () => {
  it('resolves the confirmed install', async () => {
    const wizard = open();
    assert.equal(wizard.stdin.isRaw, true);
    wizard.type('\r', '\x1b[B', '\r', '3', '\r', '\x1b', '[B', '\r', ' ', '\r', '\r');
    assert.deepEqual(await wizard.result, {
      action: 'install', scope: 'global', targets: ['agents', 'claude'], mode: 'link', skills: NAMES.slice(1), force: false,
    });
    assertRestored(wizard);
  });

  it('does not apply a plan that was typed past before it was shown', async () => {
    const wizard = open();
    wizard.type('\r\r\r\r\r\r');
    wizard.type('f\r');
    wizard.type('q');
    assert.equal(await wizard.result, null);
    assertRestored(wizard);
  });

  it('resolves the confirmed uninstall once the pasted answers reach the review', async () => {
    const wizard = open({ states: { project: { claude: { prep: 'installed', setup: 'foreign' } } } });
    wizard.type('j\r\r2\r\r', '\r');
    assert.deepEqual(await wizard.result, {
      action: 'uninstall', scope: 'project', targets: ['claude'], mode: 'copy', skills: ['prep'], force: false,
    });
    assertRestored(wizard);
  });

  it('resolves null on q, Ctrl+C, a bare Esc, and end of input', async () => {
    for (const quit of [(w) => w.type('q'), (w) => w.type('\x03'), (w) => w.type('\x1b'), (w) => w.stdin.emit('end')]) {
      const wizard = open();
      quit(wizard);
      assert.equal(await wizard.result, null);
      assertRestored(wizard);
    }
  });

  it('restores the terminal when the preview callback throws', async () => {
    const wizard = open({ preview() { throw new Error('engine broke'); } });
    wizard.type('\r\r\r\r\r');
    await assert.rejects(wizard.result, /engine broke/);
    assertRestored(wizard);
  });

  it('restores the terminal when painting throws', async () => {
    const wizard = open();
    Object.defineProperty(wizard.stdout, 'columns', { get() { throw new Error('no size'); } });
    wizard.stdout.emit('resize');
    await assert.rejects(wizard.result, /no size/);
    assertRestored(wizard);
  });

  it('restores the terminal on SIGTERM and SIGHUP', async () => {
    for (const signal of ['SIGTERM', 'SIGHUP']) {
      // A host listener stops the wizard from ending the test process.
      const host = () => {};
      process.on(signal, host);
      const wizard = open();
      process.emit(signal, signal);
      assert.equal(await wizard.result, null);
      assertRestored(wizard);
      assert.equal(process.listenerCount(signal), 1);
      process.off(signal, host);
    }
  });

  it('repaints on resize and only when something changed', async () => {
    const wizard = open();
    const before = wizard.stdout.writes;
    wizard.type('x');
    assert.equal(wizard.stdout.writes, before);
    wizard.stdout.columns = 50;
    wizard.stdout.emit('resize');
    assert.equal(wizard.stdout.writes, before + 1);
    wizard.type('q');
    await wizard.result;
  });

  it('decides nothing while the terminal is too small', async () => {
    const wizard = open({}, { columns: 20, rows: 5 });
    wizard.type('\r\r\r\r\r\r');
    wizard.type('q');
    assert.equal(await wizard.result, null);
  });

  it('rejects without a terminal and writes nothing', async () => {
    const term = terminal();
    term.stdin.isTTY = false;
    await assert.rejects(runWizard({ ...fakeOptions(), ...term }), /needs a terminal/);
    assert.equal(term.stdout.written, '');
  });
});

describe('terminal traits', () => {
  it('honors the color variables', () => {
    assert.equal(wantsColor({}), true);
    assert.equal(wantsColor({ NO_COLOR: '1' }), false);
    assert.equal(wantsColor({ TERM: 'dumb' }), false);
    assert.equal(wantsColor({ NO_COLOR: '1', FORCE_COLOR: '1' }), true);
    assert.equal(wantsColor({ FORCE_COLOR: '0' }), false);
  });

  it('uses Unicode only where it is likely to display', () => {
    assert.equal(wantsUnicode({ LANG: 'en_US.UTF-8' }), true);
    assert.equal(wantsUnicode({ LANG: 'en_US.UTF-8', LC_ALL: 'C' }), false);
    assert.equal(wantsUnicode({ WT_SESSION: 'id' }), true);
    assert.equal(wantsUnicode({ TERM_PROGRAM: 'vscode' }), true);
    assert.equal(wantsUnicode({}), false);
  });
});
