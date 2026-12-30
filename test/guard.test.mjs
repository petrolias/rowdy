// Every check of tools/checks.mjs finds its bad example and passes a good one.
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { badBranch, misplaced, badGroup, greekLines, brokenLinks, badSvg, undocumented, badBlocks, badFolder, badShape, badWords, CHARACTER_GROUPS, badContent, badThemeWords, badMoves, ownIds, unnamedFolders, badOrder, writesState } from '../tools/checks.mjs';
import { unknownNames, backward } from '../tools/names.mjs';
import { byNumber } from '../src/files.mjs';
import { checkSettings } from '../tools/settings-shape.mjs';
import numbers from '../src/balance/read.js';

test('branch names', () => {
  for (const bad of ['fix/thing', 'feature/pirates', 'develop', 'release/4.1.0', 'claude/', 'feat/album', 'feat/album/a/b']) assert.ok(badBranch(bad), bad);
  for (const good of ['main', 'beta', 'beta-tassosk', 'feature/12-pirates', 'fix/3-crash', 'claude/sleepy-mayer-a2v8kt', 'feat/album/main', 'feat/album/133-first-books']) assert.strictEqual(badBranch(good), null, good);
});

test('a file in the folder of another kind', () => {
  assert.strictEqual(misplaced('src/ui/a.js', "RowdyCast.add(make)").length, 1);
  assert.strictEqual(misplaced('src/core/a.js', "RowdyMechanics.add('x')").length, 1);
  assert.strictEqual(misplaced('src/characters/notes.js', '').length, 1);
  assert.deepStrictEqual(misplaced('src/characters/100-owl/character.js', 'RowdyCast.add('), []);
  assert.deepStrictEqual(misplaced('src/skills/bomb.js', "RowdySkills.add('bomb')"), []);
});

test('a group that is not allowed', () => {
  assert.ok(badGroup('villain', CHARACTER_GROUPS));
  assert.strictEqual(badGroup('brick', CHARACTER_GROUPS), null);
});

test('a game type without a description, a key without a line in the README', () => {
  const read = f => readFileSync(new URL('../src/balance/' + f, import.meta.url), 'utf8');
  const settings = numbers.parse(read('balance.json')), notes = read('README.md');
  assert.deepStrictEqual(checkSettings(settings, notes), []);
  assert.ok(checkSettings(settings, notes.replaceAll('lockSeconds', 'x')).some(w => w.includes('lockSeconds')));
  settings.gameTypes[0].skills.bricks.clock = {};
  assert.ok(checkSettings(settings, notes).some(w => w.includes('needs "clock"')));
  settings.gameTypes[0].description = ' ';
  assert.ok(checkSettings(settings, notes).some(w => w.includes('description')));
});

test('Greek letters outside the translations', () => {
  const text = 'one\n// \u03b3\u03b5\u03b9\u03b1\n';
  assert.deepStrictEqual(greekLines('src/ui/a.js', text), [2]);
  assert.deepStrictEqual(greekLines('src/lang/el.js', text), []);
  assert.deepStrictEqual(greekLines('src/ui/a.js', 'plain'), []);
});

test('a Markdown link to a file that is not there', () => {
  const exists = f => ['docs/a.md', 'README.md'].includes(f);
  assert.deepStrictEqual(brokenLinks('docs/a.md', '[x](gone.md) <img src="gone.svg">', exists), ['gone.md', 'gone.svg']);
  assert.deepStrictEqual(brokenLinks('docs/a.md', '[a](a.md#top) [r](../README.md) [w](https://x.y) `[c](no.md)`', exists), []);
});

test('a drawing that is not well-formed SVG', () => {
  for (const bad of ['<svg><path d="M0 0" stroke-linecap="round" stroke-linecap="butt"/></svg>', '<svg><g></svg>', '<g/></g>', '<svg><rect x="1></svg>', '<svg>a & b</svg>']) assert.ok(badSvg(bad), bad);
  assert.strictEqual(badSvg(`<svg viewBox="0 0 1 1"><g transform='scale(2)'><path d="M0 0"/></g></svg>`), null);
});

test('the pre-push hook refuses main and nothing else', () => {
  const push = ref => spawnSync('sh', ['.githooks/pre-push'], { input: `refs/heads/x 1 ${ref} 2\n` }).status;
  assert.equal(push('refs/heads/main'), 1);
  assert.equal(push('refs/heads/feature/1-x'), 0);
});

test('a structural change needs a document', () => {
  assert.ok(undocumented(['A\tsrc/mechanics/x.js']));
  assert.ok(undocumented(['M\tbuild.mjs']));
  assert.strictEqual(undocumented(['A\tsrc/mechanics/x.js', 'M\tdocs/tech/ARCHITECTURE.md']), null);
  assert.strictEqual(undocumented(['A\tsrc/themes/99-moonbase/theme.js', 'M\tsrc/core/engine.js']), null);
});

