/* Christmas: snow on every sill, somebody ate the carrot. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (kit) {
  'use strict';
  var P = kit.P, L = kit.L, R = kit.R, C = kit.C, E = kit.E, G = kit.G, n = kit.n, star = kit.star, CX = kit.CX,
    box2 = kit.box2, rect = kit.rect, dot = kit.dot, poly = kit.poly, mark = kit.mark, cat = kit.cat, moon = kit.moon;
  var T = { wall: '#1F2F57', wallLine: '#31447A', wallInk: '#F6F3FF', ink: '#14213D', boardA: '#F4F2FA', boardB: '#E4E1F1',
    ghost: '#5B5590', shutterA: '#B5303A', shutterB: '#D34C55', junk: '#C9394A', junkEdge: '#FFFFFF', solidA: '#34608A',
    solidB: '#8DB8D8', fog: '#FBFAFF', button: '#FFF9EF', buttonInk: '#14213D', chosen: '#A8222F', chosenInk: '#FFFFFF', dark: true };
  var K = T.ink, W = '#FFFFFF';

  function pine(x, y, s, lit) {
    var p = R(-7, -14, 14, 14, '#7A5234', 3);
    p += P('M0 -122L26 -84H13L38 -50H22L48 -12H-48L-22 -50H-38L-13 -84H-26Z', '#2E7D5B', 3);
    p += P('M0 -122L26 -84H13C8 -92 -2 -90 -10 -88L-13 -84H-26Z', W, 2.6);
    p += L('M-20 -50Q0 -40 20 -54M-34 -20Q0 -8 36 -30', '#FFC928', 3);
    if (lit) p += C(-12, -66, 5, '#D93A2B', 2.4) + C(12, -40, 5, '#7FE0C0', 2.4) + C(-18, -28, 5, '#F78FC4', 2.4) + C(24, -20, 5, '#D93A2B', 2.4) +
      P('M0 -140L4 -129L15 -128L6 -121L9 -110L0 -117L-9 -110L-6 -121L-15 -128L-4 -129Z', '#FFDD55', 2.6);
    return G(x, y, s, p);
  }
  function snowman(x, y, s, rot) {
    var p = C(0, -22, 27, '#F6FAFF', 3) + C(0, -62, 20, W, 3);
    p += P('M-22 -48Q0 -38 22 -48L20 -38Q0 -30 -20 -38Z', '#D93A2B', 3) + P('M10 -38L18 -16L28 -20L19 -41Z', '#D93A2B', 3);
    p += C(-7, -67, 3.2, K) + C(7, -67, 3.2, K) + P('M-1 -62L-22 -57L0 -55Z', '#F2882E', 2.4) + L('M-8 -51q8 5 15 -1', K, 2.4);
    p += R(-16, -96, 30, 20, '#14213D', 3, 2) + R(-23, -80, 44, 7, '#14213D', 3, 2) + R(-15, -86, 28, 5, '#D93A2B');
    p += C(0, -28, 3, K) + C(0, -14, 3, K);
    return G(x, y, s, p, rot);
  }
  function lights(x1, y, x2, sag, step) {
    var s = '', cols = ['#FF5A4E', '#FFDD55', '#7FE0C0', '#F78FC4', '#6FB6FF'], k = 0, x, t, by;
    var count = Math.max(1, Math.round((x2 - x1) / step));
    var sw = (x2 - x1) / count, d = 'M' + n(x1) + ' ' + y;
    for (k = 0; k < count; k++) d += 'q' + n(sw / 2) + ' ' + sag + ' ' + n(sw) + ' 0';
    s += L(d, K, 2.6);
    for (k = 0; k < count; k++) {
      for (t = 0; t < 2; t++) {
        x = x1 + k * sw + sw * (t ? 0.72 : 0.28);
        by = y + sag * 0.42;
        s += G(x, by, 1, R(-3, -2, 6, 5, K) + E(0, 8, 5, 7, cols[(k * 2 + t) % 5], 2), t ? -14 : 14);
      }
    }
    return s;
  }
  function wreath(x, y, r) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + K + '" stroke-width="' + n(r * 0.85) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2E7D5B" stroke-width="' + n(r * 0.55) + '"/>';
    s += C(x - r, y - 2, r * 0.17, '#FF5A4E') + C(x + r * 0.8, y + r * 0.5, r * 0.17, '#FF5A4E') + C(x + r * 0.3, y - r, r * 0.17, '#FFDD55');
    return s + P('M' + x + ' ' + (y + r) + 'l' + n(-r * 0.8) + ' ' + n(-r * 0.3) + 'v' + n(r * 0.7) + 'l' + n(r * 0.8) + ' ' + n(-r * 0.3) + 'l' + n(r * 0.8) + ' ' + n(r * 0.3) + 'v' + n(-r * 0.7) + 'Z', '#D93A2B', 2);
  }
  function flakes(list, r) {
    var s = '', k;
    for (k = 0; k < list.length; k++) s += C(list[k][0], list[k][1], r * (k % 3 === 0 ? 1.4 : 1), '#DCE6FF');
    return s;
  }
  function gift(x, y, w, h, col, rib) {
    return R(x, y - h, w, h, col, 3, 2) + R(x + w * 0.4, y - h, w * 0.2, h, rib, 2) +
      P('M' + n(x + w * 0.5) + ' ' + (y - h) + 'c-16 -16 -20 4 0 0c20 4 16 -16 0 0Z', rib, 2.2);
  }

  return {
    id: 'xmas', name: 'Christmas', tokens: T, awningHeight: 40, awningDrop: 0.2, emblemAt: 0.48,
    pet: { move: 'drive', draw: function () {
      // a penguin on a parcel sledge
      var s = L('M-54 44H44Q60 44 58 28', K, 7) + L('M-54 44H44Q60 44 58 28', '#FFDD55', 2.6) + L('M-34 44V32M22 44V32', K, 3.5) + gift(-52, 2, 34, 30, '#D93A2B', '#FFDD55') + R(-56, 28, 96, 8, '#B7793F', 3, 3);
      s += E(12, 6, 25, 27, '#2F4A7D', 3) + E(17, 11, 16, 19, W, 0) + E(-1, 32, 11, 5, '#FFB52E', 2.6) + E(26, 32, 11, 5, '#FFB52E', 2.6);
      s += C(16, -24, 21, '#2F4A7D', 3) + E(21, -20, 14, 13, W) + C(17, -24, 3, K) + C(29, -24, 3, K) + P('M20 -18L35 -14L20 -10Z', '#FFB52E', 2.4) + E(12, -15, 4, 2.6, '#F78FC4');
      s += kit.live('wag', P('M-2 -4Q-26 -8 -42 -18L-38 -4Q-24 4 -2 8Z', '#7FE0C0', 2.8)) + R(-4, -7, 40, 9, '#7FE0C0', 2.8, 4);
      s += P('M-6 -34C-6 -56 22 -62 34 -38Z', '#D93A2B', 3) + R(-8, -39, 46, 9, W, 2.8, 4) + C(-10, -44, 6.5, W, 2.6) + L('M4 -52Q-8 -56 -10 -46', '#D93A2B', 5);
      return s + kit.live('flap', E(-9, 8, 8, 16, '#2F4A7D', 3));
    } },
    music: { bpm: 104, key: 67, scale: 'major', lead: 'bell', // snow, bells and somebody at the door (our own tune, no carol)
      chords: '1 3 6 4 2 5 1 5',
      melody: ['1 . 5 . 6 . 5 3', '7, . 3 . 5 - . .', '1 . 6 . 5 . 3 1', '4 . 2 . 1 - . .', '2 . 4 . 6 . 4 2', "5 . 7 . 2' - . .", "1' . 5 . 3 . 5 2", '1 - - . 5, . 5, .'],
      bass: 'r . f . r . f .', comp: '. . x . . . x .', drums: 'kj j j j sj j j j' },
    look: { frame: '#8A5A3B', inside: '#FFE7AE', stripe: '#FFDB8A', sill: W, under: '#C7D8F2' },

    back: function (ids) {
      var s = R(-400, -400, 1520, 1100, '#1F2F57'), k, j;
      s += flakes([[18, 20], [70, 44], [130, 12], [590, 14], [660, 40], [705, 70], [12, 130], [708, 170], [30, 210], [700, 235], [250, 8], [470, 10], [360, 30]], 2.4);
      // chalet: log wall
      s += R(26, 70, 668, 206, '#9A6640', 3);
      for (j = 0; j < 9; j++) {
        s += L('M27 ' + (92 + j * 22) + 'H693', '#6E4426', 3);
      }
      for (k = 0; k < 2; k++) for (j = 0; j < 9; j++) s += C(k ? 696 : 24, 82 + j * 22, 10, '#B98457', 3) + C(k ? 696 : 24, 82 + j * 22, 3.5, '#8A5A3B');
      // chimney and roof under snow
      s += R(556, -2, 34, 40, '#8C3B32', 3) + P('M550 2q8 -12 22 -6q18 -8 26 6v4h-48Z', W, 3) + C(584, -18, 8, '#C9D3EE') + C(600, -30, 11, '#C9D3EE');
      s += P('M-6 82L120 20H600L726 82Z', '#6E4426', 3);
      s += P('M-10 78C6 66 60 40 120 14H600C660 40 712 64 730 78Q704 90 678 76Q650 92 622 72Q590 66 560 68Q530 84 500 68Q460 62 430 70Q400 86 372 68Q330 62 290 70Q262 84 232 68Q200 62 170 70Q140 86 112 70Q80 74 52 80Q22 92 -10 78Z', W, 3);
      s += L('M130 28Q220 22 300 28M470 40Q530 34 590 40M70 56q30 -16 60 -20', '#C9D9F4', 4);
      return s;
    },
    front: function (ids) {
      var s = '', k;
      s += lights(30, 50, 690, 14, 82);
      for (k = 0; k < 4; k++) if (k >= ids.length) s += wreath(CX[k], 204, 16);
      s += P('M-400 280Q-200 262 0 278Q90 258 180 280Q300 268 420 282Q560 264 720 278Q900 270 1120 282V700H-400Z', '#EEF4FF', 3);
      s += pine(22, 294, 0.95, true);
      s += gift(150, 292, 28, 22, '#D93A2B', '#FFDD55') + gift(184, 294, 22, 30, '#2F8F74', W) + gift(520, 292, 34, 18, '#3E7BF0', W);
      s += cat(354, 280, 0.7) + P('M330 262q4 -22 22 -20q10 2 8 14l-8 -6Z', '#D93A2B', 2.6) + C(360, 257, 4.5, W, 2);
      // the snowman leans in from the side to have a look
      s += snowman(714, 300, 0.95, -24);
      return s;
    },
    backdrop: function () {
      var s = '', t = T, k, x, y, list;
      list = [];
      for (k = 0; k < 90; k++) list.push([(k * 137.5) % 1200, (k * 89.3 + (k % 7) * 13) % 650]);
      s += flakes(list, 2.2);
      s += moon(770, 116, 26);
      s += lights(-10, 62, 1210, 34, 150);
      // chalets on the hills at both sides
      s += P('M-10 620Q160 560 330 650Q600 700 870 650Q1040 560 1210 610V810H-10Z', '#34477E', 3);
      var ch = [[30, 470], [1062, 450]];
      for (k = 0; k < 2; k++) {
        x = ch[k][0]; y = ch[k][1];
        s += R(x, y + 40, 108, 90, '#9A6640', 3) + R(x + 16, y + 62, 30, 30, '#FFE7AE', 3) + L('M' + (x + 31) + ' ' + (y + 62) + 'v30M' + (x + 16) + ' ' + (y + 77) + 'h30', K, 2.4) + R(x + 62, y + 76, 30, 54, '#B5303A', 3) + wreath(x + 77, y + 92, 8);
        s += P('M' + (x - 16) + ' ' + (y + 46) + 'L' + (x + 54) + ' ' + (y - 16) + 'L' + (x + 124) + ' ' + (y + 46) + 'q-18 12 -35 0q-18 12 -35 0q-18 12 -35 0q-18 12 -35 0Z', W, 3) + lights(x - 4, y + 52, x + 112, 10, 38);
      }
      s += pine(182, 640, 1.35, true) + pine(1008, 640, 1.1, true) + pine(120, 380, 0.7) + pine(1136, 330, 0.6);
      s += P('M-10 700Q200 660 420 716Q600 740 800 712Q1000 664 1210 700V810H-10Z', '#D5E2F7', 3);
      s += snowman(446, 738, 1.05, 8) + gift(712, 732, 44, 34, '#D93A2B', '#FFDD55') + gift(764, 738, 34, 46, '#2F8F74', W) + gift(70, 728, 46, 34, '#3E7BF0', W) + snowman(1130, 728, 0.9, -10);
      return s;
    },
    picture: function () {
      var s = '';
      s += flakes([[10, 12], [34, 28], [60, 10], [150, 14], [138, 40], [12, 52], [96, 8]], 1.8);
      s += R(52, 44, 66, 38, '#9A6640', 2.6) + R(62, 54, 18, 18, '#FFE7AE', 2.4) + L('M71 54v18M62 63h18', K, 2) + R(90, 56, 18, 26, '#B5303A', 2.4) + wreath(99, 65, 4.5);
      s += P('M42 50L85 14L128 50Q118 56 108 48Q98 56 86 48Q74 56 64 48Q54 56 42 50Z', W, 2.8) + lights(52, 46, 118, 8, 33);
      s += P('M-2 82Q40 72 80 82Q120 74 162 82V98H-2Z', '#EEF4FF', 2.6) + pine(25, 88, 0.55, true) + snowman(141, 90, 0.55, -10) + gift(46, 90, 14, 11, '#D93A2B', '#FFDD55');
      return s;
    },
    closed: function (x, y, w, h) {
      var s = '', k, sx, half = w / 2, heart = 'c-22 -16 -8 -32 0 -19c8 -13 22 3 0 19Z';
      for (k = 0; k < 2; k++) {
        sx = x + k * half;
        s += R(sx, y, half, h, T.shutterA, 3) + R(sx + 3, y + 3, 5, h - 6, T.shutterB);
      }
      s += P('M' + (x + half / 2) + ' ' + (y + 76) + heart, '#FFE7AE', 2.6) + P('M' + (x + half * 1.5) + ' ' + (y + 76) + heart, '#FFE7AE', 2.6);
      return s + P('M' + x + ' ' + (y + h) + 'v-12q' + half * 0.5 + ' -10 ' + half + ' 2q' + half * 0.6 + ' -12 ' + half + ' -2v12Z', W, 2.6);
    },
    awningEdge: function (a) {
      var s = '', k, len;
      for (k = 0; k < a.count; k++) {
        len = k % 3 === 1 ? 1 : k % 3 === 2 ? 0.55 : 0.75;
        s += P('M' + n(a.m + k * a.sw) + ' ' + a.bh + 'h' + n(a.sw) + 'l' + n(-a.sw / 2) + ' ' + n((a.sd - a.m) * len) + 'Z', '#E8F6FF', a.ol > 2 ? 2 : 1.2);
      }
      return s;
    },
    sillTop: function (x, sy, w) {
      return P('M' + (x - 11) + ' ' + (sy + 4) + 'q12 -12 30 -5q18 -7 30 0q14 5 2 7q-30 -4 -62 -2Z', W, 2.4);
    },
    winnerBack: function () {
      return R(8, 40, 144, 142, '#9A6640', 3) + flakes([[14, 16], [40, 8], [146, 24], [120, 6], [6, 90], [154, 120]], 2);
    },
    winnerFront: function () {
      return pine(18, 198, 0.42, true) + snowman(146, 202, 0.5, -14);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 2 ? G(x, y, 1, R(-4, -4, 8, 8, col, 1.8, 1) + L('M0 -4v8', W, 1.6), rot) : star(x, y, 7, '#FFDD55');
    },
    awningTop: function (w, h, ol, m, top, bh) {
      var s = '', k, x, a, b;
      // snow lying on top, dripping over the edge
      var bumps = 5, bw = (w - ol) / bumps;
      var d2 = 'M' + m + ' ' + n(top + h * 0.1) + 'Q' + m + ' ' + m + ' ' + n(w * 0.18) + ' ' + n(h * 0.05) + 'Q' + n(w * 0.34) + ' ' + m + ' ' + n(w * 0.5) + ' ' + n(h * 0.06) +
        'Q' + n(w * 0.7) + ' ' + m + ' ' + n(w * 0.85) + ' ' + n(h * 0.05) + 'Q' + n(w - m) + ' ' + m + ' ' + n(w - m) + ' ' + n(top + h * 0.1);
      for (k = bumps - 1; k >= 0; k--) d2 += 'Q' + n(m + (k + 0.5) * bw) + ' ' + n(top + h * (k % 2 ? 0.26 : 0.13)) + ' ' + n(m + k * bw) + ' ' + n(top + h * 0.06);
      s += P(d2 + 'Z', W, ol);
      return s;
    },
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var t = T, p = lw / 2, w = s - lw, big = s >= 20;
      // wrapped present: paper in the sender's colour, ribbon to one side
      box2(g, x + p, y + p, w, w, s * 0.1, color, 0);
      var rib = color === '#FFFFFF' ? '#D93A2B' : '#FFFFFF', rw = Math.max(1, u(0.12));
      rect(g, x + u(0.12), y + lw, rw, s - 2 * lw, rib);
      rect(g, x + lw, y + u(0.2), s - 2 * lw, rw, rib);
      if (s >= 15) {
        dot(g, x + u(0.12) + rw / 2 - u(0.08), y + u(0.2), Math.max(1, s * 0.07), rib);
        dot(g, x + u(0.12) + rw / 2 + u(0.1), y + u(0.2), Math.max(1, s * 0.07), rib);
      }
      box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K);
      if (big) mark(g, symbolPath, color, x + u(0.62), y + u(0.64), u(0.5));
    },
    solid: function (g, x, y, s, c, u, lw) {
      var t = T;
      // ice with a slanted shine
      poly(g, [x + u(0.14), y + u(0.86), x + u(0.56), y + u(0.14), x + u(0.76), y + u(0.14), x + u(0.34), y + u(0.86)], '#4E7FAC');
      poly(g, [x + u(0.66), y + u(0.86), x + u(0.9), y + u(0.46), x + u(0.98), y + u(0.46), x + u(0.74), y + u(0.86)], t.solidB);
      rect(g, x, y + u(0.05), s, Math.max(1, u(0.13)), '#EAF6FF');
    }
  };
});
