/* Alone: one window and nobody to beat. One try: a full window ends the game. Skill: bomb. */
RowdyModes.add('solo', 5, function () {
  'use strict';
  return {
    name: 'Alone',
    seats: [1, 1],
    init: function (match) { match.players[0].target = null; match.hearts = match.players[0].lives = 1; match.oneTry = true; }
  };
});
