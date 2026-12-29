// Tests written from CONTRACT.md only (sections 1-3).
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { E } from './board.mjs';

const L = 1, R = 2, SOFT = 4, SLAM = 8, TURN = 16;
const I = 1, O = 2, T = 3, S = 4, Z = 5, J = 6, Lp = 7, C = 8, P = 9;
const BOX = [null,
  ['....', 'XXXX', '....', '....'], ['XX', 'XX'], ['.X.', 'XXX', '...'], ['.XX', 'XX.', '...'],
  ['XX.', '.XX', '...'], ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']];
const KICKS = [[0,0],[-1,0],[1,0],[0,-1],[-1,-1],[1,-1],[0,1],[-1,1],[1,1],[-2,0],[2,0],[0,2]]; // (x, up)

function shape(type, rot) {
  let g = BOX[type].map(r => r.split(''));
  for (let k = 0; k < rot; k++) { const n = g.length; g = g.map((_, y) => g.map((__, x) => g[n - 1 - x][y])); }
  const out = [];
  g.forEach((row, y) => row.forEach((c, x) => { if (c === 'X') out.push([x, y]); }));
  return out;
}
const norm = a => a.map(c => c.join(',')).sort().join(' ');
const fits = (pl, type, rot, x, y) => shape(type, rot).every(([dx, dy]) => {
  const X = x + dx, Y = y + dy;
  return X >= 0 && X < 10 && Y >= 0 && Y < 22 && pl.board[Y * 10 + X] === 0;
});
const clone = o => JSON.parse(JSON.stringify(o));
const count = a => a.filter(v => v).length;

function inputs(m, spec = {}) {
  return m.players.map((_, i) => {
    const s = spec[i] || {};
    return { held: s.held || 0, pressed: s.pressed || 0 };
  });
}
const step = (m, spec) => E.step(m, inputs(m, spec));
const run = (m, n, spec) => { let ev = []; for (let i = 0; i < n; i++) ev = ev.concat(step(m, spec)); return ev; };
function settle(m, extra = 8) {
  let guard = 0;
  while (!m.over && m.players.some(p => p.alive && (p.state !== 'falling' || !p.piece))) {
    step(m); assert.ok(++guard < 100, 'players never got a piece');
  }
  run(m, extra);
}
function mk(mode = 'battle', n = 2, o = {}) {
  const players = Array.from({ length: n }, (_, i) => ({ easy: !!(o.easy && o.easy.includes(i)) }));
  const cfg = { mode, players, seed: o.seed ?? 12345, skills: false, blocks: o.blocks };
  if (o.handling) cfg.handling = o.handling;
  const m = E.createMatch(cfg);
  settle(m);
  return m;
}
const at = (x, y) => y * 10 + x;
function setRow(pl, y, holes = [], code = 1) { for (let x = 0; x < 10; x++) pl.board[at(x, y)] = holes.includes(x) ? 0 : code; }
function clearBoard(pl) { pl.board.fill(0); pl.links.fill(0); }
function prepClear(m, i, n) { const pl = m.players[i]; clearBoard(pl); for (let k = 0; k < n; k++) setRow(pl, 21 - k, [0]); }
function place(m, i, type, rot, x, y) {
  const pl = m.players[i];
  pl.piece = { type, rot, x, y: y ?? pl.piece.y };
}
const CLEAR = { type: I, rot: 1, x: -2 };   // vertical bar into column 0
const PLAIN = { type: O, rot: 0, x: 4 };
function slam(m, specs) {
  const inp = {};
  for (const [i, s] of Object.entries(specs)) {
    place(m, +i, s.type, s.rot, s.x, s.y);
    inp[i] = { held: SLAM, pressed: SLAM };
  }
  const ev = step(m, inp);
  for (const i of Object.keys(specs)) assert.ok(ev.some(e => e.type === 'lock' && e.p === +i), 'slam did not lock player ' + i);
  return ev;
}
function clearLines(m, i, n) { prepClear(m, i, n); return slam(m, { [i]: CLEAR }); }
const ofType = (ev, t, p) => ev.filter(e => e.type === t && (p === undefined || e.p === p));
function kill(pl) { // make the next spawn blocked
  clearBoard(pl);
  for (let y = 0; y < 22; y++) setRow(pl, y, [9]);
  pl.piece = null; pl.state = 'wait'; pl.timer = 1;
}
function untilSpawn(m, i, max = 100, spec) {
  let all = [];
  for (let k = 1; k <= max; k++) {
    const ev = step(m, spec); all = all.concat(ev);
    if (ofType(ev, 'spawn', i).length) return { ticks: k, ev, all };
  }
  assert.fail('no spawn for ' + i);
}
function linksOk(pl) {
  for (let y = 0; y < 22; y++) for (let x = 0; x < 10; x++) {
    const l = pl.links[at(x, y)];
    if (!pl.board[at(x, y)]) { assert.strictEqual(l, 0, `links on empty cell ${x},${y}`); continue; }
    for (const [bit, dx, dy, back] of [[1, 0, -1, 4], [2, 1, 0, 8], [4, 0, 1, 1], [8, -1, 0, 2]]) {
      if (!(l & bit)) continue;
      const X = x + dx, Y = y + dy;
      assert.ok(X >= 0 && X < 10 && Y >= 0 && Y < 22 && pl.board[at(X, Y)], `link ${bit} of ${x},${y} points to nothing`);
      assert.ok(pl.links[at(X, Y)] & back, `link ${bit} of ${x},${y} is one-sided`);
    }
  }
}

// ---------------------------------------------------------------- basics
test('constants', () => {
  assert.deepStrictEqual([E.TICK_HZ, E.W, E.H, E.HIDDEN], [60, 10, 22, 4]);
  assert.deepStrictEqual({ ...E.ACTION }, { LEFT: 1, RIGHT: 2, SOFT: 4, SLAM: 8, TURN: 16, USE: 32, TURNL: 64 });
  assert.deepStrictEqual([...E.MODES], ['battle', 'clock', 'potato', 'coop', 'solo']);
  assert.deepStrictEqual([...E.PIECES], ['I','O','T','S','Z','J','L','C','P']);
});
test('cellsOf is the clockwise-rotated box for every type and rot', () => {
  for (let t = 1; t <= 9; t++) for (let r = 0; r < 4; r++) assert.strictEqual(norm(E.cellsOf(t, r)), norm(shape(t, r)), `type ${t} rot ${r}`);
});
test('four turns in open space return each shape in place', () => {
  const base = mk();
  for (let t = 1; t <= 9; t++) {
    const m = clone(base);
    place(m, 0, t, 0, 4, 9);
    for (let k = 0; k < 4; k++) {
      step(m, { 0: { held: TURN, pressed: TURN } }); step(m);
      assert.strictEqual(m.players[0].piece.rot, (k + 1) % 4, 'type ' + t);
    }
    assert.deepStrictEqual(m.players[0].piece, { type: t, rot: 0, x: 4, y: 9 });
  }
});
test('walls, floor and stack stop movement; collides and ghostY agree', () => {
  const m = mk();
  const pl = m.players[0];
  place(m, 0, O, 0, 4, 6);
  for (let k = 0; k < 8; k++) { step(m, { 0: { pressed: L } }); }
  assert.strictEqual(pl.piece.x, 0);
  for (let k = 0; k < 12; k++) { step(m, { 0: { pressed: R } }); }
  assert.strictEqual(pl.piece.x, 8);
  assert.strictEqual(E.collides(pl, O, 0, -1, 5), true);
  assert.strictEqual(E.collides(pl, O, 0, 9, 5), true);
  assert.strictEqual(E.collides(pl, O, 0, 8, 20), false);
  assert.strictEqual(E.collides(pl, O, 0, 8, 21), true);
  assert.strictEqual(E.ghostY(m, 0), 20);
});
test('every kick offset in order (random boards, all types and rots)', () => {
  const base = mk();
  let s = 7; const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 8) % n; };
  const used = new Array(12).fill(0);
  for (let trial = 0; trial < 30000; trial++) {
    const type = 1 + rnd(9), rot = rnd(4), x = rnd(12) - 2, y = 6 + rnd(16);
    const m = clone(base), pl = m.players[0];
    const dens = 10 + rnd(50);
    for (let i = 70; i < 220; i++) if (rnd(100) < dens) pl.board[i] = 1;
    for (const [dx, dy] of shape(type, rot)) { const X = x + dx, Y = y + dy; if (X >= 0 && X < 10 && Y >= 0 && Y < 22) pl.board[at(X, Y)] = 0; }
    for (let yy = 0; yy < 22; yy++) if ([...Array(10).keys()].every(c => pl.board[at(c, yy)])) pl.board[at(rnd(10), yy)] = 0;
    if (!fits(pl, type, rot, x, y)) continue;
    const nr = (rot + 1) % 4;
    let exp = { type, rot, x, y }, k = 11;
    for (let j = 0; j < KICKS.length; j++) {
      const nx = x + KICKS[j][0], ny = y - KICKS[j][1];
      if (fits(pl, type, nr, nx, ny)) { exp = { type, rot: nr, x: nx, y: ny }; k = j; break; }
    }
    used[k]++;
    place(m, 0, type, rot, x, y);
    step(m, { 0: { held: TURN, pressed: TURN } });
    assert.deepStrictEqual(m.players[0].piece, exp, `trial ${trial} type ${type} rot ${rot} at ${x},${y} expected kick #${k}`);
  }
  for (let k = 0; k < 11; k++) assert.ok(used[k] > 0, 'kick ' + k + ' never exercised: ' + used);
});

