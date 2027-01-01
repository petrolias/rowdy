/* Team Speedy on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mode', 'teamspeedy', {
    rule: 'Fill rows together, faster and faster.',
    shortRule: 'Fill rows together, faster and faster.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, brick = H.brick, id = H.brickIds, INK = D.INK;
      var glass = '<path d="M60 14H100M60 82H100" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M65 17C65 36 76 42 76 48C76 54 65 60 65 79H95C95 60 84 54 84 48C84 42 95 36 95 17Z" fill="#FFF6DE" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M70 30H90C88 37 83 41 80 46C77 41 72 37 70 30ZM68 77C70 66 75 62 80 62C85 62 90 66 92 77Z" fill="#F2882E"/>';
      return H.street('#A9DB9E', '#90CC85') + glass + moving('drop', brick(id[2], 100, 14, 8)) +
        doll(0, 0, 38, 52, 'happy') + doll(1, 108, 38, 52, 'happy');
    },
    // it never kept scores the old way
    oldScores: {}
  });
})();
