/* Race on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  // a finish flag: black and white squares on a pole
  function flag(H, x, y) {
    var INK = D.INK, out = H.line_('M' + x + ' ' + y + 'v64', INK, 4);
    for (var row = 0; row < 3; row++) {
      for (var col = 0; col < 4; col++) out += H.box_(x + 2 + col * 9, y + row * 9, 9, 9, (row + col) % 2 ? D.WHITE : INK);
    }
    return out + '<rect x="' + (x + 2) + '" y="' + y + '" width="36" height="27" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  }

  Looks.add('mode', 'race', {
    rule: 'Make the most points before the time runs out.',
    more: 'Reach the finish level and the race ends. The most points win.',
    shortRule: 'The most points win the race.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, line_ = H.line_;
      return flag(H, 116, 12) + moving('fly', line_('M6 40h16M4 54h12M8 68h16', D.INK, 3)) + doll(0, 20, 38, 50, 'happy') + doll(1, 66, 46, 46, 'happy') +
        line_('M8 90h144', D.INK, 3, ' stroke-dasharray="8 8"');
    }
  });
})();
