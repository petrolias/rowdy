// The game's own board and pieces, and the computer player on it.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url);
const E = need('../src/engine.js'), Bot = need('../src/bot.js');

function play(mode, easy, seed, blocks, max = 60 * 60 * 8) {
  const m = E.createMatch({ mode, seed, blocks, goodies: true, lives: 1, players: easy.map(e => ({ easy: e })) });
  const brains = easy.map(() => ({}));
  const before = () => JSON.stringify(m);
  while (!m.over && m.tick < max) {
    const was = m.tick % 500 === 0 ? before() : null;
    const inputs = brains.map((b, p) => Bot.think(m, p, b));
    if (was) assert.strictEqual(before(), was, 'thinking must not change the match');
    E.step(m, inputs);
    for (const pl of m.players) assert.ok(pl.board.length === E.W * E.H && pl.links.length === E.W * E.H);
  }
  return m;
}
test('the pieces: 9 wide, own shapes, none of the seven four-square ones except square and corners', () => {
  assert.deepStrictEqual([E.W, E.H - E.HIDDEN], [9, 17]);
  const size = t => E.cellsOf(t, 0).length;
  assert.deepStrictEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map(size), [3, 4, 5, 5, 5, 4, 4, 3, 5]);
});
test('the plain set only deals its six shapes', () => {
  const m = play('junk', [false, false], 5, 'plain', 1);
  const seen = new Set(m.players[0].bag.concat(m.players[0].next, m.players[0].piece.type));
  assert.ok([...seen].every(t => [1, 2, 4, 6, 7, 8].includes(t)));
});
const all = [];
for (const mode of E.MODES) for (const blocks of ['all', 'plain']) test(`computer plays ${mode} ${blocks}`, () => {
  for (let seed = 1; seed <= 6; seed++) {
    const m = play(mode, [false, true], seed * 77, blocks);
    assert.ok(m.over, 'the round ends');
    all.push([mode, blocks, m.tick / 60 | 0, m.winner, m.players.map(p => p.stats.lines + '/' + p.stats.pieces).join(' ')]);
    assert.ok(m.players[0].stats.lines > 5, 'it clears rows');
  }
});
test('normal beats easy most of the time', () => {
  const won = all.filter(r => r[3] === 0).length;
  if (process.env.SHOW) console.log(all.map(r => r.join(' ')).join('\n'));
  assert.ok(won >= all.length * 0.7, won + ' of ' + all.length);
});
