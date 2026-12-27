// Quick look at many whole rounds, with the computer in every seat: node test/engine.smoke.mjs [rounds]
import { createRequire } from 'node:module';
import assert from 'node:assert';
const need = createRequire(import.meta.url);
const E = need('../src/core/engine.js'), Bot = need('../src/computer/bot.js');
const ROUNDS = +(process.argv[2] || 20), MAX = 60 * 60 * 10;

for (const mode of E.MODES) {
  let ticks = 0, over = 0;
  for (let r = 0; r < ROUNDS; r++) {
    const seats = mode === 'coop' ? 2 : 2 + r % 3;
    const m = E.createMatch({ mode, seed: r * 977 + 1, blocks: r % 2 ? 'all' : 'plain', lives: 1 + r % 3, players: seats });
    const brains = m.players.map((_, i) => ({ level: Bot.LEVELS[(r + i) % 4] }));
    while (!m.over && m.tick < MAX) E.step(m, brains.map((b, p) => Bot.think(m, p, b)));
    assert.deepStrictEqual(JSON.parse(JSON.stringify(m)), m);
    ticks += m.tick;
    over += m.over ? 1 : 0;
  }
  console.log(mode.padEnd(7), `${over}/${ROUNDS} ended, ${Math.round(ticks / ROUNDS / 60)}s on average`);
}
