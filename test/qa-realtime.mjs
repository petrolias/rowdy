// QA: whole matches in real time, played only with real key events / CDP touches. node test/qa-realtime.mjs [filter]
// The test hook is used only to READ the board.
import { chromium, open } from './ui-lib.mjs';
const b = await chromium.launch();
let fails = 0;
const bad = (m) => { fails++; console.log('FAIL', m); };
const KEYS = { 2: ['A', 'D'], 3: ['A', 'C', 'D'], 4: ['A', 'B', 'C', 'D'] };
const SET = {
  A: { l: 'KeyA', r: 'KeyD', t: 'KeyW', s: 'KeyE' }, B: { l: 'KeyF', r: 'KeyH', t: 'KeyT', s: 'KeyY' },
  C: { l: 'KeyJ', r: 'KeyL', t: 'KeyI', s: 'KeyO' }, D: { l: 'ArrowLeft', r: 'ArrowRight', t: 'ArrowUp', s: 'Enter' }
};

// runs in the page: pick a column and rotation for each falling piece
function plan(smart) {
  const E = window.RowdyEngine, st = window.__rowdy.state(), m = st.match;
  const out = m.players.map((p, i) => {
    if (!p.alive || !p.piece) return null;
    if (!smart[i]) return { id: p.stats.pieces, rot: 0, dx: 0 };
    let best = null;
    for (let rot = 0; rot < 4; rot++) for (let x = -2; x < 10; x++) {
      if (E.collides(p, p.piece.type, rot, x, p.piece.y)) continue;
      let y = p.piece.y; while (!E.collides(p, p.piece.type, rot, x, y + 1)) y++;
      const bd = p.board.slice();
      for (const [dx, dy] of E.cellsOf(p.piece.type, rot)) bd[(y + dy) * 10 + x + dx] = 1;
      let lines = 0, holes = 0, agg = 0, bump = 0, prev = null;
      for (let r = 0; r < 22; r++) { let f = true; for (let c = 0; c < 10; c++) if (!bd[r * 10 + c] || bd[r * 10 + c] === 10) f = false; if (f) lines++; }
      for (let c = 0; c < 10; c++) { let top = 22; for (let r = 0; r < 22; r++) if (bd[r * 10 + c]) { top = r; break; }
        for (let r = top + 1; r < 22; r++) if (!bd[r * 10 + c]) holes++;
        const h = 22 - top; agg += h; if (prev !== null) bump += Math.abs(h - prev); prev = h; }
      const score = lines * 8 - holes * 4 - agg * 0.5 - bump * 0.3;
      if (!best || score > best.score) best = { score, rot, x };
    }
    const flip = p.prank && p.prank.id === 'flip';
    return best && { id: p.stats.pieces, rot: (best.rot - p.piece.rot + 4) % 4, dx: (best.x - p.piece.x) * (flip ? -1 : 1) };
  });
  return { screen: st.screen, paused: st.paused, tick: m.tick, now: performance.now(), wins: st.wins, out, winner: m.winner };
}

// runs in the page: awning boxes never exceed the engine queue
function awnings() {
  const st = window.__rowdy.state(), m = st.match;
  if (st.screen !== 'play' || (m.mode !== 'battle' && m.mode !== 'potato')) return [];
  return m.players.map((p, i) => {
    const el = document.querySelector('.mod.p' + i + ' .coming');
    const many = el.querySelector('.many');
    const shown = many ? Number(many.textContent) : el.querySelectorAll('.box').length;
    const rows = p.queue.reduce((a, q) => a + q.rows, 0);
    const bomb = m.bomb && m.bomb.live && m.bomb.holder === i;
    return !p.alive || bomb ? null : shown > rows ? `p${i} shows ${shown} of ${rows}` : null;
  }).filter(Boolean);
}

