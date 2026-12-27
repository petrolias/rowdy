// RULES.md on the engine: skills, hearts, Together, the two kinds of blocks, score and fuzz.
// FUZZ=n sets the number of fuzz rounds per mode/players/lives (default 10).
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { E } from './board.mjs';

const { W, H, ACTION: A } = E;
const CELLS = W * H, ROUNDS = Math.max(1, +(process.env.FUZZ || 10));
const I = 1, O = 2, P = 9;
const at = (x, y) => y * W + x;
const rowsOf = q => q.reduce((a, e) => a + e.rows, 0);
const of = (ev, type, p) => ev.filter(e => e.type === type && (p === undefined || e.p === p));

// ---------- helpers ----------

const step = (m, spec = {}) => E.step(m, m.players.map((_, i) => spec[i] || { held: 0, pressed: 0 }));
const press = bits => ({ held: 0, pressed: bits });
const run = (m, n, spec) => { let ev = []; for (let i = 0; i < n; i++) ev = ev.concat(step(m, spec)); return ev; };
function mk(mode = 'battle', n = 2, o = {}) {
  if (mode === 'solo') n = 1;
  const m = E.createMatch({
    mode, seed: o.seed ?? 99, lives: o.lives ?? 1, skills: o.skills ?? false, blocks: o.blocks,
    players: Array.from({ length: n }, (_, i) => ({ easy: !!(o.easy || []).includes(i) }))
  });
  run(m, 8);
  return m;
}
function setRow(pl, y, holes = [], code = 1) { for (let x = 0; x < W; x++) pl.board[at(x, y)] = holes.includes(x) ? 0 : code; }
// n rows that a vertical bar in column 0 completes
function prep(m, i, n) {
  const pl = m.players[i];
  pl.board.fill(0); pl.links.fill(0); pl.goods.fill(0);
  for (let k = 0; k < n; k++) setRow(pl, H - 1 - k, [0]);
}
function put(m, i, type, rot, x, y = 6) { m.players[i].piece = { type, rot, x, y, good: null }; }
// Drop a clearing bar (n rows) for each listed player, all on the same tick.
function clear(m, who, extra = {}) {
  const spec = { ...extra };
  for (const [i, n] of Object.entries(who)) {
    prep(m, +i, n); put(m, +i, I, 1, -2);
    spec[i] = press(A.SLAM | (extra[i] ? extra[i].pressed : 0));
  }
  return step(m, spec);
}
// Lock a square high up in a stack that reaches the hidden rows: a board top-out.
function topOut(m, ...who) {
  const spec = {};
  for (const i of who) {
    const pl = m.players[i];
    pl.board.fill(0); pl.links.fill(0); pl.goods.fill(0);
    for (let y = 3; y < H; y++) setRow(pl, y, [0]);
    put(m, i, O, 0, 4, 1);
    spec[i] = press(A.SLAM);
  }
  return step(m, spec);
}
function give(m, i, ...ids) { m.players[i].pocket = ids; }
const use = (m, i, slot = 0) => step(m, { [i]: { held: 0, pressed: 0, use: slot } });
const filled = b => b.filter(v => v).length;
function potato(n = 3) {
  const m = mk('potato', n);
  run(m, 600);
  m.bomb.holder = 0;
  for (const p of m.players) p.board.fill(0);
  return m;
}

// ---------- skills ----------

test('the list of skills and the games they are in', () => {
  assert.deepStrictEqual(E.SKILLS.map(s => [s.id, s.on, s.games]), [
    ['bomb', 'self', ['battle', 'clock', 'potato', 'coop', 'solo']], ['rush', 'rival', ['battle', 'clock', 'potato']], ['cloud', 'rival', ['battle', 'clock', 'potato']],
    ['press', 'rival', ['battle', 'clock', 'potato']], ['boomerang', 'guard', ['battle', 'clock', 'potato']], ['clock', 'self', ['clock']]]);
});

test('every 4th piece carries a skill of this game, the same for everybody', () => {
  for (const mode of E.MODES) {
    const m = mk(mode, 2, { skills: true });
    const seen = new Set();
    for (let k = 0; k < 600; k++) {
      m.players.forEach(p => { const f = m.shared || p; f.board.fill(0); f.links.fill(0); f.goods.fill(0); f.pocket.length = 0; if (p.piece && p.piece.good) seen.add(p.piece.good.id); });
      if (m.players.length > 1 && mode !== 'coop') assert.deepStrictEqual(m.players[0].nextGoods, m.players[1].nextGoods);
      step(m, [press(A.SLAM), press(A.SLAM)]);
      run(m, 8);
      if (m.bomb) m.bomb.nextTick = 1e9;
      for (const p of m.players) p.clock = p.clock === null ? null : 3000;
    }
    assert.deepStrictEqual([...seen].sort(), E.SKILLS.filter(s => s.games.includes(mode)).map(s => s.id).sort(), mode);
  }
  const off = mk('battle');
  for (let k = 0; k < 20; k++) { off.players[0].board.fill(0); off.players[0].links.fill(0); step(off, [press(A.SLAM)]); run(off, 8); assert.strictEqual(off.players[0].piece.good, null); }
});

