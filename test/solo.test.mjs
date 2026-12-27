// Playing alone: one window, ends with the last heart, nobody wins or is aimed at.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Engine = require('../src/core/engine.js');
const Input = require('../src/core/input.js');

test('alone: the match lasts until the last heart and has no winner', () => {
  const match = Engine.createMatch({ mode: 'solo', players: 1, seed: 1, lives: 3 });
  const idle = [{ held: 0, pressed: 0 }];
  assert.equal(match.players[0].target, null);
  for (let heart = 3; heart > 0; heart--) {
    assert.equal(match.over, false);
    match.players[0].motion.doomed = true;
    Engine.step(match, idle);
  }
  assert.equal(match.over, true);
  assert.equal(match.winner, null);
  assert.equal(match.players[0].lives, 0);
});

test('alone takes one player only', () => {
  assert.throws(() => Engine.createMatch({ mode: 'solo', players: 2, seed: 1 }));
});

test('alone: both key sets move the one player', () => {
  const map = Input.keyMap(1);
  assert.equal(map.ArrowLeft.p, 0);
  assert.equal(map.KeyA.p, 0);
});