function watchFlights() {
  const make = window.RowdyArt.createFx;
  window.__flights = [];
  window.RowdyArt.createFx = (c) => {
    const fx = make(c), fly = fx.fly;
    fx.fly = (o) => {
      const sr = document.querySelector('#stage').getBoundingClientRect();
      const centres = (sel) => [...document.querySelectorAll(sel)].map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2 - sr.left, r.top + r.height / 2 - sr.top]; });
      const near = (list, x, y) => list.findIndex(([a, c2]) => Math.hypot(a - x, c2 - y) < 3);
      window.__flights.push({ kind: o.kind, from: near(centres('.mod .win'), o.x0, o.y0), to: near(centres('.mod .awning'), o.x1, o.y1), by: o.player });
      fly(o);
    };
    return fx;
  };
}

async function run({ name, players, mode, kind, w, h, throttle = 1, raf = 0, limit = 120000, rounds = 1, seating = null }) {
  const { ctx, page, errs } = await open(b, w, h, { touch: kind === 'touch' });
  if (raf) await page.addInitScript((hz) => {
    window.requestAnimationFrame = (f) => window.setTimeout(() => f(performance.now()), 1000 / hz);
  }, raf), await page.reload(), await page.waitForTimeout(150);
  const cdp = await ctx.newCDPSession(page);
  await page.evaluate(watchFlights);
  await page.evaluate(() => {
    window.__frames = []; let last = null;
    const f = (t) => { if (last !== null) window.__frames.push(t - last); last = t; window.requestAnimationFrame(f); };
    window.requestAnimationFrame(f);
  });
  await page.evaluate((s) => window.__rowdy.start(s), { players, mode, kind, rounds, arr: seating, easy: [false, false, false, false] });
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });

  const rects = kind === 'touch' ? await page.evaluate((n) => {
    const c = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    return Array.from({ length: n }, (_, p) => {
      const q = (s) => c(document.querySelector('.mod.p' + p + ' .ctl.' + s));
      return { l: q('left'), r: q('right'), t: q('turn'), s: q('slam') };
    });
  }, players) : null;
  const tap = async (p, what) => {
    if (kind === 'keys') return page.keyboard.press(SET[KEYS[players][p]][what]);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...rects[p][what], id: p + 1 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };

  for (let p = 0; p < players; p++) await tap(p, 't');
  const started = Date.now();
  const done = Array(players).fill(-1);
  const smart = Array.from({ length: players }, (_, i) => i < 1);
  let speed = null, seg = null, last, roundsSeen = new Set(), seen = 0, awningBad = new Set();
  while (Date.now() - started < limit) {
    last = await page.evaluate(plan, smart);
    if (last.screen === 'matchEnd') break;
    if (last.screen !== 'play') { seg = null; done.fill(-1); roundsSeen.add(last.screen); await page.waitForTimeout(100); continue; }
    if (!seg) seg = { tick: last.tick, now: last.now };
    else if (last.now - seg.now > 5000 && !speed) speed = (last.tick - seg.tick) / ((last.now - seg.now) / 1000);
    for (let p = 0; p < players; p++) {
      const o = last.out[p];
      if (!o || done[p] === o.id) continue;
      done[p] = o.id;
      for (let i = 0; i < o.rot; i++) await tap(p, 't');
      for (let i = 0; i < Math.abs(o.dx); i++) await tap(p, o.dx < 0 ? 'l' : 'r');
      // weak players drop quickly so that rounds end, smart ones give the engine a moment to take the moves
      await page.waitForTimeout(110);
      await tap(p, 's');
    }
    if (++seen % 6 === 0) (await page.evaluate(awnings)).forEach((s) => awningBad.add(s));
    await page.waitForTimeout(40);
  }
  await page.waitForTimeout(700);
  const end = await page.evaluate(() => ({
    st: window.__rowdy.state(), flights: window.__flights, errors: window.__rowdy.errors,
    title: document.querySelector('#panel h2') && document.querySelector('#panel h2').textContent,
    blooms: [...document.querySelectorAll('.mod')].map((m) => m.querySelector('.pots').getAttribute('aria-label')),
    frames: (() => { const f = window.__frames.slice().sort((a, c) => a - c); return { avg: f.reduce((a, c) => a + c, 0) / f.length, p95: f[Math.floor(f.length * 0.95)], max: f[f.length - 1] }; })()
  }));
  const s = end.st, names = ['Moon', 'Volta', 'Clover', 'Fish'];
  if (s.screen !== 'matchEnd') bad(`${name}: match did not end (${s.screen}, tick ${s.match.tick})`);
  else {
    if (end.title !== 'Winner: ' + names[s.match.winner]) bad(`${name}: title ${end.title} winner ${s.match.winner}`);
    if (s.wins[s.match.winner] !== rounds) bad(`${name}: wins ${s.wins}`);
  }
  // goodies fly from a cell to the collector's own head, not from window to awning
  const wrong = end.flights.filter((f) => f.kind !== 'good' && (f.from < 0 || f.to < 0 || f.from === f.to));
  if (wrong.length) bad(`${name}: flights off window ${JSON.stringify(wrong.slice(0, 3))}`);
  if (awningBad.size) bad(`${name}: awning ${[...awningBad].slice(0, 4)}`);
  if (end.errors.length || errs.length) bad(`${name}: errors ${JSON.stringify(end.errors)} ${JSON.stringify(errs.slice(0, 3))}`);
  console.log(`${name}: ${((Date.now() - started) / 1000).toFixed(0)}s, speed ${speed ? speed.toFixed(1) : 'n/a'} ticks/s, winner ${s.match.winner}, wins ${s.wins}, pieces ${s.match.players.map((p) => p.stats.pieces)}, lines ${s.match.players.map((p) => p.stats.lines)}, flights ${end.flights.length}, frame avg ${end.frames.avg.toFixed(1)} p95 ${end.frames.p95.toFixed(1)} max ${end.frames.max.toFixed(0)}ms`);
  await ctx.close();
}

