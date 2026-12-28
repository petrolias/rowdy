/* Beat the clock on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mode', 'clock', {
    rule: 'Clear rows to take time from a rival.',
    more: 'Bricks: only bombs and clocks. Rowdy: all powers.',
    shortRule: 'Clear rows to take their time.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, line_ = H.line_, clockFace = H.clockFace;
      return doll(0, 2, 40, 52, 'happy') + doll(1, 106, 40, 52, 'sad') + clockFace(80, 40, 28) + moving('fly', line_('M120 34q-10 -18 -26 -14m0 0l8 -6m-8 6l7 7'));
    }
  });
})();
