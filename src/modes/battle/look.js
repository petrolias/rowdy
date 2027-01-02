/* Battle on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  // the ceiling that comes down on them: a ledge of bricks with two arrows
  function ceiling(line_, INK) {
    return '<rect x="-4" y="-40" width="168" height="54" fill="#2A5B4F" stroke="' + INK + '" stroke-width="3"/>' +
      line_('M0 2h160M20-10v12M60-10v12M100-10v12M140-10v12M40 2v12M80 2v12M120 2v12', '#0E3B32', 2) +
      line_('M34 17v9M28 21l6 6 6-6M126 17v9M120 21l6 6 6-6', INK, 3.5);
  }

  Looks.add('mode', 'battle', {
    rule: 'Clear a row and it lands on a rival.',
    shortRule: 'Clear rows to send them next door.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, line_ = H.line_, brick = H.brick, INK = D.INK, id = H.brickIds;
      return H.street('#F59B84', '#E58270') + H.house(9, 26, 40, 46, '#2E63C9') + H.house(111, 26, 40, 46, '#FFC928') + H.cat(9, 0) +
        moving('press', ceiling(line_, INK)) +
        brick(id[1], 13, 72, 8, true) +
        brick(id[0], 115, 72, 7, true) + brick(id[3], 129, 65, 7) + brick(id[2], 124, 51, 7) +
        line_('M52 40Q80 18 108 38', INK, 2.5, ' stroke-dasharray="1 7"') + moving('fly', brick(id[2], 68, 38, 9) + line_('M64 23h-9M65 31h-6', INK, 2.5)) +
        doll(0, 26, 36, 56, 'happy') + doll(1, 80, 36, 56, 'sad');
    }
  });
})();
