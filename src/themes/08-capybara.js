/* Rowdy - the capybara spa: a hot spring at dusk, run by very calm capybaras. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
    var W = '#FFFFFF', CREAM = '#FFF3DC', ORANGE = '#F28C28', SUN = '#FFC24D', RED = '#D9482F', TEAL = '#1F6670',
      WOOD = '#C98A52', WOOD2 = '#A66A3C', FUR = '#B9834F', FUR2 = '#8E5C36', MUZ = '#7A4E30', POOL = '#7FD6D0', POOL2 = '#BDEDE6',
      STONE = '#7C8A8E', STONE2 = '#5D6B72', BAM = '#A9C25A', BAM2 = '#7E9838';

    function orange(x, y, r) {
      return C(x, y, r, ORANGE, 2.5) + L('M' + (x - r * 0.55) + ' ' + (y - r * 0.15) + 'q' + r * 0.1 + ' ' + -r * 0.45 + ' ' + r * 0.5 + ' ' + -r * 0.55, '#FFD08A', 2) +
        P('M' + x + ' ' + (y - r) + 'q' + r * 0.3 + ' ' + -r * 0.9 + ' ' + r + ' ' + -r * 0.6 + 'q' + -r * 0.2 + ' ' + r * 0.7 + ' ' + -r + ' ' + r * 0.6 + 'Z', '#4E9B4A', 1.8);
    }
    // head in three quarter profile, looking right; chin near y = 0
    function head(fruit) {
      var s = E(-19, -38, 6.5, 8, FUR2, 3) + E(-19, -37, 2.5, 4, MUZ);
      s += P('M-28 -6C-32 -26 -24 -40 -6 -40C6 -40 14 -36 24 -34C36 -33 40 -26 39 -14C38 -2 30 4 18 3L-10 3C-20 3 -27 1 -28 -6Z', FUR, 3);
      s += P('M19 -33C34 -34 40 -26 39 -14C38 -2 30 4 18 3C13 -7 13 -23 19 -33Z', MUZ, 3);
      s += E(31, -26, 2.6, 1.8, K.ink()) + L('M38 -11q-7 6 -14 2', K.ink(), 2.2) + L('M-22 -30q7 -6 16 -6', '#D7A56E', 3);
      s += L('M-5 -27q5 3 10 0', K.ink(), 3) + E(-4, -15, 5, 3, '#E58C6A') + E(-5, -42, 5.5, 6.5, FUR, 3) + E(-5, -41, 2, 3, MUZ);
      if (fruit !== false) s += orange(9, -49, 10);
      return s;
    }
    // soaking: waterline at y = 0
    function soak(x, y, s, flip, extra) {
      var b = P('M-52 2C-52 -22 -30 -28 -12 -24L14 -10L14 2Z', FUR, 3) + L('M-42 -14q8 -8 20 -7', '#D7A56E', 3) + G(2, -3, 1, head()) + (extra || '');
      b += L('M-58 3q10 -6 20 0t20 0t20 0t20 0t20 0', W, 4);
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + b + '</g>';
    }
    // sitting on dry land, feet at y = 0
    function sit(x, y, s) {
      var b = P('M-34 0C-40 -28 -24 -48 0 -46C18 -44 24 -26 22 0Z', FUR, 3) + E(-18, -10, 13, 11, FUR2, 3) + R(-22, -5, 18, 7, MUZ, 2.5, 3) +
        R(6, -17, 8, 19, FUR2, 2.5, 3) + G(4, -34, 1, head());
      return G(x, y, s, b);
    }
    function duck(x, y, s) {
      return G(x, y, s, P('M-13 -8C-14 2 12 4 14 -8L16 -16L6 -11Z', SUN, 2.5) + C(-6, -17, 8, SUN, 2.5) + P('M-13 -18l-9 2l8 5Z', ORANGE, 2) + C(-8, -19, 1.7, K.ink()) + L('M-2 -6q5 4 10 -1', WOOD2, 2));
    }
    function steam(x, y, s) {
      var d = 'M0 0C-14 -14 12 -24 0 -40C-8 -50 0 -60 8 -58';
      return G(x, y, s, L(d, K.ink(), 9) + L(d, W, 5));
    }
    function lantern(x, y, s, col) {
      return G(x, y, s, L('M0 -16V0', K.ink(), 2.5) + E(0, 17, 15, 17, col, 3) + L('M-14 11H14M-14 23H14', CREAM, 2) + L('M-9 9q2 -5 6 -7', W, 2.5) +
        R(-8, -2, 16, 6, K.ink(), 0, 2) + R(-8, 30, 16, 6, K.ink(), 0, 2) + L('M0 36v9', SUN, 3));
    }
    function bamboo(x, y, h) {
      var s = R(x, y, 14, h, BAM, 3, 3) + R(x + 3, y + 3, 3, h - 6, '#D3E58C'), k;
      for (k = y + 26; k < y + h - 8; k += 42) s += R(x - 2, k, 18, 6, BAM2, 2.5, 3);
      return s;
    }
    // bamboo spout pouring to the right (dir 1) or left (-1)
    function spout(x, y, dir, len) {
      var water = 'M' + (x + dir * 40) + ' ' + (y + 8) + 'q' + dir * 14 + ' 4 ' + dir * 14 + ' ' + len;
      return L(water, K.ink(), 11) + L(water, POOL2, 6) + G(x, y, 1, R(dir > 0 ? 0 : -44, -7, 44, 15, BAM, 3, 5) + R(dir > 0 ? 30 : -38, -9, 8, 19, BAM2, 2.5, 2), dir * 8);
    }
    function towels(x, y, s) {
      var t = '', cols = [CREAM, RED, POOL];
      for (var k = 0; k < 3; k++) t += R(-20 + k * 2, -12 - k * 11, 40 - k * 4, 12, cols[k], 2.6, 5) + L('M' + (-14 + k * 2) + ' ' + (-6 - k * 11) + 'h' + (28 - k * 4), K.ink(), 1.4);
      return G(x, y, s, t);
    }
    function stone(x, y, rx, ry, col) { return E(x, y, rx, ry, col || STONE, 3) + L('M' + (x - rx * 0.6) + ' ' + (y - ry * 0.3) + 'q' + rx * 0.3 + ' ' + -ry * 0.5 + ' ' + rx * 0.7 + ' ' + -ry * 0.5, '#C4D2D4', 2.5); }
    function stones(x1, x2, y, r) {
      var s = '', k = 0, x;
      for (x = x1; x < x2; x += r * 1.8, k++) s += stone(x, y + (k % 3) * 2, r + (k % 2) * 4, r * 0.55 + (k % 3), k % 2 ? STONE2 : STONE);
      return s;
    }
    function sunset(x, y, r) { return C(x, y, r, SUN, 3) + L('M' + (x - r * 0.6) + ' ' + (y - r * 0.3) + 'q' + r * 0.2 + ' ' + -r * 0.4 + ' ' + r * 0.6 + ' ' + -r * 0.45, '#FFE9AE', 3); }

    return {
      id: 'capybara', name: 'Capybara spa',
      tokens: { wall: TEAL, wallLine: '#2D7F88', wallInk: '#FFF6E6', ink: '#25272E', boardA: '#F5F2E6', boardB: '#E7E5D6',
        ghost: '#4E6A63', shutterA: WOOD, shutterB: '#E2AA70', junk: WOOD, junkEdge: '#EBC08C', solidA: '#3D4A53',
        solidB: STONE, fog: '#F8FBF8', button: CREAM, buttonInk: '#25272E', chosen: ORANGE, chosenInk: '#25272E', dark: true },
      pet: { move: 'swim', draw: function () {
        // round the bath on a rubber ring, with a passenger
        return G(4, 30, 0.95, sit(0, 0, 1)) + E(0, 34, 58, 18, ORANGE, 3) + P('M-40 25Q0 40 42 24L38 20Q0 33 -36 21Z', W) + P('M-58 34Q0 60 58 34L58 40Q0 66 -58 40Z', '#5FC3CF', 3) + K.live('bob', G(-44, 26, 1, duck(0, 0, 1)));
      } },
      music: { bpm: 74, key: 67, scale: 'major', lead: 'flute', // warm water, no plans
        chords: '1 6 4 1 2 6 5 1',
        melody: ['5 - - 6 5 - 3 -', '1 - 2 3 - - . .', "6 - - 5 6 - 1' -", '5 - - - . . . .', '2 - 3 5 - - 3 2', '3 - - 1 6, - . .', '5, - 1 2 - 3 2 -', '1 - - - . . . .'],
        bass: 'r . . . f . . .', comp: '. . x . . . x .', drums: 'w . . h . . w .' },
      look: { frame: WOOD2, inside: '#FFE9BC', stripe: '#FBDDA2', sill: WOOD, under: WOOD2 },
      awningHeight: 50,
      // a little roof beam with an orange resting on it
      awningTop: function (w, h, ol) {
        var r = Math.max(3, Math.min(h * 0.16, 9)), s = R(ol / 2, ol / 2, w - ol, Math.max(3, h * 0.12), WOOD2, ol > 2 ? 2 : 1, 2);
        return s + C(w * 0.87, r + h * 0.12, r, ORANGE, ol > 2 ? 2 : 1) + E(w * 0.87 + r * 0.5, h * 0.12 + 1.5, r * 0.6, r * 0.3, '#4E9B4A', 1);
      },
      closed: function (x, y, w, h) {
        var s = '', k, j, half = w / 2, sx;
        for (k = 0; k < 2; k++) {
          sx = x + k * half;
          s += R(sx, y, half, h, WOOD, 3) + R(sx + 7, y + 8, half - 14, h - 40, CREAM, 2.6);
          for (j = 1; j < 3; j++) s += L('M' + (sx + 7 + j * (half - 14) / 3) + ' ' + (y + 8) + 'v' + (h - 40), WOOD2, 3);
          for (j = 1; j < 4; j++) s += L('M' + (sx + 7) + ' ' + (y + 8 + j * (h - 40) / 4) + 'h' + (half - 14), WOOD2, 3);
          s += E(x + half + (k ? 6 : -6), y + h - 46, 2.6, 6, K.ink()) + L('M' + (sx + 8) + ' ' + (y + h - 16) + 'h' + (half - 16), '#E2AA70', 6);
        }
        // "soaking, back later": a sign with an orange
        return s + L('M' + (x + half - 20) + ' ' + (y + 46) + 'L' + (x + half) + ' ' + (y + 30) + 'l20 16', K.ink(), 2) + R(x + half - 28, y + 44, 56, 34, '#E2AA70', 3, 5) + orange(x + half, y + 64, 10);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, TEAL), x, k;
        for (x = 14; x < 720; x += 42) s += L('M' + x + ' 40V300', '#2D7F88', 3);
        // tiled roof
        s += R(-400, -400, 1520, 420, '#D9602F', 3);
        for (x = -12; x < 730; x += 30) s += P('M' + x + ' 20a15 13 0 0 0 30 0Z', '#D9602F', 3);
        s += L('M0 8H720', '#F59A55', 4) + L('M0 46Q90 62 192 45Q276 62 360 44Q450 62 528 45Q624 62 720 46', K.ink(), 2);
        var lx = [22, 192, 360, 528, 698];
        for (k = 0; k < lx.length; k++) s += lantern(lx[k], k % 2 ? 46 : 50, 0.8, k % 2 ? ORANGE : RED);
        s += bamboo(2, 104, 196) + bamboo(20, 140, 160) + bamboo(699, 96, 204) + bamboo(682, 150, 150);
        for (k = 0; k < 3; k++) s += bamboo([185, 353, 521][k], 112, 178);
        s += steam(192, 112, 0.6) + steam(528, 112, 0.6);
        return s;
      },
      front: function (ids) {
        var s = R(-400, 268, 1520, 400, POOL, 3), x;
        s += L('M20 290q12 -6 24 0t24 0M250 294q12 -6 24 0t24 0M450 292q12 -6 24 0t24 0M640 295q12 -6 24 0', POOL2, 3);
        s += spout(16, 244, 1, 24) + spout(704, 244, -1, 24);
        s += steam(150, 270, 0.7) + steam(398, 272, 0.8) + steam(572, 268, 0.6);
        s += stones(-4, 80, 296, 18) + stones(664, 740, 296, 18);
        s += soak(108, 280, 0.82) + soak(320, 283, 0.9, false, duck(-30, -22, 0.9)) + soak(520, 282, 0.82, true);
        s += towels(214, 290, 0.9) + orange(244, 281, 9) + duck(440, 288, 1) + orange(590, 284, 9) + towels(628, 290, 0.8);
        return s;
      },
      backdrop: function () {
        var s = R(-10, -10, 1220, 190, '#F28C50') + R(-10, 180, 1220, 90, '#F5A65B') + L('M-10 180H1210', '#F8BD70', 6), x, k;
        s += sunset(770, 118, 46);
        s += P('M-10 300Q120 170 290 262Q430 196 600 270Q760 200 930 262Q1070 160 1210 270V810H-10Z', TEAL, 3);
        for (k = 0; k < 18; k++) if (k < 5 || k > 12) s += L('M' + (20 + k * 68) + ' ' + (330 + (k % 3) * 14) + 'v200', '#2D7F88', 4);
        // lantern strings above
        s += L('M-10 46Q200 100 420 50Q600 100 790 50Q1000 100 1210 44', K.ink(), 3);
        var lx = [[70, 62], [215, 73], [330, 66], [470, 66], [600, 74], [720, 66], [880, 67], [1010, 72], [1140, 60]];
        for (k = 0; k < lx.length; k++) s += lantern(lx[k][0], lx[k][1], 1.1, k % 2 ? ORANGE : RED);
        // bath houses at the sides
        var hx = [-20, 1040];
        for (k = 0; k < 2; k++) {
          x = hx[k];
          s += R(x, 330, 180, 210, WOOD, 3) + R(x + 36, 372, 108, 100, '#FFE9BC', 3) + L('M' + (x + 72) + ' 372v100M' + (x + 108) + ' 372v100M' + (x + 36) + ' 422h108', WOOD2, 5);
          s += P('M' + (x - 28) + ' 344Q' + (x + 30) + ' 320 ' + (x + 46) + ' 278H' + (x + 134) + 'Q' + (x + 150) + ' 320 ' + (x + 208) + ' 344Z', '#D9602F', 3.5) + R(x + 40, 268, 100, 14, WOOD2, 3, 4);
          s += R(x + 20, 486, 140, 14, WOOD2, 3, 3) + towels(x + (k ? 60 : 120), 486, 1.2) + orange(x + (k ? 125 : 55), 475, 11) + lantern(x + (k ? 6 : 174), 350, 1.1, k ? ORANGE : RED);
        }
        s += bamboo(196, 250, 350) + bamboo(220, 320, 280) + bamboo(990, 270, 330) + bamboo(966, 350, 250);
        s += sit(270, 560, 1.25) + towels(940, 556, 1.7);
        // the big pool along the bottom and both sides
        s += P('M-10 570Q150 540 330 640Q600 690 870 640Q1050 540 1210 570V810H-10Z', POOL, 3);
        s += L('M60 660q14 -8 28 0t28 0M250 710q14 -8 28 0t28 0M860 700q14 -8 28 0t28 0M1060 650q14 -8 28 0t28 0M560 770q14 -8 28 0t28 0', POOL2, 4);
        s += spout(150, 560, 1, 66) + spout(1060, 570, -1, 62);
        s += soak(150, 668, 1.3) + soak(1030, 660, 1.3, true, duck(-30, -23, 1)) + soak(478, 730, 1.15) + soak(742, 722, 0.95, true);
        s += duck(600, 728, 1.4) + orange(318, 700, 14) + orange(896, 732, 13) + orange(652, 696, 10);
        s += steam(70, 610, 1.3) + steam(300, 650, 1.1) + steam(420, 676, 0.9) + steam(806, 690, 1) + steam(930, 640, 1.2) + steam(1166, 620, 1.3);
        s += stones(-10, 1230, 790, 34);
        return s;
      },
      picture: function () {
        var s = R(1, 1, 158, 34, '#F28C50') + sunset(132, 24, 12) + P('M1 40Q40 22 80 38Q120 24 159 40V60H1Z', '#2D7F88', 2.6);
        s += L('M2 8Q80 24 158 6', K.ink(), 2) + lantern(24, 16, 0.6, RED) + lantern(64, 20, 0.6, ORANGE) + bamboo(146, 34, 44);
        s += R(1, 62, 158, 34, POOL, 2.6) + steam(24, 62, 0.55) + steam(134, 58, 0.55);
        s += soak(72, 74, 0.8) + duck(122, 78, 0.9) + stones(4, 170, 92, 11);
        return s;
      },
      winnerBack: function () {
        return R(1, 1, 158, 62, '#F28C50') + sunset(24, 26, 11) + L('M2 8Q80 30 158 8', K.ink(), 2) + lantern(56, 20, 0.55, RED) + lantern(112, 20, 0.55, ORANGE) +
          bamboo(4, 66, 130) + bamboo(142, 66, 130) + steam(150, 62, 0.6);
      },
      winnerFront: function () {
        return R(1.5, 180, 157, 19, POOL, 3) + soak(38, 188, 0.62) + duck(122, 190, 0.9) + orange(92, 191, 6) + steam(148, 180, 0.45);
      },
      // wooden bath bucket, a towel over the rim, the sender's colour as a wide band
      junk: function (g, x, y, s, color, symbolPath, u, lw) {
        var p = lw / 2, w = s - lw;
        K.box2(g, x + p, y + p, w, w, s * 0.14, '#C98A52', 0);
        K.rect(g, x + u(0.32), y + lw, Math.max(1, u(0.06)), s - 2 * lw, WOOD2);
        K.rect(g, x + u(0.68), y + lw, Math.max(1, u(0.06)), s - 2 * lw, WOOD2);
        K.box2(g, x + p, y + u(0.22), w, u(0.62), 0, color, Math.max(1, lw * 0.6), K.ink());
        K.rect(g, x + lw, y + lw, s - 2 * lw, Math.max(1, u(0.13)), CREAM);
        K.box2(g, x + p, y + p, w, w, s * 0.14, null, lw, K.ink());
        // a folded towel hung over the rim
        K.box2(g, x + u(0.1), y + p, u(0.28), u(0.34), u(0.07), CREAM, Math.max(1, lw * 0.6), K.ink());
        K.rect(g, x + u(0.13), y + u(0.2), u(0.22), Math.max(1, u(0.06)), RED);
        if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.53), u(0.52));
      },
      // wet stones on a dark ledge
      solid: function (g, x, y, s, col, u) {
        var a = (col | 0) % 2;
        K.box2(g, x + u(0.06), y + u(a ? 0.18 : 0.26), u(0.58), u(0.44), u(0.2), STONE, 0);
        K.box2(g, x + u(0.68), y + u(a ? 0.34 : 0.16), u(0.28), u(0.36), u(0.13), STONE2, 0);
        K.box2(g, x + u(a ? 0.3 : 0.12), y + u(0.68), u(0.6), u(0.24), u(0.11), STONE2, 0);
        K.rect(g, x + u(0.16), y + u(a ? 0.25 : 0.33), u(0.24), Math.max(1, u(0.08)), '#C4D2D4');
      }
    };
  });
})();