test('spawn position of every type, including the immediate one-row drop', () => {
  const base = mk();
  for (let t = 1; t <= 9; t++) {
    for (const blocked of [false, true]) {
      const m = clone(base), pl = m.players[0];
      const x = (t === O || t === C) ? 4 : 3;
      const low = Math.max(...shape(t, 0).map(c => c[1]));
      if (blocked) setRow(pl, 4, [0]);
      pl.next[0] = t; pl.piece = null; pl.state = 'wait'; pl.timer = 1;
      untilSpawn(m, 0, 3);
      assert.deepStrictEqual(pl.piece, { type: t, rot: 0, x, y: (blocked ? 3 : 4) - low, good: null }, `type ${t} blocked=${blocked}`);
    }
  }
});
test('blocked spawn tops out; out player is cleared', () => {
  const m = mk('battle', 3);
  const pl = m.players[1];
  pl.queue = [{ rows: 2, from: 0, ready: m.tick + 999 }];
  pl.stats.created += 2;
  kill(pl);
  const board = pl.board.slice();
  const ev = step(m);
  assert.strictEqual(ofType(ev, 'out', 1).length, 1);
  assert.deepStrictEqual([pl.alive, pl.place, pl.piece, pl.queue, pl.state], [false, 3, null, [], 'out']);
  assert.deepStrictEqual(pl.board, board);
  assert.strictEqual(pl.stats.voided, 2, 'wiped queue rows are voided');
});
test('a lock without clears entirely above y=4 tops out', () => {
  const m = mk();
  const pl = m.players[0];
  for (let y = 4; y < 22; y++) setRow(pl, y, [y % 2]);
  const ev = slam(m, { 0: { type: O, rot: 0, x: 4, y: 2 } });
  assert.strictEqual(ofType(ev, 'out', 0).length, 1);
  assert.strictEqual(m.over, true);
  assert.strictEqual(m.winner, 1);
});
test('junk with nowhere left to land tops out', () => {
  const m = mk();
  const pl = m.players[0];
  clearBoard(pl);
  // full to the top but for a shaft two wide: boxes fit in it, a mattress does not
  for (let x = 0; x < 10; x++) if (x < 4 || x > 5) for (let y = 4; y < 22; y++) pl.board[at(x, y)] = 1;
  pl.board[at(0, 20)] = pl.board[at(0, 21)] = 0;
  pl.queue = [{ rows: 3, from: 1, ready: 0 }]; pl.stats.created += 3;
  const ev = slam(m, { 0: { type: O, rot: 0, x: 4, y: 0 } });
  assert.strictEqual(ofType(ev, 'out', 0).length, 1);
});

// ---------------------------------------------------------------- bag
function sequence(seed, len, n = 2, mode = 'battle') {
  const m = E.createMatch({ mode, players: Array.from({ length: n }, () => ({ easy: false })), seed });
  const seq = m.players.map(pl => pl.piece ? [pl.piece.type] : []);
  let guard = 0;
  while (seq.some(s => s.length < len)) {
    const inp = {};
    m.players.forEach((pl, i) => { if (pl.piece && pl.state === 'falling') inp[i] = { pressed: SLAM, held: SLAM }; });
    const ev = step(m, inp);
    for (const e of ofType(ev, 'spawn')) seq[e.p].push(m.players[e.p].piece.type);
    // keep boards empty so nobody tops out
    for (const pl of m.players) if (pl.state === 'wait') clearBoard(pl);
    if (++guard > len * 40) {
      // the first piece may exist without a spawn event
      assert.fail('sequence did not advance');
    }
  }
  return seq.map(s => s.slice(0, len));
}
test('bag: each run of 8 is types 1-8, own order for each player, never opens with S/Z/O', () => {
  for (let seed = 0; seed < 150; seed++) {
    const [a, b, c] = sequence(seed * 7919, 32, 3);
    assert.strictEqual(new Set([a, b, c].map(String)).size, 3, `seed ${seed * 7919} repeats`);
    for (const q of [a, b, c]) {
      for (let k = 0; k < 32; k += 8) assert.deepStrictEqual(q.slice(k, k + 8).sort(), [1,2,3,4,5,6,7,8], `seed ${seed * 7919} bag at ${k}: ${q}`);
      assert.ok(![O, S, Z].includes(q[0]), `seed ${seed * 7919} opens with ${q[0]}`);
    }
  }
});