test('the skill rides in one cell and goes into the pocket when its row goes; the pocket holds three', () => {
  const m = mk(), pl = m.players[0];
  prep(m, 0, 1); put(m, 0, I, 1, -2);
  pl.piece.good = { id: 'bomb', cell: E.cellsOf(I, 1).findIndex(c => c[1] === 3) };
  step(m, { 0: press(A.SLAM) });
  assert.strictEqual(pl.goods[at(0, H - 1)], 'bomb');
  const ev = run(m, 18);
  assert.deepStrictEqual(of(ev, 'gotSkill'), [{ type: 'gotSkill', p: 0, id: 'bomb' }]);
  assert.deepStrictEqual(pl.pocket, ['bomb']);
  assert.ok(pl.goods.every(v => !v));
  give(m, 0, 'rush', 'rush', 'rush');
  run(m, 8); prep(m, 0, 1); put(m, 0, I, 1, -2); pl.goods[at(5, H - 1)] = 'cloud';
  const score = pl.score;
  step(m, { 0: press(A.SLAM) }); run(m, 18);
  assert.deepStrictEqual(pl.pocket, ['rush', 'rush', 'rush']);
  assert.ok(pl.score - score >= 300);
});

test('you choose which one: the tapped slot is used', () => {
  const m = mk(), pl = m.players[0];
  give(m, 0, 'rush', 'cloud', 'press');
  const ev = use(m, 0, 1);
  assert.deepStrictEqual(of(ev, 'useSkill'), [{ type: 'useSkill', p: 0, id: 'cloud', slot: 1 }]);
  assert.deepStrictEqual(pl.pocket, ['rush', 'press']);
  assert.deepStrictEqual(of(ev, 'effectStart'), [{ type: 'effectStart', p: 1, id: 'cloud', from: 0 }]);
  for (const slot of [5, -1, null, 'x']) assert.strictEqual(of(use(m, 0, slot), 'useSkill').length, 0);
  assert.strictEqual(of(step(m, { 0: press(A.USE) }), 'useSkill').length, 0, 'the key alone names no slot');
});

test('bomb: the three lowest rows go, nothing is sent, solid rows stay', () => {
  const m = mk(), pl = m.players[0];
  pl.board.fill(0);
  setRow(pl, H - 1, [], E.CELL.SOLID);
  for (let y = H - 6; y < H - 1; y++) setRow(pl, y, [y % W]);
  pl.goods[at(0, H - 2)] = 'cloud';
  give(m, 0, 'bomb');
  const before = filled(pl.board), ev = use(m, 0);
  assert.deepStrictEqual(of(ev, 'bomb'), [{ type: 'bomb', p: 0, rows: [H - 4, H - 3, H - 2] }]);
  assert.strictEqual(filled(pl.board), before - 3 * (W - 1));
  assert.strictEqual(pl.board[at(1, H - 1)], E.CELL.SOLID);
  assert.deepStrictEqual(pl.pocket, ['cloud']);
  assert.strictEqual(of(ev, 'sentRows').length + of(ev, 'clear').length, 0);
  assert.deepStrictEqual(m.players[1].queue, []);
});

test('rush and cloud last a while, on the rival, and end', () => {
  for (const id of ['rush', 'cloud']) {
    const m = mk();
    give(m, 0, id);
    use(m, 0);
    const e = m.players[1].effects[id];
    assert.deepStrictEqual([e.from, e.total, e.end - m.tick], [0, 360, 360]);
    let ev = [];
    for (let t = 0; t < 360; t++) { m.players.forEach(p => { p.board.fill(0); p.links.fill(0); }); ev = ev.concat(step(m)); }
    assert.deepStrictEqual(of(ev, 'effectEnd'), [{ type: 'effectEnd', p: 1, id }]);
    assert.strictEqual(m.players[1].effects[id], null);
  }
});

test('an easy player gets half the time', () => {
  const m = mk('battle', 2, { easy: [1] });
  give(m, 0, 'rush'); use(m, 0);
  assert.strictEqual(m.players[1].effects.rush.total, 180);
});

