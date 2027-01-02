// Battle's ceiling comes down: a wall, owed between pieces, out when it reaches the pile (#417).
import test from 'node:test';
import assert from 'node:assert';
import { createRequire } from 'node:module';
const E = createRequire(import.meta.url)('../src/core/engine.js');

const start = () => {
  const m = E.createMatch({ mode: 'battle', players: 2, seed: 7 });
  m.nextSqueezeTick = m.tick + 1; // now
  return m;
};
const slam = m => {
  for (let i = 0; i < 8; i++) E.step(m, []); // a piece cannot be slammed the moment it appears
  return E.step(m, [{ held: E.ACTION.SLAM, pressed: E.ACTION.SLAM, use: null }, {}]);
};

test('the ceiling is owed at once and comes down after the piece lands', () => {
  const m = start(), events = E.step(m, []);
  assert.strictEqual(events.filter(e => e.type === 'ceilingStart').length, 1);
  assert.deepStrictEqual(m.players.map(p => p.ceilingOwed), [1, 1]);
  assert.strictEqual(m.players[0].ceiling, undefined);
  const after = slam(m);
  assert.strictEqual(m.players[0].ceiling, 1);
  assert.ok(after.some(e => e.type === 'ceilingRow' && e.p === 0));
  assert.ok(m.players[0].board.every(v => v !== E.CELL.SOLID), 'no floor rises');
});

test('it is a wall: the next piece starts under it', () => {
  const m = start();
  m.players[0].ceiling = 5;
  const p = m.players[0], roof = E.HIDDEN + 5;
  p.piece.y = roof; // as it would be: the ceiling never comes down on a falling piece
  slam(m);
  for (let i = 0; i < 200 && !p.piece; i++) E.step(m, []);
  assert.ok(p.alive && p.piece, 'a new piece');
  const cells = E.cellsOf(p.piece.type, p.piece.rot);
  assert.ok(cells.every(c => p.piece.y + c[1] >= roof), 'under the ceiling: ' + p.piece.y);
  assert.strictEqual(E.collides(p, p.piece.type, p.piece.rot, p.piece.x, p.piece.y - 5), true);
});

test('a pile that the ceiling reaches is out', () => {
  const m = start(), p = m.players[0];
  p.ceiling = E.H - E.HIDDEN - 4;
  p.piece.y = E.HIDDEN + p.ceiling;
  let events = slam(m);
  for (let i = 0; i < 2000 && !m.over; i++) {
    if (i % 60 === 0) events = events.concat(slam(m)); else events = events.concat(E.step(m, []));
  }
  assert.strictEqual(m.over, true);
  assert.strictEqual(m.winner, 1);
});
