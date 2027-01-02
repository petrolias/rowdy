// The golden replay: which matches are played, how they are compared, and (run directly) writing golden.json.
// node test/replay/record.mjs   -- only when the owner has changed numbers or rules. Never to make a refactor pass.
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const need = createRequire(import.meta.url);
export const E = need('../../src/core/engine.js');
const Bot = need('../../src/computer/bot.js');

export const EVERY = 300; // ticks between two hashes
const PLAYER = ['board', 'links', 'goods', 'pocket', 'next', 'nextGoods', 'piece', 'queue', 'score', 'clock', 'alive', 'place',
  'state', 'timer', 'target', 'streak', 'rngPiece', 'rngHole'];
const SHARED = ['board', 'links', 'goods', 'pocket', 'cols', 'clearRows', 'timer', 'clearBy', 'hooked'];
const pick = (from, keys) => from && Object.fromEntries(keys.map(k => [k, from[k]]));

// What a match is, as far as the rules go. When a later step renames a state key, change only this function:
// the stored hashes never change.
export function view(match) {
  return {
    ...pick(match, ['tick', 'level', 'over', 'winner', 'squeeze', 'score', 'rows', 'rngMode']),
    bomb: pick(match.bomb || null, ['live', 'holder', 'fuse', 'booms', 'nextTick']),
    shared: pick(match.shared, SHARED),
    players: match.players.map(p => ({
      ...pick(p, PLAYER),
      rngGood: p.motion.rngGood,
      effects: Object.fromEntries(Object.entries(p.effects).filter(([, e]) => e)),
      stats: pick(p.stats, ['pieces', 'lines', 'sent', 'blocked', 'landed', 'voided', 'created', 'bestStreak', 'cellsLocked', 'cellsAdded', 'cellsRemoved'])
    }))
  };
}

// keys in order, so that only values count
const stable = v => JSON.stringify(v, (_, x) => x && typeof x === 'object' && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x);
const hasher = () => createHash('sha1');
const hashOf = text => hasher().update(text).digest('hex').slice(0, 16);

// A saved match comes back as the screens give it back: through JSON, and old saved values mapped.
export const load = saved => E.upgrade(JSON.parse(JSON.stringify(saved)));

// Plays on until `cap`. inputsAt(match) gives the inputs of one tick; saw(match, events) may watch.
function play(match, cap, inputsAt, saw) {
  const events = hasher(), hashes = [];
  while (!match.over && match.tick < cap) {
    const inputs = inputsAt(match);
    const before = saw && saw.before(match);
    const out = E.step(match, inputs);
    if (out.length) events.update(match.tick + stable(out));
    if (saw) saw.after(match, out, before);
    if (match.tick % EVERY === 0) hashes.push(hashOf(stable(view(match))));
  }
  return { ticks: match.tick, hashes, end: hashOf(stable(view(match))), events: events.digest('hex').slice(0, 16) };
}

// stored inputs: [tick, player, held, pressed, use (or -1), how many ticks in a row (left out when 1)]
function unpack(rows) {
  const at = new Map();
  for (const [tick, p, held, pressed, use, n = 1] of rows) {
    for (let t = tick; t < tick + n; t++) at.set(t * 4 + p, { held, pressed, use: use < 0 ? null : use });
  }
  const none = { held: 0, pressed: 0, use: null };
  return match => match.players.map((_, p) => at.get((match.tick + 1) * 4 + p) || none);
}
function packer() {
  const rows = [], last = [];
  return {
    rows,
    add(tick, p, { held, pressed, use }) {
      if (!held && !pressed && use === null) return;
      const u = use === null ? -1 : use, row = last[p];
      const n = row && (row[5] || 1);
      if (row && row[0] + n === tick && row[2] === held && row[3] === pressed && row[4] === u) row[5] = n + 1;
      else rows.push(last[p] = [tick, p, held, pressed, u]);
    }
  };
}

const botsOf = levels => { const brains = levels.map(level => ({ level })); return match => brains.map((b, p) => Bot.think(match, p, b)); };

// presses at random, the same every time: for what the computer players hardly ever do
function masher(seed) {
  let s = seed >>> 0;
  const rnd = n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 9) % n; };
  const held = [0, 0, 0, 0];
  return match => match.players.map((_, p) => {
    let pressed = 0;
    if (rnd(12) === 0) { const keys = [0, 1, 2, 4, 8, 16, 64][rnd(7)]; pressed = keys & ~held[p]; held[p] = keys & 7; }
    return { held: held[p], pressed, use: rnd(90) === 0 ? rnd(3) : null };
  });
}

// Which of the things that must happen did happen.
export function watcher() {
  const got = new Set();
  return {
    got,
    before: match => ({
      // skills about to be collected, and the free places for them
      full: (match.shared ? [[match.shared, match.shared.timer]] : match.players.map(p => [p, p.state === 'clearing' && p.timer]))
        .filter(([f, t]) => t === 1 && f.clearRows.length).some(([f]) => {
          const cols = f.cols || E.W;
          return f.clearRows.reduce((n, y) => n + f.goods.slice(y * cols, (y + 1) * cols).filter(Boolean).length, 0) > 3 - f.pocket.length;
        }),
      hooked: match.shared && match.shared.hooked,
      y: match.players.map(p => p.piece && p.piece.y)
    }),
    after(match, events, before) {
      if (before.full) got.add('fullPocket');
      // hooked pieces waited long enough and all moved down together
      if (match.shared && before.hooked === 29 && match.shared.hooked === 0 && match.players.filter((p, i) => p.piece && p.piece.y === before.y[i] + 1).length > 1) got.add('unhook');
      for (const e of events) {
        if (e.type === 'useSkill') got.add('use ' + e.id);
        else if (e.type === 'boomerang') got.add(e.id === 'potato' ? 'boomerang potato' : 'boomerang skill');
        else if (e.type === 'matchEnd') got.add(e.winner === null ? 'tie' : 'win');
        else if (e.type === 'boom' || e.type === 'squeezeStart' || e.type === 'ceilingStart') got.add(e.type);
      }
    }
  };
}
// only the skills the games hand out; rush, press and boomerang are in no game now (skills.test.mjs still tries them)
export const WANTED = ['use bomb', 'use cloud', 'use clock', 'boom',
  'squeezeStart', 'ceilingStart', 'unhook', 'fullPocket', 'win'];

