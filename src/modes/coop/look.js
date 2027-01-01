/* Team Step Up on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mode', 'coop', {
    rule: 'Fill rows together and climb.',
    shortRule: 'Fill rows together and climb.',
    picture: function (H) {
      var doll = H.doll, brick = H.brick, id = H.brickIds, INK = D.INK;
      var star = '<path d="M80 2L85 13L97 14L88 22L91 34L80 27L69 34L72 22L63 14L75 13Z" fill="#FFDD55" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
      var stairs = '';
      [1, 2, 3].forEach(function (high, at) {
        for (var i = 0; i < high; i++) stairs += brick(id[(at + i) % 4], 56 + at * 16, 79 - i * 11, 7, true);
      });
      return H.street('#A9DB9E', '#90CC85') + star + stairs + doll(0, 0, 38, 52, 'happy') + doll(1, 108, 38, 52, 'happy');
    },
    // the old list had no number of players: it was for two
    oldScores: { players: 2 }
  });
})();
