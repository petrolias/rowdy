/* RowdyFx contract: node --test test/effects.test.mjs. The effects of src/effects/ are checked without a browser. */
import { scripts, styles, effects } from '../src/files.mjs';
import test from 'node:test';
import assert from 'node:assert';
import fs from 'fs';
import vm from 'vm';

const read = f => fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');

// the effects load in the order files.mjs gives, into one fake page
const win = vm.createContext({});
win.window = win;
for (const f of effects) vm.runInContext(read(f), win);
const FX = win.RowdyFx;

// a fake window element: classes and the timer are kept, so the shake can be checked
function fakeEl() {
  const cls = new Set();
  return { offsetWidth: 0, cls, classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c) } };
}

test('every effect file registers one effect under its own id', () => {
  const files = effects.filter(f => f !== 'effects/_kit.js');
  assert.ok(files.length >= 2, 'the folder has effects');
  for (const f of files) {
    const id = f.split('/').pop().replace(/\.js$/, '');
    assert.ok(FX.get(id), f + ' registers "' + id + '"');
  }
});

test('landing: squashes from the feet and ends at rest', () => {
  const land = FX.get('landing');
  assert.ok(land.squash(0, true).y < land.squash(0, false).y, 'a drop squashes more');
  for (const dropped of [true, false]) {
    assert.ok(land.squash(0, dropped).x > 1 && land.squash(0, dropped).y < 1);
    assert.deepEqual({ ...land.squash(1, dropped) }, { x: 1, y: 1 });
  }
  assert.ok(land.nudge(0) > 0);
  assert.equal(land.nudge(1), 0);
});

test('the registry answers nothing for an unknown id', () => {
  assert.equal(FX.get('nope'), undefined);
});

test('effects are loaded before the drawings and the page, and their looks with the styles', () => {
  const at = scripts.indexOf('effects/rowSlide.js');
  assert.ok(at > scripts.indexOf('effects/_kit.js') && at < scripts.indexOf('drawing/base.js'));
  assert.ok(styles.includes('effects/boardShake.css'));
  assert.ok(styles.indexOf('effects/boardShake.css') < styles.indexOf('friends/friends.css'));
});

test('the row slide is still, before a third of the clear and for reduced motion', () => {
  const rs = FX.get('rowSlide');
  for (let i = 0; i < 4; i++) {
    assert.equal(rs.cells(0, i, 10, false), 0);
    assert.equal(rs.cells(0.3, i, 10, false), 0);
    assert.equal(rs.cells(1, i, 10, true), 0, 'reduced motion never slides');
  }
});

test('the row slide moves the rows apart: even rows right, odd rows left, out past the board', () => {
  const rs = FX.get('rowSlide');
  assert.equal(rs.cells(1, 0, 10, false), 10.5);
  assert.equal(rs.cells(1, 1, 10, false), -10.5);
  assert.equal(rs.cells(1, 2, 10, false), 10.5);
  assert.ok(rs.cells(0.6, 0, 10, false) < rs.cells(0.9, 0, 10, false), 'grows as the clear goes on');
});

test('the row slide gives the same numbers as the formula it replaced in art.js', () => {
  const rs = FX.get('rowSlide');
  for (let k = 0; k <= 100; k++) {
    const prog = k / 100;
    for (const cols of [6, 10]) for (let i = 0; i < 3; i++) {
      let slide = Math.max(0, (prog - 0.3) / 0.7);
      slide = slide * slide;
      const dir = i % 2 ? -1 : 1;
      assert.equal(rs.cells(prog, i, cols, false), dir * slide * (cols + 0.5), 'prog ' + prog);
    }
  }
});

test('the board shake starts the class, then takes it away after the time given', () => {
  const el = fakeEl(), timers = [];
  win.setTimeout = (fn, ms) => { timers.push({ fn, ms }); }; // the page's timer, kept here
  FX.get('boardShake').start(el, 1800);
  assert.ok(el.cls.has('hurt'), 'the window shakes');
  assert.equal(timers.length, 1);
  assert.equal(timers[0].ms, 1800);
  timers[0].fn();
  assert.ok(!el.cls.has('hurt'), 'and rests again');
});

test('the shake look is in its own file, and the stage no longer has it', () => {
  const css = read('effects/boardShake.css');
  assert.match(css, /\.mod\.hurt \.win \{ animation: hurt/);
  assert.match(css, /@keyframes hurt/);
  assert.match(css, /prefers-reduced-motion[\s\S]*\.mod\.hurt \.win/);
  assert.doesNotMatch(read('styles/03-stage.css'), /hurt/);
});

test('the page starts the shake through the effect, not through its own code', () => {
  const page = read('ui/stage/events.js');
  assert.match(page, /RowdyFx\.get\('boardShake'\)\.start\(mod\.root, 1800\)/);
  assert.doesNotMatch(page, /classList\.add\('hurt'\)/);
});

test('the drawing gets the row slide from the effect', () => {
  const art = read('drawing/board.js');
  assert.match(art, /Fx\.get\('rowSlide'\)\.cells\(prog, i, COLS, reduced\)/);
  assert.doesNotMatch(art, /dir \* slide/);
});