test('a block with a wrong key, shape, face or code', () => {
  const good = { shape: ['EX', 'XX'], color: '#C92F2F', eyes: 'white', mouth: 'smile', sleep: 'o' };
  assert.deepStrictEqual(badBlocks({ square: good }), []);
  for (const bad of [{ ...good, plain: true }, { ...good, shape: ['XX', 'XX'] }, { ...good, shape: ['EE', 'XX'] },
    { ...good, shape: ['EX'] }, { ...good, color: 'red' }, { ...good, sleep: 'grin' }]) assert.strictEqual(badBlocks({ square: bad }).length, 1, JSON.stringify(bad));
  assert.strictEqual(badBlocks(Object.fromEntries(Array.from({ length: 20 }, (_, i) => ['b' + i, good]))).length, 1);
});

test('a skill, mode or mechanic that does not keep the shape of its folder', () => {
  assert.ok(badFolder('skills', 'src/skills/x.js', null));
  assert.ok(badFolder('modes', 'src/modes/x', ['look.js', 'rules.js']));
  assert.strictEqual(badFolder('mechanics', 'src/mechanics/x.js', null), null);
  assert.strictEqual(badFolder('skills', 'src/skills/x', ['look.js', 'rules.js', 'words.json']), null);
  assert.strictEqual(badShape('mode look', { rule: 'a', shortRule: 'b', picture: 1 }).length, 0);
  assert.strictEqual(badShape('mode look', { rule: 'a', picture: 1, colour: 2 }).length, 2);
  assert.ok(badShape('mechanic look', {}).length);
});

test('words that are not in every language, or said twice', () => {
  const good = { el: { 'Go {0}': 'x {0}' }, fr: { 'Go {0}': 'y {0}' } };
  assert.deepStrictEqual(badWords(['el', 'fr'], ['Play'], { a: good }), []);
  assert.strictEqual(badWords(['el', 'fr'], [], { a: { el: good.el } }).length, 1);
  assert.strictEqual(badWords(['el', 'fr'], [], { a: good, b: { ...good, fr: { 'Go {0}': 'z {0}' } } }).length, 1);
  assert.strictEqual(badWords(['el'], ['Play'], { a: { el: { Play: 'x' } } }).length, 1);
});

test('themes and characters are folders, numbered past 99', () => {
  assert.strictEqual(badContent('themes', '100-peru', ['music.js', 'theme.js', 'words.json']), null);
  assert.ok(badContent('themes', '100-peru', ['theme.js']));
  assert.ok(badContent('characters', 'owl', ['character.js', 'move.css']));
  assert.deepStrictEqual(['themes/100-peru', 'themes/99-mali', 'themes/09-cafe'].sort(byNumber), ['themes/09-cafe', 'themes/99-mali', 'themes/100-peru']);
  assert.strictEqual(badThemeWords('Peru', { el: { Peru: 'x' } }), null);
  assert.ok(badThemeWords('Peru', { el: { Other: 'x' } }));
  assert.deepStrictEqual(badMoves('owl', '.perform[data-move=owl] .fig { animation-name: mv-owl; }\n@keyframes mv-owl { to { transform: none; } }', []), []);
  assert.ok(badMoves('owl', '.perform[data-move=moon] .fig { animation-name: mv-owl; }', []).length);
  assert.ok(badMoves('owl', '@keyframes mv-hop { }', ['mv-hop']).length);
});

test('core or a screen that writes an id of a block, mechanic, mode or skill', () => {
  const ids = ['square', 'bar', 'press', 'potato', 'bomb'];
  for (const bad of ["x === 'potato'", "el('i', 'from-bomb')", "$('.tut-keys .bomb')", 'm.bomb = 1', '({ bomb: null })', 'p.effects.press', "add('bar')", "type: 'square'"]) {
    assert.strictEqual(ownIds('src/ui/a.js', bad, ids).length, 1, bad);
  }
  for (const good of ["$('bar').hidden = 1", "'step' + n", 'input.press(1)', "'Then press any button.'", "// the 'potato'"]) assert.deepStrictEqual(ownIds('src/ui/a.js', good, ids), [], good);
  assert.deepStrictEqual(ownIds('src/core/sound.js', "type: 'square'", ids), []);
});

test('a folder of src/ that README.md does not name', () => {
  assert.deepStrictEqual(unnamedFolders('src/\n  core/   the engine\n', ['core', 'ui']), ['ui']);
});

test('a name nobody defines', () => {
  const found = unknownNames([['a.js', 'var one = 1;'], ['b.js', 'one += tow;']], [['p.js', 'var x = one;'], ['q.js', 'x = y;']]);
  assert.deepStrictEqual(found.map(f => f.split(': ')[0]), ['b.js:1', 'q.js:1']);
});

test('a screen file that needs a later one', () => {
  const parts = [['a.js', 'function a() { var far = 1; return b() + far; }'], ['b.js', 'function b() { return a(); }\nvar far = { a: 2 };']];
  assert.deepStrictEqual(backward(parts), ['a.js > b.js']);
  assert.deepStrictEqual(badOrder(['a > b'], ['a > b']), []);
  assert.strictEqual(badOrder(['a > b', 'c > d'], ['a > b']).length, 1);
  assert.strictEqual(badOrder([], ['a > b']).length, 1);
});

test('the state of the screens written from outside', () => {
  assert.deepStrictEqual(writesState('src/ui/stage/a.js', "ui.paused = true; if (ui.screen === 'play') ui.acc = 0;"), ['paused']);
  assert.deepStrictEqual(writesState('src/ui/base/state.js', 'ui.paused = true;'), []);
});