// ---------------------------------------------------------------- gravity
function fallPeriod(m, i = 0) {
  const pl = m.players[i];
  place(m, i, O, 0, 4, 4);
  const ticks = [];
  let y = pl.piece.y;
  for (let k = 0; k < 400 && ticks.length < 4; k++) {
    step(m);
    if (pl.piece.y !== y) { assert.strictEqual(pl.piece.y, y + 1); y = pl.piece.y; ticks.push(k); }
  }
  return [ticks[2] - ticks[1], ticks[3] - ticks[2]];
}
test('gravity per level, easy and rush', () => {
  const cases = [[0, 48, 72, 24, 36], [1, 41, null, null, null], [2, 35, null, null, null], [3, 29, 44, null, null],
    [5, 21, null, null, null], [10, 9, 14, 5, 7], [13, 6, 9, 3, 5], [30, 6, 9, 3, 5]];
  for (const [level, n, easy, rush, both] of cases) {
    for (const [isEasy, isRush, exp] of [[false, false, n], [true, false, easy], [false, true, rush], [true, true, both]]) {
      if (exp === null) continue;
      const m = mk('battle', 2, { easy: isEasy ? [0] : [] });
      m.tick = level * 1200 + 1; m.nextSqueezeTick = 1e9;
      if (isRush) m.players[0].effects.rush = { from: 1, end: m.tick + 100000, total: 300 };
      assert.deepStrictEqual(fallPeriod(m), [exp, exp], `level ${level} easy=${isEasy} rush=${isRush}`);
      assert.strictEqual(m.level, level);
    }
  }
});

// ---------------------------------------------------------------- sideways
function xTrace(m, plan, ticks, i = 0) {
  const moves = [];
  let x = m.players[i].piece.x;
  for (let k = 0; k < ticks; k++) {
    step(m, { [i]: plan(k) });
    const nx = m.players[i].piece.x;
    if (nx !== x) { moves.push([k, nx - x]); x = nx; }
  }
  return moves;
}
test('a tap released before the step moves exactly one', () => {
  const m = mk();
  place(m, 0, O, 0, 4, 6);
  assert.deepStrictEqual(xTrace(m, k => ({ pressed: k === 0 ? L : 0 }), 30), [[0, -1]]);
});
test('auto-repeat on exact ticks with default and custom handling', () => {
  for (const [h, das, arr] of [[undefined, 10, 2], [{ das: 8, arr: 3 }, 8, 3], [{ das: 15, arr: 5 }, 15, 5]]) {
    const m = mk('battle', 2, h ? { handling: h } : {});
    place(m, 0, O, 0, 8, 6);
    const got = xTrace(m, k => ({ held: L, pressed: k === 0 ? L : 0 }), das + arr * 3 + 1);
    assert.deepStrictEqual(got, [[0, -1], [das, -1], [das + arr, -1], [das + 2 * arr, -1], [das + 3 * arr, -1]], `das ${das} arr ${arr}`);
  }
});
test('left+right: newest wins; releasing it returns to the other with a fresh delay', () => {
  const m = mk('battle', 2, { handling: { das: 10, arr: 2 } });
  place(m, 0, O, 0, 4, 6);
  const got = xTrace(m, k => {
    if (k < 3) return { held: L, pressed: k === 0 ? L : 0 };
    if (k < 8) return { held: L | R, pressed: k === 3 ? R : 0 };
    return { held: L };
  }, 19);
  assert.deepStrictEqual(got, [[0, -1], [3, 1], [8, -1], [18, -1]]);
});
test('charge keeps building without a piece and carries to the next piece', () => {
  const m = mk('battle', 2, { handling: { das: 20, arr: 2 } });
  place(m, 0, O, 0, 4, 6);
  run(m, 1, { 0: { held: L, pressed: L } });
  run(m, 30, { 0: { held: L } });
  step(m, { 0: { held: L | SLAM, pressed: SLAM } });
  untilSpawn(m, 0, 10, { 0: { held: L } });
  const x = m.players[0].piece.x;
  run(m, 3, { 0: { held: L } });
  assert.ok(m.players[0].piece.x < x, 'no immediate repeat on the new piece');
});
test('LEFT/RIGHT/TURN pressed with no piece are buffered, at most one each', () => {
  const m = mk();
  slam(m, { 0: PLAIN });
  m.players[0].next[0] = T;
  for (let k = 0; k < 2; k++) { step(m, { 0: { pressed: L | TURN } }); step(m); }
  untilSpawn(m, 0, 10); step(m);
  assert.deepStrictEqual([m.players[0].piece.x, m.players[0].piece.rot], [2, 1]);
});

// ---------------------------------------------------------------- soft drop and slam
test('soft drop: 1 row per 2 ticks, needs a new press for each piece', () => {
  const m = mk();
  const pl = m.players[0];
  place(m, 0, O, 0, 4, 4);
  step(m, { 0: { held: SOFT, pressed: SOFT } });
  const y0 = pl.piece.y;
  run(m, 10, { 0: { held: SOFT } });
  assert.strictEqual(pl.piece.y - y0, 5);
  // keep holding through lock into the next piece
  let k = 0;
  while (!ofType(step(m, { 0: { held: SOFT } }), 'spawn', 0).length) assert.ok(++k < 200);
  const y1 = pl.piece.y;
  run(m, 40, { 0: { held: SOFT } });
  assert.strictEqual(pl.piece.y, y1, 'a held SOFT from the previous piece must do nothing');
});
test('SOFT pressed while waiting for a piece counts for it', () => {
  const m = mk();
  slam(m, { 0: PLAIN });
  step(m, { 0: { held: SOFT, pressed: SOFT } });
  untilSpawn(m, 0, 10, { 0: { held: SOFT } });
  const y = m.players[0].piece.y;
  run(m, 10, { 0: { held: SOFT } });
  assert.ok(m.players[0].piece.y - y >= 4);
});
test('slam locks at once, is ignored just after spawn, is not buffered and never repeats', () => {
  const m = mk();
  slam(m, { 0: PLAIN });
  step(m, { 0: { held: SLAM, pressed: SLAM } });          // during wait: not buffered
  untilSpawn(m, 0, 10);
  const ev = run(m, 12);
  assert.strictEqual(ofType(ev, 'lock', 0).length, 0, 'slam was buffered');
  slam(m, { 0: PLAIN }); untilSpawn(m, 0, 10);
  for (let k = 1; k <= 5; k++) assert.strictEqual(ofType(step(m, { 0: { held: SLAM, pressed: SLAM } }), 'lock', 0).length, 0, 'slam accepted ' + k + ' ticks after spawn');
  run(m, 2);
  const e2 = step(m, { 0: { held: SLAM, pressed: SLAM } });
  assert.strictEqual(ofType(e2, 'slam', 0).length, 1);
  assert.strictEqual(ofType(e2, 'lock', 0).length, 1);
  const e3 = run(m, 40, { 0: { held: SLAM } });
  assert.strictEqual(ofType(e3, 'lock', 0).length, 0, 'held slam repeated');
});

