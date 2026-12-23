import { StringDecoder } from 'node:string_decoder';

const FINAL = { A: 'up', B: 'down', C: 'right', D: 'left', H: 'home', F: 'end' };
const TILDE = { 1: 'home', 4: 'end', 5: 'pageup', 6: 'pagedown', 7: 'home', 8: 'end' };
const CONTROL = {
  '\x03': 'ctrl-c',
  '\r': 'enter',
  '\n': 'enter',
  '\x7f': 'backspace',
  '\b': 'backspace',
  ' ': 'space',
};

/**
 * Turn raw input chunks into key events: { name } for special keys and
 * { name: 'char', char } for printable ones. Unknown sequences are dropped.
 *
 * A lone ESC at the end of a chunk may be the start of an arrow key, so it is
 * held back; the caller checks escapePending() and calls flush() after a pause.
 */
export function createKeyDecoder() {
  const utf8 = new StringDecoder('utf8');
  let buffer = '';

  function push(chunk) {
    buffer += typeof chunk === 'string' ? chunk : utf8.write(chunk);
    const keys = [];
    while (buffer) {
      if (buffer[0] !== '\x1b') {
        const char = String.fromCodePoint(buffer.codePointAt(0));
        buffer = buffer.slice(buffer.startsWith('\r\n') ? 2 : char.length);
        if (CONTROL[char]) keys.push({ name: CONTROL[char] });
        else if (char > ' ') keys.push({ name: 'char', char });
        continue;
      }
      if (buffer.length === 1) break;
      const sequence = /^\x1b(?:\[([0-9;<=>?]*)[ -/]*([@-~])|O([ -~]))/.exec(buffer);
      if (sequence) {
        buffer = buffer.slice(sequence[0].length);
        const final = sequence[2] ?? sequence[3];
        const name = final === '~' ? TILDE[sequence[1].split(';')[0]] : FINAL[final];
        if (name) keys.push({ name });
        continue;
      }
      if (/^\x1b(?:\[[0-9;<=>?]*[ -/]*|O)$/.test(buffer)) break;
      if (buffer[1] === '[' || buffer[1] === 'O') {
        // Broken sequence: drop its start but still honor what interrupted it,
        // so Ctrl+C always gets through.
        buffer = buffer.replace(/^\x1b(?:\[[0-9;<=>?]*[ -/]*|O)/, '');
      } else if (buffer[1] < ' ') {
        keys.push({ name: 'escape' });
        buffer = buffer.slice(1);
      } else {
        // Alt+key: not bound to anything, and not a request to quit.
        buffer = buffer.slice(1 + String.fromCodePoint(buffer.codePointAt(1)).length);
      }
    }
    return keys;
  }

  return {
    push,
    escapePending: () => buffer === '\x1b',
    flush() {
      if (buffer !== '\x1b') return [];
      buffer = '';
      return [{ name: 'escape' }];
    },
  };
}
