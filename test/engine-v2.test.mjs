// Version 2 rules (V2.md section 1): goodies, items, lives, score.
// FUZZ=n sets the number of fuzz rounds per mode/players/lives (default 10).
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const E = createRequire(import.meta.url)('../src/engine.js');

const { W, H, ACTION: A, GOODS: G } = E;
const CELLS = W * H, ROUNDS = Math.max(1, +(process.env.FUZZ || 10));
const I = 1, O = 2, P = 9;
const at = (x, y) => y * W + x;
const rowsOf = q => q.reduce((a, e) => a + e.rows, 0);
const of = (ev, type, p) => ev.filter(e => e.type === type && (p === undefined || e.p === p));

// ---------- helpers ----------

const step = (m, spec = {}) => E.step(m, m.players.map((_, i) => spec[i] || { held: 0, pressed: 0 }));
const press = bits => ({ held: 0, pressed: bits });
const run = (m, n, spec) => { let ev = []; for (let i = 0; i < n; i++) ev = ev.concat(step(m, spec)); return ev; };
function mk(mode = 'junk', n = 2, o = {}) {
  const m = E.createMatch({
    mode, seed: o.seed ?? 99, lives: o.lives ?? 0, goodies: o.goodies ?? false,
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
function put(m, i, type, rot, x, y = 6) { m.players[i].piece = { type, rot, x, y, good: null, tnt: false }; }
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
function give(m, i, ...kinds) { m.players[i].pocket = kinds; }
const use = (m, i) => step(m, { [i]: press(A.USE) });
function potato(n = 3) {
  const m = mk('potato', n);
  run(m, 600);
  m.bomb.holder = 0;
  for (const p of m.players) p.board.fill(0);
  return m;
}

// ---------- goodies ----------

test('constants and config', () => {
  assert.strictEqual(A.USE, 32);
  assert.deepStrictEqual({ ...G }, { CHERRY: 1, TNT: 2, UMBRELLA: 3, BOOMERANG: 4, HEART: 5 });
  assert.strictEqual(E.SHIELD_TICKS, 300);
  assert.strictEqual(E.CHERRIES_PER_LIFE, 5);
  for (const lives of [-1, 4, 1.5, '1']) {
    assert.throws(() => E.createMatch({ mode: 'junk', seed: 1, players: [{}, {}], lives }), RangeError);
  }
  const m = mk('junk', 2, { lives: 3 });
  for (const p of m.players) {
    assert.deepStrictEqual([p.score, p.lives, p.cherries, p.pocket, p.shieldUntil, p.goods.length, p.nextGoods],
      [0, 3, 0, [], 0, CELLS, [null, null]]);
  }
});

test('every 4th bag piece carries a goodie, the same for everybody', () => {
  const m = E.createMatch({ mode: 'junk', seed: 5, goodies: true, players: [{}, { easy: true }, {}] });
  const kinds = {};
  const seq = [[], [], []];
  for (let k = 0; k < 4000; k++) {
    m.players.forEach((p, i) => {
      p.board.fill(0); p.links.fill(0); p.goods.fill(0); p.queue = [];
      seq[i].push(JSON.stringify([p.piece.type, p.piece.good]));
    });
    for (let t = 0; t < 7; t++) step(m);
    step(m, [press(A.SLAM), press(A.SLAM), press(A.SLAM)]);
    while (m.players.some(p => !p.piece)) step(m);
  }
  assert.deepStrictEqual(seq[1], seq[0]);
  assert.deepStrictEqual(seq[2], seq[0]);
  seq[0].map(s => JSON.parse(s)).forEach(([type, good], k) => {
    assert.strictEqual(!!good, k % 4 === 3, 'piece ' + k);
    if (!good) return;
    assert.ok(good.cell >= 0 && good.cell < E.cellsOf(type, 0).length);
    kinds[good.kind] = (kinds[good.kind] || 0) + 1;
  });
  for (const [kind, share] of [[1, 55], [2, 17], [3, 14], [4, 10], [5, 4]]) {
    assert.ok(Math.abs(kinds[kind] / 10 - share) < 5, `kind ${kind}: ${kinds[kind] / 10}%`);
  }
});

test('goodie cell is written to the board, survives turns, and is collected when the row goes', () => {
  const m = mk();
  const pl = m.players[0];
  prep(m, 0, 1);
  put(m, 0, I, 1, -2);
  pl.piece.good = { kind: G.CHERRY, cell: 3 };
  const [dx, dy] = E.cellsOf(I, 1)[3];
  step(m, { 0: press(A.SLAM) });
  const y = pl.goods.findIndex(v => v) / W | 0;
  assert.strictEqual(pl.goods[at(-2 + dx, y)], G.CHERRY);
  assert.ok(dy >= 0);
  // bottom row is full now; put a second goodie in it and watch both flags
  pl.goods.fill(0); pl.goods[at(4, H - 1)] = G.CHERRY;
  const before = pl.score;
  const ev = run(m, 18);
  assert.deepStrictEqual(of(ev, 'good'), [{ type: 'good', p: 0, kind: G.CHERRY, x: 4, y: H - 1 }]);
  assert.strictEqual(pl.score - before, 100);
  assert.strictEqual(pl.cherries, 1);
  assert.ok(pl.goods.every(v => !v));
});

test('goods move with inserted and removed rows', () => {
  const m = mk();
  const pl = m.players[0];
  pl.goods[at(5, H - 3)] = G.HEART; pl.board[at(5, H - 3)] = 1;
  for (let x = 0; x < W; x++) pl.board[at(x, H - 1)] = x ? 1 : 0;
  put(m, 0, I, 1, -2);
  step(m, { 0: press(A.SLAM) });
  run(m, 18); // one row removed below
  assert.strictEqual(pl.goods[at(5, H - 2)], G.HEART);
  pl.queue = [{ rows: 2, from: 1, ready: 0, hole: 0 }];
  run(m, 8);
  put(m, 0, O, 0, 7);
  step(m, { 0: press(A.SLAM) });
  assert.strictEqual(pl.goods[at(5, H - 4)], G.HEART);
  assert.strictEqual(pl.goods.filter(v => v).length, 1);
});

test('cherries, hearts, lives cap and full pocket', () => {
  const m = mk();
  const pl = m.players[0];
  const collect = (kinds) => {
    prep(m, 0, 1); put(m, 0, I, 1, -2);
    step(m, { 0: press(A.SLAM) });
    pl.goods.fill(0);
    kinds.forEach((k, x) => { pl.goods[at(x, H - 1)] = k; });
    const s = pl.score, ev = run(m, 18);
    ev.push(...run(m, 8)); // past the slam guard of the new piece
    return [pl.score - s, ev];
  };
  pl.cherries = 4;
  let [gain, ev] = collect([G.CHERRY]);
  assert.deepStrictEqual([gain, pl.lives, of(ev, 'lifeUp').length], [100, 1, 1]);
  [gain] = collect([G.HEART, G.HEART, G.HEART]);
  assert.deepStrictEqual([gain, pl.lives], [500, 3]);
  [gain] = collect([G.TNT, G.UMBRELLA, G.BOOMERANG]);
  assert.deepStrictEqual([gain, pl.pocket], [200, [G.TNT, G.UMBRELLA]]);
});

// ---------- items ----------

test('USE: empty pocket, edge press, buffered once, spent in order', () => {
  const m = mk();
  assert.strictEqual(of(use(m, 0), 'use').length, 0);
  give(m, 0, G.UMBRELLA, G.TNT);
  assert.deepStrictEqual(of(run(m, 3, { 0: { held: A.USE, pressed: 0 } }), 'use'), []);
  assert.deepStrictEqual(of(use(m, 0), 'use'), [{ type: 'use', p: 0, kind: G.UMBRELLA }]);
  step(m, { 0: press(A.SLAM) });
  use(m, 0); use(m, 0);
  assert.deepStrictEqual(m.players[0].pocket, [G.TNT]);
  const ev = run(m, 8);
  assert.strictEqual(of(ev, 'use').length, 1);
  assert.strictEqual(m.players[0].piece.tnt, true);
});

test('tnt: blasts touched rows and two below, not solid rows; no junk; streak kept', () => {
  const m = mk();
  const pl = m.players[0];
  pl.board.fill(0);
  setRow(pl, H - 1, [], 10);
  for (let y = H - 6; y < H - 1; y++) setRow(pl, y, [9]);
  pl.goods[at(2, H - 4)] = G.CHERRY;
  pl.queue = [{ rows: 1, from: 1, ready: 0, hole: 0 }];
  pl.streak = 2;
  give(m, 0, G.TNT, G.TNT);
  put(m, 0, O, 0, 3);
  use(m, 0);
  assert.strictEqual(of(use(m, 0), 'use').length, 0, 'already dynamite');
  assert.deepStrictEqual(pl.pocket, [G.TNT]);
  const s = pl.score, fell = E.ghostY(m, 0) - pl.piece.y;
  const ev = step(m, { 0: press(A.SLAM) });
  // the square rests on the stack (rows 14,15); two rows below are 16,17
  const rows = [H - 8, H - 7, H - 6, H - 5];
  assert.deepStrictEqual(of(ev, 'blast'), [{ type: 'blast', p: 0, rows }]);
  assert.strictEqual(of(ev, 'clear').length, 0);
  assert.strictEqual(of(ev, 'junkLand').length, 0);
  assert.deepStrictEqual([pl.state, pl.streak, pl.score - s - fell], ['clearing', 2, 80]);
  run(m, 18);
  assert.strictEqual(pl.board[at(0, H - 1)], 10);
  assert.strictEqual(rowsOf(pl.queue), 1);
});

test('tnt that completes full rows clears them first, and collects goodies in blasted rows', () => {
  const m = mk();
  const pl = m.players[0];
  prep(m, 0, 2);
  setRow(pl, H - 3, [0, 5]);
  pl.goods[at(3, H - 3)] = G.HEART;
  give(m, 0, G.TNT);
  put(m, 0, I, 1, -2);
  const s = pl.score, fell = E.ghostY(m, 0) - pl.piece.y;
  const ev = step(m, { 0: press(A.USE | A.SLAM) });
  assert.strictEqual(of(ev, 'clear')[0].n, 2);
  assert.strictEqual(of(ev, 'attack')[0].amount, 2);
  const rows = of(ev, 'blast')[0].rows;
  assert.deepStrictEqual(rows, [H - 4, H - 3, H - 2, H - 1]);
  assert.strictEqual(pl.score - s - fell, 250 + 40);
  const later = run(m, 18);
  assert.strictEqual(of(later, 'good')[0].kind, G.HEART);
  assert.strictEqual(pl.lives, 1);
  assert.ok(pl.board.every(v => !v));
});

test('umbrella: drops threats, ends the prank and clunkers, then blocks', () => {
  const m = mk('pranks');
  const pl = m.players[0];
  pl.prank = { id: 'clunkers', from: 1, end: null, left: 3, total: 3 };
  pl.prankNext = { id: 'fog', from: 1, n: 2, ready: m.tick + 120 };
  const types = [...pl.next];
  pl.next = [P, P]; pl.motion.reserve = [P, ...types]; pl.motion.reserveGoods = [null, { kind: 1, cell: 0 }, null];
  give(m, 0, G.UMBRELLA);
  const ev = use(m, 0);
  assert.strictEqual(of(ev, 'prankEnd').length, 1);
  assert.deepStrictEqual([pl.prank, pl.prankNext, pl.next, pl.nextGoods[0].kind, pl.motion.reserve.length], [null, null, types, 1, 0]);
  assert.strictEqual(pl.shieldUntil, m.tick + 300);
  const hit = clear(m, { 1: 3 });
  assert.deepStrictEqual(of(hit, 'blocked'), [{ type: 'blocked', p: 0, kind: 'prank', amount: 3 }]);
  assert.strictEqual(pl.prankNext, null);
});

test('umbrella against junk, same tick as the attack, from any seat', () => {
  for (const victim of [0, 1]) {
    const m = mk();
    const pl = m.players[victim];
    pl.queue = [{ rows: 3, from: 1 - victim, ready: 0, hole: 0 }];
    pl.stats.created = 3;
    give(m, victim, G.UMBRELLA);
    const ev = clear(m, { [1 - victim]: 4 }, { [victim]: press(A.USE) });
    assert.deepStrictEqual(of(ev, 'blocked').map(e => e.amount), [3, 5]);
    assert.strictEqual(pl.queue.length, 0);
    assert.deepStrictEqual([pl.stats.created, pl.stats.blocked, pl.stats.voided], [8, 8, 0]);
  }
});

test('boomerang returns junk, with fallbacks for missing senders, and accounting balances', () => {
  const m = mk('junk', 3, { easy: [2] });
  const [a, b, c] = m.players;
  a.queue = [{ rows: 3, from: 2, ready: 0, hole: 0 }, { rows: 2, from: null, ready: 0, hole: 1 }, { rows: 1, from: 1, ready: 0, hole: 2 }];
  a.stats.created = 6;
  b.alive = false; b.state = 'out'; b.piece = null; b.place = 3;
  a.target = 2;
  give(m, 0, G.BOOMERANG);
  const ev = use(m, 0);
  assert.strictEqual(of(ev, 'attack').length, 3);
  assert.ok(of(ev, 'attack').every(e => e.back && e.to === 2));
  assert.deepStrictEqual(c.queue.map(e => e.rows).sort(), [1, 1, 2]); // halved for the easy player
  assert.ok(c.queue.every(e => e.from === 0 && e.ready === m.tick + 120));
  assert.deepStrictEqual([a.queue.length, a.stats.voided, c.stats.created, c.stats.voided], [0, 6, 6, 2]);
});

test('two boomerangs on the same tick swap loads and do not bounce', () => {
  const m = mk();
  const [a, b] = m.players;
  a.queue = [{ rows: 3, from: 1, ready: 0, hole: 0 }]; a.stats.created = 3;
  b.queue = [{ rows: 1, from: 0, ready: 0, hole: 0 }]; b.stats.created = 1;
  give(m, 0, G.BOOMERANG); give(m, 1, G.BOOMERANG);
  step(m, [press(A.USE), press(A.USE)]);
  assert.deepStrictEqual([rowsOf(a.queue), rowsOf(b.queue)], [1, 3]);
  for (const p of m.players) assert.strictEqual(p.stats.created, p.stats.landed + p.stats.blocked + p.stats.voided + rowsOf(p.queue));
});

test('boomerang with nothing coming, per mode', () => {
  let m = mk(); give(m, 0, G.BOOMERANG);
  let ev = use(m, 0);
  assert.deepStrictEqual(of(ev, 'attack'), [{ type: 'attack', p: 0, to: 1, kind: 'junk', amount: 1 }]);
  m = mk('pranks'); give(m, 0, G.BOOMERANG);
  ev = use(m, 0);
  assert.deepStrictEqual([of(ev, 'attack')[0].id, of(ev, 'attack')[0].amount], ['rush', 1]);
  m = mk('thief', 3); give(m, 0, G.BOOMERANG);
  m.players[2].clock += 100;
  ev = use(m, 0);
  assert.deepStrictEqual(of(ev, 'attack'), [{ type: 'attack', p: 0, to: 2, kind: 'steal', amount: 300 }]);
  m = potato(); give(m, 0, G.BOOMERANG);
  ev = use(m, 0);
  assert.strictEqual(m.bomb.holder, 1);
  give(m, 2, G.BOOMERANG); m.bomb.fuse = 600;
  ev = use(m, 2);
  assert.deepStrictEqual(of(ev, 'fuseCut'), [{ type: 'fuseCut', p: 1, amount: 180 }]);
  m.bomb.fuse = 310; give(m, 2, G.BOOMERANG);
  use(m, 2);
  assert.strictEqual(m.bomb.fuse, 299);
});

test('boomerang returns a waiting prank', () => {
  const m = mk('pranks');
  m.players[0].prankNext = { id: 'flip', from: 1, n: 3, ready: 0 };
  give(m, 0, G.BOOMERANG);
  const ev = use(m, 0);
  assert.ok(of(ev, 'attack')[0].back);
  assert.strictEqual(m.players[0].prankNext, null);
  assert.deepStrictEqual(m.players[1].prankNext, { id: 'flip', from: 0, n: 3, ready: m.tick + 120 });
});

test('shields stop steals and the potato', () => {
  let m = mk('thief'); m.players[1].shieldUntil = m.tick + 99;
  const c = m.players[1].clock;
  let ev = clear(m, { 0: 4 });
  assert.strictEqual(of(ev, 'attack').length, 0);
  assert.strictEqual(of(ev, 'blocked')[0].kind, 'steal');
  assert.strictEqual(m.players[1].clock, c - 1);

  m = potato(); m.players[1].shieldUntil = m.tick + 99;
  clear(m, { 0: 1 });
  assert.strictEqual(m.bomb.holder, 2);

  m = potato(); m.players[1].shieldUntil = m.players[2].shieldUntil = m.tick + 99; m.bomb.fuse = 30;
  ev = clear(m, { 0: 1 });
  assert.deepStrictEqual([m.bomb.holder, m.bomb.fuse, of(ev, 'attack').length, of(ev, 'blocked').length], [0, 299, 0, 2]);

  m = potato(); m.players[0].shieldUntil = m.tick + 99; m.bomb.fuse = 1;
  ev = step(m);
  assert.strictEqual(of(ev, 'boom')[0].rows, 0);
  assert.deepStrictEqual([m.players[0].queue.length, m.players[0].stats.created, m.players[0].stats.blocked], [0, 4, 4]);
});

// ---------- lives ----------

test('a life instead of going out: keeps solid rows and the 4 above them', () => {
  const m = mk('junk', 2, { lives: 1 });
  const pl = m.players[0];
  pl.queue = [{ rows: 2, from: 1, ready: 1e9, hole: 0 }]; pl.stats.created = 2;
  pl.board.fill(0); pl.links.fill(0);
  setRow(pl, H - 1, [], 10);
  for (let y = 3; y < H - 1; y++) setRow(pl, y, [0]);
  pl.goods[at(1, 5)] = G.HEART; pl.goods[at(1, H - 2)] = G.CHERRY;
  put(m, 0, O, 0, 4, 1);
  const ev = step(m, { 0: press(A.SLAM) });
  assert.strictEqual(of(ev, 'lifeLost').length, 1);
  assert.strictEqual(of(ev, 'out').length, 0);
  assert.deepStrictEqual([pl.lives, pl.state, pl.timer, pl.queue.length, pl.shieldUntil], [0, 'wait', 30, 0, m.tick + 180]);
  assert.strictEqual(pl.board.filter(v => v).length, W + 4 * 9);
  assert.deepStrictEqual(pl.goods.filter(v => v), [G.CHERRY]);
  assert.strictEqual(of(run(m, 30), 'spawn', 0).length, 1);
  run(m, 8);
  const again = topOut(m, 0);
  assert.strictEqual(of(again, 'out').length, 1);
  assert.strictEqual(m.winner, 1);
});

test('life lost on the same tick as somebody else is eliminated', () => {
  for (const saved of [0, 1, 2]) {
    const m = mk('junk', 3);
    const dead = (saved + 1) % 3;
    m.players[saved].lives = 1;
    const ev = topOut(m, saved, dead);
    assert.strictEqual(of(ev, 'lifeLost', saved).length, 1);
    assert.deepStrictEqual(of(ev, 'out'), [{ type: 'out', p: dead, place: 3 }]);
    assert.strictEqual(m.players[saved].score, 500);
    assert.strictEqual(m.over, false);
  }
});

test('lives with solid rows filling the board still end the round', () => {
  const m = mk('junk', 2, { lives: 3 });
  for (const p of m.players) for (let y = 4; y < H; y++) setRow(p, y, [], 10);
  let n = 0;
  const ev = [];
  while (!m.over) { ev.push(...step(m)); assert.ok(++n < 2000); }
  assert.strictEqual(of(ev, 'lifeLost').length, 6);
});

test('a life collected on the tick the board overflows counts', () => {
  const m = mk();
  const pl = m.players[0];
  prep(m, 0, 1);
  for (let y = 3; y < H - 1; y++) setRow(pl, y, [0]);
  pl.board[at(0, H - 2)] = 0;
  put(m, 0, I, 1, -2);
  pl.board.fill(0);
  setRow(pl, H - 1, [0]);
  step(m, { 0: press(A.SLAM) });
  pl.goods[at(5, H - 1)] = G.HEART;
  for (let y = 0; y < H - 1; y++) setRow(pl, y, [3]);
  pl.solidOwed = 2;
  const ev = run(m, 18);
  assert.strictEqual(of(ev, 'lifeUp').length, 1);
  assert.strictEqual(of(ev, 'lifeLost').length, 1);
  assert.strictEqual(pl.alive, true);
});

test('thief: a life only when the clock runs out; the board is left alone', () => {
  const m = mk('thief', 2, { lives: 1 });
  const pl = m.players[0];
  setRow(pl, H - 1, [0]);
  pl.clock = 1;
  const piece = JSON.stringify(pl.piece);
  const ev = step(m);
  assert.strictEqual(of(ev, 'lifeLost').length, 1);
  assert.deepStrictEqual([pl.clock, pl.lives, pl.state, JSON.stringify(pl.piece) === piece], [900, 0, 'falling', true]);
  assert.strictEqual(pl.board.filter(v => v).length, 9);
  // a full board with time to spare only costs 15 s
  const m2 = mk('thief', 2, { lives: 1 });
  topOut(m2, 0);
  assert.deepStrictEqual([m2.players[0].lives, m2.players[0].stats.wipes], [1, 1]);
  // and if that empties the clock, the life is spent on top of the wipe
  m2.players[0].clock = 100; run(m2, 12);
  const ev2 = topOut(m2, 0);
  assert.strictEqual(of(ev2, 'lifeLost').length, 1);
  assert.deepStrictEqual([m2.players[0].clock, m2.players[0].timer, m2.players[0].board.every(v => !v)], [900, 30, true]);
  assert.strictEqual(of(run(m2, 30), 'spawn', 0).length, 1);
});

test('thief with goodies: clocks speed up after 4 minutes; without goodies they never do', () => {
  for (const [goodies, lost] of [[true, 3], [false, 1]]) {
    const m = mk('thief', 2, { goodies });
    m.tick = 18000; m.level = 15;
    const c = m.players[0].clock;
    step(m);
    assert.strictEqual(c - m.players[0].clock, lost);
  }
});

test('potato: the holder keeps the bomb through a lost life', () => {
  const m = potato();
  m.players[0].lives = 1;
  topOut(m, 0);
  assert.deepStrictEqual([m.bomb.live, m.bomb.holder], [true, 0]);
});

// ---------- score ----------

test('score: clears, streak, slam, rival out and win', () => {
  const m = mk('junk', 2);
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
const NEW = ['good', 'lifeUp', 'use', 'blast', 'lifeLost', 'blocked:junk', 'blocked:prank', 'blocked:steal', 'blocked:bomb',
  'attack:back:junk', 'attack:back:prank', 'boom:shielded'];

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
    const item = pl.pocket.length && rnd() < items ? A.USE : 0;
    if (!pl.piece) { key = null; return press(item); }
    const id = pl.stats.pieces + ':' + pl.stats.wipes + ':' + pl.lives + ':' + pl.boardRev;
    if (key !== id) {
      key = id; wait = think; tries = 0;
      goal = plan(m, pl);
      if (goal && rnd() < err) goal = { rot: (rnd() * 4) | 0, x: (rnd() * 8) | 0 };
    }
    if (wait-- > 0) return press(item);
    wait = pace;
    let act = A.SLAM;
    if (goal && tries++ < 20) {
      const flip = pl.prank && pl.prank.id === 'flip';
      if (pl.piece.rot !== goal.rot) act = A.TURN;
      else if (pl.piece.x < goal.x) act = flip ? A.LEFT : A.RIGHT;
      else if (pl.piece.x > goal.x) act = flip ? A.RIGHT : A.LEFT;
    }
    return press(act | item);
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
      assert.ok(typeof pl.piece.tnt === 'boolean' && pl.piece.good !== undefined);
      assert.strictEqual(pl.state, 'falling');
    }
    let filled = 0;
    assert.ok(pl.board.length === CELLS && pl.links.length === CELLS && pl.goods.length === CELLS);
    for (let c = 0; c < CELLS; c++) {
      const v = pl.board[c], g = pl.goods[c];
      assert.ok(v >= 0 && v <= 15 && pl.links[c] >= 0 && pl.links[c] < 32, 'bad cell');
      if (v) filled++;
      else assert.ok(!g && !pl.links[c], `goodie or link on an empty cell ${c}`);
      assert.ok(g >= 0 && g <= 5);
    }
    const s = pl.stats;
    for (const k in s) assert.ok(Number.isInteger(s[k]) && s[k] >= 0, `stats.${k}=${s[k]}`);
    assert.strictEqual(filled, s.cellsLocked + s.cellsAdded - s.cellsRemoved, 'cell accounting');
    assert.strictEqual(s.created, s.landed + s.blocked + s.voided + rowsOf(pl.queue), 'junk accounting ' + i);
    assert.ok(Number.isInteger(pl.lives) && pl.lives >= 0 && pl.lives <= 3, 'lives');
    assert.ok(pl.pocket.length <= 2 && pl.pocket.every(k => k === 2 || k === 3 || k === 4), 'pocket');
    assert.ok(Number.isInteger(pl.score) && pl.score >= scores[i], 'score fell');
    scores[i] = pl.score;
    assert.strictEqual(pl.next.length, 2);
    assert.strictEqual(pl.nextGoods.length, 2);
    assert.strictEqual(pl.motion.reserve.length, pl.motion.reserveGoods.length);
    assert.ok(Number.isInteger(pl.cherries) && Number.isInteger(pl.shieldUntil));
    if (m.mode === 'thief' && pl.alive) assert.ok(pl.clock > 0);
  });
  for (const e of ev) {
    SEEN[e.type] = 1;
    if (e.type === 'blocked') SEEN['blocked:' + e.kind] = 1;
    if (e.back) SEEN['attack:back:' + e.kind] = 1;
    if (e.type === 'boom' && !e.rows) SEEN['boom:shielded'] = 1;
    if (e.type === 'attack') assert.ok(e.to !== e.p && m.players[e.to], 'attack target');
  }
}

for (const mode of E.MODES) for (const count of [2, 3, 4]) for (const lives of [0, 1, 3]) {
  test(`fuzz ${mode} ${count}p lives=${lives} x${ROUNDS}`, () => {
    for (let round = 0; round < ROUNDS; round++) {
      let s = (Math.imul(round * 36 + E.MODES.indexOf(mode) * 9 + count * 3 + lives + 1, 2654435761)) >>> 0;
      const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
      const seed = (rnd() * 4294967296) >>> 0;
      const config = { mode, seed, lives, goodies: true, players: Array.from({ length: count }, (_, i) => ({ easy: i === 1 && round % 2 === 1 })) };
      // a quick clean bot makes big clears; a sloppy one tops out often
      const bots = config.players.map(() => makeBot(rnd, round % 3 === 0 ? { pace: 3, think: 4, err: 0.02 } : { err: round % 3 === 1 ? 0.08 : 0.3 }));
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

// ---------- left turn and block sets ----------

const Input = createRequire(import.meta.url)('../src/input.js');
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

test('classic blocks: never type 8 or 9, in any mode', () => {
  for (const mode of E.MODES) for (let n = 2; n <= 4; n++) for (let r = 0; r < ROUNDS; r++) {
    const m = E.createMatch({ mode, seed: 7000 + r, blocks: 'classic', goodies: true, players: Array(n).fill({}) });
    assert.equal(m.blocks, 'classic');
    let s = r + n;
    const rnd = k => (s = (s * 48271) % 2147483647) % k;
    for (let t = 0; t < 4000 && !m.over; t++) {
      if (t % 200 === 0) m.players.forEach((p, i) => { if (p.alive && p.piece) { prep(m, i, 1 + rnd(4)); put(m, i, I, 1, -2); } });
      E.step(m, m.players.map(() => tap([0, A.LEFT, A.RIGHT, A.TURN, A.TURNL, A.USE, A.SLAM][rnd(t % 9 ? 6 : 7)])));
      for (const p of m.players) {
        const seen = [p.piece ? p.piece.type : 1, ...p.next, ...p.bag, ...p.motion.reserve, ...p.board.filter(v => v <= 9)];
        assert.ok(!seen.includes(8) && !seen.includes(9), `${mode} ${n} seed ${7000 + r} tick ${t}`);
      }
    }
  }
});

test('classic pranks: four rows send a long flip', () => {
  for (const [blocks, id, bonus] of [['classic', 'flip', 180], ['all', 'clunkers', 0]]) {
    const m = E.createMatch({ mode: 'pranks', seed: 5, blocks, players: [{}, {}] });
    run(m, 8);
    clear(m, { 0: 4 });
    assert.equal(m.players[1].prankNext.id, id);
    assert.equal(m.players[1].motion.prankBonus, bonus);
  }
});

test("blocks 'all' is the default and keeps the sequence from before the option", () => {
  for (const blocks of [undefined, 'all', 'nonsense']) {
    const m = E.createMatch({ mode: 'junk', seed: 12345, blocks, players: [{}, {}] });
    assert.equal(m.blocks, 'all');
    const seq = [m.players[0].piece.type];
    for (let t = 0; seq.length < 32; t++) {
      m.players.forEach(p => { p.board.fill(0); p.links.fill(0); });
      const ev = E.step(m, m.players.map(() => press(t % 10 === 0 ? A.SLAM : 0)));
      seq.push(...of(ev, 'spawn', 0).map(e => e.piece));
    }
    assert.equal(seq.join(''), '14265738126435871584732625813467');
  }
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