// Replays one stored case. `bot` is true when the computer played it: then it must press the same again.
export function replay(c) {
  const watch = watcher(), stored = unpack(c.inputs), think = c.bots && botsOf(c.bots);
  const botDiffers = [];
  const result = play(E.createMatch(c.config), c.cap, match => {
    const inputs = stored(match);
    if (think) think(match).forEach((i, p) => {
      if (!botDiffers.length && stable(i) !== stable(inputs[p])) botDiffers.push(`tick ${match.tick + 1} player ${p}: ${stable(i)} not ${stable(inputs[p])}`);
    });
    return inputs;
  }, watch);
  return { ...result, bot: botDiffers[0] || null, got: [...watch.got] };
}

// Goes on with a match saved in the middle of case `c`.
export const resume = (saved, c) => play(load(saved.match), c.cap, unpack(c.inputs));

// ---------- recording ----------

const LEVELS = ['easy', 'normal', 'hard', 'expert'];
const MINUTE = 3600;
// name, mode, blocks, players, seed, and what is special
function cases() {
  const list = [];
  const add = (mode, blocks, count, seed, more = {}) => {
    const k = list.length;
    const config = { mode, seed, blocks, players: Array.from({ length: count }, (_, p) => ({ easy: !!more.easy && p % 2 === 0 })) };
    if (more.skills === false) config.skills = false;
    const made = { name: `${k} ${mode} ${blocks} ${count}p${more.mash ? ' mashed' : ''}${more.easy ? ' easy' : ''}${more.skills === false ? ' no skills' : ''}`,
      config, cap: more.cap || 110 * 60 };
    if (more.mash) made.mash = more.mash;
    else made.bots = more.levels || config.players.map((_, p) => LEVELS[(k + p * 3 + 2) % 4]);
    list.push(made);
  };
  let seed = 1000;
  for (const blocks of ['all', 'plain']) {
    for (const mode of ['battle', 'clock', 'potato']) for (const n of [2, 3, 4]) add(mode, blocks, n, seed += 37);
    for (const n of [1, 2, 3, 4]) add('coop', blocks, n, seed += 37, { cap: n > 2 ? MINUTE : 110 * 60 });
    add('solo', blocks, 1, seed += 37);
  }
  add('battle', 'all', 2, 5, { easy: true });
  add('clock', 'all', 3, 6, { easy: true });
  add('potato', 'plain', 2, 7, { easy: true });
  add('battle', 'all', 3, 8, { skills: false });
  add('coop', 'all', 4, 9, { mash: 91 });
  add('coop', 'plain', 3, 10, { mash: 92 });
  add('battle', 'all', 2, 11, { mash: 93 });
  add('potato', 'all', 4, 12, { mash: 94 });
  add('coop', 'all', 2, 11, { levels: ['expert', 'easy'] }); // these two get their pieces hooked
  add('coop', 'all', 3, 3, { levels: ['normal', 'hard', 'expert'] });
  return list;
}

function record(c) {
  const inputs = packer(), drive = c.mash ? masher(c.mash) : botsOf(c.bots), watch = watcher();
  const result = play(E.createMatch(c.config), c.cap, match => {
    const now = drive(match);
    now.forEach((i, p) => inputs.add(match.tick + 1, p, i));
    return now;
  }, watch);
  return { got: watch.got, stored: { name: c.name, config: c.config, cap: c.cap, bots: c.bots, ...result, inputs: inputs.rows } };
}

// The match of case `c` as it is at `tick`, as a save would keep it, and what must follow.
function save(c, tick) {
  const match = E.createMatch(c.config), stored = unpack(c.inputs);
  while (match.tick < tick && !match.over) E.step(match, stored(match));
  if (match.over) throw new Error(c.name + ' is over before tick ' + tick);
  const saved = { from: c.name, match: load(match) };
  return { ...saved, ...resume(saved, c) };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const seen = new Set(), played = cases().map(c => { const r = record(c); r.got.forEach(g => seen.add(g)); return r.stored; });
  const missing = WANTED.filter(w => !seen.has(w));
  if (missing.length) throw new Error('no match shows: ' + missing.join(', '));
  // saved mid-game, one per mode and both block sets
  const pick = start => played.find(c => c.name.replace(/^\d+ /, '').startsWith(start));
  const saved = ['battle all 3p', 'clock plain 3p', 'potato all 3p', 'potato plain 2p', 'coop all 2p', 'solo plain 1p']
    .map(start => { const c = pick(start); return save(c, Math.min(2400, c.ticks >> 1)); });
  const lines = list => list.map(x => JSON.stringify(x)).join(',\n');
  // the matches saved before the block sets had ids are kept as they are: they only check that old saves still load
  const legacy = JSON.parse(readFileSync(new URL('golden.json', import.meta.url), 'utf8')).legacy;
  writeFileSync(new URL('golden.json', import.meta.url), `{"cases":[\n${lines(played)}\n],\n"saved":[\n${lines(saved)}\n],\n"legacy":[\n${lines(legacy)}\n]}\n`);
  console.log(`${played.length} matches, ${saved.length} saved`);
}