// ---------------------------------------------------------------- lock delay
function ground(m, i = 0, type = O, x = 4) {
  const low = Math.max(...shape(type, 0).map(c => c[1]));
  place(m, i, type, 0, x, 20 - low);    // one above the floor
  const pl = m.players[i];
  step(m, { [i]: { held: SOFT, pressed: SOFT } });
  let k = 0;
  while (pl.piece.y < 21 - low) { step(m, { [i]: { held: SOFT } }); assert.ok(++k < 10); }
}
function ticksToLock(m, i, plan = () => ({})) {
  for (let k = 1; k < 2000; k++) if (ofType(step(m, { [i]: plan(k) }), 'lock', i).length) return k;
  assert.fail('never locked');
}
test('lock delay is 30 ticks, 48 for an easy player', () => {
  const a = mk(); ground(a);
  const n = ticksToLock(a, 0);
  assert.ok(n === 29 || n === 30, 'locked after ' + n);
  const b = mk('battle', 2, { easy: [0] }); ground(b);
  const k = ticksToLock(b, 0);
  assert.ok(k === 47 || k === 48, 'easy locked after ' + k);
});
test('12 resets, then moving no longer restarts the lock timer', () => {
  const m = mk(); ground(m);
  // a move every 5 ticks
  let dir = 0;
  const n = ticksToLock(m, 0, k => (k % 5 === 0 ? { pressed: (dir ^= 1) ? L : R } : {}));
  assert.ok(n === 12 * 5 + 29 || n === 12 * 5 + 30, 'locked after ' + n);
});
test('with no resets left, upward kicks are not allowed', () => {
  const m = mk(); ground(m, 0, T, 3);
  for (let k = 0; k < 12; k++) step(m, { 0: { pressed: k % 2 ? R : L } });
  step(m, { 0: { pressed: TURN } });
  assert.strictEqual(m.players[0].piece.rot, 0);
});
// RULES.md section 1: the moves are counted only once the piece has landed
test('on the row before landing, sideways moves are not counted and do not delay the fall', () => {
  for (const easy of [[], [0]]) {
    const m = mk('battle', 2, { easy }); place(m, 0, O, 0, 4, 19); // one row above the floor
    const pl = m.players[0];
    pl.motion.fall = 0;
    let ticks = 0, moves = 0;
    while (pl.piece.y === 19) {
      const ev = step(m, { 0: { pressed: ticks % 2 ? R : L } });
      moves += ofType(ev, 'move', 0).length;
      assert.ok(++ticks < 200, 'never fell');
    }
    assert.strictEqual(ticks, easy.length ? 72 : 48, 'one row of gravity, moving or not');
    assert.strictEqual(moves, ticks);
    assert.strictEqual(pl.motion.resets, 12);
  }
});
test('moving on and off a step cannot stall forever', () => {
  const m = mk(); clearBoard(m.players[0]);
  const pl = m.players[0];
  pl.board[at(3, 21)] = 1; // at x 3 the square rests on this cell, at x 4 it is one row in the air
  place(m, 0, O, 0, 4, 19);
  pl.motion.fall = 0;
  const n = ticksToLock(m, 0, k => (k % 25 === 0 ? { pressed: (k / 25) % 2 ? L : R } : {}));
  assert.ok(n <= 13 * 30 + 3 * 48, 'locked after ' + n);
});
test('turn-spinning cannot stall forever', () => {
  for (const t of [I, O, T, S, Z, J, Lp, C, P]) {
    const m = mk(); ground(m, 0, t, 3);
    const n = ticksToLock(m, 0, k => ({ pressed: k % 3 === 0 ? TURN : 0 }));
    assert.ok(n <= 14 * 30 + 60, `type ${t} locked after ${n}`);
  }
});

// ---------------------------------------------------------------- clearing
test('wait is 6 ticks; clearing is 18 ticks with rows still on the board', () => {
  const m = mk();
  slam(m, { 0: PLAIN });
  assert.strictEqual(m.players[0].state, 'wait');
  assert.strictEqual(untilSpawn(m, 0).ticks, 6);
  run(m, 8);
  const ev = clearLines(m, 0, 2);
  const pl = m.players[0];
  assert.strictEqual(pl.state, 'clearing');
  assert.deepStrictEqual(pl.clearRows.slice().sort(), [20, 21]);
  assert.deepStrictEqual(ofType(ev, 'clear', 0).map(e => [e.n, e.streak, e.rows.slice().sort()]), [[2, 1, [20, 21]]]);
  run(m, 17);
  assert.strictEqual(pl.state, 'clearing');
  assert.strictEqual(count(pl.board), 22);
  const e2 = step(m);
  assert.strictEqual(ofType(e2, 'spawn', 0).length, 1);
  assert.strictEqual(count(pl.board), 2);
});
test('clears of 1-4 rows, including split rows, keep cells and links right', () => {
  for (const rows of [[21], [20, 21], [19, 20, 21], [18, 19, 20, 21], [19, 21], [18, 21], [18, 20], [18, 19, 21]]) {
    const m = mk();
    const pl = m.players[0];
    clearBoard(pl);
    for (let y = 18; y <= 21; y++) if (rows.includes(y)) setRow(pl, y, [0]); else pl.board[at(5, y)] = 3;
    const ev = slam(m, { 0: CLEAR });
    assert.strictEqual(ofType(ev, 'clear', 0)[0].n, rows.length);
    run(m, 18);
    const exp = new Array(220).fill(0);
    const keep = [18, 19, 20, 21].filter(y => !rows.includes(y));
    keep.reverse().forEach((y, k) => { exp[at(0, 21 - k)] = 1; exp[at(5, 21 - k)] = 3; });
    assert.deepStrictEqual(pl.board, exp, 'rows ' + rows);
    linksOk(pl);
    // pieces separated by a removed row must not become joined
    if (keep.length === 2 && Math.abs(keep[0] - keep[1]) > 1) {
      assert.strictEqual(pl.links[at(0, 21)] & 1, 0);
      assert.strictEqual(pl.links[at(0, 20)] & 4, 0);
    }
  }
});
test('a full row of the solid code never clears', () => {
  const m = mk();
  const pl = m.players[0];
  setRow(pl, 21, [], 20);
  const ev = slam(m, { 0: PLAIN });
  assert.strictEqual(ofType(ev, 'clear', 0).length, 0);
});
test('streak counts consecutive clearing locks and resets', () => {
  const m = mk();
  const pl = m.players[0];
  for (const s of [1, 2, 3]) { clearLines(m, 0, 1); assert.strictEqual(pl.streak, s); settle(m); }
  clearBoard(pl);
  slam(m, { 0: PLAIN });
  assert.strictEqual(pl.streak, 0);
  assert.strictEqual(pl.stats.bestStreak, 3);
});