test('press: the ceiling comes down two rows and goes back, but never into the pile', () => {
  const m = mk(), victim = m.players[1];
  give(m, 0, 'press');
  use(m, 0);
  assert.strictEqual(victim.effects.press.rows, 2);
  for (const [top, rows] of [[H - 1, 2], [10, 2], [9, 1], [8, 0], [5, 0]]) {
    victim.board.fill(0); victim.links.fill(0);
    setRow(victim, top, [0]);
    step(m);
    assert.strictEqual(victim.effects.press.rows, rows, 'pile top at ' + top);
  }
  victim.board.fill(0);
  run(m, 1);
  victim.piece = null; victim.state = 'wait'; victim.timer = 1; victim.next[0] = O;
  step(m);
  assert.strictEqual(victim.piece.y, 5, 'spawns two rows lower');
  const ev = [];
  for (let t = 0; t < 720; t++) { victim.board.fill(0); ev.push(...step(m)); }
  assert.strictEqual(victim.effects.press, null);
  assert.strictEqual(of(ev, 'effectEnd', 1).length, 1);
});

test('press never costs a heart by itself', () => {
  for (let top = 4; top < 14; top++) {
    const make = pressed => {
      const m = mk(), v = m.players[1];
      v.board.fill(0); v.links.fill(0);
      for (let y = top; y < H; y++) setRow(v, y, [y % W]);
      if (pressed) { give(m, 0, 'press'); use(m, 0); } else step(m);
      v.piece = null; v.state = 'wait'; v.timer = 1;
      return of(step(m), 'lifeLost').length;
    };
    assert.strictEqual(make(true), make(false), 'pile top at ' + top);
  }
});

test('boomerang works by itself, once, and cannot be tapped', () => {
  const m = mk(), [a, b] = m.players;
  give(m, 1, 'boomerang');
  assert.strictEqual(of(use(m, 1), 'useSkill').length, 0);
  assert.deepStrictEqual(b.pocket, ['boomerang']);
  give(m, 0, 'rush', 'cloud', 'boomerang');
  let ev = use(m, 0);
  assert.deepStrictEqual(of(ev, 'boomerang'), [{ type: 'boomerang', p: 1, to: 0, id: 'rush' }]);
  assert.ok(a.effects.rush && !b.effects.rush);
  assert.deepStrictEqual([a.pocket, b.pocket], [['cloud', 'boomerang'], []], 'what flew back does not fly back again');
  ev = use(m, 0);
  assert.ok(b.effects.cloud && !a.effects.cloud);
});

test('boomerang does not stop junk rows', () => {
  const m = mk();
  give(m, 1, 'boomerang');
  clear(m, { 0: 2 });
  assert.strictEqual(rowsOf(m.players[1].queue), 2);
});

test('boomerang throws the potato straight back', () => {
  const m = potato(2);
  give(m, 1, 'boomerang');
  const ev = clear(m, { 0: 1 });
  assert.deepStrictEqual(of(ev, 'boomerang'), [{ type: 'boomerang', p: 1, to: 0, id: 'potato' }]);
  assert.deepStrictEqual([m.bomb.holder, m.players[1].pocket], [0, []]);
});

test('a shield stops skills, time theft and the potato', () => {
  let m = mk(); m.players[1].shieldUntil = m.tick + 99;
  give(m, 0, 'rush');
  assert.deepStrictEqual(of(use(m, 0), 'blocked'), [{ type: 'blocked', p: 1, kind: 'skill', id: 'rush' }]);
  assert.strictEqual(m.players[1].effects.rush, null);
  m = mk('clock'); m.players[1].shieldUntil = m.tick + 99;
  assert.ok(of(clear(m, { 0: 4 }), 'blocked').some(e => e.kind === 'time'));
  m = potato(); m.players[1].shieldUntil = m.tick + 99;
  clear(m, { 0: 1 });
  assert.strictEqual(m.bomb.holder, 2);
});

test('clock adds seconds to your own clock', () => {
  const m = mk('clock');
  give(m, 0, 'clock');
  const c = m.players[0].clock;
  use(m, 0);
  assert.strictEqual(m.players[0].clock, c + 900 - 1);
});

test('rival skills of one tick are flown in random order, both arrive', () => {
  const m = mk();
  give(m, 0, 'rush'); give(m, 1, 'rush');
  step(m, [{ use: 0 }, { use: 0 }]);
  assert.ok(m.players[0].effects.rush && m.players[1].effects.rush);
});

// ---------- together ----------

function duo(o = {}) { return mk('coop', 2, o); }
const overlap = m => {
  const cells = m.players.filter(p => p.piece).map(p => E.cellsOf(p.piece.type, p.piece.rot).map(([x, y]) => (p.piece.x + x) + ',' + (p.piece.y + y)));
  return cells.length === 2 && cells[0].some(c => cells[1].includes(c));
};

