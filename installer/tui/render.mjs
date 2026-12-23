import { TARGET_DIRS } from '../types.mjs';
import { RESET, clean, clip, pad, stripAnsi, truncate, truncateStart, visibleWidth, wrap } from './ansi.mjs';
import {
  actionOf, canForce, candidates, choicesOf, combinedState, modeOf, pickedNames, plural, scopeOf,
  stepsOf, targetState, targetsOf,
} from './state.mjs';

const MIN = { columns: 40, rows: 12 };
// Shorter than this, a frame would crowd out the skill descriptions.
const COMPACT = { columns: 60, rows: 20 };
const MAX = { columns: 100, rows: 32 };
const SIDE_BY_SIDE = 70;

const UNICODE = {
  ellipsis: '\u{2026}', pointer: '\u{25b8}', on: '\u{25cf}', off: '\u{25cb}', checked: '\u{25a0}', unchecked: '\u{25a1}',
  done: '\u{2713}', next: '\u{203a}', h: '\u{2500}', v: '\u{2502}', tl: '\u{256d}', tr: '\u{256e}', bl: '\u{2570}', br: '\u{256f}',
  ml: '\u{251c}', mr: '\u{2524}', thumb: '\u{2588}', updown: '\u{2191}\u{2193}', dot: '\u{b7}', conflict: '\u{d7}',
};
const ASCII = {
  ellipsis: '...', pointer: '>', on: '(*)', off: '( )', checked: '[x]', unchecked: '[ ]',
  done: '+', next: '>', h: '-', v: '|', tl: '+', tr: '+', bl: '+', br: '+',
  ml: '+', mr: '+', thumb: '#', updown: 'up/down', dot: '-', conflict: 'x',
};

// Copper (256-color 166) and mustard (136) hold up on dark and light
// backgrounds, where the basic yellow does not.
const SGR = {
  bold: '1', dim: '2', accent: '1;38;5;166', good: '32', info: '36', warn: '38;5;136', bad: '31', edited: '35',
};

const BADGES = {
  absent: ['new', 'info'],
  installed: ['installed', 'good'],
  partial: ['partly installed', 'info'],
  outdated: ['update available', 'warn'],
  modified: ['modified locally', 'edited'],
  foreign: ['other content', 'bad'],
};
const BADGE_WIDTH = Math.max(...Object.values(BADGES).map(([label]) => label.length));

const STEP_NAMES = { action: 'Action', scope: 'Scope', where: 'Where', how: 'How', skills: 'Skills', review: 'Review' };
const TITLES = {
  install: {
    action: 'What would you like to do?',
    scope: 'Which kitchen: project or global?',
    where: 'Which shelf (folder) do they go on?',
    how: 'How should both shelves be stocked?',
  },
  uninstall: {
    action: 'What would you like to do?',
    scope: 'Which kitchen: project or global?',
    where: 'Which shelf (folder) do they leave?',
  },
};

function createUi(color, unicode) {
  const glyphs = unicode ? UNICODE : ASCII;
  return {
    glyphs,
    paint: (style, text) => (color && text && style ? '\x1b[' + SGR[style] + 'm' + text + RESET : text),
    cut: (text, width) => truncate(text, width, glyphs.ellipsis),
    cutPath: (path, width) => truncateStart(clean(path), width, glyphs.ellipsis),
    clip: (lines, max, width) => clip(lines, max, width, glyphs.ellipsis),
  };
}

export const isTooSmall = ({ columns, rows }) => columns < MIN.columns || rows < MIN.rows;

/** Left and right text on one line; the right side goes first when space is short. */
function spread(ui, left, right, width) {
  const gap = width - visibleWidth(left) - visibleWidth(right);
  return gap >= 2 ? left + ' '.repeat(gap) + right : ui.cut(left, width);
}

function trail(state, ui, width) {
  const { glyphs, paint } = ui;
  const steps = stepsOf(state);
  const index = steps.indexOf(state.step);
  const done = steps
    .slice(0, index)
    .map((step) => choicesOf(state, step)?.[state.cursor[step]].short ?? plural(pickedNames(state).length, 'skill'));
  const full = steps
    .map((step, i) => {
      if (i < index) return paint('good', glyphs.done) + ' ' + done[i];
      if (i === index) return paint('accent', glyphs.on + ' ' + STEP_NAMES[step]);
      return paint('dim', glyphs.off + ' ' + STEP_NAMES[step]);
    })
    .join(paint('dim', ' ' + glyphs.next + ' '));
  if (visibleWidth(full) <= width) return full;
  const here = paint('accent', index + 1 + '/' + steps.length + ' ' + STEP_NAMES[state.step]);
  return ui.cut(here + '  ' + paint('dim', done.join(' ' + glyphs.next + ' ')), width);
}