// ---------------------------------------------------------------- junk
const qrows = pl => pl.queue.reduce((a, e) => a + e.rows, 0);
test('one row cleared is one row sent, however long the streak', () => {
  for (const [n, streak] of [[1, 0], [2, 0], [3, 0], [4, 0], [1, 8], [4, 9]]) {
    const m = mk();
    m.players[0].streak = streak;
    const ev = clearLines(m, 0, n);
    const q = m.players[1].queue;
    assert.strictEqual(qrows(m.players[1]), n);
    assert.strictEqual(q[0].from, 0);
    assert.strictEqual(q[0].ready, m.tick + 120);
    assert.deepStrictEqual(ofType(ev, 'sentRows'), [{ type: 'sentRows', p: 0, to: 1, n }]);
  }
});
test('cancel: own queue first, oldest first, ready or not; remainder is sent', () => {
  const m = mk();
  const a = m.players[0], b = m.players[1];
  a.queue = [{ rows: 1, from: 1, ready: m.tick + 100000 }, { rows: 2, from: 1, ready: 0 }];
  a.stats.created += 3;
  const ev = clearLines(m, 0, 2);
  assert.deepStrictEqual(a.queue.map(e => [e.rows, e.ready]), [[1, 0]]);
  assert.strictEqual(a.stats.blocked, 2);
  assert.strictEqual(ofType(ev, 'blocked', 0).reduce((s, e) => s + e.amount, 0), 2);
  assert.strictEqual(qrows(b), 0);
  settle(m);
  clearLines(m, 0, 4);
  assert.deepStrictEqual(a.queue, []);
  assert.strictEqual(qrows(b), 3, 'sends 4 minus 1 cancelled');
});
test('two seconds warning: junk only falls once ready', () => {
  const m = mk();
  clearLines(m, 0, 2);
  const b = m.players[1];
  const ready = b.queue[0].ready;
  slam(m, { 1: PLAIN });
  assert.strictEqual(qrows(b), 2);
  while (m.tick < ready - 1) step(m);
  clearBoard(b); if (b.state !== 'falling') settle(m, 0);
  run(m, 8);
  const ev = slam(m, { 1: PLAIN });
  assert.deepStrictEqual(b.queue, []);
  assert.deepStrictEqual(ofType(ev, 'junkLand', 1).map(e => [e.rows, e.from]), [[2, 0]]);
  assert.strictEqual(b.board[at(4, 21)], O, 'the piece stays where it locked');
  linksOk(b);
});
test('junk falls the tick it is exactly ready', () => {
  const m = mk();
  const b = m.players[1];
  b.queue = [{ rows: 1, from: 0, ready: m.tick + 1 }]; b.stats.created++;
  slam(m, { 1: PLAIN });
  assert.deepStrictEqual(b.queue, []);
});
test('a row of junk on a flat floor is one row with one gap, made of short things', () => {
  for (let seed = 1; seed <= 100; seed++) {
    const m = mk('battle', 2, { seed }), b = m.players[1];
    clearBoard(b);
    b.queue = [{ rows: 1, from: 0, ready: 0 }]; b.stats.created++;
    b.board[at(0, 21)] = 0;
    const ev = slam(m, { 1: { type: I, rot: 1, x: -2 } }); // the bar stands in column 0
    const cells = ofType(ev, 'junkLand', 1)[0].cells;
    assert.ok(cells.length <= 9 && cells.length >= 7, 'cells ' + cells.length);
    assert.ok([...Array(10).keys()].some(x => !b.board[at(x, 21)]), 'one gap stays');
    for (const [x, y] of cells) assert.strictEqual(b.board[at(x, y)], 21);
    linksOk(b);
  }
});
test('at most 4 rows per lock, and an entry is split', () => {
  const m = mk();
  const b = m.players[1];
  b.queue = [{ rows: 3, from: 0, ready: 0 }, { rows: 3, from: 0, ready: 0 }];
  b.stats.created += 6;
  const ev = slam(m, { 1: PLAIN });
  assert.deepStrictEqual(b.queue.map(e => e.rows), [2]);
  assert.strictEqual(ofType(ev, 'junkLand', 1).reduce((s, e) => s + e.rows, 0), 4);
});
test('not-ready entries do not fall', () => {
  const m = mk();
  const b = m.players[1];
  b.queue = [{ rows: 1, from: 0, ready: 0 }, { rows: 3, from: 0, ready: m.tick + 500 }];
  b.stats.created += 4;
  slam(m, { 1: PLAIN });
  assert.deepStrictEqual(b.queue.map(e => e.rows), [3]);
});
test('queue cap of 12, excess voided', () => {
  const m = mk();
  const b = m.players[1];
  b.queue = [{ rows: 11, from: 0, ready: m.tick + 999 }]; b.stats.created += 11;
  clearLines(m, 0, 4);
  assert.strictEqual(qrows(b), 12);
  assert.strictEqual(b.stats.voided, 3);
  assert.strictEqual(b.stats.created, 15);
});
test('easy victim gets half rounded up; halved rows are voided', () => {
  for (const [n, exp, full] of [[1, 1, 1], [2, 1, 2], [3, 2, 3], [4, 2, 4]]) {
    const m = mk('battle', 2, { easy: [1] });
    clearLines(m, 0, n);
    const b = m.players[1];
    assert.strictEqual(qrows(b), exp);
    assert.strictEqual(b.stats.created, full);
    assert.strictEqual(b.stats.voided, full - exp);
  }
});
test('things rest on the pile, join up, and never fill a row or stop above the window', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const m = mk('battle', 2, { seed });
    const b = m.players[1];
    for (let k = 0; k < 3; k++) {
      b.queue = [{ rows: 4, from: 0, ready: 0 }]; b.stats.created += 4;
      const ev = slam(m, { 1: PLAIN });
      if (!b.alive) break;
      if (!ofType(ev, 'junkLand', 1).length) break; // the piece completed a row
      const cells = ofType(ev, 'junkLand', 1)[0].cells;
      assert.ok(cells.length <= 36);
      for (const [x, y] of cells) { assert.ok(y >= 4 && y < 22); assert.strictEqual(b.board[at(x, y)], 21); }
      for (let i = 0; i < cells.length;) {
        let n = 1; while (b.links[at(cells[i + n - 1][0], cells[i][1])] & 2) n++;
        const thing = cells.slice(i, i + n), y = thing[0][1];
        assert.ok(y === 21 || thing.some(([x]) => b.board[at(x, y + 1)]), 'a thing floats');
        i += n;
      }
      for (let y = 0; y < 22; y++) assert.ok([...Array(10).keys()].some(x => !b.board[at(x, y)]), 'a load filled a row');
      linksOk(b);
      settle(m);
    }
  }
});
test('owed solid rows rise first, then the junk falls on top', () => {
  const m = mk();
  const b = m.players[1];
  setRow(b, 21, [], 20);
  b.solidOwed = 1;
  b.queue = [{ rows: 2, from: 0, ready: 0 }]; b.stats.created += 2;
  slam(m, { 1: PLAIN });
  for (let x = 0; x < 10; x++) for (const y of [20, 21]) assert.strictEqual(b.board[at(x, y)], 20);
  assert.strictEqual(b.board[at(4, 19)], O);
  assert.ok(b.board.filter(v => v === 21).length >= 12);
  assert.strictEqual(b.solidOwed, 0);
  linksOk(b);
});
test('clearing lock takes owed solid rows at the end of clearing, never junk', () => {
  const m = mk();
  const a = m.players[0];
  prepClear(m, 0, 1);
  a.solidOwed = 1;
  a.queue = [{ rows: 3, from: 1, ready: 0 }]; a.stats.created += 3;
  slam(m, { 0: CLEAR });
  assert.ok(a.board.every(v => v !== 20), 'solid row added before the end of clearing');
  run(m, 18);
  assert.strictEqual(a.board.filter(v => v === 20).length, 10);
  assert.strictEqual(a.board.filter(v => v >= 21).length, 0);
  assert.strictEqual(qrows(a), 2);
  assert.strictEqual(a.solidOwed, 0);
});
test('targeting rotates with 3 and 4 players and skips the dead', () => {
  for (const [n, exp] of [[2, [1, 1, 1, 1]], [3, [1, 2, 1, 2]], [4, [1, 2, 3, 1]]]) {
    const m = mk('battle', n);
    const got = [];
    for (let k = 0; k < 4; k++) { got.push(ofType(clearLines(m, 0, 1), 'sentRows')[0].to); settle(m); for (const p of m.players) { p.queue = []; clearBoard(p); } }
    assert.deepStrictEqual(got, exp, n + ' players');
  }
  const m = mk('battle', 4);
  kill(m.players[1]); step(m); settle(m);
  assert.strictEqual(m.players[0].target, 2);
  const got = [];
  for (let k = 0; k < 3; k++) { got.push(ofType(clearLines(m, 0, 1), 'sentRows')[0].to); settle(m); }
  assert.deepStrictEqual(got, [2, 3, 2]);
});
test('crossing attacks on one tick do not cancel each other', () => {
  const m = mk();
  prepClear(m, 0, 2); prepClear(m, 1, 3);
  slam(m, { 0: CLEAR, 1: CLEAR });
  assert.strictEqual(qrows(m.players[1]), 2);
  assert.strictEqual(qrows(m.players[0]), 3);
  assert.strictEqual(m.players[0].stats.blocked + m.players[1].stats.blocked, 0);
});