test('together: one window 14 wide, two pieces, two players only', () => {
  const m = duo();
  assert.deepStrictEqual([m.shared.cols, m.shared.board.length, m.players[0].board], [14, 14 * H, undefined]);
  assert.ok(m.players[0].piece && m.players[1].piece && !overlap(m));
  assert.throws(() => E.createMatch({ mode: 'coop', seed: 1, players: 3 }), RangeError);
});

test('together: a piece held only by the other one waits, it does not lock or pass through', () => {
  const m = duo(), [a, b] = m.players;
  a.piece = { type: O, rot: 0, x: 4, y: H - 2, good: null };
  b.piece = { type: O, rot: 0, x: 4, y: H - 4, good: null };
  a.motion.lock = -10000;
  const ev = run(m, 200);
  assert.strictEqual(of(ev, 'lock').length, 0);
  assert.strictEqual(b.piece.y, H - 4);
  assert.strictEqual(of(step(m, { 1: press(A.SLAM) }), 'lock').length, 0);
  assert.strictEqual(of(step(m, { 1: press(A.LEFT) }), 'move').length, 1);
  a.piece.x = 6;
  b.piece.x = 4;
  assert.strictEqual(of(step(m, { 1: press(A.RIGHT) }), 'move', 1).length, 1);
  a.piece.y = b.piece.y; a.piece.x = b.piece.x + 2;
  assert.strictEqual(of(step(m, { 1: press(A.RIGHT) }), 'move', 1).length, 0, 'cannot move into the other piece');
});

test('together: two hooked pieces do not wait for ever', () => {
  const Game = createRequire(import.meta.url)('../src/core/engine.js');
  const m = Game.createMatch({ mode: 'coop', seed: 3, players: 2 }), [a, b] = m.players;
  // the bar through the notch of a bath
  a.piece = { type: 1, rot: 0, x: 4, y: 8, good: null };
  b.piece = { type: 10, rot: 1, x: 2, y: 8, good: null };
  const hooked = () => {
    const at_ = p => Game.cellsOf(p.piece.type, p.piece.rot).map(([x, y]) => (p.piece.x + x) + ',' + (p.piece.y + y));
    return at_(a).some(c => at_(b).includes(c));
  };
  assert.ok(!hooked());
  const y = a.piece.y;
  for (let t = 0; t < 120; t++) Game.step(m, []);
  assert.ok(a.piece.y > y && !hooked());
});

test('together: shared score, rows, level, pocket and hearts', () => {
  const m = duo({ lives: 2 }), f = m.shared;
  const fill = () => { f.board.fill(0); f.links.fill(0); for (let x = 1; x < 14; x++) f.board[(H - 1) * 14 + x] = 1; };
  m.rows = 9;
  fill();
  f.goods[(H - 1) * 14 + 7] = 'bomb';
  m.players[1].piece = { type: I, rot: 1, x: -2, y: 6, good: null };
  const ev = step(m, { 1: press(A.SLAM) });
  assert.strictEqual(of(ev, 'clear')[0].n, 1);
  assert.deepStrictEqual(of(ev, 'coopLevel'), [{ type: 'coopLevel', p: null, level: 1 }]);
  assert.deepStrictEqual([m.rows, m.level], [10, 1]);
  assert.ok(m.score > 100);
  const later = run(m, 18);
  assert.deepStrictEqual(of(later, 'gotSkill'), [{ type: 'gotSkill', p: 1, id: 'bomb' }]);
  assert.deepStrictEqual(f.pocket, ['bomb']);
  assert.strictEqual(filled(f.board), 3);
  assert.strictEqual(of(use(m, 0), 'bomb').length, 1, 'either player may use it');
  assert.strictEqual(filled(f.board), 0);
  for (let left = 1; left >= 0; left--) {
    for (let y = 3; y < H; y++) for (let x = 1; x < 14; x++) f.board[y * 14 + x] = 1;
    for (const p of m.players) { p.piece = null; p.state = 'wait'; p.timer = 1; }
    const out = step(m);
    assert.deepStrictEqual(of(out, 'lifeLost').map(e => e.left), [left]);
    assert.strictEqual(m.over, left === 0);
    if (left) { assert.deepStrictEqual(m.players.map(p => p.lives), [1, 1]); run(m, 60); } else assert.deepStrictEqual(of(out, 'matchEnd'), [{ type: 'matchEnd', p: null, winner: null }]);
  }
});

