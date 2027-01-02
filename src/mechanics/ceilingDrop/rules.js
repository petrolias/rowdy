/* Ceiling drop: after a while the ceiling comes down, one row at a time, for everybody still in. */
RowdyMechanics.add('ceilingDrop', { keys: ['afterSeconds', 'everySeconds'] }, function (K, N) {
  'use strict';
  return {
    start: function (match) { match.nextSqueezeTick = K.sec(N.afterSeconds); },
    // its own moment, after every tick(), as the floor rise has
    rise: function (match, events) {
      if (match.tick < match.nextSqueezeTick) return;
      if (!match.squeeze) {
        match.squeeze = true;
        events.push({ type: 'ceilingStart', p: null });
      }
      // owed, not done: it comes down between pieces, never onto a falling one
      match.players.forEach(function (p) { if (p.alive) p.ceilingOwed = (p.ceilingOwed || 0) + 1; });
      match.nextSqueezeTick += K.sec(N.everySeconds);
    }
  };
});