// ---------------------------------------------------------------- seat order
const swapCode = v => v === 21 ? 22 : v === 22 ? 21 : v;
const view = (pl, sw) => ({ alive: pl.alive, place: pl.place, board: pl.board.map(v => sw ? swapCode(v) : v), piece: pl.piece,
  state: pl.state, streak: pl.streak, clock: pl.clock, queue: pl.queue.map(e => [e.rows, e.ready]), next: pl.next, lines: pl.stats.lines });
test('mirroring the seats mirrors the result (all modes except the random bomb)', () => {
  for (const mode of ['battle', 'clock']) for (let seed = 1; seed <= 8; seed++) {
    const cfg = { mode, players: [{ easy: false }, { easy: false }], seed };
    const a = E.createMatch(cfg), b = E.createMatch(cfg);
    // each seat has its own bricks, so they change seats too
    for (const k of ['piece', 'bag', 'next', 'rngPiece']) [b.players[0][k], b.players[1][k]] = [b.players[1][k], b.players[0][k]];
    let s = seed * 31; const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 9) % n; };
    for (let t = 0; t < 6000 && !a.over; t++) {
      for (let i = 0; i < 2; i++) if (t % 97 === 0 && a.players[i].alive) {
        // hand one player at a time some rows to clear, identically mirrored
        if (rnd(2) && a.players[i].state === 'falling' && b.players[1 - i].state === 'falling') { const n = 1 + rnd(4); prepClear(a, i, n); prepClear(b, 1 - i, n); }
      }
      const one = () => ({ held: rnd(8) === 0 ? rnd(32) : 0, pressed: rnd(12) === 0 ? rnd(32) : 0 });
      const x = one(), y = one();
      E.step(a, [x, y]); E.step(b, [y, x]);
      for (let i = 0; i < 2; i++) assert.deepStrictEqual(view(a.players[i], false), view(b.players[1 - i], true), `${mode} seed ${seed} tick ${a.tick} player ${i}`);
    }
    assert.strictEqual(a.over, b.over);
    if (a.over) assert.strictEqual(a.winner, b.winner === null ? null : 1 - b.winner);
  }
});

// ---------------------------------------------------------------- beat the clock
test('clocks: 90 s / easy 120 s, always running', () => {
  const m = E.createMatch({ mode: 'clock', players: [{ easy: false }, { easy: true }], seed: 1 });
  assert.deepStrictEqual(m.players.map(p => p.clock), [5400, 7200]);
  run(m, 100);
  assert.deepStrictEqual(m.players.map(p => p.clock), [5300, 7100]);
});
test('time table, from the richest rival, exact gain', () => {
  for (const [n, sec] of [[1, 3], [2, 7], [3, 12], [4, 18]]) {
    const m = mk('clock', 4);
    const [a, b, c, d] = m.players;
    a.clock = 2000; b.clock = 3000; c.clock = 4000; d.clock = 3500;
    const ev = clearLines(m, 0, n);
    assert.deepStrictEqual(ofType(ev, 'attack').map(e => [e.p, e.to, e.kind, e.amount]), [[0, 2, 'time', sec * 60]]);
    assert.deepStrictEqual([a.clock, b.clock, c.clock, d.clock], [2000 + sec * 60 - 1, 2999, 4000 - sec * 60 - 1, 3499]);
  }
});
test('a tie goes to the next seat after the taker', () => {
  const m = mk('clock', 4);
  m.players.forEach(p => p.clock = 3000);
  assert.strictEqual(ofType(clearLines(m, 2, 1), 'attack')[0].to, 3);
});
test('no clock is taken below 5 s', () => {
  const m = mk('clock', 2);
  const [a, b] = m.players;
  a.clock = 1000; b.clock = 400;
  const ev = clearLines(m, 0, 4);
  assert.strictEqual(ofType(ev, 'attack')[0].amount, 100);
  assert.deepStrictEqual([a.clock, b.clock], [1099, 299]);
  settle(m, 8);
  a.clock = 1000; b.clock = 200;
  clearLines(m, 0, 1);
  assert.deepStrictEqual([a.clock, b.clock], [999, 199]);
});
test('several takes on one tick share in proportion (floor)', () => {
  const m = mk('clock', 3);
  const [a, b, c] = m.players;
  a.clock = 600; b.clock = 600; c.clock = 1051;
  prepClear(m, 0, 4); prepClear(m, 1, 2);
  const ev = slam(m, { 0: CLEAR, 1: CLEAR });
  const got = ofType(ev, 'attack').map(e => [e.p, e.to, e.amount]).sort();
  assert.deepStrictEqual(got, [[0, 2, Math.floor(751 * 1080 / 1500)], [1, 2, Math.floor(751 * 420 / 1500)]]);
  assert.deepStrictEqual([a.clock, b.clock, c.clock], [600 + 540 - 1, 600 + 210 - 1, 1051 - 750 - 1]);
});
test('a full window puts you out', () => {
  const m = mk('clock', 3);
  const a = m.players[0];
  a.clock = 3000;
  kill(a);
  const ev = step(m);
  assert.strictEqual(ofType(ev, 'out', 0).length, 1);
  assert.deepStrictEqual([a.alive, a.state, m.over], [false, 'out', false]);
});
test('an empty clock eliminates', () => {
  const m = mk('clock', 2);
  m.players[0].clock = 3;
  const ev = run(m, 3);
  assert.strictEqual(ofType(ev, 'out', 0).length, 1);
  assert.deepStrictEqual([m.over, m.winner, m.players[0].place, m.players[1].place], [true, 1, 2, 1]);
});

