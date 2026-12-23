import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createKeyDecoder } from '../installer/tui/keys.mjs';

const names = (keys) => keys.map((key) => key.char ?? key.name);
const decode = (...chunks) => {
  const decoder = createKeyDecoder();
  return names(chunks.flatMap((chunk) => decoder.push(Buffer.from(chunk))));
};

describe('key decoding', () => {
  it('reads arrows and navigation keys in both cursor modes', () => {
    assert.deepEqual(decode('\x1b[A\x1b[B\x1b[C\x1b[D'), ['up', 'down', 'right', 'left']);
    assert.deepEqual(decode('\x1bOA\x1bOB\x1bOH\x1bOF'), ['up', 'down', 'home', 'end']);
    assert.deepEqual(decode('\x1b[H\x1b[F\x1b[1~\x1b[4~\x1b[5~\x1b[6~'), ['home', 'end', 'home', 'end', 'pageup', 'pagedown']);
    assert.deepEqual(decode('\x1b[1;5A'), ['up']);
  });

  it('reads control and printable keys', () => {
    assert.deepEqual(decode('\x03'), ['ctrl-c']);
    assert.deepEqual(decode(' '), ['space']);
    assert.deepEqual(decode('\r', '\n', '\r\n'), ['enter', 'enter', 'enter']);
    assert.deepEqual(decode('\x7f\b'), ['backspace', 'backspace']);
    assert.deepEqual(decode('jQ1'), ['j', 'Q', '1']);
  });

  it('splits a pasted chunk into keys', () => {
    assert.deepEqual(decode('j\x1b[B \r'), ['j', 'down', 'space', 'enter']);
  });

  it('joins escape sequences and characters split across reads', () => {
    assert.deepEqual(decode('\x1b', '[A'), ['up']);
    assert.deepEqual(decode('\x1b[', 'B'), ['down']);
    assert.deepEqual(decode('\x1b[1;', '5C'), ['right']);
    const bytes = Buffer.from('\u{e9}');
    assert.deepEqual(decode(bytes.subarray(0, 1), bytes.subarray(1)), ['\u{e9}']);
  });

  it('reports a bare Esc only after a flush', () => {
    const decoder = createKeyDecoder();
    assert.deepEqual(decoder.push('\x1b'), []);
    assert.equal(decoder.escapePending(), true);
    assert.deepEqual(names(decoder.flush()), ['escape']);
    assert.equal(decoder.escapePending(), false);
    assert.deepEqual(decoder.flush(), []);
  });

  it('drops unknown sequences and Alt combinations', () => {
    assert.deepEqual(decode('\x1b[200~\x1b[15~\x1bbj'), ['j']);
  });

  it('never lets an unfinished sequence swallow Ctrl+C', () => {
    assert.deepEqual(decode('\x1b[', '\x03'), ['ctrl-c']);
    assert.deepEqual(decode('\x1b', '\x03'), ['escape', 'ctrl-c']);
  });
});
