/* Cloud on the screen: its icon, its picture, its sound and the cloud over the window. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;
  function cloudFace(g, x, y, S) {
    g.fillStyle = D.INK;
    g.beginPath(); g.arc(x - 1.2 * S, y, 0.32 * S, 0, 6.2832); g.arc(x + 1.2 * S, y, 0.32 * S, 0, 6.2832); g.fill();
    g.strokeStyle = D.INK; g.lineCap = 'round'; g.lineWidth = Math.max(2, S * 0.22);
    g.beginPath(); g.moveTo(x - 0.9 * S, y + 0.9 * S); g.quadraticCurveTo(x, y + 1.8 * S, x + 0.9 * S, y + 0.9 * S); g.stroke();
  }

  function fogLayer(make, w, S, t) {
    var h = 10 * S; // down to the floor: the cloud starts ten rows above it
    var lip = Math.round(S * 0.55);
    var c = make(w, h + lip), g = c.getContext('2d');
    var k = S, i;
    g.globalAlpha = 0.965;
    g.fillStyle = t.fog;
    g.beginPath();
    g.moveTo(0, lip);
    var bumps = 5, bw = w / bumps;
    for (i = 0; i < bumps; i++) g.quadraticCurveTo(bw * i + bw / 2, -lip * 0.75, bw * (i + 1), lip);
    g.lineTo(w, h + lip);
    g.lineTo(0, h + lip);
    g.closePath();
    g.fill();
    g.globalAlpha = 1;
    g.strokeStyle = t.ghost;
    g.lineCap = 'round';
    g.lineWidth = Math.max(2, S * 0.2);
    g.globalAlpha = 0.4;
    function curl(x, y, r, dir) {
      g.beginPath();
      g.moveTo(x - dir * r * 2.6, y + r);
      g.lineTo(x, y + r);
      if (dir > 0) g.arc(x, y, r, Math.PI / 2, -Math.PI, true);
      else g.arc(x, y, r, Math.PI / 2, 2 * Math.PI, false);
      g.arc(x, y, r * 0.45, dir > 0 ? Math.PI : 0, dir > 0 ? 0 : Math.PI, false);
      g.stroke();
    }
    curl(3.4 * k, lip + 1.4 * k, 0.75 * k, 1);
    curl(6.8 * k, lip + 3.6 * k, 0.65 * k, -1);
    curl(2.9 * k, lip + 5.7 * k, 0.6 * k, 1);
    curl(7.6 * k, lip + 6.6 * k, 0.45 * k, 1);
    g.beginPath();
    g.moveTo(6.6 * k, lip + 1.1 * k); g.lineTo(8.8 * k, lip + 1.1 * k);
    g.moveTo(0.8 * k, lip + 3.9 * k); g.lineTo(2.6 * k, lip + 3.9 * k);
    g.moveTo(4.6 * k, lip + 7.2 * k); g.lineTo(5.9 * k, lip + 7.2 * k);
    g.stroke();
    return { canvas: c, lip: lip };
  }

  Looks.add('skill', 'cloud', {
    line: 'A cloud hides part of a rival’s window.',
    icon: [['M6 19Q1.5 19 1.8 14.8Q2.2 11.5 5.6 11.6Q5.8 6 11.5 5.5Q16 5.5 17.3 9.6Q22.5 9 22.5 14Q22.3 19 17.500 19Z', '#FFFFFF', 1.8],
      ['M3.800 16.500Q8 18.500 13 17.200T20.600 16.500Q19.500 18 17.500 18H6Q4.500 18 3.800 16.500Z', '#BFDDF5', 0], ['M7.800 10Q8.800 7.800 11.500 7.500', 'none:#BFDDF5', 1.6],
      [D.circ(9, 12.800, 1.200) + D.circ(15, 12.800, 1.200), D.INK, 0], [D.circ(6.400, 14.800, 1.200) + D.circ(17.600, 14.800, 1.200), '#F7A0AE', 0], ['M10 15Q12 17 14 15', null, 1.5]],
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, brick = H.brick, id = H.brickIds, INK = D.INK;
      var cloud = '<path d="M55 74c-14 0-14-20 2-20c0-16 22-20 28-7c12-13 34-3 25 12c13 1 11 15-2 15Z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M50 69q10 6 30 2t32 -1q-1 4 -4 4H55q-4 0 -5 -5Z" fill="#CBE3F5"/>' + line_('M58 51q2-8 10-9', '#CBE3F5', 3) +
        '<circle cx="72" cy="60" r="3" fill="' + INK + '"/><circle cx="90" cy="60" r="3" fill="' + INK + '"/>' +
        '<circle cx="65" cy="65" r="3.500" fill="#F7A0AE"/><circle cx="97" cy="65" r="3.500" fill="#F7A0AE"/>' + line_('M76 65q5 5 10 0', INK, 2.5);
      return H.street('#AEBBEA', '#98A7DE') + H.house(52, 18, 56, 61, '#FFC928') + brick(id[2], 68, 42, 9) +
        brick(id[0], 56, 79, 8, true) + brick(id[3], 88, 79, 8, true) + moving('drift', cloud) +
        H.doll(0, 2, 40, 50, 'happy') + H.doll(1, 110, 40, 50, 'sad');
    },
    sounds: {
      cloud: function (S) { S.noise({ filter: 'lowpass', f: 300, to: 1200, dur: 0.45, gain: 0.55 }); }
    },
    board: {
      step: function (c) { return { sig: c.effect ? 'c' : '', moving: false }; },
      // c.cache is emptied when the window changes size or place
      over: function (c) {
        if (!c.effect) return;
        var S = c.S, w = c.COLS * S, top = (c.ROWS - 10) * S;
        if (!c.cache.fog) c.cache.fog = fogLayer(c.makeCanvas, w, S, c.T());
        c.g.drawImage(c.cache.fog.canvas, 0, top - c.cache.fog.lip);
        cloudFace(c.g, w / 2, top + 2.6 * S, S);
      }
    }
  });
})();
