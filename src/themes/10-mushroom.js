/* Rowdy - the mushroom garden: cottages in giant mushrooms at dusk. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
    var W = '#FFFFFF', CREAM = '#FFF1D6', ORANGE = '#EE8432', OCHRE = '#E0AE3A', VIOLET = '#8E67B8', STEM = '#EAD7AE', STEM2 = '#CDB383',
      MOSS = '#4A6B38', MOSS2 = '#6E9446', PLUM = '#5A3560', PLUM2 = '#7C4A74', WOOD = '#B07A45', WOOD2 = '#84552F',
      FROG = '#9CC653', FUR = '#6B5563', PINK = '#E9958A', FLY = '#FFE469', TIN = '#7FA8A4';
    var CAPS = [ORANGE, VIOLET, OCHRE];

    // odd caps, brim at y = 0, about 150 wide: 0 bent cone, 1 wavy pancake, 2 lumpy bell
    function cap(x, y, s, kind, col) {
      var d = ['M-74 0C-44 -10 -30 -62 6 -70C28 -76 50 -70 58 -52C44 -58 32 -54 34 -44C46 -20 62 -12 76 0Q38 12 0 4Q-38 12 -74 0Z',
        'M-76 -6C-84 -30 -44 -34 -30 -44C-8 -58 24 -38 44 -40C70 -42 86 -20 74 -4Q56 10 38 0Q18 12 0 2Q-20 14 -40 2Q-60 10 -76 -6Z',
        'M-72 0C-70 -30 -50 -30 -42 -46C-32 -74 14 -76 30 -54C40 -38 72 -34 72 0Q36 10 0 6Q-36 10 -72 0Z'][kind];
      var marks = [L('M-32 -16q10 -26 28 -36', '#FFE3B0', 4) + L('M14 -20q10 6 22 4M-10 -8q12 6 26 2', K.ink(), 2.5),
        L('M-62 -16q6 -12 22 -16', '#FFE3B0', 4) + L('M-20 -18q10 -8 20 0t20 0t20 0', K.ink(), 2.5),
        L('M-52 -12q4 -14 14 -20M-24 -46q8 -12 22 -12', '#FFE3B0', 4) + E(20, -28, 11, 6, CREAM, 2.5) + E(-12, -20, 7, 4, CREAM, 2.5) + E(46, -14, 6, 4, CREAM, 2.5)][kind];
      return G(x, y, s, P(d, col || CAPS[kind], 3.5) + marks);
    }
    function fly(x, y, r) { return C(x, y, r * 2.1, PLUM2) + C(x, y, r, FLY, 1.5); }
    function fern(x, y, s, flip) {
      var t = L('M0 0Q4 -34 30 -48', K.ink(), 4), k, px, py;
      for (k = 1; k < 6; k++) {
        px = k * k * 0.6 + k * 1.6; py = -k * 9;
        t += E(px - 9 + k, py + 1, 12 - k, 6, MOSS2, 1.5) + E(px + 9 - k, py + 6, 12 - k, 6, MOSS2, 1.5);
      }
      return G(x, y, 1, '<g transform="scale(' + (flip ? -s : s) + ' ' + s + ')">' + t + '</g>');
    }
    // round wooden door used as a shutter
    function door(x, y, rx, ry) {
      return E(x, y, rx, ry, WOOD, 3) + L('M' + (x - rx * 0.35) + ' ' + (y - ry * 0.85) + 'v' + ry * 1.7 + 'M' + (x + rx * 0.35) + ' ' + (y - ry * 0.85) + 'v' + ry * 1.7, WOOD2, 3) +
        L('M' + (x - rx * 0.65) + ' ' + (y - ry * 0.45) + 'q' + rx * 0.15 + ' ' + -ry * 0.25 + ' ' + rx * 0.4 + ' ' + -ry * 0.35, '#E0AE72', 3);
    }
    // snail pulling a little cart, ground at y = 0, heading right
    function snail(x, y, s) {
      var t = R(-78, -28, 34, 18, WOOD, 3, 3) + C(-70, -26, 9, ORANGE, 2.5) + C(-55, -29, 10, VIOLET, 2.5) + C(-61, -8, 8, WOOD2, 3) + L('M-44 -16L-24 -8', K.ink(), 2.5);
      t += P('M-28 0Q-20 -12 6 -10L22 -12Q18 -38 32 -38Q46 -36 40 -14Q40 0 24 0Z', '#D9C97A', 3) + C(-4, -22, 18, PLUM2, 3) + L('M-4 -22q6 0 5 -6q-2 -8 -11 -5q-9 5 -4 15q8 11 20 2', K.ink(), 2.5);
      t += L('M28 -36l-3 -14M36 -36l7 -12', K.ink(), 3) + C(25, -52, 4, W, 2) + C(44, -50, 4, W, 2) + C(26, -52, 1.6, K.ink()) + C(45, -50, 1.6, K.ink()) + L('M29 -22q4 4 8 0', K.ink(), 2);
      return G(x, y, s, t);
    }
    // frog under a leaf-shaped umbrella, feet at y = 0
    function frog(x, y, s) {
      var t = E(-13, -5, 10, 6, FROG, 2.5) + E(13, -5, 10, 6, FROG, 2.5) + E(0, -17, 17, 16, FROG, 3) + E(0, -12, 10, 9, '#DCEB9C');
      t += C(-9, -33, 7, FROG, 2.5) + C(9, -33, 7, FROG, 2.5) + C(-9, -34, 2.2, K.ink()) + C(9, -34, 2.2, K.ink()) + L('M-10 -24q10 7 20 0', K.ink(), 2.2);
      t += L('M17 -14V-52', K.ink(), 3) + P('M-18 -50Q-10 -76 20 -76Q48 -74 52 -50Q42 -58 34 -50Q26 -58 17 -50Q8 -58 0 -50Q-8 -58 -18 -50Z', VIOLET, 3) + C(17, -18, 4, FROG, 2);
      return G(x, y, s, t);
    }
    // mole peeking from a heap, ground at y = 0
    function mole(x, y, s) {
      var t = E(0, 0, 30, 9, '#2F1F2E', 3) + P('M-18 0C-20 -40 20 -40 18 0Z', FUR, 3) + E(0, -12, 7, 5, PINK, 2.5);
      t += C(-9, -20, 5, 'none', 2) + C(9, -20, 5, 'none', 2) + L('M-4 -20h8', K.ink(), 2) + C(-9, -20, 1.6, K.ink()) + C(9, -20, 1.6, K.ink());
      t += P('M-32 2Q-22 -10 -10 2Q0 -4 10 2Q22 -10 32 2Q18 12 0 11Q-18 12 -32 2Z', WOOD2, 3) + E(-19, -1, 6, 4, PINK, 2) + E(19, -1, 6, 4, PINK, 2);
      return G(x, y, s, t);
    }
    function can(x, y, s) {
      return G(x, y, s, L('M-14 -26q14 -20 28 0', K.ink(), 6) + P('M14 -16L36 -32L40 -26L14 -4Z', TIN, 3) + E(39, -30, 4, 8, TIN, 2.5) + R(-18, -28, 34, 28, TIN, 3, 5) + L('M-11 -21v12', W, 3));
    }
    // a whole little mushroom house standing on y = 0
    function house(x, y, s, kind) {
      var t = P('M-38 0Q-26 -50 -34 -100H34Q26 -50 40 0Z', STEM, 3.5) + P('M-14 0V-26a14 16 0 0 1 28 0V0Z', WOOD, 3) + C(7, -16, 2.6, K.ink());
      t += C(0, -68, 15, FLY, 3) + L('M0 -83v30M-15 -68h30', WOOD2, 3) + L('M-26 -12q4 -30 0 -66', STEM2, 4);
      return G(x, y, s, t + cap(0, -94, 1.15, kind));
    }

    return {
      id: 'mushroom', name: 'Mushroom garden',
      tokens: { wall: MOSS, wallLine: '#5B7F45', wallInk: '#FFF6E0', ink: '#2A1B2E', boardA: '#F4F1E1', boardB: '#E7E6D2',
        ghost: '#4F6B42', shutterA: WOOD, shutterB: '#CB975C', junk: WOOD, junkEdge: '#DDB67C', solidA: '#3D2B3F',
        solidB: WOOD2, fog: '#FBF8EE', button: CREAM, buttonInk: '#2A1B2E', chosen: ORANGE, chosenInk: '#2A1B2E', dark: true },
      pet: { move: 'drive', draw: function () {
        return K.live('bob', G(16, 34, 0.98, snail(0, 0, 1)));
      } },
      music: { bpm: 168, beats: 3, key: 62, scale: 'dorian', lead: 'flute', // a jig in wet grass
        chords: '1 7 1 4 1 7 5 1',
        melody: ['1 2 3 5 . 3', '2 3 2 7, . 2', '1 2 3 5 . 6', "6 5 4 1' . .", "1' 7 6 5 . 3", '2 3 4 2 . 7,', '5, . 7, 2 4 2', '1 - . 1 . .'],
        bass: 'r . . f . .', comp: '. . x . . x', drums: 'k . h s . h' },
      look: { frame: WOOD2, inside: '#FFE7B0', stripe: '#FADB97', sill: WOOD, under: WOOD2 },
      awningHeight: 50,
      // a tuft of moss with two tiny caps
      awningTop: function (w, h, ol) {
        var r = Math.max(4, Math.min(h * 0.2, 12)), sw = ol > 2 ? 2 : 1;
        var s = R(ol / 2, ol / 2, w - ol, Math.max(3, h * 0.12), MOSS2, sw, 3);
        return s + P('M' + (w * 0.82 - r) + ' ' + (r + 2) + 'q' + r + ' ' + -r * 2 + ' ' + r * 2 + ' 0Z', ORANGE, sw) +
          P('M' + (w * 0.82 + r) + ' ' + (r + 3) + 'q' + r * 0.7 + ' ' + -r * 1.4 + ' ' + r * 1.4 + ' 0Z', VIOLET, sw);
      },
      // two round wooden doors pulled shut
      closed: function (x, y, w, h) {
        var half = w / 2, s = R(x, y, w, h, STEM, 3), k, cx;
        for (k = 0; k < 2; k++) {
          cx = x + half / 2 + k * half;
          s += door(cx, y + h / 2 + 4, half / 2 - 3, h / 2 - 8) + C(cx + (k ? -1 : 1) * (half / 2 - 14), y + h / 2 + 8, 4, OCHRE, 2);
        }
        // "asleep": a sign with a crescent
        return s + L('M' + (x + half - 18) + ' ' + (y + 52) + 'L' + (x + half) + ' ' + (y + 34) + 'l18 18', K.ink(), 2) + R(x + half - 26, y + 50, 52, 32, CREAM, 3, 6) +
          P('M' + (x + half + 4) + ' ' + (y + 56) + 'a11 11 0 1 0 8 16a9 9 0 0 1 -8 -16Z', OCHRE, 2);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, MOSS), x, k, cx;
        s += R(-400, -400, 1520, 440, PLUM) + P('M-400 40Q-200 20 0 42Q90 18 180 40Q270 16 360 40Q450 16 540 40Q630 18 720 42Q900 20 1120 40V60H-400Z', MOSS, 3);
        for (x = 6; x < 720; x += 46) s += L('M' + x + ' ' + (110 + (x % 3) * 30) + 'q6 -10 14 -2', '#5B7F45', 3);
        // one stem house behind every window, capped
        for (k = 0; k < 4; k++) {
          cx = K.CX[k];
          s += P('M' + (cx - 74) + ' 300Q' + (cx - 60) + ' 190 ' + (cx - 68) + ' 84H' + (cx + 68) + 'Q' + (cx + 60) + ' 190 ' + (cx + 76) + ' 300Z', STEM, 3.5);
          s += L('M' + (cx - 66) + ' 270q6 -80 0 -160', STEM2, 5) + cap(cx, 83, 1.14, [0, 1, 2, 1][k], [ORANGE, VIOLET, OCHRE, ORANGE][k]);
        }
        var f = [[22, 34], [192, 22], [204, 130], [360, 16], [352, 180], [528, 30], [520, 140], [700, 60], [24, 150]];
        for (k = 0; k < f.length; k++) s += fly(f[k][0], f[k][1], 3.5);
        return s + fern(8, 270, 1.3) + fern(712, 270, 1.3, true);
      },
      front: function () {
        var s = P('M-400 272Q-200 262 0 274Q180 262 360 274Q540 262 720 272Q900 262 1120 274V700H-400Z', MOSS2, 3);
        s += E(150, 290, 24, 5, STEM2, 2.5) + E(400, 292, 30, 5, STEM2, 2.5);
        s += fern(28, 298, 0.8) + mole(78, 284, 0.9) + snail(240, 296, 0.85) + frog(362, 290, 0.8) + can(486, 294, 0.9) + fern(554, 298, 0.7, true);
        return s + cap(652, 296, 0.34, 2, VIOLET) + cap(696, 298, 0.28, 0) + fly(188, 250, 3) + fly(440, 254, 3);
      },
      backdrop: function () {
        var s = R(-10, -10, 1220, 820, PLUM) + R(-10, 210, 1220, 200, PLUM2) + L('M-10 210H1210', '#9B5F86', 6), k;
        s += C(770, 196, 34, CREAM, 3) + E(760, 188, 7, 5, STEM2) + E(782, 208, 5, 4, STEM2);
        s += P('M-10 330Q140 250 300 320Q450 270 600 330Q760 270 900 316Q1060 240 1210 320V810H-10Z', MOSS, 3);
        s += house(100, 540, 1.9, 0) + house(1100, 550, 2, 2) + house(285, 470, 1, 1) + house(930, 466, 0.95, 0);
        s += P('M-10 560Q200 520 420 576Q620 610 820 570Q1010 520 1210 566V810H-10Z', MOSS2, 3);
        s += P('M560 590Q640 650 540 700Q470 750 500 810H720Q640 740 700 690Q760 640 610 590Z', STEM2, 3);
        var f = [[60, 120], [190, 200], [330, 90], [430, 180], [510, 60], [690, 110], [860, 60], [950, 210], [1070, 100], [1160, 230], [400, 330], [820, 350], [240, 600], [990, 610]];
        for (k = 0; k < f.length; k++) s += fly(f[k][0], f[k][1], 4);
        s += fern(10, 700, 2.4) + fern(1190, 690, 2.6, true);
        s += snail(300, 710, 1.4) + frog(890, 700, 1.5) + mole(160, 750, 1.4) + can(1040, 744, 1.5) + cap(390, 776, 0.7, 2, VIOLET) + cap(790, 772, 0.6, 0);
        return s;
      },
      picture: function () {
        var s = R(1, 1, 158, 94, PLUM) + C(80, 20, 10, CREAM, 2.5) + P('M1 58Q40 40 80 56Q120 40 159 56V95H1Z', MOSS, 2.6);
        s += house(36, 80, 0.45, 0) + house(124, 80, 0.45, 2) + P('M1 74Q80 64 159 74V95H1Z', MOSS2, 2.6);
        return s + snail(92, 90, 0.55) + fly(66, 40, 2.4) + fly(98, 48, 2.4) + fly(14, 14, 2) + fly(146, 20, 2);
      },
      winnerBack: function () {
        return R(1, 1, 158, 90, PLUM) + cap(80, 56, 1.02, 1, VIOLET) + fly(16, 18, 2.6) + fly(142, 14, 2.6) + fly(150, 90, 2.4) + fern(8, 182, 0.9) + fern(152, 182, 0.9, true);
      },
      winnerFront: function () {
        return P('M1.5 182Q80 170 158.5 182V198.5H1.5Z', MOSS2, 3) + snail(62, 196, 0.55) + frog(132, 195, 0.55) + cap(98, 197, 0.16, 0);
      },
      // wicker basket, the sender's colour on a wide cloth
      junk: function (g, x, y, s, color, symbolPath, u, lw) {
        var p = lw / 2, w = s - lw, k, t = Math.max(1, u(0.07));
        K.box2(g, x + p, y + p, w, w, s * 0.18, '#C08A4C', 0);
        for (k = 0; k < 4; k++) {
          K.rect(g, x + u(0.14 + k * 0.21), y + u(0.76), Math.max(1, u(0.1)), u(0.09), WOOD2);
          K.rect(g, x + u(0.24 + k * 0.17), y + u(0.86), Math.max(1, u(0.1)), u(0.08), WOOD2);
          K.rect(g, x + u(0.14 + k * 0.21), y + u(0.08), Math.max(1, u(0.1)), u(0.1), WOOD2);
        }
        K.rect(g, x + lw, y + u(0.82), s - 2 * lw, t, '#E2B577');
        K.box2(g, x + p, y + u(0.2), w, u(0.56), 0, color, Math.max(1, lw * 0.6), K.ink());
        K.rect(g, x + lw, y + u(0.08), s - 2 * lw, t, '#E2B577');
        K.box2(g, x + p, y + p, w, w, s * 0.18, null, lw, K.ink());
        if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.48), u(0.5));
      },
      // a mossy log
      solid: function (g, x, y, s, col, u) {
        var a = (col | 0) % 2;
        K.rect(g, x, y + u(0.1), s, u(0.82), WOOD2);
        K.rect(g, x, y, s, u(0.24), MOSS2);
        K.dot(g, x + u(a ? 0.28 : 0.7), y + u(0.22), s * 0.13, MOSS2);
        K.rect(g, x + u(a ? 0.1 : 0.34), y + u(0.5), u(0.5), Math.max(1, u(0.08)), '#3D2B3F');
        K.rect(g, x + u(a ? 0.44 : 0.14), y + u(0.72), u(0.38), Math.max(1, u(0.08)), '#B07A45');
      }
    };
  });
})();
