// src/gameplay/balance.js can be tuned freely; this only catches numbers that cannot work.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const B = createRequire(import.meta.url)('../src/gameplay/balance.js');
test('goodie chances add up to 100', () => assert.strictEqual(Object.values(B.goodies.chance).reduce((a, b) => a + b, 0), 100));
test('clearing more rows is never worth less', () => {
  for (const list of [B.junk.rows, B.thief.steal, B.score.rows]) {
    assert.strictEqual(list.length, 5); assert.strictEqual(list[0], 0);
    for (let i = 1; i < 5; i++) assert.ok(list[i] >= list[i - 1]);
  }
});
test('a load fits in the board, and pieces get faster', () => {
  assert.ok(B.junk.load.every(w => Number.isInteger(w) && w >= 1 && w < 9));
  assert.ok(B.fall.faster > 0.5 && B.fall.faster < 1 && B.fall.fastest < B.fall.row);
});
test('every computer level is at least as quick as the one before', () => {
  const l = Object.values(B.computer);
  assert.deepStrictEqual(Object.keys(B.computer), ['easy', 'normal', 'hard', 'expert']);
  for (const one of l) for (const k of ['look', 'press', 'check']) assert.ok(one[k][0] > 0 && one[k][0] <= one[k][1]);
  for (let i = 1; i < l.length; i++) { assert.ok(l[i].look[1] <= l[i - 1].look[1]); assert.ok(l[i].wobble <= l[i - 1].wobble); }
});