test('together: random presses never make the pieces overlap, and replay the same', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const cfg = { mode: 'coop', seed, players: 2, lives: 3 };
    const m = E.createMatch(cfg), log = [];
    let s = seed; const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 9) % n; };
    for (let t = 0; t < 8000 && !m.over; t++) {
      const inp = [0, 1].map(() => ({ held: rnd(5) === 0 ? rnd(128) : 0, pressed: rnd(8) === 0 ? rnd(128) : 0, use: rnd(60) === 0 ? rnd(3) : null }));
      log.push(inp);
      E.step(m, inp);
      assert.ok(!overlap(m), `seed ${seed} tick ${m.tick}`);
      for (const p of m.players) if (p.piece) assert.ok(!E.collides(m.shared, p.piece.type, p.piece.rot, p.piece.x, p.piece.y), 'in the pile');
    }
    const again = E.createMatch(cfg);
    for (const inp of log) E.step(again, inp);
    assert.strictEqual(E.hash(again), E.hash(m));
    assert.deepStrictEqual(JSON.parse(JSON.stringify(m)), m);
  }
});

// ---------- blocks ----------

test('plain deals only the seven shapes over 500 pieces; all deals all twelve', () => {
  const Game = createRequire(import.meta.url)('../src/core/engine.js');
  for (const [blocks, want] of [['plain', 7], ['all', 12]]) for (const mode of Game.MODES) {
    const m = Game.createMatch({ mode, seed: 31, blocks, players: mode === 'solo' ? [{}] : [{}, {}] });
    const seen = new Set(), count = [0, 0];
    for (let t = 0; count[0] < 500; t++) {
      for (const p of m.players) { const f = m.shared || p; f.board.fill(0); f.links.fill(0); p.queue = []; if (p.clock !== null) p.clock = 3000; }
      if (m.bomb) { m.bomb.live = false; m.bomb.nextTick = 1e9; }
      for (const e of Game.step(m, [press(t % 8 === 0 ? A.SLAM : 0), press(t % 8 === 0 ? A.SLAM : 0)])) if (e.type === 'spawn') { seen.add(e.piece); count[e.p]++; }
      for (const p of m.players) for (const type of p.next) seen.add(type);
      assert.ok(t < 20000, 'stuck');
    }
    assert.deepStrictEqual([...seen].sort((a, b) => a - b), Array.from({ length: want }, (_, i) => i + 1), `${blocks} ${mode}`);
  }
});

test('every piece turns at both walls and on the floor', () => {
  const Game = createRequire(import.meta.url)('../src/core/engine.js');
  for (const { id } of Game.PIECES) for (let rot = 0; rot < 4; rot++) for (const side of [-1, 1]) for (const bits of [A.TURN, A.TURNL]) {
    const m = Game.createMatch({ mode: 'battle', seed: 1, players: 2 }), pl = m.players[0];
    let x = 3;
    while (!Game.collides(pl, id, rot, x + side, 8)) x += side;
    for (const y of [8, Game.H - 1 - Math.max(...Game.cellsOf(id, rot).map(c => c[1]))]) {
      pl.piece = { type: id, rot, x, y, good: null };
      const ev = Game.step(m, [press(bits)]);
      assert.strictEqual(of(ev, 'turn', 0).length, 1, `piece ${id} rot ${rot} wall ${side} y ${y}`);
    }
  }
});

// ---------- hearts ----------

test('a heart lost instead of going out: the solid rows and the 4 above them stay', () => {
  const m = mk('battle', 2, { lives: 2 });
  const pl = m.players[0];
  pl.queue = [{ rows: 2, from: 1, ready: 1e9 }]; pl.stats.created = 2;
  pl.board.fill(0); pl.links.fill(0);
  setRow(pl, H - 1, [], E.CELL.SOLID);
  for (let y = 3; y < H - 1; y++) setRow(pl, y, [0]);
  put(m, 0, O, 0, 4, 1);
  const ev = step(m, { 0: press(A.SLAM) });
  assert.deepStrictEqual(of(ev, 'lifeLost'), [{ type: 'lifeLost', p: 0, left: 1 }]);
  assert.strictEqual(of(ev, 'out').length, 0);
  assert.deepStrictEqual([pl.lives, m.hearts, pl.state, pl.timer, pl.queue.length, pl.shieldUntil], [1, 2, 'wait', 30, 0, m.tick + 180]);
  assert.strictEqual(pl.board.filter(v => v).length, W + 4 * 9);
  assert.strictEqual(of(run(m, 30), 'spawn', 0).length, 1);
  run(m, 8);
  const again = topOut(m, 0);
  assert.strictEqual(of(again, 'out').length, 1);
  assert.strictEqual(m.winner, 1);
});

