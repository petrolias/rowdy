/* Alone: one window and nobody to beat. A full window ends the game. Skill: bomb. */
RowdyModes.add('solo', 5, function () {
  'use strict';
  return {
    name: 'Alone',
    seats: [1, 1],
    init: function (match) { match.players[0].target = null; }
  };
});