function footerKeys(state, ui) {
  const move = [ui.glyphs.updown, state.step === 'review' ? 'scroll' : 'move'];
  const back = ['b', 'back'];
  const quit = ['q', 'quit'];
  if (state.step === 'skills') {
    if (!candidates(state).length) return [back, quit];
    return [move, ['space', 'toggle'], ['a', 'all'], ['n', 'none'], ['enter', 'next'], back, quit];
  }
  if (state.step === 'review') {
    const force = canForce(state) ? [['f', state.force ? 'force off' : 'force on']] : [];
    return [move, ...force, ['enter', state.preview.changes ? 'apply' : 'finish'], back, quit];
  }
  return [move, ['enter', 'next'], ...(state.step === 'action' ? [] : [back]), quit];
}

function footer(state, ui, width) {
  const lines = [];
  for (const [key, label] of footerKeys(state, ui)) {
    const item = ui.paint('accent', key) + ' ' + label;
    const joined = lines.length ? lines[lines.length - 1] + '   ' + item : item;
    if (lines.length && visibleWidth(joined) <= width) lines[lines.length - 1] = joined;
    else lines.push(item);
  }
  return lines;
}

function choiceBody(state, ui, width, height) {
  const { glyphs, paint } = ui;
  const cursor = state.cursor[state.step];
  const indent = ' '.repeat(3 + visibleWidth(glyphs.on));
  const room = width - indent.length;
  const build = (gaps, allHints) => {
    const lines = [paint('bold', TITLES[actionOf(state)][state.step])];
    choicesOf(state).forEach((choice, i) => {
      const active = i === cursor;
      if (gaps) lines.push('');
      const head = (active ? glyphs.pointer + ' ' + glyphs.on : '  ' + glyphs.off) + ' ' + choice.label;
      lines.push(active ? paint('accent', head) : head);
      if (!active && !allHints) return;
      for (const { text, path } of choice.hints) {
        const rows = path ? [ui.cutPath(text, room)] : wrap(clean(text), room);
        lines.push(...rows.map((row) => indent + (path ? row : paint('dim', row))));
      }
    });
    return lines;
  };
  const tightest = build(false, false);
  const lines = [build(true, true), build(false, true)].find((built) => built.length <= height);
  return { lines: lines ?? tightest, page: 1 };
}

/**
 * Show the part of a list around the cursor. items holds an array of rows per
 * entry; a scrollbar takes the last two columns when not everything fits.
 */
function scrollList(ui, items, cursor, width, height) {
  const owners = items.flatMap((rows, i) => rows.map(() => i));
  const rows = items.flat();
  if (rows.length <= height) return { lines: rows, page: Math.max(1, items.length) };
  const slack = Math.max(0, Math.floor((height - items[cursor].length) / 2));
  const start = Math.max(0, Math.min(rows.length - height, owners.indexOf(cursor) - slack));
  const thumb = Math.max(1, Math.round((height * height) / rows.length));
  const thumbAt = Math.round((start / (rows.length - height)) * (height - thumb));
  const lines = rows.slice(start, start + height).map((row, i) => {
    const onThumb = i >= thumbAt && i < thumbAt + thumb;
    return pad(ui.cut(row, width - 2), width - 1) + ui.paint('dim', onThumb ? ui.glyphs.thumb : ui.glyphs.v);
  });
  return { lines, page: Math.max(1, new Set(owners.slice(start, start + height)).size - 1) };
}

function emptyUninstall(state, ui, width) {
  const dirs = targetsOf(state).map((target) => TARGET_DIRS[target]).join(' or ');
  const other = state.skills.filter(({ name }) => combinedState(state, name) === 'foreign').length;
  const lines = [
    ui.paint('bold', 'Nothing to uninstall here'),
    ...wrap('This installer has not put any skills in ' + dirs + ' under', width),
    ui.cutPath(state.scopes[scopeOf(state)].root, width),
    '',
    ...wrap('Press b to go back and choose another folder or scope.', width),
  ];
  if (other) lines.push('', ...wrap(plural(other, 'skill') + ' there came from elsewhere and will be left alone.', width));
  return { lines, page: 1 };
}

