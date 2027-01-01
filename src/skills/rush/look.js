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
    icon: [['M1.500 6H6M1 11H5M1.500 16H6', null, 2.2],
      ['M12.500 2.500H18.500V8.500H22.500V16H8.500V8.500H12.500Z', '#FF8A3D', 1.8],
      ['M9.800 10V14.500M13.500 3.800H17', 'none:#FFD3B0', 1.5],
      ['M12 16L9.500 20.500L6.500 20M18.500 16L20 21.500H23', null, 2.4],
      [D.circ(14, 9.200, 1.900) + D.circ(19, 9.200, 1.900), '#FFFFFF', 0.9], [D.circ(14.600, 9.400, 0.800) + D.circ(19.600, 9.400, 0.800), D.INK, 0],
      ['M14.500 12.500Q16.500 15.500 19 12.500Z', D.INK, 0]],
    flat: ['M2.5 3L11.5 12L2.5 21V15L5.5 12L2.5 9Z', 'M12 3L21.5 12L12 21V15L15 12L12 9Z'],
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, brick = H.brick, id = H.brickIds, INK = D.INK;
      return H.street('#FFD47A', '#EFBB55') + H.house(52, 18, 56, 61, '#2F8F74') +
        brick(id[0], 56, 79, 8, true) + brick(id[3], 88, 79, 8, true) +
        moving('drop', line_('M72 25v9M81 21v15M90 25v9', INK, 3) + brick(id[2], 65, 55, 10)) +
        H.doll(0, 3, 40, 50, 'happy') + H.doll(1, 108, 40, 50, 'sad') +
        line_('M116 38l-5-7M127 34v-9M139 38l5-7', INK, 2.5);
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
