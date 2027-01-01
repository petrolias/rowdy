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
      var doll = H.doll, moving = H.moving, line_ = H.line_, INK = D.INK, squares = '';
      for (var i = 0; i < 4; i++) squares += H.box_(112 + (i % 2) * 8, 81 + i * 3.75, 8, 3.75, INK, 0);
      return H.street('#9DC8E8', '#FFFFFF') + squares + flag(H, 116, 10) + moving('fly', line_('M6 46h16M4 60h12M9 73h15', INK, 3)) +
        doll(0, 18, 36, 54, 'sad') + doll(1, 68, 30, 58, 'happy') +
        line_('M74 40h-10M72 49h-6', INK, 2.5);
    }
  });
})();
