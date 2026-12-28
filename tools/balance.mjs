// Plays many rounds by itself and reports how the balance feels.
//   node tools/balance.mjs                                   every mode, two equal players
//   node tools/balance.mjs --mode battle --rounds 200
//   node tools/balance.mjs --mode clock --set gameTypes.clock.mechanics.cutTime.startSeconds=60     try numbers without saving them
//   a list takes commas: --set gameTypes.battle.mechanics.sendJunk.junkRowsSent.1=0,0,1,2,4 (.1 = 2 players)
//   node tools/balance.mjs --solo                            a person of each strength against each computer level
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), args = process.argv.slice(2);
const all = k => args.flatMap((a, i) => a === '--' + k ? [args[i + 1]] : []), one = (k, d) => all(k)[0] ?? d;
const B = need('../src/balance/read.js').load();
for (const s of all('set')) {
  const [path, v] = s.split('='), keys = path.split('.'), last = keys.pop();
  const at = keys.reduce((o, k) => Array.isArray(o) && isNaN(k) ? o.find(x => x.id === k) : o?.[k], B);
  if (!at || !(last in at)) throw new Error('no such number: ' + path);
  at[last] = Array.isArray(at[last]) ? v.split(',').map(Number) : Number(v);
}
const E = need('../src/core/engine.js'), Bot = need('../src/computer/bot.js');
const rounds = Number(one('rounds', 80)), levels = Bot.LEVELS;
const mid = (a, q = 0.5) => a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))];
const height = b => { const i = b.findIndex(v => v); return i < 0 ? 0 : E.H - Math.floor(i / E.W); };

function play(mode, who, seed, blocks) {
  const m = E.createMatch({ mode, seed, blocks, players: who.map(() => ({ easy: false })) });
  const brains = who.map(level => ({ level })), marks = [], hits = who.map(() => []);
  let events = 0;
  while (!m.over && m.tick < 60 * 900) {
    for (const e of E.step(m, brains.map((b, p) => Bot.think(m, p, b))) || []) {
      if (e.type === 'attack' || e.type === 'sentRows' || e.type === 'useSkill') events++;
      if (e.type === 'junkLand' || e.type === 'effectStart' || e.type === 'boom') hits[e.p].push(m.tick);
    }
    if (m.tick % 300 === 0) marks.push(m.players.map(p => (p.alive ? 0 : 99) + height(p.board) - (p.clock || 0) / 300));
  }
  const loser = m.players.findIndex((p, i) => i !== m.winner), half = marks[Math.floor(marks.length / 2)] || [0, 0];
  return { secs: m.tick / 60, winner: m.winner, behind: m.winner !== null && half[m.winner] > half[loser] + 1, events,
    hit: hits[loser].some(t => t > m.tick - 1200), done: m.over };
}
function report(mode, who, blocks) {
  const r = Array.from({ length: rounds }, (_, i) => play(mode, who, 1000 + i * 7, blocks ?? E.BLOCK_SETS[i % E.BLOCK_SETS.length].id));
  const s = r.map(x => x.secs), pc = f => Math.round(100 * r.filter(f).length / r.length) + '%';
  return { round: Math.round(mid(s)) + 's', short: Math.round(mid(s, 0.1)) + 's', long: Math.round(mid(s, 0.9)) + 's',
    'attacks/min': (r.reduce((a, x) => a + x.events / x.secs, 0) / r.length * 60).toFixed(1), 'beaten by an attack': pc(x => x.hit), comebacks: pc(x => x.behind), 'seat 1 wins': pc(x => x.winner === 0) };
}
const rows = {};
if (args.includes('--solo')) {
  for (const you of ['easy', 'normal', 'hard']) for (const cpu of levels) { const r = report(one('mode', 'battle'), [you, cpu]); rows[`you ${you}, computer ${cpu}`] = { 'you win': r['seat 1 wins'], round: r.round, comebacks: r.comebacks }; }
} else for (const mode of all('mode').length ? all('mode') : E.GAMES.filter(g => g.players[0] > 1).map(g => g.id)) for (const level of (one('level') ? [one('level')] : ['easy', 'normal', 'hard'])) rows[mode + ', two ' + level] = report(mode, [level, level]);
console.table(rows);
