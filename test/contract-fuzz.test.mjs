// Random-play invariants, written from CONTRACT.md only.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { E } from './board.mjs';
import { isMainThread } from 'node:worker_threads';
import { sideBySide } from './pool.mjs';

const ROUNDS = Math.max(1, +(process.env.FUZZ || 40));
const L = 1, R = 2, SOFT = 4, SLAM = 8, TURN = 16;
const BOX = [null,
  ['....', 'XXXX', '....', '....'], ['XX', 'XX'], ['.X.', 'XXX', '...'], ['.XX', 'XX.', '...'],
  ['XX.', '.XX', '...'], ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']];
const SHAPES = BOX.map(b => {
  if (!b) return null;
  let g = b.map(r => r.split(''));
  const out = [];
  for (let k = 0; k < 4; k++) {
    const c = [];
    g.forEach((row, y) => row.forEach((v, x) => { if (v === 'X') c.push([x, y]); }));
    out.push(c);
    const n = g.length; g = g.map((_, y) => g.map((__, x) => g[n - 1 - x][y]));
  }
  return out;
});
const EVENTS = ['spawn','move','turn','slam','lock','clear','attack','sentRows','blocked','junkLand','gotSkill','useSkill','effectStart','effectEnd','boomerang','bomb','bombNew','fuseCut','boom','squeezeStart','squeezeRow','levelUp','out','matchEnd'];
const seen = {}, kinds = {}, seenAll = {}, kindsAll = {};

function collides(board, type, rot, x, y) {
  for (const [dx, dy] of SHAPES[type][rot]) {
    const X = x + dx, Y = y + dy;
    if (X < 0 || X >= 10 || Y < 0 || Y >= 22 || board[Y * 10 + X]) return true;
  }
  return false;
}
function walk(v, path) {
  if (typeof v === 'number') { if (!Number.isFinite(v)) assert.fail('non-finite at ' + path); return; }
  if (v === null || typeof v === 'boolean' || typeof v === 'string') return;
  if (typeof v !== 'object') assert.fail(typeof v + ' at ' + path);
  if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) { const x = v[i]; if (typeof x !== 'number' || x - x !== 0) walk(x, path); } return; }
  if (Object.getPrototypeOf(v) !== Object.prototype) assert.fail('class instance at ' + path);
  for (const k in v) { const x = v[k]; if (typeof x !== 'number' || x - x !== 0) walk(x, k); }
}

// greedy bot: best (rot, x) by a simple board score
function plan(board, type) {
  let best = null;
  for (let rot = 0; rot < 4; rot++) for (let x = -2; x < 10; x++) {
    if (collides(board, type, rot, x, 3)) continue;
    let y = 3; while (!collides(board, type, rot, x, y + 1)) y++;
    const b = board.slice();
    for (const [dx, dy] of SHAPES[type][rot]) b[(y + dy) * 10 + x + dx] = 1;
    let lines = 0, holes = 0, height = 0, bump = 0, prev = null;
    for (let r = 0; r < 22; r++) { let f = 0; for (let c = 0; c < 10; c++) if (b[r * 10 + c] && b[r * 10 + c] !== 10) f++; if (f === 10) lines++; }
    for (let c = 0; c < 10; c++) {
      let h = 0;
      for (let r = 0; r < 22; r++) if (b[r * 10 + c]) { if (!h) h = 22 - r; } else if (h) holes++;
      height += h; if (prev !== null) bump += Math.abs(h - prev); prev = h;
    }
    const score = lines * 8 - holes * 7 - height * 0.5 - bump * 0.3 + y * 0.2;
    if (!best || score > best.score) best = { rot, x, score };
  }
  return best;
}
function makeDriver(kind, rnd) {
  const mem = {};
  return (m, i) => {
    const pl = m.players[i];
    if (kind === 'idle') return { held: 0, pressed: 0 };
    if (kind === 'random') {
      const s = mem[i] || (mem[i] = { held: 0 });
      let pressed = 0;
      if (rnd(8) === 0) { const next = rnd(32) & ~(rnd(3) ? SLAM : 0); pressed = next & ~s.held; s.held = next; }
      if (rnd(20) === 0) pressed |= 1 << rnd(5);
      return { held: s.held, pressed };
    }
    if (!pl.piece || pl.state !== 'falling') { delete mem[i]; return { held: 0, pressed: rnd(30) === 0 ? 1 << rnd(5) : 0 }; }
    let s = mem[i];
    if (!s || s.pieces !== pl.stats.pieces || s.rev !== pl.boardRev) {
      s = mem[i] = { pieces: pl.stats.pieces, rev: pl.boardRev, goal: plan(pl.board, pl.piece.type), age: 0, turns: 0, soft: rnd(4) === 0 };
      if (kind === 'greedy' && s.goal && rnd(10) === 0) s.goal = { rot: rnd(4), x: rnd(9) };
    }
    s.age++;
    if (s.age % (kind === 'slow' ? 9 : 4) || (kind === 'slow' && s.age < 120) || !s.goal) return { held: s.soft ? SOFT : 0, pressed: 0 };
    const pc = pl.piece, flip = pl.prank && pl.prank.id === 'flip';
    let b = 0;
    if (pc.rot !== s.goal.rot && s.turns++ < 8) b = TURN;
    else if (pc.x !== s.goal.x && s.age < (kind === 'slow' ? 400 : 90)) b = (pc.x > s.goal.x) !== !!flip ? L : R;
    else if (s.age >= 8) b = s.soft ? SOFT : SLAM;
    return { held: b, pressed: b };
  };
}