function skillsBody(state, ui, width, height) {
  const { glyphs, paint, cut } = ui;
  const list = candidates(state);
  if (!list.length) return emptyUninstall(state, ui, width);
  const cursor = state.cursor.skills;
  const picked = new Set(pickedNames(state));
  const current = list[cursor];
  const targets = targetsOf(state);

  const title = state.refused
    ? paint('warn', '! Pick at least one skill first')
    : paint('bold', 'Pick skills to ' + actionOf(state));
  const head = spread(ui, title, picked.size + ' of ' + list.length + (width < 50 ? '' : ' selected'), width);

  const nameWidth = Math.min(24, Math.max(...list.map(({ name }) => name.length)));
  const items = list.map(({ name }, i) => {
    const active = i === cursor;
    const [badge, style] = BADGES[combinedState(state, name)];
    const box = picked.has(name) ? paint('good', glyphs.checked) : glyphs.unchecked;
    const label = pad(cut(name, nameWidth), nameWidth);
    const pointer = active ? paint('accent', glyphs.pointer) : ' ';
    return [pointer + ' ' + box + ' ' + (active ? paint('accent', label) : label) + '  ' + paint(style, badge)];
  });
  const where = targets.length > 1
    ? targets.map((target) => '.' + target + ': ' + BADGES[targetState(state, current.name, target)][0])
    : [];

  if (width >= SIDE_BY_SIDE) {
    const room = height - 2;
    const listWidth = 5 + visibleWidth(glyphs.checked) + nameWidth + BADGE_WIDTH + 2;
    const aboutWidth = width - listWidth - 3;
    const { lines, page } = scrollList(ui, items, cursor, listWidth, room);
    const about = [
      paint('bold', cut(current.name, aboutWidth)),
      ...where.map((text) => paint('dim', cut(text, aboutWidth))),
    ];
    about.push(...ui.clip(wrap(clean(current.description), aboutWidth), room - about.length, aboutWidth));
    const body = Array.from({ length: room }, (_, i) =>
      pad(lines[i] ?? '', listWidth) + ' ' + paint('dim', glyphs.v) + ' ' + (about[i] ?? ''));
    return { lines: [head, '', ...body], page };
  }

  // Sized for the longest description so the list does not jump as you move.
  const longest = Math.max(...list.map(({ description }) => wrap(clean(description), width).length));
  const listRows = Math.min(list.length, height - 1, Math.max(3, height - 2 - longest));
  const { lines, page } = scrollList(ui, items, cursor, width, listRows);
  const room = height - 2 - lines.length;
  if (room < 1) return { lines: [head, ...lines], page };
  const label = cut(' ' + [current.name, ...where].join(' ' + glyphs.dot + ' ') + ' ', width - 2);
  const rule = paint('dim', glyphs.h.repeat(2)) + paint('bold', label) +
    paint('dim', glyphs.h.repeat(width - 2 - visibleWidth(label)));
  return { lines: [head, ...lines, rule, ...ui.clip(wrap(clean(current.description), width), room, width)], page };
}

