/* Beat the clock on the screen: what it says of itself and its little scene. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mode', 'clock', {
    rule: 'Clear rows to take time from a rival.',
    more: 'Bricks: only bombs and clocks. Rowdy: all powers.',
    shortRule: 'Clear rows to take their time.',
    picture: function (H) {
      var doll = H.doll, moving = H.moving, line_ = H.line_, INK = D.INK;
      var bells = '<path d="M59 25Q55 8 74 13ZM101 25Q105 8 86 13Z" fill="#FFDD55" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        line_('M67 58l-6 8M93 58l6 8M80 14v-6', INK, 4) + '<circle cx="80" cy="38" r="26" fill="#FF8A8A" stroke="' + INK + '" stroke-width="3"/>';
      return H.street('#93D7D0', '#7AC8C0') + H.house(9, 26, 40, 46, '#2E63C9') + H.house(111, 26, 40, 46, '#FFC928') + bells + H.clockFace(80, 38, 19) +
        doll(0, 14, 40, 52, 'happy') + doll(1, 94, 40, 52, 'sad') + moving('fly', line_('M120 24q-2 -17 -20 -17m0 0l8 -4m-8 4l7 6', INK, 3));
    }
  });
})();
