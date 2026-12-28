// Random play with skills and score: nothing breaks and a replay gives the same match.
// FUZZ=n sets the number of fuzz rounds per mode/players (default 10, played three times over).
import { test } from 'node:test';
import assert from 'node:assert';
import { isMainThread } from 'node:worker_threads';
import { E } from './board.mjs';
import { sideBySide } from './pool.mjs';

const { W, H, ACTION: A } = E;
const CELLS = W * H, ROUNDS = Math.max(1, +(process.env.FUZZ || 10));
const press = bits => ({ held: 0, pressed: bits });
const rowsOf = q => q.reduce((a, e) => a + e.rows, 0);

const SEEN = {};
const NEW = ['gotSkill', 'useSkill', 'effectStart', 'effectEnd', 'boomerang', 'bomb', 'out', 'blocked:junk'];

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
    const id = pl.stats.pieces + ':' + pl.boardRev;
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
      else if (g || pl.links[c]) assert.fail(`goodie or link on an empty cell ${c}`);
      assert.ok(g === 0 || E.SKILLS.some(s => s.id === g), 'skill ' + g);
    }
    const s = pl.stats;
    for (const k in s) if (!(Number.isInteger(s[k]) && s[k] >= 0)) assert.fail(`stats.${k}=${s[k]}`);
    assert.strictEqual(filled, s.cellsLocked + s.cellsAdded - s.cellsRemoved, 'cell accounting');
    assert.strictEqual(s.created, s.landed + s.blocked + s.voided + rowsOf(pl.queue), 'junk accounting ' + i);
    assert.ok(pl.pocket.length <= 3 && pl.pocket.every(id => E.SKILLS.some(s => s.id === id)), 'pocket');
    assert.ok(Number.isInteger(pl.score) && pl.score >= scores[i], 'score fell');
    scores[i] = pl.score;
    assert.strictEqual(pl.next.length, 2);
    assert.strictEqual(pl.nextGoods.length, 2);
    if (m.mode === 'clock' && pl.alive) assert.ok(pl.clock > 0);
  });
  for (const e of ev) {
    SEEN[e.type] = 1;
    if (e.type === 'blocked') SEEN['blocked:' + e.kind] = 1;
    if (e.type === 'attack' || e.type === 'sentRows') assert.ok(e.to !== e.p && m.players[e.to], 'attack target');
  }
}

const cases = [];
for (const mode of ['battle', 'clock', 'potato']) for (const count of [2, 3, 4]) cases.push({ mode, count });
sideBySide(import.meta.url, cases, ({ mode, count }) => `fuzz ${mode} ${count}p x${3 * ROUNDS}`, ({ mode, count }) => {
  for (let round = 0; round < 3 * ROUNDS; round++) {
    let s = (Math.imul(round * 36 + E.MODES.indexOf(mode) * 9 + count * 3 + 1, 2654435761)) >>> 0;
    const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
    const seed = (rnd() * 4294967296) >>> 0;
    const config = { mode, seed, players: Array.from({ length: count }, (_, i) => ({ easy: i === 1 && round % 2 === 1 })) };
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
      err.message = `[${mode} ${count}p round ${round} seed ${seed} tick ${m.tick}] ${err.message}`;
      throw err;
    }
  }
  return SEEN;
}, seen => Object.assign(SEEN, seen));
if (isMainThread) test('every new event occurred', () => {
  assert.deepStrictEqual(NEW.filter(k => !SEEN[k]), []);
});