// ---------------------------------------------------------------- potato
const bomb = (holder, fuse, booms = 0) => ({ live: true, holder, fuse, booms, nextTick: 0 });
test('no potato until a row is cleared; then at once, with a 15 s fuse', () => {
  const m = E.createMatch({ mode: 'potato', players: [{ easy: false }, { easy: false }, { easy: false }], seed: 9 });
  const quiet = run(m, 700);
  assert.strictEqual(m.bomb.live, false);
  assert.strictEqual(ofType(quiet, 'bombNew').length, 0);
  const ev = clearLines(m, 1, 1);
  assert.strictEqual(m.bomb.live, true);
  assert.strictEqual(ofType(ev, 'bombNew').length, 1);
  assert.strictEqual(m.bomb.holder, ofType(ev, 'bombNew')[0].p);
  assert.strictEqual(m.bomb.fuse, 900);
});
test('pass to the next living rival; short fuse raised to 5 s', () => {
  for (const [fuse, exp] of [[600, 599], [100, 299]]) {
    const m = mk('potato', 4, { blocks: 'plain' });
    kill(m.players[1]); step(m); settle(m);
    m.bomb = bomb(0, fuse);
    clearLines(m, 0, 1);
    assert.strictEqual(m.bomb.holder, 2);
    assert.strictEqual(m.bomb.fuse, exp);
  }
});
test('cuts by non-holders, with a 5 s floor', () => {
  for (const [n, fuse, exp] of [[1, 600, 539], [2, 600, 479], [3, 600, 419], [4, 600, 359], [4, 400, 299], [2, 200, 199]]) {
    const m = mk('potato', 2);
    m.bomb = bomb(1, fuse);
    const ev = clearLines(m, 0, n);
    assert.strictEqual(m.bomb.fuse, exp, `n ${n} fuse ${fuse}`);
    assert.strictEqual(m.bomb.holder, 1);
    if (fuse > 300) assert.strictEqual(ofType(ev, 'fuseCut').length, 1);
  }
});
test('same tick: the holder passes first, then the cuts', () => {
  const m = mk('potato', 3, { blocks: 'plain' });
  m.bomb = bomb(2, 100);
  prepClear(m, 0, 2); prepClear(m, 2, 1);
  slam(m, { 0: CLEAR, 2: CLEAR });
  // player 0 receives the bomb from 2 (fuse raised to 300); 0's own clear happened while not holding it
  assert.strictEqual(m.bomb.holder, 0);
  assert.strictEqual(m.bomb.fuse, 299);
});
test('boom: rows grow with each boom, easy half; new bomb 180 later to the lowest stack', () => {
  for (const [booms, easy, rows] of [[0, false, 4], [1, false, 5], [3, false, 7], [4, false, 8], [9, false, 8], [0, true, 2], [1, true, 3]]) {
    const m = mk('potato', 3, { easy: easy ? [0] : [] });
    m.bomb = bomb(0, 1, booms);
    setRow(m.players[1], 21, [3]); setRow(m.players[1], 20, [3]);
    const ev = step(m);
    assert.deepStrictEqual(ofType(ev, 'boom').map(e => [e.p, e.rows]), [[0, rows]]);
    assert.strictEqual(qrows(m.players[0]), rows);
    assert.ok(m.players[0].queue.every(e => e.from === null && e.ready <= m.tick));
    assert.strictEqual(m.bomb.booms, booms + 1);
    assert.ok(!m.bomb.live);
    const boomTick = m.tick;
    setRow(m.players[0], 21, [3]);
    let e2 = [];
    while (!ofType(e2, 'bombNew').length) { e2 = step(m); assert.ok(m.tick - boomTick < 200); }
    assert.strictEqual(m.tick - boomTick, 180);
    assert.strictEqual(m.bomb.holder, 2);
    assert.ok(m.bomb.fuse >= 899);
    // everything falls at the next non-clearing lock
    clearBoard(m.players[0]);
    slam(m, { 0: PLAIN });
    assert.ok(m.players[0].board.filter(v => v === 25).length >= Math.min(rows, 4) * 7);
    assert.strictEqual(qrows(m.players[0]), 0);
  }
});
test('bomb junk is not cancellable', () => {
  const m = mk('potato', 2);
  m.bomb = { live: false, holder: null, fuse: 0, booms: 1, nextTick: m.tick + 999 };
  m.players[0].queue = [{ rows: 4, from: null, ready: m.tick }]; m.players[0].stats.created += 4;
  clearLines(m, 0, 4);
  assert.strictEqual(qrows(m.players[0]), 4);
});
test('a clear on the boom tick saves the holder', () => {
  const m = mk('potato', 2);
  m.bomb = bomb(0, 1);
  const ev = clearLines(m, 0, 1);
  assert.strictEqual(ofType(ev, 'boom').length, 0);
  assert.strictEqual(m.bomb.holder, 1);
  assert.strictEqual(m.bomb.fuse, 299);
});
test('holder eliminated: bomb goes away, a new one 180 ticks later', () => {
  const m = mk('potato', 3);
  m.bomb = bomb(1, 800);
  kill(m.players[1]); step(m);
  assert.ok(!m.bomb.live);
  const t = m.tick;
  let ev = [];
  while (!ofType(ev, 'bombNew').length) { ev = step(m); assert.ok(m.tick - t < 200); }
  assert.strictEqual(m.tick - t, 180);
  assert.notStrictEqual(m.bomb.holder, 1);
});