function reviewBody(state, ui, width, height, compact) {
  const { glyphs, paint, cut } = ui;
  const tones = {
    add: ['+', 'good'], update: ['~', 'warn'], remove: ['-', 'bad'], same: ['=', 'dim'],
    conflict: [glyphs.conflict, 'bad'], skip: [glyphs.dot, 'dim'], info: ['i', 'info'], warn: ['!', 'warn'],
  };
  const { lines: plan, changes, conflicts } = state.preview;
  const install = actionOf(state) === 'install';
  const targets = targetsOf(state);
  const how = modeOf(state) === 'link' ? ' (linked)' : ' (copied)';
  const count = pickedNames(state).length;
  const what = (install ? 'Install ' : 'Uninstall ') + (compact ? count : plural(count, 'skill')) +
    (install ? ' to ' : ' from ') + targets.map((target) => (compact ? '.' + target : TARGET_DIRS[target])).join(' + ') +
    (install ? how : '');

  const top = compact ? [] : [paint('bold', 'Check the order before it goes out')];
  top.push(cut(what, width), paint('dim', 'under ') + ui.cutPath(state.scopes[scopeOf(state)].root, width - 6));
  if (!compact) top.push('');

  let verdict = compact ? '' : ' Press enter to apply.';
  if (!changes) verdict = conflicts ? ' Nothing to do without force.' : ' Nothing to do.';
  const totals = paint(changes ? 'bold' : '', plural(changes, 'change')) + ', ' +
    paint(conflicts ? 'bad' : '', plural(conflicts, 'conflict')) + '.' + verdict;
  const bottom = compact ? [] : [''];
  bottom.push(...(visibleWidth(totals) <= width ? [totals] : wrap(stripAnsi(totals), width)));
  if (canForce(state)) {
    const text = state.force
      ? glyphs.checked + ' Force ON: conflicts are ' + (install ? 'replaced' : 'removed')
      : glyphs.unchecked + ' Force off: conflicts are left alone';
    bottom.push(cut(paint(state.force ? 'warn' : '', text), width));
  }

  const room = Math.max(1, height - top.length - bottom.length);
  // Four columns of markers in front, two for the scrollbar behind.
  const textWidth = width - 6;
  const items = plan.map(({ tone, text }, i) => {
    const [mark, style] = tones[tone] ?? tones.info;
    const pointer = i === state.cursor.review ? paint('accent', glyphs.pointer) : ' ';
    return ui.clip(wrap(clean(text), textWidth), room, textWidth).map((row, n) =>
      (n ? '    ' : pointer + ' ' + paint(style, mark) + ' ') + paint(style, row));
  });
  const { lines, page } = scrollList(ui, items, state.cursor.review, width, room);
  return { lines: [...top, ...lines, ...bottom], page };
}

function layout(state, { columns, rows, color = true, unicode = true }) {
  const ui = createUi(color, unicode);
  const { glyphs, paint, cut } = ui;
  if (isTooSmall({ columns, rows })) {
    const text = 'Terminal too small. Resize to ' + MIN.columns + 'x' + MIN.rows + ' or press q to quit.';
    return { lines: wrap(text, columns).slice(0, rows), page: 1 };
  }
  const compact = columns < COMPACT.columns || rows < COMPACT.rows;
  const width = Math.min(columns, MAX.columns);
  const height = Math.min(rows, MAX.rows);
  const inner = compact ? width : width - 4;
  const roomy = rows >= 14;
  const keys = footer(state, ui, inner);
  const bodyHeight = height - keys.length - (compact ? 3 : 5) - (compact && roomy ? 1 : 0);
  const build = choicesOf(state) ? choiceBody : state.step === 'skills' ? skillsBody : reviewBody;
  const built = build(state, ui, inner, bodyHeight, compact);
  const body = Array.from({ length: bodyHeight }, (_, i) => built.lines[i] ?? '');

  const name = 'jasonyang-ee/skills v' + clean(state.version);
  if (compact) {
    const rule = paint('dim', glyphs.h.repeat(width));
    const lines = [paint('accent', name), trail(state, ui, width), ...(roomy ? [rule] : []), ...body, rule, ...keys];
    return { lines: lines.map((line) => cut(line, width)), page: built.page };
  }

  const edge = (text) => paint('dim', text);
  const label = cut(' ' + name + ' ', width - 4);
  const room = width - 4 - visibleWidth(label);
  const tagline = ' mise en place for your agents ';
  const rest = room > tagline.length ? glyphs.h.repeat(room - tagline.length) + tagline : glyphs.h.repeat(room);
  const boxed = (line) => edge(glyphs.v) + ' ' + pad(cut(line, inner), inner) + ' ' + edge(glyphs.v);
  const divider = edge(glyphs.ml + glyphs.h.repeat(width - 2) + glyphs.mr);
  return {
    lines: [
      edge(glyphs.tl + glyphs.h) + paint('accent', label) + edge(rest + glyphs.h + glyphs.tr),
      boxed(trail(state, ui, inner)),
      divider,
      ...body.map(boxed),
      divider,
      ...keys.map(boxed),
      edge(glyphs.bl + glyphs.h.repeat(width - 2) + glyphs.br),
    ],
    page: built.page,
  };
}

/** Pure: state and terminal traits in, lines out. */
export const render = (state, view) => layout(state, view).lines;

/** How many list entries one PageUp/PageDown should skip at this size. */
export const pageSize = (state, view) => layout(state, view).page;
