/* Clock on the screen: its icon, its picture and its sound. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('skill', 'clock', {
    line: 'It adds time to your clock.',
    icon: [['M2.500 8Q1.500 2.500 8 3ZM21.500 8Q22.500 2.500 16 3Z', '#FFDD55', 1.6], ['M7 20L5 22.500M17 20L19 22.500M12 4.500V2', null, 2.4],
      [D.circ(12, 13, 8.8), '#FF8A8A', 1.8], [D.circ(12, 13, 6.200), '#FFFFFF', 1.2], ['M12 8V10.500L13.500 9.500', null, 1.3],
      [D.circ(9.400, 12.200, 1.100) + D.circ(14.600, 12.200, 1.100), D.INK, 0], [D.circ(12, 16, 1.600), D.INK, 0]],
    flat: 'alarm',
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, INK = D.INK;
      var alarm = '<path d="M60 25Q54 7 74 12ZM100 25Q106 7 86 12Z" fill="#FFDD55" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        line_('M66 62l-6 9M94 62l6 9M80 14v-7', INK, 4) + '<circle cx="80" cy="41" r="28" fill="#FF8A8A" stroke="' + INK + '" stroke-width="3"/>' + '<circle cx="80" cy="41" r="21" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + line_('M80 25v12l7 -3', INK, 3) +
        '<circle cx="71" cy="36" r="3" fill="' + INK + '"/><circle cx="89" cy="36" r="3" fill="' + INK + '"/>' +
        '<ellipse cx="80" cy="53" rx="5" ry="4" fill="' + INK + '"/>';
      function plus(x, y) { return line_('M' + x + ' ' + (y - 8) + 'v16M' + (x - 8) + ' ' + y + 'h16', INK, 5); }
      return H.street('#F6B8A8', '#E9A190') + moving('shake', alarm) +
        H.doll(0, 2, 40, 50, 'happy') + moving('rise', plus(128, 40) + plus(146, 22));
    },
    useSound: 'clockUp',
    sounds: {
      clockUp: function (S) { S.notes('triangle', [880, 1175, 880, 1175], 0.06, 0.4); }
    }
  });
})();
