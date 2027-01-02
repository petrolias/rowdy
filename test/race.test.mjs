// Race: nobody can hurt anybody; the time or the finish level ends it, and the most points win.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Engine = require('../src/core/engine.js');

const race = (players = 2, choices) => Engine.createMatch({ mode: 'race', players, seed: 1, choices });
const idle = match => match.players.map(() => ({ held: 0, pressed: 0 }));
const step = match => Engine.step(match, idle(match));
const game = Engine.GAMES.find(g => g.id === 'race');
const offer = key => game.choices.find(c => c.key === key);

test('race: two to four players, and the skills are the bomb and the cloud', () => {
  assert.throws(() => race(1));
  assert.equal(race(4).players.length, 4);
  for (const skills of Object.values(game.skills)) assert.deepEqual(skills, ['bomb', 'cloud']);
});

test('race: without a choice the marked numbers are used, and a number that is not offered counts as none', () => {
  for (const choices of [undefined, { minutes: 99, finishLevel: 'x', startLevel: -1 }]) {
    const match = race(2, choices);
    assert.equal(match.race.end, offer('minutes').first * 3600);
    assert.equal(match.race.finish, offer('finishLevel').first);
    assert.equal(match.players[0].level, offer('startLevel').first);
  }
});

test('race: the chosen start level makes the pieces faster from the start', () => {
  const match = race(2, { startLevel: 3 });
  assert.equal(match.level, 2);
  assert.equal(match.players[1].level, 3);
  step(match);
  assert.equal(match.level, 2);
});

test('race: when the time is up the most points win', () => {
  const match = race(3, { minutes: 2 });
  match.players[1].score = 500;
  match.tick = match.race.end - 1;
  const events = step(match);
  assert.equal(match.over, true);
  assert.equal(match.winner, 1);
  assert.deepEqual(match.players.map(p => p.place), [2, 1, 2]);
  assert.equal(match.players[1].score, 500, 'no points are added for winning');
  assert.equal(events.at(-1).type, 'matchEnd');
});

test('race: equal points, nobody wins', () => {
  const match = race(2);
  match.tick = match.race.end - 1;
  step(match);
  assert.equal(match.winner, null);
});

test('race: reaching the finish level ends it at once, and the points still decide', () => {
  const match = race(2);
  match.players[0].stats.lines = 100;
  match.players[1].score = 900;
  const events = step(match);
  assert.equal(match.over, true);
  assert.equal(match.players[0].level, match.race.finish);
  assert.equal(match.winner, 1);
  assert.ok(events.some(e => e.type === 'raceLevel' && e.p === 0));
});

test('race: somebody who is out keeps the points and can still win', () => {
  const match = race(2);
  match.players[0].score = 1000;
  match.players[0].motion.doomed = true;
  step(match);
  assert.equal(match.players[0].alive, false);
  assert.equal(match.over, false, 'the other one may still pass');
  match.players[1].score = 1001;
  step(match);
  assert.equal(match.over, true);
  assert.equal(match.winner, 1);
});

test('race: clearing rows hurts nobody', () => {
  const match = race(2);
  const me = match.players[0], rival = match.players[1];
  for (let t = 0; t < 10; t++) step(match); // a new piece cannot be slammed at once
  const W = 10, H = me.board.length / W;
  for (let x = 1; x < W; x++) me.board[(H - 1) * W + x] = 1; // the bottom row, one cell open
  const before = JSON.stringify([rival.board, rival.queue, rival.clock, rival.score]);
  const upright = Engine.cellsOf(1, 1); // the bar standing, moved to the open cell
  me.piece = { type: 1, rot: 1, x: -upright[0][0], y: me.piece.y, good: null };
  Engine.step(match, [{ held: 0, pressed: Engine.ACTION.SLAM }, { held: 0, pressed: 0 }]);
  assert.equal(me.stats.lines, 1);
  assert.deepEqual([rival.board, rival.queue, rival.score], [JSON.parse(before)[0], JSON.parse(before)[1], JSON.parse(before)[3]]);
});