const cases = [];
for (const mode of ['battle', 'clock', 'potato']) {
  cases.push({ name: `keys-2-${mode}`, players: 2, mode, kind: 'keys', w: 1280, h: 720, rounds: 2 });
  cases.push({ name: `keys-4-${mode}`, players: 4, mode, kind: 'keys', w: 1280, h: 720 });
  cases.push({ name: `touch-2-${mode}`, players: 2, mode, kind: 'touch', w: 390, h: 844 });
  cases.push({ name: `touch-4-${mode}`, players: 4, mode, kind: 'touch', w: 768, h: 1024 });
}
cases.push({ name: 'cpu4x-keys-4-battle', players: 4, mode: 'battle', kind: 'keys', w: 1280, h: 720, throttle: 4 });
cases.push({ name: 'cpu4x-touch-4-clock', players: 4, mode: 'clock', kind: 'touch', w: 1024, h: 768, throttle: 4 });
cases.push({ name: 'raf120-keys-4-battle', players: 4, mode: 'battle', kind: 'keys', w: 1280, h: 720, raf: 120 });
cases.push({ name: 'raf30-keys-4-battle', players: 4, mode: 'battle', kind: 'keys', w: 1280, h: 720, raf: 30 });
const pick = cases.filter((c) => !process.argv[2] || new RegExp(process.argv[2]).test(c.name));
// three matches at once: each has its own page, and most of a match is waiting.
// A slowed-down processor is measured alone, so those come after, one by one.
const one = (c) => run(c).catch((e) => bad(c.name + ' ' + e.message));
const queue = pick.filter((c) => !c.throttle);
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await one(queue.shift()); }));
for (const c of pick.filter((c) => c.throttle)) await one(c);
await b.close();
console.log(fails ? fails + ' failures' : 'all real-time matches ok');
process.exit(fails ? 1 : 0);
