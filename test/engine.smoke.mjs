// Builder A's quick checks: node test/engine.smoke.mjs [rounds]
import { createRequire } from 'node:module';
import assert from 'node:assert';
const E = createRequire(import.meta.url)('../src/core/engine.js');
const { W, H, ACTION: A } = E;
const ROUNDS = +(process.argv[2] || 60);
const MAX = 60 * 60 * 20;
let rs = 12345;
const rnd = () => ((rs = (Math.imul(rs, 48271) >>> 0) % 2147483647) / 2147483647);

function plan(m, p) {
  const pl = m.players[p], pc = pl.piece;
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
    const score = lines * 8 - holes * 7 - agg * 0.6 - bump * 0.3 + y * 0.2 + rnd() * 0.01;
    if (!best || score > best.score) best = { score, rot, x };
  }
  return best;
}

// pace: ticks between key taps; think: delay after spawn; err: chance of a sloppy placement
function makeBot({ pace = 7, think = 25, err = 0.08 } = {}) {
  let goal = null, key = null, wait = 0, tries = 0;
  return (m, p) => {
    const pl = m.players[p];
    if (!pl.piece) { key = null; return null; }
    const id = pl.stats.pieces + ':' + pl.stats.wipes;
    if (key !== id) {
      key = id; wait = think; tries = 0;
      goal = plan(m, p);
      if (goal && rnd() < err) goal = { rot: (rnd() * 4) | 0, x: (rnd() * 8) | 0 };
    }
    if (wait-- > 0) return null;
    wait = pace;
    let act = A.SLAM;
    if (goal && tries++ < 20) {
      const flip = pl.prank && pl.prank.id === 'flip';
      if (pl.piece.rot !== goal.rot) act = A.TURN;
      else if (pl.piece.x < goal.x) act = flip ? A.LEFT : A.RIGHT;
      else if (pl.piece.x > goal.x) act = flip ? A.RIGHT : A.LEFT;
    }
    return { held: 0, pressed: act };
  };
}
const randomBot = () => () => {
  const held = rnd() < 0.5 ? (rnd() * 32) & ~A.SLAM : 0;
  const pressed = rnd() < 0.2 ? (rnd() * 32) | 0 : 0;
  return { held, pressed };
};
const idleBot = () => () => null;

function check(m) {
  for (const pl of m.players) {
    if (pl.piece) {
      assert(!E.collides(pl, pl.piece.type, pl.piece.rot, pl.piece.x, pl.piece.y), 'overlap');
      for (let r = 0; r < H; r++) assert(!pl.board.slice(r * W, r * W + W).every(v => v && v !== 10), 'full row under a falling piece');
    }
    const s = pl.stats, q = pl.queue.reduce((a, e) => a + e.rows, 0);
    assert.equal(s.created, s.landed + s.blocked + s.voided + q, 'junk accounting');
    assert.equal(pl.board.filter(v => v).length, s.cellsLocked + s.cellsAdded - s.cellsRemoved, 'cell accounting');
    assert.equal(pl.board.length, 220); assert.equal(pl.links.length, 220);
    for (let i = 0; i < 220; i++) {
      const l = pl.links[i], x = i % W, y = (i / W) | 0;
      if (!pl.board[i]) { assert.equal(l, 0, 'link on empty'); continue; }
      for (const [bit, dx, dy, back] of [[1, 0, -1, 4], [2, 1, 0, 8], [4, 0, 1, 1], [8, -1, 0, 2]]) {
        if (!(l & bit)) continue;
        assert(x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H, 'link off board');
        const j = (y + dy) * W + x + dx;
        assert(pl.links[j] & back, 'one-way link'); assert.equal(pl.board[j], pl.board[i], 'link to other piece');
      }
    }
  }
}

function play(mode, n, easy, seed, makers, { verify = true, replay = false, roundtrip = false } = {}) {
  const config = { mode, seed, players: Array.from({ length: n }, (_, i) => ({ easy: easy && i % 2 === 0 })) };
  let m = E.createMatch(config), twin = null;
  const bots = makers.map(f => f()), log = [], seen = {};
  const half = 300 + ((rnd() * 2000) | 0);
  while (!m.over) {
    const inputs = bots.map((b, p) => b(m, p));
    if (replay) log.push(inputs);
    const ev = E.step(m, inputs);
    for (const e of ev) seen[e.type] = (seen[e.type] || 0) + 1;
    if (twin) { E.step(twin, inputs); if (m.tick % 97 === 0 || m.over) assert.equal(E.hash(twin), E.hash(m), 'resume differs'); }
    else if (roundtrip && m.tick === half) { twin = JSON.parse(JSON.stringify(m)); assert.deepStrictEqual(twin, m, 'not plain JSON'); }
    if (verify) check(m);
    assert(m.tick < MAX, `${mode} never ends (seed ${seed})`);
  }
  assert.deepStrictEqual(E.step(m, []), []);
  if (replay) {
    const r = E.createMatch(config);
    for (const i of log) E.step(r, i);
    assert.equal(E.hash(r), E.hash(m), 'replay');
  }
  return { m, seen };
}