const isP = (p, n) => Number.isInteger(p) && p >= 0 && p < n;
function checkEvent(e, n) {
  assert.ok(EVENTS.includes(e.type), 'unknown event ' + e.type);
  seen[e.type] = (seen[e.type] || 0) + 1;
  if (e.type === 'attack') kinds[e.kind] = (kinds[e.kind] || 0) + 1;
  const int = k => assert.ok(Number.isInteger(e[k]), `${e.type}.${k} = ${e[k]}`);
  if (['squeezeStart', 'levelUp', 'matchEnd'].includes(e.type)) assert.strictEqual(e.p, null, e.type + '.p');
  else assert.ok(isP(e.p, n), `${e.type}.p = ${e.p}`);
  switch (e.type) {
    case 'slam': int('rows'); int('x'); int('y'); int('rot'); break;
    case 'lock': assert.ok(e.cells.every(c => c.length === 2 && c.every(Number.isInteger)), 'lock'); break;
    case 'clear': assert.ok(e.n >= 1 && e.n <= 4 && e.rows.length === e.n, 'clear rows'); int('streak'); break;
    case 'attack': assert.ok(['time', 'potato'].includes(e.kind), 'kind ' + e.kind); assert.ok(isP(e.to, n)); int('amount'); break;
    case 'sentRows': assert.ok(isP(e.to, n)); int('n'); break;
    case 'blocked': assert.ok(['junk', 'time', 'potato', 'skill'].includes(e.kind)); break;
    case 'junkLand': int('rows'); assert.ok(e.from === null || isP(e.from, n), 'junkLand.from ' + e.from); break;
    case 'gotSkill': case 'useSkill': assert.ok(e.id); break;
    case 'fuseCut': int('amount'); break;
    case 'boom': int('rows'); break;
    case 'levelUp': int('level'); break;
    case 'out': int('place'); break;
    case 'matchEnd': assert.ok(e.winner === null || isP(e.winner, n)); break;
  }
}

