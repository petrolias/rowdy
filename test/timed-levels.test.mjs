// Speedy and Team Speedy: a level every minute, or at once with enough rows.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const Engine = createRequire(import.meta.url)('../src/core/engine.js');

for (const [mode, players, need] of [['solo', 1, 5], ['teamspeedy', 2, 10]]) {
  test(`${mode}: time or rows bring the next level, and both start again`, () => {
    const match = Engine.createMatch({ mode, players, seed: 1 });
    const idle = Array(players).fill({ held: 0, pressed: 0 });
    const clear = (n) => { if (match.shared) match.rows += n; else match.players[0].stats.lines += n; };
    const empty = () => (match.shared || match.players[0]).board.fill(0);
    const run = (ticks) => { for (let i = 0; i < ticks; i++) { empty(); Engine.step(match, idle); } };

    run(60 * 60 - 1);
    assert.equal(match.level, 0);
    run(1);
    assert.equal(match.level, 1);

    run(600);
    clear(need - 1);
    run(1);
    assert.equal(match.level, 1);
    clear(1);
    const events = Engine.step(match, idle);
    assert.equal(match.level, 2);
    assert.ok(events.some(e => e.type === 'levelUp' && e.level === 2));

    run(60 * 60 - 1);
    assert.equal(match.level, 2);
    run(1);
    assert.equal(match.level, 3);
  });
}
