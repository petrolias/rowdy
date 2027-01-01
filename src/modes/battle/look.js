/* Battle on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mode', 'battle', {
    rule: 'Clear a row and it lands on a rival.',
    shortRule: 'Clear rows to send them next door.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, line_ = H.line_, brick = H.brick, INK = D.INK, id = H.brickIds;
      return H.street('#F59B84', '#E58270') + H.house(9, 26, 40, 46, '#2E63C9') + H.house(111, 26, 40, 46, '#FFC928') + H.cat(9, 0) +
        brick(id[1], 13, 72, 8, true) +
        brick(id[0], 115, 72, 7, true) + brick(id[3], 129, 65, 7) + brick(id[2], 124, 51, 7) +
        line_('M52 26Q80 -2 108 24', INK, 2.5, ' stroke-dasharray="1 7"') + moving('fly', brick(id[2], 68, 28, 9) + line_('M64 13h-9M65 21h-6', INK, 2.5)) +
        doll(0, 26, 36, 56, 'happy') + doll(1, 80, 36, 56, 'sad');
    }
  });
})();
