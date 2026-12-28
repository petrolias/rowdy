// Beat the clock and Hot potato: simple with Bricks (the clock only in its own game), everything with Rowdy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { rules } from '../src/files.mjs';

const require = createRequire(import.meta.url);
for (const f of rules) if (!f.endsWith('.json')) require('../src/' + f);
const Engine = globalThis.RowdyEngine;

function dealt(mode, blocks) {
  const match = Engine.createMatch({ mode, blocks, players: [{}, {}], seed: 3 });
  const seen = new Set();
  for (let seed = 1; seed < 40; seed++) {
    const m = Engine.createMatch({ mode, blocks, players: [{}, {}], seed });
    for (let t = 0; t < 4000 && !m.over; t++) {
      Engine.step(m, [{ drop: t % 8 === 0 }, { drop: t % 8 === 0 }]);
      for (const p of m.players) for (const g of p.nextGoods) if (g) seen.add(g.id);
    }
  }
  return { match, seen };
}

for (const mode of ['clock', 'potato']) {
  const simple = mode === 'clock' ? ['bomb', 'clock'] : ['bomb'];
  test(mode + ' with Bricks hands out only ' + simple.join(' and '), () => assert.deepEqual([...dealt(mode, 'plain').seen].sort(), simple));
  test(mode + ' with Rowdy hands out the other skills too', () => {
    const { seen } = dealt(mode, 'all');
    for (const id of ['bomb', 'rush', 'cloud', 'press', 'boomerang', ...(mode === 'clock' ? ['clock'] : [])]) assert.ok(seen.has(id), id);
  });
}


// Who gets the potato of player 0 when player 0 clears a row (a bar dropped into the only gap).
function thrownTo(blocks, seed, out = []) {
  const m = Engine.createMatch({ mode: 'potato', blocks, players: [{}, {}, {}, {}], seed, skills: false });
  for (let t = 0; t < 8; t++) Engine.step(m, []);
  out.forEach(p => { m.players[p].alive = false; m.players[p].piece = null; });
  m.bomb = { live: true, holder: 0, fuse: 600, booms: 0, nextTick: 0 };
  const p = m.players[0];
  p.board.fill(0);
  for (let x = 1; x < Engine.W; x++) p.board[(Engine.H - 1) * Engine.W + x] = 1;
  p.piece = { type: 1, rot: 1, x: -2, y: 6, good: null };
  Engine.step(m, [{ pressed: Engine.ACTION.SLAM, held: 0 }]);
  return m.bomb.holder;
}
const holders = (blocks, out) => [...new Set(Array.from({ length: 60 }, (_, i) => thrownTo(blocks, i + 1, out)))].sort();

test('potato with Bricks goes to the next player', () => {
  assert.deepEqual(holders('plain'), [1]);
  assert.deepEqual(holders('plain', [1]), [2]);
});
test('potato with Rowdy goes to any other player who is still in', () => {
  assert.deepEqual(holders('all'), [1, 2, 3]);
  assert.deepEqual(holders('all', [2]), [1, 3]);
});
test('potato with Rowdy: the same seed throws the same way', () => {
  for (let seed = 1; seed < 10; seed++) assert.equal(thrownTo('all', seed), thrownTo('all', seed));
});