function check(m, ev, prev) {
  const n = m.players.length;
  walk(m, 'match');
  for (const e of ev) {
    checkEvent(e, n);
    if (e.type === 'attack') {
      assert.ok(prev[e.to].alive, 'attack aimed at a dead player');
      assert.notStrictEqual(e.p, e.to, 'attack aimed at oneself: ' + JSON.stringify(e));
    }
  }
  assert.strictEqual(m.level, Math.floor(m.tick / 1200), 'level');
  for (let i = 0; i < n; i++) {
    const pl = m.players[i], was = prev[i];
    assert.strictEqual(pl.board.length, 220); assert.strictEqual(pl.links.length, 220);
    let changed = false, filled = 0;
    for (let c = 0; c < 220; c++) {
      const v = pl.board[c];
      if (v !== was.board[c]) changed = true;
      if (v) filled++;
      if (!(Number.isInteger(v) && v >= 0 && v <= 25 && (v < 21 || v > 24 || v - 21 < n))) assert.fail('cell code ' + v);
      const l = pl.links[c];
      if (!(Number.isInteger(l) && l >= 0 && l < 32 && (v || !l))) assert.fail(`links ${l} on cell ${v} at ${c % 10},${c / 10 | 0}`);
      if (l & 15) {
        const x = c % 10, y = c / 10 | 0;
        if (l & 1) if (!(y > 0 && pl.links[c - 10] & 4 && pl.board[c - 10])) assert.fail(`bad up link ${x},${y}`);
        if (l & 2) if (!(x < 9 && pl.links[c + 1] & 8 && pl.board[c + 1])) assert.fail(`bad right link ${x},${y}`);
        if (l & 4) if (!(y < 21 && pl.links[c + 10] & 1 && pl.board[c + 10])) assert.fail(`bad down link ${x},${y}`);
        if (l & 8) if (!(x > 0 && pl.links[c - 1] & 2 && pl.board[c - 1])) assert.fail(`bad left link ${x},${y}`);
      }
    }
    assert.ok(['falling', 'wait', 'clearing', 'out'].includes(pl.state), 'state ' + pl.state);
    if (pl.state === 'falling') {
      assert.ok(pl.piece, 'falling without a piece');
      const q = pl.piece;
      assert.ok(q.type >= 1 && q.type <= 9 && q.type >= 1 && q.rot >= 0 && q.rot <= 3, 'piece');
      if (collides(pl.board, q.type, q.rot, q.x, q.y)) assert.fail(`piece overlaps or out of bounds ${JSON.stringify(q)}`);
      for (let y = 0; y < 22; y++) {
        let full = true;
        for (let x = 0; x < 10; x++) { const v = pl.board[y * 10 + x]; if (!v || v === 20) { full = false; break; } }
        assert.ok(!full, 'full clearable row while falling, y ' + y);
      }
    } else if (pl.state !== 'out') assert.strictEqual(pl.piece, null, 'piece while ' + pl.state);
    assert.strictEqual(pl.next.length, 2);
    if (changed) {
      const allowed = ev.some(e => (e.type === 'lock' || e.type === 'bomb') && e.p === i) || (was.state === 'clearing' && pl.state !== 'clearing');
      assert.ok(allowed, `board of ${i} changed without lock/clear end/bomb (state ${was.state} -> ${pl.state})`);
      assert.ok(pl.boardRev > was.boardRev, 'boardRev not bumped');
    } else if (!ev.some(e => (e.type === 'lock' || e.type === 'bomb') && e.p === i)) {
      assert.ok(pl.boardRev >= was.boardRev);
    }
    const s = pl.stats;
    for (const k in s) if (!(Number.isInteger(s[k]) && s[k] >= 0)) assert.fail(`stats.${k} = ${s[k]}`);
    const queued = pl.queue.reduce((a, q) => a + q.rows, 0);
    for (const q of pl.queue) if (!(q.rows > 0 && (q.from === null || isP(q.from, n)))) assert.fail('queue entry ' + JSON.stringify(q));
    if (s.created !== s.landed + s.blocked + s.voided + queued) assert.fail(`junk accounting of ${i}: ${JSON.stringify(s)} queued ${queued}`);
    assert.ok(pl.pocket.length <= 3, 'pocket');
    if (m.mode === 'battle') assert.ok(queued <= 12, 'queue over cap');
    if (filled !== s.cellsLocked + s.cellsAdded - s.cellsRemoved) assert.fail(`cell accounting of ${i}: filled ${filled} ${JSON.stringify(s)}`);
    if (m.over && pl.alive) assert.strictEqual(pl.place, 1, 'survivor place');
    else assert.strictEqual(pl.alive, pl.place === null, 'alive/place');
    if (!pl.alive) {
      assert.strictEqual(pl.state, 'out');
      assert.ok(pl.piece === null && pl.queue.length === 0, 'dead player not cleared');
      if (!was.alive) { assert.ok(!changed, 'dead board changed'); assert.strictEqual(pl.place, was.place, 'place changed'); }
    } else if (m.mode === 'clock') assert.ok(pl.clock > 0, 'alive with clock ' + pl.clock);
    if (m.mode !== 'clock') assert.strictEqual(pl.clock, null);
  }
  const alive = m.players.filter(p => p.alive).length;
  const died = m.players.filter((p, i) => !p.alive && prev[i].alive);
  if (died.length && alive > 0) for (const p of died) assert.strictEqual(p.place, alive + 1, 'place of the eliminated');
  assert.strictEqual(ev.filter(e => e.type === 'out').length, died.length, 'one out event per elimination');
  assert.strictEqual(m.over, alive <= 1, 'over iff 1 or 0 alive');
  assert.strictEqual(ev.filter(e => e.type === 'matchEnd').length, m.over ? 1 : 0);
  if (m.over) {
    if (alive === 1) { const w = m.players.findIndex(p => p.alive); assert.strictEqual(m.winner, w); }
    else {
      const top = Math.max(...died.map(p => p.stats.lines));
      const best = died.filter(p => p.stats.lines === top);
      assert.strictEqual(m.winner, best.length === 1 ? best[0].id : null, 'winner with nobody alive');
    }
    if (m.winner !== null) assert.strictEqual(m.players[m.winner].place, 1);
  }
}
const snap = m => m.players.map(p => ({ board: p.board.slice(), boardRev: p.boardRev, state: p.state, alive: p.alive, place: p.place }));