// ---------------------------------------------------------------- squeeze
test('squeeze: battle and potato from 10800, every 480, never against the clock', () => {
  for (const [mode, start] of [['battle', 10800], ['potato', 10800], ['clock', null]]) {
    const m = mk(mode, 2);
    m.tick = (start || 10800) - 2;
    const keep = () => { for (const pl of m.players) { clearBoard(pl); if (pl.piece) pl.piece.y = 5; pl.clock = pl.clock === null ? null : 5000; } if (m.bomb) m.bomb = { live: false, holder: null, fuse: 0, booms: 0, nextTick: 1e9 }; };
    keep(); step(m);
    assert.strictEqual(m.squeeze, false, mode);
    keep(); const ev = step(m);
    if (!start) { const e2 = run(m, 500); assert.strictEqual(m.squeeze, false); assert.ok(m.players.every(p => p.solidOwed === 0)); assert.strictEqual(ofType(e2, 'squeezeStart').length, 0); continue; }
    assert.strictEqual(m.squeeze, true, mode);
    assert.strictEqual(ofType(ev, 'squeezeStart').length, 1);
    assert.deepStrictEqual(m.players.map(p => p.solidOwed), [1, 1], mode);
    for (let k = 0; k < 479; k++) { keep(); step(m); }
    assert.deepStrictEqual(m.players.map(p => p.solidOwed), [1, 1], mode);
    keep(); step(m);
    assert.deepStrictEqual(m.players.map(p => p.solidOwed), [2, 2], mode);
    run(m, 8);
    const e3 = slam(m, { 0: PLAIN });
    assert.strictEqual(m.players[0].board.filter(v => v === 20).length, 20);
    assert.ok(ofType(e3, 'squeezeRow', 0).length >= 1);
  }
});

// ---------------------------------------------------------------- end of round
test('simultaneous elimination shares a place', () => {
  const m = mk('battle', 3);
  kill(m.players[0]); kill(m.players[2]);
  const ev = step(m);
  assert.deepStrictEqual(m.players.map(p => p.place), [2, 1, 2]);
  assert.deepStrictEqual([m.over, m.winner], [true, 1]);
  assert.deepStrictEqual(ofType(ev, 'matchEnd').map(e => e.winner), [1]);
  assert.strictEqual(ev[ev.length - 1].type, 'matchEnd');
});
test('places with four players going out one by one', () => {
  const m = mk('battle', 4);
  for (const i of [2, 0, 3]) { kill(m.players[i]); step(m); if (!m.over) settle(m); }
  assert.deepStrictEqual(m.players.map(p => p.place), [3, 1, 4, 2]);
  assert.strictEqual(m.winner, 1);
});
test('all die on one tick: most lines wins, otherwise nobody', () => {
  for (const [a, b, winner] of [[5, 2, 0], [1, 7, 1], [3, 3, null]]) {
    const m = mk('battle', 2);
    m.players[0].stats.lines = a; m.players[1].stats.lines = b;
    kill(m.players[0]); kill(m.players[1]);
    step(m);
    assert.deepStrictEqual([m.over, m.winner], [true, winner]);
    if (winner !== null) assert.strictEqual(m.players[winner].place, 1);
  }
});
test('a finished match does nothing', () => {
  const m = mk();
  kill(m.players[0]); step(m);
  assert.strictEqual(m.over, true);
  const h = E.hash(m), s = JSON.stringify(m);
  assert.deepStrictEqual(E.step(m, [{ held: 31, pressed: 31 }, { held: 31, pressed: 31 }]), []);
  assert.strictEqual(JSON.stringify(m), s);
  assert.strictEqual(E.hash(m), h);
});
test('bad config throws RangeError', () => {
  const two = [{ easy: false }, { easy: false }];
  const bad = [undefined, {}, { mode: 'nope', players: two, seed: 1 }, { mode: 'coop', players: [], seed: 1 }, { mode: 'coop', players: [...two, ...two, two[0]], seed: 1 }, { mode: 'battle', players: [two[0]], seed: 1 },
    { mode: 'battle', players: [...two, ...two, two[0]], seed: 1 }, { mode: 'battle', seed: 1 }, { mode: 'battle', players: two },
    { mode: 'battle', players: two, seed: -1 }, { mode: 'battle', players: two, seed: 1.5 }, { mode: 'battle', players: two, seed: 4294967296 },
    { mode: 'battle', players: two, seed: NaN }, { mode: 'battle', players: two, seed: '1' }];
  for (const c of bad) assert.throws(() => E.createMatch(c), RangeError, JSON.stringify(c));
  for (const seed of [0, 4294967295]) E.createMatch({ mode: 'battle', players: two, seed });
  for (const n of [1, 2, 3, 4]) E.createMatch({ mode: 'coop', players: Array.from({ length: n }, () => ({ easy: false })), seed: 1 });
});
test('determinism and JSON round trip mid-match; inputs may be missing', () => {
  for (const mode of ['battle', 'clock', 'potato', 'coop']) {
    const seats = [{ easy: false }, { easy: true }, { easy: false }].slice(0, mode === 'coop' ? 2 : 3);
    const cfg = { mode, players: seats, seed: 4000000001 };
    const a = E.createMatch(cfg), b = E.createMatch(cfg);
    let s = 3; const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 9) % n; };
    const inp = () => seats.map(() => ({ held: rnd(6) === 0 ? rnd(32) : 0, pressed: rnd(10) === 0 ? rnd(32) : 0, use: rnd(50) === 0 ? rnd(3) : null }));
    let c = null;
    for (let t = 0; t < 4000; t++) {
      const x = inp();
      E.step(a, x); E.step(b, clone(x)); if (c) E.step(c, clone(x));
      if (t === 1234) { c = JSON.parse(JSON.stringify(a)); assert.strictEqual(E.hash(c), E.hash(a)); assert.deepStrictEqual(c, a); }
      if (t % 250 === 0 || t === 3999) { assert.strictEqual(E.hash(a), E.hash(b), mode); if (c) assert.strictEqual(E.hash(c), E.hash(a), mode + ' round trip at ' + t); }
    }
    E.step(a, []); E.step(b, []); E.step(c, [undefined]);
    assert.strictEqual(E.hash(a), E.hash(b));
  }
});

// "a lock without clears whose cells are all in y<4. Insert all due rows first, then check."
test('lock-out is judged after the owed solid rows have risen', () => {
  const m = mk();
  const pl = m.players[0];
  clearBoard(pl);
  for (let y = 5; y < 22; y++) setRow(pl, y, [9]);
  pl.solidOwed = 1;
  const ev = slam(m, { 0: { type: O, rot: 0, x: 4, y: 3 } });   // lands on y=3..4, the row lifts it to y=2..3
  assert.strictEqual(ofType(ev, 'out', 0).length, 1, 'piece is wholly in the hidden rows after the rise');
});
