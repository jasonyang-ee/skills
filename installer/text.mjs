/**
 * Makes a string from the filesystem, environment, or arguments safe to print:
 * no terminal control sequences, no line breaks, no reordered text.
 */
export function printable(text) {
  return String(text)
    .replace(/[\t\r\n]+/g, ' ')
    .replace(/[\x00-\x1f\x7f-\x9f\u{202a}-\u{202e}\u{2066}-\u{2069}]/gu, '');
}
