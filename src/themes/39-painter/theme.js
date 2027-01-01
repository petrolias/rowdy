/* Rowdy - Painter. A bright studio full of easels, paint splashes and brushes, with Bob the painter. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var RED = '#E2484D', YEL = '#FFCE3A', BLUE = '#3D8FE0', GREEN = '#5BB85E', PINK = '#F2709C', PURPLE = '#9B6BD6', ORA = '#F2882E';
    var WALL = '#EAF1F4', WOOD = '#C98F55', WOOD2 = '#A06C3A', SKIN = '#F2B98C', SMOCK = '#3D6FB0';
    var COLS = [RED, YEL, BLUE, GREEN, PINK, PURPLE, ORA];

    function splat(x, y, s, col) {
      return G(x, y, s, P('M-16 -4Q-22 -18 -7 -14Q-6 -30 6 -17Q20 -26 16 -9Q32 -6 18 4Q26 20 8 14Q4 30 -5 16Q-22 22 -16 6Q-30 2 -16 -4Z', col, 2.4) +
        C(26, -22, 4, col, 2) + C(-26, 18, 3, col, 2) + E(-6, -7, 5, 3, W));
    }
    function brush(x, y, s, col, rot) { // tip up, around 0,0
      return G(x, y, s, R(-4, -6, 8, 40, WOOD, 2.6, 3) + R(-6, -16, 12, 11, '#C5CAD6', 2.4) + P('M-6 -16Q-8 -30 0 -40Q8 -30 6 -16Z', col, 2.6), rot || 0);
    }
    function palette(x, y, s) {
      var b = P('M-30 0C-30 -22 -8 -28 12 -24C32 -20 38 -2 24 6C14 10 20 22 4 24C-18 26 -30 16 -30 0Z', '#E9C08A', 3) + E(10, 12, 5, 4, WALL, 2), i;
      var at = [[-18, -7], [-6, -16], [9, -15], [22, -7], [-19, 8]];
      for (i = 0; i < 5; i++) b += C(at[i][0], at[i][1], 5, COLS[i], 2);
      return G(x, y, s, b);
    }
    function art(k) { // the little pictures on the canvases, inside -22..22 by -17..17
      if (k === 0) return C(9, -6, 6, YEL, 2) + P('M-22 17L-6 -6L6 8L12 2L22 17Z', GREEN, 2);
      if (k === 1) return P('M0 14C-18 2 -16 -14 -6 -12Q0 -11 0 -5Q0 -11 6 -12C16 -14 18 2 0 14Z', RED, 2);
      if (k === 2) return L('M0 17V2', GREEN, 4) + C(0, -10, 6, PINK, 2) + C(8, -3, 6, PINK, 2) + C(-8, -3, 6, PINK, 2) + C(0, -2, 5, YEL, 2);
      return R(-18, -2, 36, 19, ORA, 2) + P('M-22 -2L0 -16L22 -2Z', RED, 2) + R(-5, 6, 10, 11, BLUE, 2);
    }
    function easel(x, y, s, k) { // stands on y
      return G(x, y, s, L('M-20 0L-4 -76M20 0L4 -76M0 -20V-4', WOOD2, 6) + R(-30, -68, 60, 46, W, 3, 2) + G(0, -45, 1, art(k)) + R(-34, -24, 68, 7, WOOD, 2.6, 2));
    }
    function jar(x, y, s) { // brushes in a pot, stands on y
      return G(x, y, s, brush(-9, -36, 0.8, RED, -18) + brush(2, -42, 0.9, BLUE, 2) + brush(11, -34, 0.75, YEL, 22) + R(-16, -26, 32, 26, '#BFE6F5', 3, 5) + L('M-10 -20v14', W, 3));
    }
    function bucket(x, y, s, col) {
      return G(x, y, s, L('M-17 -26Q0 -48 17 -26', K.ink(), 2.5) + P('M-18 -28H18L14 0H-14Z', '#C5CAD6', 3) + E(0, -28, 18, 5, col, 3) + P('M4 -26q2 16 8 14q5 -3 4 -13Z', col, 2));
    }
    function bob(x, y, s) { // stands on y: a red beret, a moustache, a palette and a brush
      var k = K.ink();
      return G(x, y, s, R(-15, -30, 12, 28, '#5B4A42', 3, 4) + R(3, -30, 12, 28, '#5B4A42', 3, 4) + E(-11, -2, 12, 6, k) + E(13, -2, 12, 6, k) +
        P('M-21 -62Q0 -72 21 -62L22 -24H-22Z', SMOCK, 3) + C(-9, -45, 4, YEL) + C(8, -37, 5, RED) + C(11, -53, 3, GREEN) +
        C(0, -84, 21, SKIN, 3) + P('M-26 -96Q-22 -118 4 -116Q30 -113 27 -98Q4 -90 -26 -96Z', RED, 3) + L('M2 -116l3 -7', k, 4) +
        C(-8, -87, 2.8, k) + C(8, -87, 2.8, k) + E(0, -80, 4.5, 3.5, '#E59A72', 2) +
        P('M0 -75Q-8 -82 -18 -72Q-10 -68 0 -74Q10 -68 18 -72Q8 -82 0 -75Z', '#6B4530', 2) + L('M-5 -68q5 4 10 0', k, 2.2) +
        L('M-18 -56L-32 -42M18 -56L34 -66', SMOCK, 9) + palette(-36, -38, 0.75) + brush(40, -74, 0.9, BLUE, 28) + C(36, -67, 6, SKIN, 2.6) + C(-30, -40, 5, SKIN, 2.4));
    }
    function floor(x, y, w, h) {
      var s = R(x, y, w, h, WOOD, 3), i;
      for (i = y + 16; i < y + h; i += 18) s += L('M' + x + ' ' + i + 'h' + w, WOOD2, 2.5);
      return s;
    }
    function garland(x, y, w) { // pictures pegged on a line
      var s = L('M' + x + ' ' + y + 'h' + w, K.ink(), 2.5), i;
      for (i = 0; i * 70 < w - 50; i++) s += G(x + 40 + i * 70, y + 20, 0.8, R(-28, -22, 56, 44, W, 3, 2) + art(i % 4) + R(-4, -28, 8, 12, WOOD, 2));
      return s;
    }

    return {
      id: 'painter', group: 'fun', name: 'Painter',
      tokens: { wall: WALL, wallLine: '#D3E0E6', wallInk: '#22324A', ink: '#22324A', boardA: '#FCFBF7', boardB: '#F2F0E9',
        ghost: '#5A6B86', shutterA: WOOD, shutterB: '#E2B27C', junk: PURPLE, junkEdge: '#C9AEEA', solidA: '#7A5230',
        solidB: WOOD2, fog: '#FDFDFB', button: '#FFF8E8', buttonInk: '#22324A', chosen: '#2F5FA8', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () { return bob(-2, 55, 0.9) + K.live('bob', splat(-50, -34, 0.6, PINK)) + K.live('bob', splat(52, 20, 0.5, GREEN)); } },
      look: { frame: '#E0B040', inside: '#FFFBF0', stripe: '#F8EFD8', sill: WOOD, under: WOOD2 },
      awningHeight: 48,
      awningTop: function (w, h) { // drops of paint
        var s = '', i;
        if (h >= 30) for (i = 0; i < 5; i++) s += splat(w * (0.1 + i * 0.2), h * 0.16, h / 170, COLS[(i + 1) % 7]);
        return s;
      },
      closed: function (x, y, w, h) { // the back of a canvas with a splash
        var s = R(x, y, w, h, '#F2E4C8', 3), i = w * 0.09;
        s += R(x + i, y + i, w - 2 * i, h - 2 * i, 'none', 3) + L('M' + (x + i) + ' ' + (y + h / 2) + 'h' + (w - 2 * i), WOOD2, 5);
        return s + splat(x + w / 2, y + h / 2, w / 62, BLUE);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, WALL), i;
        for (i = 0; i < 14; i++) s += splat(14 + i * 54, 74 + (i * i * 37 + i * 11) % 170, 0.5, COLS[i % 7]);
        return s + R(-400, -400, 1520, 420, WOOD, 3) + garland(-30, 24, 780);
      },
      front: function () {
        var s = floor(-400, 264, 1520, 300) + R(-400, 258, 1520, 9, WOOD2, 3);
        s += easel(22, 292, 0.85, 0) + jar(108, 292, 0.8) + bucket(192, 292, 0.85, RED) + bob(360, 298, 0.66) + easel(528, 294, 0.8, 2) + jar(612, 292, 0.8);
        return s + easel(700, 292, 0.85, 3) + palette(270, 282, 0.7) + bucket(444, 292, 0.7, BLUE);
      },
      backdrop: function () {
        var s = '', i;
        for (i = 0; i < 24; i++) s += splat(40 + (i * 293) % 1130, 130 + (i * i * 71 + i * 37) % 440, 0.7 + (i % 3) * 0.35, COLS[i % 7]);
        s += garland(-10, 30, 1230) + floor(-10, 690, 1220, 120) + R(-10, 682, 1220, 12, WOOD2, 3);
        s += easel(110, 730, 2.4, 0) + easel(1090, 730, 2.4, 2) + easel(320, 700, 1.7, 1) + easel(880, 700, 1.7, 3);
        s += bob(600, 756, 1.55) + bucket(440, 750, 1.4, YEL) + bucket(760, 752, 1.4, GREEN) + jar(240, 764, 1.5) + jar(960, 764, 1.5);
        return s + brush(420, 250, 2.2, RED, -40) + brush(780, 260, 2.2, BLUE, 40) + palette(600, 200, 2.2);
      },
      picture: function () {
        return splat(40, 22, 0.55, PINK) + splat(122, 18, 0.5, BLUE) + floor(1, 76, 158, 19) + easel(28, 86, 0.72, 0) + easel(132, 86, 0.72, 1) + bob(80, 92, 0.6);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, WALL) + splat(16, 40, 0.5, RED) + splat(144, 70, 0.6, GREEN) + splat(14, 110, 0.4, BLUE) + floor(2, 176, 156, 22);
      },
      winnerFront: function () { return bucket(22, 196, 0.6, RED) + jar(50, 198, 0.55) + palette(100, 186, 0.6) + bucket(138, 196, 0.6, BLUE); },
      confetti: function (k, x, y, rot, col) { return k % 3 ? splat(x, y, 0.26, col) : brush(x, y, 0.35, col, rot); },
      junk: function (g, x, y, s, color, path, u, lw) { // a canvas with a blot in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.08, '#F2E4C8', lw, k);
        K.dot(g, x + s / 2, y + s / 2, s * 0.3, color);
        K.dot(g, x + u(0.76), y + u(0.26), s * 0.08, color);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.4));
      },
      solid: function (g, x, y, s, col, u) { // a shelf with dabs of paint
        K.rect(g, x, y + u(0.6), s, u(0.22), WOOD);
        K.dot(g, x + u(0.3), y + u(0.4), s * 0.13, COLS[(col | 0) % 7]);
        K.dot(g, x + u(0.7), y + u(0.4), s * 0.13, COLS[((col | 0) + 2) % 7]);
      }
    };
  });
})();
