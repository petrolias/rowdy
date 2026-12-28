/* Hot potato on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  function potatoShape(H, cx, cy) {
    var INK = D.INK, moving = H.moving, line_ = H.line_;
    return moving('shake', '<ellipse cx="' + cx + '" cy="' + cy + '" rx="20" ry="15" fill="#C98F4E" stroke="' + INK + '" stroke-width="3"/>' +
      line_('M' + (cx + 8) + ' ' + (cy - 13) + 'q4 -10 14 -8') + '<circle cx="' + (cx + 24) + '" cy="' + (cy - 22) + '" r="5" fill="#FFDD55" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy - 2) + '" r="3" fill="' + INK + '"/><circle cx="' + (cx + 6) + '" cy="' + (cy - 2) + '" r="3" fill="' + INK + '"/>' + line_('M' + (cx - 5) + ' ' + (cy + 6) + 'q5 4 10 0', INK, 2));
  }

  Looks.add('mode', 'potato', {
    rule: 'Clear a row to throw the potato.',
    more: 'Bricks: next door, only bombs. Rowdy: anyone, all powers.',
    // the block set decides where the potato goes
    shortRule: function (set) {
      return set.potatoTo === 'anyone' ? 'Clear a row: the potato flies to anyone.' : 'Clear a row to throw the potato next door.';
    },
    picture: function (H) {
      var doll = H.doll, moving = H.moving, line_ = H.line_, INK = D.INK;
      return doll(0, 2, 40, 52, 'happy') + doll(1, 106, 40, 52, 'sad') + line_('M38 44Q80 2 122 44', INK, 3, ' stroke-dasharray="2 8"') + moving('toss', potatoShape(H, 80, 28));
    }
  });
})();