const cases = [];
for (const mode of ['battle', 'clock', 'potato']) for (const count of [2, 3, 4]) for (const easy of [false, true]) cases.push({ mode, count, easy });
let totalRounds = 0, totalTicks = 0, longest = 0;
const add = (into, from) => { for (const k in from) into[k] = (into[k] || 0) + from[k]; };
sideBySide(import.meta.url, cases, ({ mode, count, easy }) => `fuzz ${mode} ${count}p easy=${easy} x${ROUNDS}`, ({ mode, count, easy }) => {
  let ticks = 0, most = 0;
  for (let round = 0; round < ROUNDS; round++) {
    const seed = (Math.imul(round + 1, 2654435761) ^ Math.imul(count * 8 + mode.length * 2 + (easy ? 1 : 0), 40503)) >>> 0;
    let s = seed; const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 9) % n; };
    // drivers: mostly greedy, some all-random, all-idle and mixed tables
    const style = ['greedy', 'slow', 'random', 'idle', 'mixed'][round % 5];
    const drivers = [];
    for (let i = 0; i < count; i++) drivers.push(makeDriver(style === 'mixed' ? ['greedy', 'random', 'idle'][rnd(3)] : style, rnd));
    const handling = round % 3 === 0 ? { das: 6 + rnd(10), arr: 1 + rnd(4) } : undefined;
    const cfg = { mode, players: Array.from({ length: count }, (_, i) => ({ easy: easy && (i % 2 === 0 || round % 2 === 0) })), seed };
    if (handling) cfg.handling = handling;
    const where = () => `${mode} ${count}p easy=${easy} round ${round} seed ${seed} ${style} tick ${m.tick}`;
    const m = E.createMatch(cfg);
    try {
      while (!m.over) {
        const prev = snap(m);
        const ev = E.step(m, drivers.map((d, i) => ({ ...d(m, i), use: rnd(40) === 0 ? rnd(3) : null })));
        check(m, ev, prev);
        assert.ok(m.tick <= 40000, 'round did not end');
      }
      assert.deepStrictEqual(E.step(m, []), []);
    } catch (err) {
      err.message = `[${where()}] ${err.message}`;
      throw err;
    }
    ticks += m.tick; most = Math.max(most, m.tick);
  }
  return { rounds: ROUNDS, ticks, most, seen, kinds };
}, r => {
  totalRounds += r.rounds; totalTicks += r.ticks; longest = Math.max(longest, r.most);
  add(seenAll, r.seen); add(kindsAll, r.kinds);
});
if (isMainThread) test('every event type and attack kind occurred', t => {
  t.diagnostic(`rounds ${totalRounds}, ticks ${totalTicks}, longest ${longest}`);
  t.diagnostic(JSON.stringify(seenAll) + ' ' + JSON.stringify(kindsAll));
  assert.deepStrictEqual(EVENTS.filter(e => !seenAll[e]), []);
  assert.deepStrictEqual(['time', 'potato'].filter(k => !kindsAll[k]), []);
});
