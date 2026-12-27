// Beat the clock and Hot potato: simple with Bricks (the clock only in its own game), everything with Rowdy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { rules } from '../src/files.mjs';

const require = createRequire(import.meta.url);
for (const f of rules) require('../src/' + f);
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