test('a heart lost on the same tick as somebody else goes out', () => {
  for (const saved of [0, 1, 2]) {
    const m = mk('battle', 3);
    const dead = (saved + 1) % 3;
    m.players[saved].lives = 2;
    const ev = topOut(m, saved, dead);
    assert.strictEqual(of(ev, 'lifeLost', saved).length, 1);
    assert.deepStrictEqual(of(ev, 'out'), [{ type: 'out', p: dead, place: 3 }]);
    assert.strictEqual(m.players[saved].score, 500);
    assert.strictEqual(m.over, false);
  }
});

test('hearts with solid rows filling the board still end the round', () => {
  const m = mk('battle', 2, { lives: 3 });
  for (const p of m.players) for (let y = 4; y < H; y++) setRow(p, y, [], E.CELL.SOLID);
  let n = 0;
  const ev = [];
  while (!m.over) { ev.push(...step(m)); assert.ok(++n < 2000); }
  assert.strictEqual(of(ev, 'lifeLost').length, 6);
});

test('potato: the holder keeps it through a lost heart', () => {
  const m = potato();
  m.players[0].lives = 2;
  topOut(m, 0);
  assert.deepStrictEqual([m.bomb.live, m.bomb.holder], [true, 0]);
});

// ---------- score ----------

test('score: clears, streak, slam, rival out and win', () => {
  const m = mk('battle', 2);
  const pl = m.players[0];
  let total = 0;
  for (const [n, streak, points] of [[1, 1, 100], [2, 2, 300], [3, 3, 550], [4, 4, 850], [4, 8, 950]]) {
    prep(m, 0, n); put(m, 0, I, 1, -2);
    pl.streak = streak - 1; pl.queue = []; m.players[1].queue = [];
    const fell = E.ghostY(m, 0) - pl.piece.y;
    step(m, { 0: press(A.SLAM) });
    total += points + fell;
    assert.strictEqual(pl.score, total);
    run(m, 30);
  }
  topOut(m, 1);
  assert.strictEqual(pl.score, total + 500 + 1000);
});

// ---------- fuzz ----------

const SEEN = {};
const NEW = ['gotSkill', 'useSkill', 'effectStart', 'effectEnd', 'boomerang', 'bomb', 'lifeLost', 'blocked:junk', 'blocked:time', 'blocked:potato', 'blocked:skill',
  'boom:shielded'];

function plan(m, pl) {
  const pc = pl.piece;
  let best = null;
  for (let rot = 0; rot < 4; rot++) for (let x = -2; x < W; x++) {
    if (E.collides(pl, pc.type, rot, x, pc.y)) continue;
    let y = pc.y;
    while (!E.collides(pl, pc.type, rot, x, y + 1)) y++;
    const b = pl.board.slice();
    for (const [dx, dy] of E.cellsOf(pc.type, rot)) b[(y + dy) * W + x + dx] = 1;
    let lines = 0;
    for (let r = 0; r < H; r++) {
      const row = b.slice(r * W, r * W + W);
      if (row.every(v => v && v !== 10)) { lines++; b.splice(r * W, W); b.unshift(...Array(W).fill(0)); }
    }
    let holes = 0, agg = 0, bump = 0, prev = null;
    for (let c = 0; c < W; c++) {
      let h = 0;
      for (let r = 0; r < H; r++) { if (b[r * W + c]) { if (!h) h = H - r; } else if (h) holes++; }
      agg += h; if (prev !== null) bump += Math.abs(h - prev); prev = h;
    }
    const score = lines * 8 - holes * 7 - agg * 0.6 - bump * 0.3 + y * 0.2;
    if (!best || score > best.score) best = { score, rot, x };
  }
  return best;
}

// Greedy bot in the style of engine.smoke.mjs; presses USE at random moments.
function makeBot(rnd, { pace = 7, think = 25, err = 0.08, items = 0.01 } = {}) {
  let goal = null, key = null, wait = 0, tries = 0;
  return (m, p) => {
    const pl = m.players[p];
    const use = pl.pocket.length && rnd() < items ? (rnd() * pl.pocket.length) | 0 : null;
    const send = bits => ({ held: 0, pressed: bits, use });
    if (!pl.piece) { key = null; return send(0); }
    const id = pl.stats.pieces + ':' + pl.lives + ':' + pl.boardRev;
    if (key !== id) {
      key = id; wait = think; tries = 0;
      goal = plan(m, pl);
      if (goal && rnd() < err) goal = { rot: (rnd() * 4) | 0, x: (rnd() * 8) | 0 };
    }
    if (wait-- > 0) return send(0);
    wait = pace;
    let act = A.SLAM;
    if (goal && tries++ < 20) {
      if (pl.piece.rot !== goal.rot) act = A.TURN;
      else if (pl.piece.x < goal.x) act = A.RIGHT;
      else if (pl.piece.x > goal.x) act = A.LEFT;
    }
    return send(act);
  };
}

