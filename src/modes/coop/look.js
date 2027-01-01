/* Together on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mode', 'coop', {
    rule: 'Fill rows together.',
    shortRule: 'Fill rows together.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, brick = H.brick, id = H.brickIds, INK = D.INK;
      var heart = '<path d="M80 13C72 8 69 5 71 2.500C73 0 78 1 80 4C82 1 87 0 89 2.500C91 5 88 8 80 13Z" fill="#F2667A" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
      return H.street('#A9DB9E', '#90CC85') + H.house(36, 22, 88, 57, '#E0524A') + heart +
        brick(id[0], 40, 79, 8, true) + brick(id[3], 72, 79, 8, true) + brick(id[1], 91, 79, 8) + brick(id[2], 83, 63, 8) +
        moving('drop', brick(id[2], 49, 46, 8)) + moving('drop late', brick(id[3], 84, 46, 8)) +
        doll(0, 0, 38, 52, 'happy') + doll(1, 108, 38, 52, 'happy');
    },
    // the old list had no number of players: it was for two
    oldScores: { players: 2 }
  });
})();
