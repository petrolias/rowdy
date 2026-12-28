/* Clock on the screen: its icon, its picture and its sound. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('skill', 'clock', {
    line: 'It adds time to your clock.',
    icon: [['M2.500 8Q1.500 2.500 8 3ZM21.500 8Q22.500 2.500 16 3Z', '#FFDD55', 1.6], ['M7 20L5 22.500M17 20L19 22.500', null, 2.4],
      [D.circ(12, 13, 8.8), '#FF8A8A', 1.8], [D.circ(12, 13, 5.800), '#FFFFFF', 1.2], ['M12 9.500V13L15 14.500', null, 1.8]],
    flat: 'alarm',
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, clockFace = H.clockFace, INK = D.INK, stack = H.stack;
      return stack + clockFace(80, 40, 22) + moving('rise', line_('M118 34v20M108 44h20', INK, 6));
    },
    useSound: 'clockUp',
    sounds: {
      clockUp: function (S) { S.notes('triangle', [880, 1175, 880, 1175], 0.06, 0.4); }
    }
  });
})();