const pct = (a, q) => a.slice().sort((x, y) => x - y)[Math.floor(q * (a.length - 1))];
for (const mode of E.MODES) {
  for (const n of [2, 3, 4]) {
    for (const easy of [false, true]) {
      const times = [], wins = Array(n).fill(0), seen = {};
      let ties = 0, pieces = 0, lines = 0;
      for (let k = 0; k < ROUNDS; k++) {
        const r = play(mode, n, easy, (k * 7919 + n * 31 + 1) >>> 0, Array(n).fill(() => makeBot()),
          { replay: k < 5, roundtrip: k < 10, verify: k < 25 });
        times.push(r.m.tick / 60);
        if (r.m.winner === null) ties++; else wins[r.m.winner]++;
        for (const pl of r.m.players) { pieces += pl.stats.pieces; lines += pl.stats.lines; }
        for (const t in r.seen) seen[t] = (seen[t] || 0) + r.seen[t];
      }
      const per = t => ((seen[t] || 0) / ROUNDS).toFixed(1);
      console.log(`${mode.padEnd(6)} n=${n} easy=${+easy} secs p10/med/p90/max ${pct(times, .1).toFixed(0)}/${pct(times, .5).toFixed(0)}/${pct(times, .9).toFixed(0)}/${pct(times, 1).toFixed(0)}` +
        ` lines/pl ${(lines / ROUNDS / n).toFixed(1)} attacks ${per('attack')} squeeze ${per('squeezeStart')} boom ${per('boom')} wipe ${per('wipe')} wins ${wins} tie ${ties}`);
    }
  }
  for (const n of [2, 3, 4]) {
    let t = 0, i = 0;
    for (let k = 0; k < ROUNDS; k++) t += play(mode, n, k % 2 === 1, k + 5, Array(n).fill(randomBot), { replay: k < 3, roundtrip: k < 5 }).m.tick;
    i = play(mode, n, false, 9, Array(n).fill(idleBot)).m.tick;
    console.log(`${mode.padEnd(6)} n=${n} random avg ${(t / ROUNDS / 60).toFixed(0)}s, idle ${(i / 60).toFixed(0)}s`);
  }
  // strong players and a mixed table
  for (const [label, makers] of [['strong', [0, 1, 2, 3].map(() => () => makeBot({ pace: 3, think: 8, err: 0 }))],
    ['strong-vs-slow', [() => makeBot({ pace: 4, think: 12, err: 0 }), () => makeBot({ pace: 12, think: 45, err: .15 })]]]) {
    const times = [];
    for (let k = 0; k < 15; k++) times.push(play(mode, makers.length, false, k + 100, makers, { verify: k < 3 }).m.tick / 60);
    console.log(`${mode.padEnd(6)} ${label} secs min/med/max ${pct(times, 0).toFixed(0)}/${pct(times, .5).toFixed(0)}/${pct(times, 1).toFixed(0)}`);
  }
}

