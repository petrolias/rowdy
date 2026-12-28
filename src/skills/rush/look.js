/* Rush on the screen: its icon, its picture, its sound and the speed lines on the window. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;
  function drawRushLines(b, cells, px, py) {
    var g = b.g, S = b.S, HID = b.HID, INK = D.INK, top = {}, i;
    for (i = 0; i < cells.length; i++) {
      var c = cells[i];
      if (top[c[0]] === undefined || c[1] < top[c[0]]) top[c[0]] = c[1];
    }
    var w = Math.max(1, Math.round(S * 0.09));
    g.fillStyle = INK;
    Object.keys(top).forEach(function (k) {
      var x = (px + (+k)) * S, y = (py + top[k] - HID) * S;
      g.fillRect(Math.round(x + S * 0.24), Math.round(y - S * 1.05), w, Math.round(S * 0.8));
      g.fillRect(Math.round(x + S * 0.66), Math.round(y - S * 0.72), w, Math.round(S * 0.55));
    });
  }

  Looks.add('skill', 'rush', {
    line: 'A rival’s pieces fall much faster.',
    icon: [['M1.5 7H6M1 12H5M2 17H7', null, 2.2], [D.circ(16.5, 5, 3.6), '#FF8A3D', 1.6],
      ['M14.5 9.5L12 15L17 17.5L16 22.5M12 15L8 19.5L4.500 19M14 10.500L9.500 10.500M14.500 11L18 13.500L22 12', null, 2.9]],
    flat: ['M2.5 3L11.5 12L2.5 21V15L5.5 12L2.5 9Z', 'M12 3L21.5 12L12 21V15L15 12L12 9Z'],
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, block_ = H.block_, stack = H.stack;
      return stack + moving('drop', line_('M72 8v10M84 4v12M96 8v10') + block_(2, 74, 24, 11));
    },
    sounds: {
      rush: function (S) { S.notes('triangle', [440, 587, 740, 988], 0.045, 0.45); }
    },
    board: {
      step: function (c) { return { sig: c.effect ? 'r' : '', moving: !!c.effect }; },
      // over the falling piece's shadow, under the piece
      piece: function (c, cells, x, y) { if (c.effect) drawRushLines(c, cells, x, y); },
      // the running one, in the corner
      top: function (c) {
        if (!c.effect) return;
        var S = c.S, run = 1.8 * S, bob = c.reduced ? 0 : Math.abs(Math.sin(c.now / 90)) * S * 0.25;
        c.paint('rush', S * 0.2, c.ceiling * S + S * 0.3 - bob, run);
      }
    }
  });
})();
