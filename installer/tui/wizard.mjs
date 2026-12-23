import {
  CLEAR, ENTER_SCREEN, LEAVE_SCREEN, WRAP_OFF, WRAP_ON, moveToRow, pad,
} from './ansi.mjs';
import { createKeyDecoder } from './keys.mjs';
import { isTooSmall, pageSize, render } from './render.mjs';
import { createState, isQuit, reduce } from './state.mjs';

// Long enough for the rest of an arrow key to arrive over a slow link, short
// enough that Esc still feels immediate.
const ESCAPE_WAIT_MS = 80;
const SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP'];

/** FORCE_COLOR beats NO_COLOR, as in Node itself. */
export function wantsColor(env) {
  if (env.FORCE_COLOR !== undefined) return !['0', 'false'].includes(env.FORCE_COLOR);
  return !env.NO_COLOR && env.TERM !== 'dumb';
}

export function wantsUnicode(env) {
  // The Linux console font lacks most of the markers.
  if (env.TERM === 'dumb' || env.TERM === 'linux') return false;
  if (env.WT_SESSION) return true;
  const locale = env.LC_ALL || env.LC_CTYPE || env.LANG;
  return locale ? /utf-?8/i.test(locale) : Boolean(env.TERM_PROGRAM);
}

/**
 * @param {import('../types.mjs').WizardOptions} options
 * @returns {Promise<import('../types.mjs').Selection | null>}
 */
export async function runWizard(options) {
  const { stdin = process.stdin, stdout = process.stdout, env = process.env } = options;
  if (!stdin.isTTY || !stdout.isTTY || typeof stdin.setRawMode !== 'function') {
    throw new Error('The interactive installer needs a terminal for both input and output.');
  }

  let state = createState(options);
  const color = wantsColor(env);
  const unicode = wantsUnicode(env);
  const view = () => ({ columns: stdout.columns || 80, rows: stdout.rows || 24, color, unicode });
  const decoder = createKeyDecoder();
  const wasRaw = stdin.isRaw === true;

  return new Promise((resolve, reject) => {
    let painted = null;
    // The plan the user has actually been shown on the review step.
    let shown = null;
    let escapeTimer;
    let finished = false;

    function paint() {
      const { columns, rows } = view();
      const lines = render(state, view());
      const frame = Array.from({ length: rows }, (_, i) => pad(lines[i] ?? '', columns));
      const changed = frame.map((line, i) => (painted?.[i] === line ? '' : moveToRow(i + 1) + line)).join('');
      if (changed) stdout.write(WRAP_OFF + (painted ? '' : CLEAR) + changed + WRAP_ON);
      painted = frame;
      shown = state.step === 'review' && !isTooSmall(view()) ? state.preview : null;
    }

    // Each part is attempted even if another fails, so a broken stream cannot
    // leave the terminal half restored.
    function restore() {
      if (finished) return;
      finished = true;
      clearTimeout(escapeTimer);
      const parts = [
        () => stdout.write(LEAVE_SCREEN),
        () => stdin.setRawMode(wasRaw),
        () => stdin.pause(),
        () => {
          stdin.off('data', onData);
          stdin.off('end', cancel);
          stdin.off('close', cancel);
          stdin.off('error', fail);
          stdout.off('resize', onResize);
          stdout.off('error', fail);
          process.off('exit', restore);
          for (const signal of SIGNALS) process.off(signal, onSignal);
        },
      ];
      for (const part of parts) {
        try {
          part();
        } catch {
          // Keep restoring the rest.
        }
      }
    }

    function finish(selection) {
      if (finished) return;
      restore();
      resolve(selection);
    }
    function cancel() {
      finish(null);
    }
    function fail(error) {
      if (finished) return;
      restore();
      reject(error);
    }
    const guarded = (work) => (...args) => {
      if (finished) return;
      try {
        work(...args);
      } catch (error) {
        fail(error);
      }
    };

    const handle = guarded((keys) => {
      for (const key of keys) {
        // Nothing may be decided on a screen the user cannot read.
        if (isTooSmall(view()) && !isQuit(key)) continue;
        // Keys typed ahead or pasted must not confirm a plan that was never on screen.
        if (state.step === 'review' && key.name === 'enter' && shown !== state.preview) continue;
        const paged = key.name === 'pageup' || key.name === 'pagedown';
        state = reduce(state, paged ? { ...key, page: pageSize(state, view()) } : key);
        if (state.outcome) return finish(state.outcome.selection);
      }
      paint();
    });

    const onData = guarded((chunk) => {
      clearTimeout(escapeTimer);
      handle(decoder.push(chunk));
      if (!finished && decoder.escapePending()) {
        escapeTimer = setTimeout(() => handle(decoder.flush()), ESCAPE_WAIT_MS);
      }
    });

    const onResize = guarded(() => {
      painted = null;
      paint();
    });

    function onSignal(signal) {
      cancel();
      // Our handler replaced the default exit; let the signal end the process
      // unless the host program handles it itself.
      if (signal !== 'SIGINT' && process.listenerCount(signal) === 0) process.kill(process.pid, signal);
    }

    guarded(() => {
      stdin.on('data', onData);
      stdin.on('end', cancel);
      stdin.on('close', cancel);
      stdin.on('error', fail);
      stdout.on('resize', onResize);
      stdout.on('error', fail);
      process.on('exit', restore);
      for (const signal of SIGNALS) process.on(signal, onSignal);
      stdin.setRawMode(true);
      stdout.write(ENTER_SCREEN);
      paint();
      stdin.resume();
    })();
  });
}
