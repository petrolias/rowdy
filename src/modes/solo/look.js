/* Alone on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mode', 'solo', {
    rule: 'Fill rows for points.',
    shortRule: 'Fill rows for points.',
    picture: function (H) {
      var window_ = H.window_, doll = H.doll, moving = H.moving, block_ = H.block_;
      return window_(58, 6, 64, 84) + doll(0, 2, 42, 52, 'happy') + moving('drop', block_(3, 66, 16, 11)) + block_(1, 66, 76, 11) + block_(2, 88, 67, 11);
    },
    // where a device from before the lists of five kept its scores
    oldScores: { list: 'rowdy.scores' }
  });
})();