function plain(v) {
  if (typeof v === 'number') return Number.isFinite(v);
  if (v === null || typeof v === 'boolean' || typeof v === 'string') return true;
  if (Array.isArray(v)) return v.every(plain);
  return typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && Object.values(v).every(plain);
}

function check(m, ev, scores) {
  if (m.tick % 97 === 0 || m.over) {
    assert.ok(plain(m), 'state is not plain JSON');
    assert.deepStrictEqual(JSON.parse(JSON.stringify(m)), m);
  }
  m.players.forEach((pl, i) => {
    if (pl.piece) {
      assert.ok(!E.collides(pl, pl.piece.type, pl.piece.rot, pl.piece.x, pl.piece.y), 'overlap');
      assert.ok(pl.piece.good !== undefined);
      assert.strictEqual(pl.state, 'falling');
    }
    let filled = 0;
    assert.ok(pl.board.length === CELLS && pl.links.length === CELLS && pl.goods.length === CELLS);
    for (let c = 0; c < CELLS; c++) {
      const v = pl.board[c], g = pl.goods[c];
      assert.ok(v >= 0 && v <= 25 && pl.links[c] >= 0 && pl.links[c] < 32, 'bad cell');
      if (v) filled++;
      else assert.ok(!g && !pl.links[c], `goodie or link on an empty cell ${c}`);
      assert.ok(g === 0 || E.SKILLS.some(s => s.id === g), 'skill ' + g);
    }
    const s = pl.stats;
    for (const k in s) assert.ok(Number.isInteger(s[k]) && s[k] >= 0, `stats.${k}=${s[k]}`);
    assert.strictEqual(filled, s.cellsLocked + s.cellsAdded - s.cellsRemoved, 'cell accounting');
    assert.strictEqual(s.created, s.landed + s.blocked + s.voided + rowsOf(pl.queue), 'junk accounting ' + i);
    assert.ok(Number.isInteger(pl.lives) && pl.lives >= 0 && pl.lives <= 3, 'lives');
    assert.ok(pl.pocket.length <= 3 && pl.pocket.every(id => E.SKILLS.some(s => s.id === id)), 'pocket');
    assert.ok(Number.isInteger(pl.score) && pl.score >= scores[i], 'score fell');
    scores[i] = pl.score;
    assert.strictEqual(pl.next.length, 2);
    assert.strictEqual(pl.nextGoods.length, 2);
    assert.ok(Number.isInteger(pl.shieldUntil));
    if (m.mode === 'clock' && pl.alive) assert.ok(pl.clock > 0);
  });
  for (const e of ev) {
    SEEN[e.type] = 1;
    if (e.type === 'blocked') SEEN['blocked:' + e.kind] = 1;
    if (e.type === 'boom' && !e.rows) SEEN['boom:shielded'] = 1;
    if (e.type === 'attack' || e.type === 'sentRows') assert.ok(e.to !== e.p && m.players[e.to], 'attack target');
  }
}

for (const mode of ['battle', 'clock', 'potato']) for (const count of [2, 3, 4]) for (const lives of [1, 2, 3]) {
  test(`fuzz ${mode} ${count}p lives=${lives} x${ROUNDS}`, () => {
    for (let round = 0; round < ROUNDS; round++) {
      let s = (Math.imul(round * 36 + E.MODES.indexOf(mode) * 9 + count * 3 + lives + 1, 2654435761)) >>> 0;
      const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
      const seed = (rnd() * 4294967296) >>> 0;
      const config = { mode, seed, lives, players: Array.from({ length: count }, (_, i) => ({ easy: i === 1 && round % 2 === 1 })) };
      // a quick clean bot makes big clears; a sloppy one tops out often
      const bots = config.players.map(() => makeBot(rnd, round % 3 === 0 ? { pace: 3, think: 4, err: 0.02, items: 0.01 } : { err: round % 3 === 1 ? 0.08 : 0.3 }));
      const m = E.createMatch(config), log = [], scores = config.players.map(() => 0);
      let ticks = 0;
      try {
        while (!m.over) {
          const inputs = bots.map((b, i) => m.players[i].alive ? b(m, i) : press(0));
          log.push(inputs);
          check(m, E.step(m, inputs), scores);
          assert.ok(++ticks < 60000, 'round did not end');
        }
        const again = E.createMatch(config);
        for (const inputs of log) E.step(again, JSON.parse(JSON.stringify(inputs)));
        assert.strictEqual(E.hash(again), E.hash(m), 'replay differs');
      } catch (err) {
        err.message = `[${mode} ${count}p lives=${lives} round ${round} seed ${seed} tick ${m.tick}] ${err.message}`;
        throw err;
      }
    }
  });
}

