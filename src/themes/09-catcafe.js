/* Rowdy - the cat café: butter and sage, strong coffee, and cats who run the place. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
    var W = '#FFFFFF', CREAM = '#FFF4D6', BUTTER = '#F4CE6A', SAGE = '#AFC39A', SAGE2 = '#94AC80', LEAF = '#5F8A55', LEAF2 = '#7FA968',
      COFFEE = '#6B4330', WOOD = '#C08A55', WOOD2 = '#96633A', GINGER = '#E8963E', GREY = '#9C9690', BLACK = '#4A3F3A', PINK = '#E89C8C';

    function ears(x, y, r, fur) {
      return P('M' + (x - r) + ' ' + y + 'L' + (x - r * 0.9) + ' ' + (y - r * 1.35) + 'L' + (x - r * 0.2) + ' ' + (y - r * 0.6) + 'Z', fur, 3) +
        P('M' + (x + r) + ' ' + y + 'L' + (x + r * 0.9) + ' ' + (y - r * 1.35) + 'L' + (x + r * 0.2) + ' ' + (y - r * 0.6) + 'Z', fur, 3);
    }
    // face centred at x,y; mood: sleep, smug or foam (coffee foam moustache)
    function head(x, y, fur, mood) {
      var s = ears(x, y - 4, 17, fur) + E(x, y, 21, 17, fur, 3), ink = K.ink();
      if (mood === 'sleep') s += L('M' + (x - 13) + ' ' + (y - 3) + 'q5 5 9 0M' + (x + 4) + ' ' + (y - 3) + 'q5 5 9 0', ink, 2.4);
      else s += E(x - 8, y - 3, 3, 4, ink) + E(x + 8, y - 3, 3, 4, ink) + L('M' + (x - 13) + ' ' + (y - 8) + 'h10M' + (x + 3) + ' ' + (y - 8) + 'h10', ink, 2.4);
      s += P('M' + (x - 3) + ' ' + (y + 3) + 'h6l-3 3.5Z', PINK, 1.8) + L('M' + (x - 19) + ' ' + (y + 3) + 'l-11 -2M' + (x - 19) + ' ' + (y + 8) + 'l-10 3M' + (x + 19) + ' ' + (y + 3) + 'l11 -2M' + (x + 19) + ' ' + (y + 8) + 'l10 3', ink, 1.6);
      if (mood === 'foam') s += P('M' + x + ' ' + (y + 7) + 'q-7 -4 -13 2q-4 4 -7 0q2 9 11 7q7 -1 9 -4q2 3 9 4q9 2 11 -7q-3 4 -7 0q-6 -6 -13 -2Z', W, 2.2);
      else s += L('M' + (x - 5) + ' ' + (y + 10) + 'q2.5 2.5 5 -1q2.5 3.5 5 1', ink, 2);
      return s;
    }
    function tail(d, fur) { return L(d, K.ink(), 14) + L(d, fur, 8); }
    // curled up asleep, belly on y = 0
    function loaf(x, y, s, fur) {
      return G(x, y, s, P('M-40 0C-46 -34 -14 -46 10 -42C40 -38 46 -14 38 0Z', fur, 3) + L('M8 -40q-3 8 -9 11M24 -34q-4 7 -10 9', COFFEE, 4) +
        tail('M38 -10C46 6 16 4 -2 -3', fur) + head(-22, -18, fur, 'sleep') + L('M14 -58h9l-9 9h9M28 -74h7l-7 7h7', K.ink(), 2.4));
    }
    // sitting, feet on y = 0
    function sit(x, y, s, fur, mood) {
      return G(x, y, s, tail('M18 -6C40 -2 40 -30 30 -38', fur) + P('M-22 0C-26 -30 -14 -44 0 -44C14 -44 26 -30 22 0Z', fur, 3) + E(0, -13, 10, 13, CREAM) +
        E(-9, -2, 8, 5, fur, 2.6) + E(9, -2, 8, 5, fur, 2.6) + head(0, -52, fur, mood));
    }
    function cup(x, y, s, col, rot) {
      return G(x, y, s, L('M11 -13q12 -1 9 7q-3 6 -11 4', K.ink(), 6) + L('M11 -13q12 -1 9 7q-3 6 -11 4', col, 2) + P('M-13 -18H13L10 -3Q9 0 5 0H-5Q-9 0 -10 -3Z', col, 2.6) + E(0, -18, 13, 3.5, COFFEE, 2.2), rot);
    }
    function steam(x, y, s) {
      var d = 'M0 0C-12 -12 10 -20 0 -34';
      return G(x, y, s, L(d, K.ink(), 8) + L(d, W, 4));
    }
    // espresso machine, base on y = 0, top at -64
    function machine(x, y, s) {
      return G(x, y, s, R(-46, -64, 92, 56, '#D9623F', 3, 9) + R(-52, -10, 104, 10, COFFEE, 3, 3) + L('M-38 -54h24', '#F59A74', 4) + R(-28, -38, 56, 28, CREAM, 2.6, 3) +
        R(-14, -38, 28, 8, GREY, 2.6, 2) + L('M0 -30v4M14 -34h18', K.ink(), 5) + cup(0, -10, 0.75, W) + C(24, -50, 6, W, 2.4) + L('M24 -50l3 -3', K.ink(), 1.8) + C(6, -50, 3.5, BUTTER, 2));
    }
    // hanging plant, hook at x,y
    function plant(x, y, s, drop) {
      var p = L('M0 0L-13 ' + drop + 'M0 0L13 ' + drop + 'M0 0V' + drop, K.ink(), 2), k, side;
      p += P('M-16 ' + drop + 'H16L11 ' + (drop + 20) + 'H-11Z', '#D9713F', 3);
      for (k = 0; k < 4; k++) {
        side = k % 2 ? 1 : -1;
        p += E(side * (8 + k * 3), drop + 4 + k * 8, 8, 5, k % 2 ? LEAF : LEAF2, 2.4);
      }
      return G(x, y, s, p + E(-3, drop - 4, 9, 6, LEAF2, 2.4) + E(8, drop - 6, 7, 5, LEAF, 2.4));
    }
    function fairy(x1, x2, y, sag, step) {
      var n = Math.round((x2 - x1) / step), s = L('M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + sag * 2) + ' ' + x2 + ' ' + y, K.ink(), 2), k, t;
      for (k = 1; k < n; k++) { t = k / n; s += C(x1 + (x2 - x1) * t, y + 4 * sag * t * (1 - t) + 6, 4.5, [CREAM, BUTTER, PINK][k % 3], 2); }
      return s;
    }
    function cakes(x, y, s) {
      return G(x, y, s, E(0, -2, 16, 4, W, 2.6) + R(-3, -20, 6, 18, W, 2.4) + E(0, -20, 30, 5, W, 2.6) + R(-22, -38, 18, 17, PINK, 2.6, 3) + R(-22, -32, 18, 4, CREAM) +
        P('M2 -21V-34L24 -26V-21Z', BUTTER, 2.6) + C(-13, -41, 4, '#C8432F', 2) + L('M3 -34L24 -26', COFFEE, 4));
    }
    function paw(x, y, s, col) { return G(x, y, s, E(0, 4, 8, 6.5, col) + C(-9, -4, 3.4, col) + C(-3, -9, 3.4, col) + C(4, -9, 3.4, col) + C(10, -4, 3.4, col)); }
    function yarn(x, y, r, col) {
      return C(x, y, r, col, 3) + L('M' + (x - r * 0.8) + ' ' + (y - r * 0.3) + 'q' + r + ' ' + -r * 0.5 + ' ' + r * 1.6 + ' ' + r * 0.3 + 'M' + (x - r * 0.8) + ' ' + (y + r * 0.3) + 'q' + r + ' ' + -r * 0.5 + ' ' + r * 1.5 + ' ' + r * 0.2 + 'M' + (x - r * 0.3) + ' ' + (y - r * 0.8) + 'q' + -r * 0.3 + ' ' + r + ' ' + r * 0.2 + ' ' + r * 1.6, K.ink(), 1.6);
    }
    // a shelf with a cat pushing a cup off the end (at the right when dir is 1)
    function shelf(x, y, dir, fur) {
      var s = R(-58, 0, 100, 11, WOOD, 3, 3) + L('M-44 12v14l16 -14', K.ink(), 4) + sit(-24, 0, 0.9, fur, 'smug') + L('M-14 -12Q10 -22 26 -12', K.ink(), 13) + L('M-14 -12Q10 -22 26 -12', fur, 7) +
        cup(45, 6, 0.95, W, 38) + L('M58 14l5 12M46 18l1 12', K.ink(), 2.4);
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + dir + ' 1)">' + s + '</g>';
    }

    return {
      id: 'catcafe', name: 'Cat café',
      tokens: { wall: SAGE, wallLine: SAGE2, wallInk: '#2E1D12', ink: '#38251A', boardA: '#FBF3DC', boardB: '#F2E7C9',
        ghost: '#6E5543', shutterA: WOOD, shutterB: '#DDAE76', junk: WOOD, junkEdge: '#E7C08C', solidA: COFFEE,
        solidB: WOOD2, fog: '#FFFBF0', button: CREAM, buttonInk: '#38251A', chosen: COFFEE, chosenInk: CREAM, dark: false },
      pet: { move: 'hop', draw: function () {
        return sit(-2, 50, 1.2, '#F2A65A', 'foam') + yarn(48, 38, 14, '#E2607A');
      } },
      music: { bpm: 86, key: 65, scale: 'major', lead: 'pluck', swing: 0.3, seventh: true, // rain outside, a cat on the till
        chords: '2 5 1 6 2 5 1 1',
        melody: [". 4 6 1' . 7 6 .", '5 . 2 4 - . 3 .', '3 . 5 7 . 6 5 .', '3 - . . 1 2 3 .', ". 4 6 1' . 6 4 .", '2 . 5 7 - . 5 .', '6 . 5 . 3 . 2 .', '1 - - . . . . .'],
        bass: 'r . . f . . o .', comp: '. . x . . x . .', drums: 'k . s h k . s h' },
      look: { frame: COFFEE, inside: '#FFEBB5', stripe: '#F9DF9C', sill: WOOD, under: WOOD2 },
      awningHeight: 50,
      // a cat tail hanging over the edge of the awning
      awningTop: function (w, h, ol) {
        var x = w * 0.84, d = 'M' + x + ' ' + ol + 'C' + (x + h * 0.35) + ' ' + h * 0.4 + ' ' + (x - h * 0.2) + ' ' + h * 0.55 + ' ' + (x + h * 0.12) + ' ' + h * 0.82;
        var t = Math.max(3, Math.min(h * 0.17, 9));
        return L(d, K.ink(), t + ol * 1.4) + L(d, GINGER, t);
      },
      // wooden shutters with cat ears cut out and a paw print
      closed: function (x, y, w, h) {
        var s = '', half = w / 2, k, sx;
        for (k = 0; k < 2; k++) {
          sx = x + k * half;
          s += R(sx, y, half, h, WOOD, 3) + L('M' + (sx + half / 3) + ' ' + (y + 3) + 'v' + (h - 6) + 'M' + (sx + half * 2 / 3) + ' ' + (y + 3) + 'v' + (h - 6), WOOD2, 3);
          s += R(sx + 5, y + h - 24, half - 10, 10, '#DDAE76', 2.4, 2) + C(x + half + (k ? 7 : -7), y + h / 2 + 12, 3.5, BUTTER, 2);
        }
        return s + ears(x + half, y + 48, 24, COFFEE) + E(x + half, y + 52, 29, 23, COFFEE, 3) + paw(x + half, y + 54, 1.5, CREAM);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, SAGE), x;
        for (x = 14; x < 720; x += 28) s += L('M' + x + ' 52V300', SAGE2, 3);
        s += R(-400, -400, 1520, 436, BUTTER, 3) + R(-400, 36, 1520, 12, WOOD, 3);
        s += fairy(0, 192, 50, 9, 24) + fairy(192, 528, 50, 9, 24) + fairy(528, 720, 50, 9, 24);
        s += loaf(360, 36, 0.62, GREY) + paw(40, 18, 0.9, COFFEE) + paw(66, 24, 0.9, COFFEE) + cup(216, 36, 1, W) + cup(244, 36, 1, PINK) + cakes(522, 36, 0.75);
        s += plant(20, 48, 0.9, 62) + plant(700, 48, 0.9, 92) + plant(192, 48, 0.7, 30) + plant(528, 48, 0.7, 30);
        return s;
      },
      front: function () {
        var s = R(-400, 270, 1520, 400, WOOD, 3) + R(-400, 270, 1520, 9, '#DDAE76', 3), x;
        for (x = -20; x < 720; x += 90) s += L('M' + x + ' 281v19', WOOD2, 3);
        s += machine(36, 296, 0.6) + loaf(36, 259, 0.55, GINGER) + cup(166, 292, 1, PINK) + steam(166, 270, 0.5);
        s += sit(360, 292, 0.68, GINGER, 'foam') + cup(394, 292, 1, W) + cakes(232, 294, 0.9) + cup(500, 292, 0.9, BUTTER);
        s += yarn(586, 284, 13, PINK) + L('M574 291q-22 10 -44 2', K.ink(), 4) + sit(662, 294, 0.72, BLACK, 'smug');
        return s;
      },
      backdrop: function () {
        var s = R(-10, -10, 1220, 820, SAGE), x, k, side;
        for (x = 20; x < 1200; x += 56) s += L('M' + x + ' 60V640', SAGE2, 4);
        s += R(-10, -10, 1220, 62, BUTTER, 3);
        s += fairy(-10, 380, 56, 26, 46) + fairy(380, 820, 56, 30, 44) + fairy(820, 1210, 56, 26, 46);
        s += plant(330, 52, 1.3, 50) + plant(872, 52, 1.3, 66) + plant(456, 52, 1.2, 74) + plant(756, 52, 1.2, 42);
        for (k = 0; k < 2; k++) {
          x = k ? 1030 : 30; side = k ? -1 : 1;
          s += R(x, 190, 140, 190, CREAM, 3, 6) + L('M' + (x + 70) + ' 190v190M' + x + ' 285h140', COFFEE, 6) + R(x - 10, 378, 160, 14, WOOD, 3, 3);
          s += P('M' + (x - 14) + ' 160H' + (x + 154) + 'V186q-21 20 -42 0q-21 20 -42 0q-21 20 -42 0q-21 20 -42 0Z', k ? PINK : BUTTER, 3);
          s += shelf(k ? 964 : 236, 470, side, k ? GREY : GINGER);
        }
        s += loaf(100, 378, 1, BLACK) + cup(1066, 378, 1.4, W) + cup(1128, 378, 1.4, PINK) + plant(200, 52, 1.2, 70) + plant(1000, 52, 1.2, 70);
        s += R(-10, 640, 1220, 170, WOOD, 3) + R(-10, 640, 1220, 20, '#DDAE76', 3);
        for (x = 40; x < 1200; x += 120) s += L('M' + x + ' 664v140', WOOD2, 5);
        s += machine(486, 648, 1.3) + loaf(486, 564, 1.2, GINGER) + cakes(722, 646, 1.5) + cup(600, 644, 1.4, BUTTER) + steam(600, 612, 0.9);
        s += sit(150, 646, 1.5, GREY, 'foam') + cup(232, 646, 1.7, W) + steam(232, 608, 1) + sit(1050, 646, 1.4, GINGER, 'smug') + yarn(940, 620, 26, PINK) + L('M916 636q-40 24 -90 8', K.ink(), 5);
        s += paw(330, 728, 2, WOOD2) + paw(384, 766, 2, WOOD2) + yarn(804, 742, 30, BUTTER) + sit(1150, 800, 1.3, BLACK, 'smug');
        return s;
      },
      picture: function () {
        var s = R(1, 1, 158, 12, BUTTER, 2.4) + fairy(2, 158, 13, 6, 22) + plant(16, 13, 0.6, 30) + plant(146, 13, 0.6, 40);
        s += R(1, 78, 158, 17, WOOD, 2.6) + machine(62, 80, 0.62) + loaf(62, 40, 0.55, GINGER) + sit(118, 80, 0.7, GREY, 'foam') + cup(146, 80, 0.7, W);
        return s;
      },
      winnerBack: function () {
        return R(1, 1, 158, 40, BUTTER, 2.4) + fairy(2, 158, 40, 5, 20) + plant(9, 42, 0.6, 60) + plant(151, 42, 0.6, 76);
      },
      winnerFront: function () {
        return R(1.5, 184, 157, 15, WOOD, 3) + loaf(36, 194, 0.55, GINGER) + cup(94, 192, 0.8, W) + cakes(132, 194, 0.7);
      },
      // a crate of yarn and coffee, the sender's colour on a wide label
      junk: function (g, x, y, s, color, symbolPath, u, lw) {
        var p = lw / 2, w = s - lw, ink = K.ink();
        K.box2(g, x + p, y + p, w, w, s * 0.12, WOOD, 0);
        K.box2(g, x + p, y + u(0.24), w, u(0.6), 0, color, Math.max(1, lw * 0.6), ink);
        // two cat ears and a yarn end peeping over the top
        K.poly(g, [x + u(0.14), y + u(0.24), x + u(0.2), y + u(0.05), x + u(0.38), y + u(0.24)], COFFEE);
        K.poly(g, [x + u(0.62), y + u(0.24), x + u(0.8), y + u(0.05), x + u(0.86), y + u(0.24)], COFFEE);
        K.dot(g, x + u(0.5), y + u(0.17), Math.max(1, s * 0.09), CREAM);
        K.rect(g, x + lw, y + u(0.87), s - 2 * lw, Math.max(1, u(0.05)), WOOD2);
        K.box2(g, x + p, y + p, w, w, s * 0.12, null, lw, ink);
        if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.54), u(0.52));
      },
      // the wooden café counter
      solid: function (g, x, y, s, col, u) {
        var a = (col | 0) % 2;
        K.rect(g, x, y + u(0.08), s, u(0.24), WOOD);
        K.rect(g, x, y + u(0.08), s, Math.max(1, u(0.07)), '#DDAE76');
        K.rect(g, x, y + u(0.42), s, u(0.48), WOOD2);
        K.rect(g, x + u(a ? 0.3 : 0.65), y + u(0.42), Math.max(1, u(0.07)), u(0.48), COFFEE);
        K.dot(g, x + u(a ? 0.68 : 0.28), y + u(0.64), Math.max(0.8, s * 0.05), BUTTER);
      }
    };
  });
})();
