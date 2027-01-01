// The game's own board and pieces, and the computer player on it.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url);
const E = need('../src/core/engine.js'), Bot = need('../src/computer/bot.js');

function play(mode, levels, seed, blocks, max = 60 * 60 * 12) {
  const m = E.createMatch({ mode, seed, blocks, players: levels.map(() => ({ easy: false })) });
  const brains = levels.map(level => ({ level }));
  const before = () => JSON.stringify(m);
  while (!m.over && m.tick < max) {
    const was = m.tick % 500 === 0 ? before() : null;
    const inputs = brains.map((b, p) => Bot.think(m, p, b));
    if (was) assert.strictEqual(before(), was, 'thinking must not change the match');
    E.step(m, inputs);
    const field = m.shared || m.players[0];
    assert.ok(field.board.length === (field.cols || E.W) * E.H && field.links.length === field.board.length);
  }
  return m;
}
test('the pieces: 9 wide, what the file lists, and the simple set', () => {
  assert.deepStrictEqual([E.W, E.H - E.HIDDEN], [9, 17]);
  assert.deepStrictEqual(E.PIECES.map(p => p.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
  assert.deepStrictEqual(E.PIECES.map(p => E.cellsOf(p.id, 0).length), [4, 4, 4, 4, 4, 4, 4, 3, 3, 5, 5, 5, 5, 5, 2, 2]);
  assert.deepStrictEqual(E.PIECES.filter(p => p.plain).map(p => p.id), [2, 3, 4, 5, 8, 9]);
});
const order = Bot.LEVELS, show = process.env.SHOW;
for (const mode of E.MODES) for (const blocks of ['all', 'plain']) test(`every level plays ${mode} ${blocks} to the end`, () => {
  order.forEach((level, k) => {
    let lines = 0;
    for (const seed of [77 + k, 177 + k]) { // one game is one board, so count the rows of two
      const m = play(mode, mode === 'solo' || mode === 'climb' ? [level] : [level, order[(k + 1) % 4]], seed, blocks, 60 * 60 * (mode === 'coop' || mode === 'teamspeedy' || mode === 'solo' || mode === 'climb' ? 4 : 20));
      if (mode !== 'coop' && mode !== 'teamspeedy' && mode !== 'solo' && mode !== 'climb') assert.ok(m.over, level + ': the round ends'); // two computers together can go on for hours
      lines += m.players[0].stats.lines;
    }
    assert.ok(lines > 2, level + ' clears rows');
  });
});
test('each level beats the one below it', () => {
  for (let k = 1; k < order.length; k++) {
    let won = 0, games = 40, secs = 0;
    for (let seed = 1; seed <= games; seed++) {
      const swap = seed % 2, m = play('battle', swap ? [order[k], order[k - 1]] : [order[k - 1], order[k]], seed * 31, seed % 4 < 2 ? 'all' : 'plain');
      if (m.winner === (swap ? 0 : 1)) won++;
      secs += m.tick / 60;
    }
    if (show) console.log(order[k], 'beats', order[k - 1], won + '/' + games, Math.round(secs / games) + 's a round');
    assert.ok(won > games * 0.55, `${order[k]} beat ${order[k - 1]} only ${won} of ${games}`);
  }
});
test('it presses keys like a person: pauses, slides, corrections, both ways of dropping', () => {
  for (const level of order) {
    const m = E.createMatch({ mode: 'battle', seed: 9, blocks: 'all', players: [{ easy: false }, { easy: false }] });
    const brain = { level }, seen = { slam: 0, down: 0, slide: 0, turn: 0 }; let quick = 0, last = -99;
    while (!m.over && m.tick < 60 * 90) {
      const i = Bot.think(m, 0, brain), A = E.ACTION;
      if (i.pressed) { if (m.tick - last < 2) quick++; last = m.tick; }
      if (i.pressed & A.SLAM) seen.slam++;
      if (i.pressed & A.SOFT) seen.down++;
      if (i.pressed & (A.TURN | A.TURNL)) seen.turn++;
      if (i.held & (A.LEFT | A.RIGHT) && !i.pressed) seen.slide++;
      E.step(m, [i, { held: 0, pressed: 0 }]);
    }
    const s = m.players[0].stats, minute = s.pieces / (m.tick / 3600);
    if (show) console.log(level, Math.round(minute) + ' pieces a minute', s.lines + ' rows', JSON.stringify(seen));
    assert.strictEqual(quick, 0, level + ' presses too fast for a hand');
    if (level !== 'expert') assert.ok(seen.down > 0 && seen.slam > 0, level + ' drops in both ways');
    if (level !== 'easy') assert.ok(seen.slide > 0, level + ' holds the key for long ways');
  }
});