test('every new event occurred', () => {
  assert.deepStrictEqual(NEW.filter(k => !SEEN[k]), []);
});

// ---------- left turn and saved keys ----------

const Input = createRequire(import.meta.url)('../src/core/input.js');
const tap = bits => ({ held: bits, pressed: bits });
const pos = m => { const p = m.players[0].piece; return [p.rot, p.x, p.y]; };
// run one tick with `bits` pressed on a given piece, board cleared first
function turned(type, rot, bits, x = 3, y = 8, filled = []) {
  const m = mk(), pl = m.players[0];
  pl.board.fill(0);
  for (const [cx, cy] of filled) pl.board[at(cx, cy)] = 1;
  put(m, 0, type, rot, x, y);
  const ev = step(m, { 0: tap(bits) });
  return { at: pos(m), events: of(ev, 'turn', 0).length };
}

test('left turn equals three right turns in open space', () => {
  assert.equal(Input.ACTION.TURNL, A.TURNL);
  for (let type = 1; type <= 9; type++) for (let rot = 0; rot < 4; rot++) {
    const left = turned(type, rot, A.TURNL);
    let r = rot;
    for (let k = 0; k < 3; k++) r = turned(type, r, A.TURN).at[0];
    assert.deepStrictEqual(left.at, [r, 3, 8], `type ${type} rot ${rot}`);
    assert.equal(left.events, 1);
    assert.deepStrictEqual(turned(type, rot, A.TURN | A.TURNL).at, [rot, 3, 8]);
    assert.equal(turned(type, rot, A.TURN | A.TURNL).events, 2);
  }
});

test('left turn wall kicks mirror the right turn kicks', () => {
  // the bar is its own mirror image: rot 0 turning left at x mirrors rot 0 turning right at 6 - x
  let kicked = 0;
  for (let x = -1; x <= 7; x++) for (let cx = 0; cx < W; cx++) for (let cy = 7; cy <= 12; cy++) {
    const m = mk(), pl = m.players[0];
    pl.board.fill(0); pl.board[at(cx, cy)] = 1;
    if (E.collides(pl, I, 0, x, 8)) continue;
    const right = turned(I, 0, A.TURN, x, 8, [[cx, cy]]), left = turned(I, 0, A.TURNL, 6 - x, 8, [[W - 1 - cx, cy]]);
    assert.equal(left.events, right.events);
    if (!right.events) continue;
    // columns of the upright bar mirror each other
    const col = r => r.at[1] + E.cellsOf(I, r.at[0])[0][0];
    assert.equal(col(left), W - 1 - col(right), `x ${x} block ${cx},${cy}`);
    assert.equal(left.at[2], right.at[2]);
    if (right.at[1] !== x) kicked++;
  }
  assert.ok(kicked > 0, 'no sideways kick was exercised');
});

test('a left turn pressed before the spawn is applied on the first tick', () => {
  const m = mk();
  m.players[0].board.fill(0);
  step(m, { 0: press(A.SLAM) });
  step(m, { 0: press(A.TURNL) });
  let ev = [];
  for (let i = 0; i < 60 && !of(ev, 'turn', 0).length; i++) ev = step(m);
  assert.equal(m.players[0].piece.rot, 3);
});

test('saved keys without a left turn are kept', () => {
  const old = Input.copySets();
  for (const n of Input.SETS) delete old[n].TURNL;
  old.A.TURN = 'KeyZ';
  let out = Input.cleanSets(old);
  assert.equal(out.A.TURN, 'KeyZ');
  assert.deepStrictEqual(Input.SETS.map(n => out[n].TURNL), ['KeyX', 'KeyV', 'KeyM', 'Period']);

  old.D.USE = 'KeyX'; // takes A's default, and D's own letters come later
  out = Input.cleanSets(old);
  assert.equal(out.A.TURN, 'KeyZ');
  assert.equal(out.D.USE, 'KeyX');
  assert.equal(out.A.TURNL, 'KeyC'); // V and M stay with B and C, Z is taken
  const all = Input.SETS.flatMap(n => Object.values(out[n]));
  assert.equal(new Set(all).size, all.length);
});

test('beat the clock and hot potato: rows fall on a rival with Rowdy, not with Bricks', () => {
  for (const mode of ['clock', 'potato']) for (const [blocks, falls] of [['plain', false], ['all', true]]) {
    const m = mk(mode, 2, { blocks });
    assert.strictEqual(of(clear(m, { 0: 2 }), 'sentRows').length > 0 || of(run(m, 60), 'sentRows').length > 0, falls, mode + ' ' + blocks);
  }
});
