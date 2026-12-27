/* Alone: one window and nobody to beat. Fill rows until the hearts are gone. Skill: bomb. */
RowdyModes.add('solo', 5, function () {
  'use strict';
  return {
    name: 'Alone',
    seats: [1, 1],
    init: function (match) { match.players[0].target = null; }
  };
});
