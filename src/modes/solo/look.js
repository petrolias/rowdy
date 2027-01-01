/* Alone on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mode', 'solo', {
    rule: 'Fill rows for points.',
    shortRule: 'Fill rows for points.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, brick = H.brick, id = H.brickIds;
      return H.street('#BCA9EA', '#A68FDD') + H.house(62, 18, 64, 61, '#2E63C9') + H.cat(98, 2) +
        brick(id[0], 67, 79, 8, true) + brick(id[3], 99, 79, 8, true) + brick(id[1], 104, 71, 8) +
        moving('drop', brick(id[2], 76, 42, 9)) + doll(0, 6, 34, 58, 'happy');
    },
    // where a device from before the lists of five kept its scores
    oldScores: { list: 'rowdy.scores' }
  });
})();
