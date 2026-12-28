/* Together on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mode', 'coop', {
    rule: 'Fill rows together.',
    shortRule: 'Fill rows together.',
    picture: function (H) {
      var window_ = H.window_, doll = H.doll, moving = H.moving, block_ = H.block_;
      return window_(36, 6, 88, 84) + doll(0, -2, 48, 42, 'happy') + doll(1, 120, 48, 42, 'happy') + moving('drop', block_(3, 46, 16, 11)) +
        moving('drop late', block_(2, 92, 28, 11)) + block_(1, 46, 76, 11) + block_(2, 92, 67, 11);
    },
    // the old list had no number of players: it was for two
    oldScores: { players: 2 }
  });
})();
