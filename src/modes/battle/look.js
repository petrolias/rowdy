/* Battle on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mode', 'battle', {
    rule: 'Clear a row and it lands on a rival.',
    shortRule: 'Clear rows to send them next door.',
    picture: function (H) {
      var window_ = H.window_, doll = H.doll, moving = H.moving, line_ = H.line_, block_ = H.block_, INK = D.INK;
      return window_(8, 30, 44, 56) + window_(108, 30, 44, 56) + doll(0, 8, 2, 44, 'happy') + doll(1, 108, 2, 44, 'sad') +
        line_('M50 36Q80 6 110 40', INK, 3, ' stroke-dasharray="2 8"') + moving('fly', block_(2, 70, 14, 10)) + block_(3, 116, 66, 10) + block_(1, 110, 74, 10);
    }
  });
})();