// targeted rules
{
  const fresh = (mode = 'junk', extra = {}) => E.createMatch({ mode, seed: 7, players: [{}, {}], ...extra });
  const one = (m, held, pressed) => E.step(m, [{ held, pressed }]);
  // DAS 10 / ARR 2
  let m = fresh(), x = m.players[0].piece.x; const at = [];
  for (let t = 1; t <= 16; t++) { const ev = one(m, A.LEFT, t === 1 ? A.LEFT : 0); if (ev.some(e => e.type === 'move' && e.p === 0)) at.push(t); }
  assert.deepStrictEqual(at.slice(0, Math.min(at.length, x + 3)), [1, 11, 13, 15].slice(0, at.length), 'das/arr');
  // slam guard, held soft does not carry over
  m = fresh();
  for (let t = 1; t <= 6; t++) assert(!one(m, 0, A.SLAM).some(e => e.type === 'slam'));
  assert(one(m, A.SOFT, A.SLAM | A.SOFT).some(e => e.type === 'slam'));
  for (let t = 0; t < 6; t++) one(m, A.SOFT, 0);
  const y0 = m.players[0].piece.y; for (let t = 0; t < 20; t++) one(m, A.SOFT, 0);
  assert.equal(m.players[0].piece.y, y0, 'held soft carried to the next piece');
  // buffered press applied on the first tick
  m = fresh(); for (let t = 1; t <= 7; t++) one(m, 0, t === 7 ? A.SLAM : 0);
  one(m, 0, A.LEFT | A.TURN); while (!m.players[0].piece) one(m, 0, 0);
  const bx = m.players[0].piece.x; one(m, 0, 0);
  assert(m.players[0].piece.x !== bx || m.players[0].piece.rot === 1, 'buffer');
  // nobody can stall forever: spam every key except slam
  let worst = 0;
  for (let k = 0; k < 400; k++) {
    m = E.createMatch({ mode: E.MODES[k % 4], seed: k, players: [{ easy: k % 2 > 0 }, {}] });
    let born = 0, count = 0;
    while (!m.over && m.players[0].stats.pieces < 30) {
      const pressed = [A.LEFT, A.RIGHT, A.TURN, A.LEFT | A.TURN, A.RIGHT | A.TURN, 0, 0, 0][(rnd() * 8) | 0];
      one(m, 0, pressed);
      const pl = m.players[0];
      if (pl.stats.pieces !== count) { worst = Math.max(worst, m.tick - born); count = pl.stats.pieces; }
      if (!pl.piece) born = m.tick;
      check(m);
    }
  }
  console.log('longest a spammed piece stayed alive:', (worst / 60).toFixed(1), 's');
  assert(worst < 60 * 60);
  // thief: two thieves share what a poor victim can give
  m = E.createMatch({ mode: 'thief', seed: 1, players: [{}, {}, {}] });
  const fill = pl => { for (let x = 0; x < W; x++) pl.board[21 * W + x] = 11; const pc = pl.piece;
    for (let x = 3; x < 7; x++) pl.board[21 * W + x] = 0; pc.type = 1; pc.rot = 0; pc.x = 3; pc.y = 2; };
  for (let t = 0; t < 7; t++) E.step(m, []);
  fill(m.players[0]); fill(m.players[1]);
  m.players[0].clock = m.players[1].clock = 100; m.players[2].clock = 300 + 101;
  E.step(m, [{ held: 0, pressed: A.SLAM }, { held: 0, pressed: A.SLAM }]);
  assert.deepStrictEqual(m.players.map(p => p.clock), [149, 149, 300]);
  // junk: cancel, send, ready delay, rise
  m = fresh(); for (let t = 0; t < 7; t++) E.step(m, []);
  const big = pl => { for (let y = 18; y < 22; y++) for (let x = 0; x < W; x++) pl.board[y * W + x] = x === 0 ? 0 : 3;
    pl.piece = { type: 1, rot: 1, x: -2, y: 10 }; };
  big(m.players[0]);
  let ev = E.step(m, [{ held: 0, pressed: A.SLAM }]);
  assert.equal(ev.find(e => e.type === 'attack').amount, 5);
  assert.equal(m.players[1].queue[0].ready, m.tick + 120);
  for (let t = 0; t < 18; t++) E.step(m, []);
  assert.equal(m.players[0].board.filter(v => v).length, 0);
  for (let t = 0; t < 130; t++) E.step(m, []);
  ev = E.step(m, [null, { held: 0, pressed: A.SLAM }]);
  assert.equal(ev.find(e => e.type === 'junkLand').rows, 4);
  assert.equal(m.players[1].queue[0].rows, 1);
  // config errors
  for (const bad of [{}, { mode: 'x', players: [{}, {}], seed: 1 }, { mode: 'junk', players: [{}], seed: 1 }, { mode: 'junk', players: [{}, {}], seed: -1 }])
    assert.throws(() => E.createMatch(bad), RangeError);
  console.log('targeted rules ok');
}

// speed, 4 players
let total = 0, ticks = 0;
for (const mode of E.MODES) {
  const m = E.createMatch({ mode, seed: 3, players: [{}, {}, {}, {}] }), bot = randomBot();
  while (!m.over) {
    const inputs = [bot(), bot(), bot(), bot()], t0 = process.hrtime.bigint();
    E.step(m, inputs); total += Number(process.hrtime.bigint() - t0); ticks++;
  }
}
console.log(`step, 4 players: ${(total / ticks / 1e6).toFixed(4)} ms average over ${ticks} ticks`);
console.log('ALL OK');
