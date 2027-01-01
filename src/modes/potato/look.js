/* Hot potato on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  function potatoShape(H, cx, cy) {
    var INK = D.INK, moving = H.moving, line_ = H.line_;
    function at(dx, dy) { return (cx + dx) + ' ' + (cy + dy); }
    return moving('shake', '<path d="M' + at(-21, 2) + 'C' + at(-23, -14) + ' ' + at(-2, -18) + ' ' + at(11, -14) + 'C' + at(25, -10) + ' ' + at(25, 8) + ' ' + at(12, 14) +
      'C' + at(-2, 20) + ' ' + at(-20, 14) + ' ' + at(-21, 2) + 'Z" fill="#C98F4E" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      line_('M' + at(-15, -4) + 'q3 -7 12 -8', '#E8BC82', 3) + '<path d="M' + at(-18, 8) + 'q16 12 34 2q-12 14 -34 -2Z" fill="' + INK + '" opacity=".22"/>' +
      line_('M' + at(8, -14) + 'q4 -9 14 -7') + '<path d="M' + at(24, -29) + 'l3 5l6 0l-4 4l2 6l-6 -3l-5 4v-6l-6 -3l6 -2Z" fill="#FFC928" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="' + (cx - 7) + '" cy="' + (cy - 2) + '" r="5" fill="#fff"/><circle cx="' + (cx + 7) + '" cy="' + (cy - 2) + '" r="5" fill="#fff"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy - 1) + '" r="2.4" fill="' + INK + '"/><circle cx="' + (cx + 6) + '" cy="' + (cy - 1) + '" r="2.4" fill="' + INK + '"/>' +
      line_('M' + at(-7, 9) + 'q3 -4 7 0t7 0', INK, 2));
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
      return H.street('#CBDD8B', '#B7CB72') + H.house(9, 26, 40, 46, '#E0524A') + H.house(111, 26, 40, 46, '#2F8F74') +
        line_('M40 28Q80 -14 120 28', INK, 2.5, ' stroke-dasharray="1 7"') + doll(0, 12, 38, 54, 'happy') + doll(1, 94, 38, 54, 'sad') +
        moving('toss', potatoShape(H, 80, 32));
    }
  });
})();
