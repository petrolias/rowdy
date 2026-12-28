/* Floor rise: after a while the floor comes up, one solid row at a time, for everybody still in. */
RowdyMechanics.add('floorRise', { keys: ['afterSeconds', 'everySeconds'] }, function (K, N) {
  'use strict';
  return {
    start: function (match) { match.nextSqueezeTick = K.sec(N.afterSeconds); },
    // its own moment, after every tick(): what a mechanic does there comes before the floor moves
    rise: function (match, events) {
      if (match.tick < match.nextSqueezeTick) return;
      if (!match.squeeze) {
        match.squeeze = true;
        events.push({ type: 'squeezeStart', p: null });
      }
      match.players.forEach(function (p) { if (p.alive) p.solidOwed++; });
      match.nextSqueezeTick += K.sec(N.everySeconds);
    }
  };
});
