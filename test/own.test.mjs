// A player's own set of blocks (src/core/own.js): what is allowed, the address, and a match played with it.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';

const need = createRequire(import.meta.url);
const E = need('../src/core/engine.js'), Own = need('../src/core/own.js');
const piece = shape => ({ shape, color: '#F78FC4', mouth: 'smile', sleep: 'o' });
const three = piece(['..X', 'EX.', '...']), five = piece(['XXXXX', '.....', '.....', '.....', '.....']);

test('own blocks have 2, 3 or 5 squares that touch, never 4', () => {
  assert.deepStrictEqual(Own.piece(three).shape, ['..X', 'EX.', '...']);
  assert.ok(Own.piece(five) && Own.piece(piece(['E.', '.X'])));
  assert.deepStrictEqual([['XXXX', '....', '....', '....'], ['XX', 'XX'], ['E'], ['X.X', '...', '...'], ['EX<', '...', '...']].map(s => Own.piece(piece(s))), [null, null, null, null, null]);
  assert.strictEqual(Own.piece({ ...three, color: 'red' }), null);
});

test('a set takes only blocks that the game deals', () => {
  assert.ok(Own.set({ blocks: ['mat', 'square', three] }, E.READY));
  assert.strictEqual(Own.set({ blocks: ['mat', 'square', 'bar'] }, E.READY), null);
  assert.strictEqual(Own.set({ blocks: ['mat', 'square'] }, E.READY), null);
});

test('a set goes into an address and back', () => {
  const set = Own.set({ blocks: ['mat', three, five] }, E.READY);
  assert.deepStrictEqual(Own.decode(Own.encode(set), E.READY), set);
  assert.strictEqual(Own.decode('nonsense', E.READY), null);
});

test('a match with an own set deals only its blocks, and a saved one goes on the same', () => {
  const m = E.createMatch({ mode: 'battle', seed: 5, blocks: 'own', own: { blocks: ['mat', three, five] }, players: 2 });
  assert.strictEqual(m.blocks, 'own');
  const dealt = E.setOf('own').blocks, seen = new Set();
  const slam = t => [{ held: 0, pressed: t % 9 ? 0 : E.ACTION.SLAM, use: null }, { held: 0, pressed: 0, use: null }];
  for (let t = 0; t < 300; t++) { E.step(m, slam(t)); m.players.forEach(p => p.next.forEach(type => seen.add(type))); }
  assert.ok([...seen].every(type => dealt.includes(type)));
  const saved = JSON.parse(JSON.stringify(m));
  E.createMatch({ mode: 'battle', seed: 1, blocks: 'own', own: { blocks: ['square', 'mat', 'step'] }, players: 2 }); // another set in between
  E.upgrade(saved);
  for (let t = 300; t < 400; t++) E.step(saved, slam(t));
  assert.ok(saved.players[0].next.every(type => [8, 27, 28].includes(type)));
});

test('a match that asks for an own set without one gets a set of the game', () => {
  assert.strictEqual(E.createMatch({ mode: 'battle', seed: 5, blocks: 'own', players: 2 }).blocks, E.BLOCK_SETS[1].id);
});
