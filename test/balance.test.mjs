// src/balance/balance.json can be tuned freely; this only catches numbers that cannot work.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const B = createRequire(import.meta.url)('../src/balance/read.js').load();
const game = name => B.gameTypes.find(g => g.id === name).mechanics;
test('every skill has a chance to turn up', () => {
  for (const id of ['bomb', 'rush', 'cloud', 'press', 'boomerang', 'clock']) assert.ok(B.common.skills[id].weight > 0, id);
});
test('clearing more rows is never worth less', () => {
  const byPlayers = [game('battle').sendJunk.junkRowsSent, game('clock').cutTime.rivalSecondsCut, game('potato').hotPotato.rivalFuseSecondsCut];
  for (const lists of byPlayers) { assert.strictEqual(lists.length, 4); assert.strictEqual(lists[0], null); }
  for (const list of [...byPlayers.flatMap(lists => lists.slice(1)), B.common.score.rowPoints]) {
    assert.strictEqual(list.length, 5); assert.strictEqual(list[0], 0);
    for (let i = 1; i < 5; i++) assert.ok(list[i] >= list[i - 1]);
  }
});
test('battle: one row sent for each row cleared, four at once send two', () => {
  for (const list of game('battle').sendJunk.junkRowsSent.slice(1)) assert.deepStrictEqual(list, [0, 1, 1, 1, 2]);
});
test('together: the team has a goal of rows, a whole number', () => {
  assert.ok(Number.isInteger(game('coop').sharedBoard.goalRows) && game('coop').sharedBoard.goalRows > 0);
});
test('together widths grow with the people, two players as before', () => {
  assert.deepStrictEqual(game('coop').sharedBoard.columns, [14, 14, 21, 28]);
  assert.deepStrictEqual(game('teamspeedy').sharedBoard.columns, [14, 14, 21, 28]);
});
test('junk fits in the board, and pieces get faster', () => {
  for (const g of B.gameTypes) assert.strictEqual(typeof g.sameBricksForAll, 'boolean', g.id);
  assert.ok(Number.isInteger(B.common.junkMaxWidth) && B.common.junkMaxWidth >= 1 && B.common.junkMaxWidth < 9);
  assert.ok(B.common.fall.levelTimeFactor > 0.5 && B.common.fall.levelTimeFactor < 1 && B.common.fall.fastestSecondsPerRow < B.common.fall.secondsPerRow);
});
test('every computer level is at least as quick as the one before', () => {
  const l = Object.values(B.computer);
  assert.deepStrictEqual(Object.keys(B.computer), ['easy', 'normal', 'hard', 'expert']);
  for (const one of l) for (const k of ['look', 'press', 'check']) assert.ok(one[k][0] > 0 && one[k][0] <= one[k][1]);
  for (let i = 1; i < l.length; i++) { assert.ok(l[i].look[1] <= l[i - 1].look[1]); assert.ok(l[i].wobble <= l[i - 1].wobble); }
});
