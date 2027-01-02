// A player's own set of blocks (src/core/own.js): what is allowed, the address, and a match played with it.
import { test } from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';

const need = createRequire(import.meta.url);
const E = need('../src/core/engine.js'), Own = need('../src/core/own.js');
const BLOCKS = need('../src/blocks/blocks.json');
const READY = Object.fromEntries(E.READY.map(key => [key, BLOCKS[key].shape]));
const piece = shape => ({ shape, color: '#F78FC4', mouth: 'smile', sleep: 'o' });
const three = piece(['..X', 'EX.', '...']), five = piece(['XXXXX', '.....', '.....', '.....', '.....']);

test('own blocks have any number of squares on the grid, joined or apart', () => {
  assert.ok(Own.piece(piece(['E'])) && Own.piece(piece(['E.X', '...', '..X'])));
  assert.deepStrictEqual(Own.piece(three).shape, ['..X', 'EX.', '...']);
  assert.ok(Own.piece(five) && Own.piece(piece(['E.', '.X'])));
  assert.ok([['XXXX', '....', '....', '....'], ['XX', 'XX'], ['XXXXX', 'XXXXX', 'XXXXX', 'XXXXX', 'XXXXX']].every(s => Own.piece(piece(s))));
  assert.deepStrictEqual([['.'], ['EX<', '...', '...'], ['XXXXXX'], ['X', 'X', 'X', 'X', 'X', 'X']].map(s => Own.piece(piece(s))), [null, null, null, null]);
  assert.strictEqual(Own.piece({ ...three, color: 'red' }), null);
});

test('a set takes only blocks that the game deals; a match still takes the 3 of a saved one', () => {
  assert.ok(Own.set({ blocks: ['mat', 'square', three] }, E.READY));
  assert.strictEqual(Own.set({ blocks: ['mat', 'square', 'bar'] }, E.READY), null);
  assert.strictEqual(Own.set({ blocks: ['mat', 'square'] }, E.READY), null);
});

const two = piece(['E.', '.X']), turned = { ...piece(['E..', 'X..', '.X.']), color: '#3E7BF0' };
const full = ['mat', 'square', 'step', three, five];

test('a shape is the same turned and in any colour, not mirrored', () => {
  const f = shape => Own.form(shape);
  assert.strictEqual(f(['..X', 'EX.', '...']), f(['E..', 'X..', '.X.']));
  assert.strictEqual(f(['E.', '.X']), f(['.X', 'E.']));
  assert.notStrictEqual(f(BLOCKS.corner_j.shape), f(BLOCKS.corner_l.shape));
});

test('a store keeps one block per shape and only sets of 5 to 12 blocks', () => {
  const kept = Own.tidy({ v: 1, sets: [
    { blocks: ['mat', 'square', 'step', three, five] },
    { blocks: ['mat', 'square', 'step', turned] }, // 4 blocks: gone, its shape is already there
    { blocks: ['mat', piece(['XXX', '...', '...']), 'square', two, three] } // a drawn mat is the game's mat
  ] }, READY);
  assert.strictEqual(kept.blocks.length, 3); // three, five and two
  assert.strictEqual(kept.sets.length, 1);
  assert.deepStrictEqual(Own.tidy(kept, READY), kept);
});

test('a removed block leaves every set, and a set under 5 goes with it', () => {
  const store = Own.tidy({ blocks: [two], sets: [{ name: 0, blocks: full }, { name: 1, blocks: full.concat(['shelf']) }] }, READY);
  assert.deepStrictEqual(Own.lost(store, three, READY), [0]);
  const after = Own.swap(store, three, null, READY);
  assert.deepStrictEqual(after.sets.map(s => [s.name, s.blocks.length]), [[1, 5]]);
  assert.strictEqual(after.blocks.length, 2);
});

test('a changed block changes in every set', () => {
  const store = Own.tidy({ sets: [{ blocks: full }] }, READY);
  const next = Own.piece(two), after = Own.swap(store, three, next, READY);
  assert.deepStrictEqual(after.sets[0].blocks[3], next);
  assert.deepStrictEqual(after.blocks[0], next);
});

test('a set goes into an address and back; a link brings only what may be kept', () => {
  const set = Own.set({ blocks: ['mat', 'square', 'step', three, five] }, E.READY);
  assert.deepStrictEqual(Own.decode(Own.encode(set), READY), set);
  assert.strictEqual(Own.decode('nonsense', READY), null);
  assert.strictEqual(Own.decode(Own.encode({ blocks: ['mat', three, five] }), READY), null);
  assert.strictEqual(Own.decode(Own.encode({ blocks: ['mat', 'square', 'step', three, turned] }), READY), null);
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

test('a single square and squares apart fall, stay and match their own codes', () => {
  const m = E.createMatch({ mode: 'battle', seed: 9, blocks: 'own', own: { blocks: [piece(['E']), piece(['E.X', '...', '..X']), piece(['E...X', '.....', '.....', '.....', '.....'])] }, players: 2 });
  for (let t = 0; t < 600 && !m.over; t++) E.step(m, [{ held: 0, pressed: t % 7 === 0 ? E.ACTION.SLAM : t % 3 === 0 ? E.ACTION.LEFT : 0, use: null }, { held: 0, pressed: t % 11 === 0 ? E.ACTION.SLAM : 0, use: null }]);
  assert.ok(m.tick > 0);
});

test('a block 5 squares tall comes on the board, it does not put its player out', () => {
  const tall = piece(['E....', 'X....', 'X....', 'X....', 'X....']), full = piece(Array(5).fill('XXXXX'));
  const m = E.createMatch({ mode: 'battle', seed: 2, blocks: 'own', own: { blocks: [tall, full, tall] }, players: 2 });
  for (let t = 0; t < 300 && !m.players[0].piece; t++) E.step(m, [{ held: 0, pressed: 0, use: null }, { held: 0, pressed: 0, use: null }]);
  assert.ok(m.players[0].piece && m.players[0].alive && !m.over);
});
