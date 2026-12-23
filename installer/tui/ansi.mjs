/** Escape sequences and text helpers that measure what the terminal shows. */

export const ENTER_SCREEN = '\x1b[?1049h\x1b[?25l';
export const LEAVE_SCREEN = '\x1b[0m\x1b[?1049l\x1b[?25h';
export const CLEAR = '\x1b[2J';
export const RESET = '\x1b[0m';
// Autowrap is off only while a frame is written, so filling the bottom-right
// cell cannot scroll the screen.
export const WRAP_OFF = '\x1b[?7l';
export const WRAP_ON = '\x1b[?7h';
export const moveToRow = (row) => '\x1b[' + row + ';1H';

const ANSI = /\x1b\[[0-9;?]*[ -/]*[@-~]/g;
const ANSI_AT = /\x1b\[[0-9;?]*[ -/]*[@-~]/y;
const ZERO_WIDTH = /^[\p{M}\p{Cf}]$/u;

export const stripAnsi = (text) => text.replace(ANSI, '');

/**
 * Make outside text (paths, descriptions) safe to print on one line. Direction
 * overrides go too: they can make a path read as a different one.
 */
export const clean = (text) =>
  String(text).replace(/[\u{202a}-\u{202e}\u{2066}-\u{2069}]/gu, '').replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, ' ');

function charWidth(char) {
  const code = char.codePointAt(0);
  if (code < 0x300) return 1;
  if (ZERO_WIDTH.test(char)) return 0;
  const wide =
    (code >= 0x1100 && code <= 0x115f) ||
    (code >= 0x2e80 && code <= 0xa4cf && code !== 0x303f) ||
    (code >= 0xac00 && code <= 0xd7a3) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe30 && code <= 0xfe6f) ||
    (code >= 0xff00 && code <= 0xff60) ||
    (code >= 0xffe0 && code <= 0xffe6) ||
    (code >= 0x1f300 && code <= 0x1faff) ||
    (code >= 0x20000 && code <= 0x3fffd);
  return wide ? 2 : 1;
}

export function visibleWidth(text) {
  let total = 0;
  for (const char of stripAnsi(text)) total += charWidth(char);
  return total;
}

/** Cut to max columns, keeping styling intact and ending with the ellipsis. */
export function truncate(text, max, ellipsis = '...') {
  if (visibleWidth(text) <= max) return text;
  const mark = visibleWidth(ellipsis) <= max ? ellipsis : '';
  const room = max - visibleWidth(mark);
  let out = '';
  let used = 0;
  let styled = false;
  for (let i = 0; i < text.length; ) {
    ANSI_AT.lastIndex = i;
    const sequence = ANSI_AT.exec(text)?.[0];
    if (sequence) {
      out += sequence;
      styled = true;
      i += sequence.length;
      continue;
    }
    const char = String.fromCodePoint(text.codePointAt(i));
    if (used + charWidth(char) > room) break;
    out += char;
    used += charWidth(char);
    i += char.length;
  }
  return out + mark + (styled ? RESET : '');
}

/** Cut plain text from the left; the end of a path is the part worth keeping. */
export function truncateStart(text, max, ellipsis = '...') {
  if (visibleWidth(text) <= max) return text;
  const chars = [...text];
  while (chars.length && visibleWidth(ellipsis + chars.join('')) > max) chars.shift();
  return truncate(ellipsis + chars.join(''), max, '');
}

export const pad = (text, width) => text + ' '.repeat(Math.max(0, width - visibleWidth(text)));

/** Word-wrap plain text; a word longer than the width is split. */
export function wrap(text, width) {
  const lines = [];
  let line = '';
  for (let word of text.split(/\s+/).filter(Boolean)) {
    if (line && visibleWidth(line) + 1 + visibleWidth(word) <= width) {
      line += ' ' + word;
      continue;
    }
    if (line) lines.push(line);
    while (visibleWidth(word) > width) {
      const head = truncate(word, width, '') || [...word][0];
      lines.push(head);
      word = word.slice(head.length);
    }
    line = word;
  }
  if (line) lines.push(line);
  return lines;
}

/** Keep at most max wrapped lines, marking the last one when text is missing. */
export function clip(lines, max, width, ellipsis = '...') {
  if (lines.length <= max) return lines;
  if (max < 1) return [];
  return [...lines.slice(0, max - 1), truncate(lines[max - 1], width - visibleWidth(ellipsis), '') + ellipsis];
}
