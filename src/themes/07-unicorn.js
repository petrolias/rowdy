/* Rowdy - place: Unicorn hill. Lavender sky, a chunky rainbow, castle turrets, cloud shutters and one very clumsy unicorn. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;

  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, star = K.star, CX = K.CX;
    var W = '#FFFFFF', SKY = '#C9B6F2', GOLD = '#FFD34D', PINK = '#FF7EB6';
    var BOW = ['#FF6F6F', '#FFA64D', '#FFE066', '#7ED99A', '#69BDF5', '#A98BEB'];

    function n(v) { return Math.round(v * 10) / 10; }
    // flat bands, outlined outside and inside; r is the outer radius
    function rainbow(cx, cy, r, bw) {
      function arc(a, col, sw) { return L('M' + n(cx - a) + ' ' + cy + 'A' + n(a) + ' ' + n(a) + ' 0 0 1 ' + n(cx + a) + ' ' + cy, col, sw); }
      var s = arc(r - bw * 3, K.ink(), bw * 6 + 6), k;
      for (k = 0; k < 6; k++) s += arc(r - bw * (k + 0.5), BOW[k], bw + 0.6);
      return s;
    }
    function cloud(x, y, s, face) {
      var p = P('M-38 14C-54 14 -54 -8 -36 -9C-38 -28 -12 -34 -4 -20C4 -36 32 -30 31 -11C50 -14 54 14 36 14Z', W, 3);
      if (face) p += L('M-15 -3q5 5 10 0M7 -3q5 5 10 0', K.ink(), 2.4) + E(-20, 5, 5, 3, '#FFB3D1') + E(22, 5, 5, 3, '#FFB3D1') + L('M-2 6q3 3 6 0', K.ink(), 2);
      return G(x, y, s, p);
    }
    // sits on y = 0
    function mushroom(x, y, s, col) {
      return G(x, y, s, P('M-8 0Q-5 -12 -7 -20H7Q5 -12 8 0Z', '#FFF3DC', 3) + P('M-22 -18C-22 -46 22 -46 22 -18Q0 -13 -22 -18Z', col || '#FF6F6F', 3) +
        C(-9, -28, 4, W) + C(6, -34, 3, W) + C(13, -24, 3.5, W));
    }
    function glitter(x, y, s, dir) {
      var pts = [[0, 0, 8], [15, -11, 5], [19, 8, 6], [34, -3, 9], [44, -19, 5], [47, 13, 6], [60, 2, 4]], p = '', k;
      for (k = 0; k < pts.length; k++) p += G(pts[k][0] * dir, pts[k][1], 1, P('M0 ' + -pts[k][2] + 'Q0 0 ' + pts[k][2] + ' 0Q0 0 0 ' + pts[k][2] + 'Q0 0 ' + -pts[k][2] + ' 0Q0 0 0 ' + -pts[k][2] + 'Z', BOW[(k + 1) % 6], 1.8));
      return G(x, y, s, p);
    }
    // our own unicorn: stands on y = 0, looks right (dir -1: left), about 140 wide and 135 tall
    function unicorn(x, y, s, dir, sneeze) {
      var ink = K.ink(), skin = '#FFF8FC', p = '', k;
      function leg(a, fill) { return R(a, -30, 15, 29, fill, 3, 6) + R(a - 1, -10, 17, 10, '#A98BEB', 3, 3); }
      // tail: three fat locks
      p += P('M-36 -52C-66 -70 -82 -42 -68 -30C-78 -30 -78 -16 -66 -12C-56 -22 -48 -30 -34 -36Z', PINK, 3) +
        P('M-37 -50C-60 -60 -68 -40 -58 -26C-50 -34 -44 -36 -34 -38Z', '#69BDF5', 3) + L('M-44 -46q-12 0 -15 10', '#FFE066', 5);
      p += leg(-28, '#E8D9F6') + leg(14, '#E8D9F6') + E(-6, -42, 36, 28, skin, 3) + leg(-40, skin) + leg(2, skin);
      p += L('M-22 -54q8 -10 22 -9', '#E8D9F6', 5) + G(-18, -40, 1, star(0, 0, 9, GOLD));
      // mane behind the head, sticking out everywhere
      var tufts = [['M22 -98C-2 -112 -12 -92 2 -86C-16 -84 -12 -66 4 -68Z', '#FF6F6F'], ['M16 -82C-8 -80 -14 -58 4 -55C-10 -48 -2 -34 14 -44Z', '#FFA64D'],
        ['M22 -62C4 -56 0 -34 16 -34C10 -22 28 -18 34 -40Z', '#7ED99A'], ['M30 -102C16 -124 -6 -114 4 -102C-10 -100 -4 -88 14 -90Z', '#A98BEB']];
      for (k = 0; k < tufts.length; k++) p += P(tufts[k][0], tufts[k][1], 3);
      // ears, head, muzzle
      p += P('M20 -92L14 -119L36 -103Z', skin, 3) + P('M21 -98L19 -111L29 -103Z', '#FFB3D1');
      p += C(36, -76, 29, skin, 3) + E(57, -65, 21, 17, '#FFD9EA', 3);
      p += P('M54 -100L62 -103L67 -92Z', skin, 3);
      // the crooked horn
      p += P('M34 -102L45 -119L38 -127L55 -143L49 -127L58 -119L49 -99Z', GOLD, 3) + L('M39 -112l13 5M43 -125l9 4', '#D9901F', 2.6);
      // forelock
      p += P('M22 -100C28 -114 52 -108 52 -96C46 -100 40 -98 40 -92C36 -100 30 -96 30 -88C24 -92 22 -96 22 -100Z', PINK, 3);
      if (sneeze) {
        p += L('M34 -82l10 5l-10 5M52 -87l-8 6', ink, 3) + E(66, -57, 6, 8, '#7A2F5E', 2.6);
      } else {
        p += E(39, -79, 7, 9, W, 2.4) + C(41, -77, 4.5, ink) + C(42.5, -79.5, 1.6, W) + E(56, -84, 6, 8, W, 2.4) + C(58, -82, 3.6, ink) + C(59, -84, 1.3, W) +
          L('M51 -58q9 8 18 -1', ink, 3) + R(59, -55, 6, 6, W, 2, 1);
      }
      p += C(64, -70, 2, ink) + C(72, -67, 2, ink) + E(33, -64, 6, 4, '#FFB3D1');
      return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + (dir * s) + ' ' + s + ')">' + p + '</g>' +
        (sneeze ? glitter(x + dir * 82 * s, y - 54 * s, s, dir) : '');
    }
    // a slim castle turret standing on y = base
    function turret(x, base, top, w, col) {
      var h = w / 2;
      return R(x - h, top, w, base - top, '#EBDDFB', 3) + R(x + h - 6, top + 2, 4, base - top - 4, '#C7ADEB') +
        R(x - h - 3, top - 3, w + 6, 9, '#FFF3FF', 3, 2) + P('M' + (x - h - 5) + ' ' + (top - 3) + 'L' + x + ' ' + (top - w * 1.5) + 'L' + (x + h + 5) + ' ' + (top - 3) + 'Z', col, 3) +
        L('M' + x + ' ' + n(top - w * 1.5) + 'v-9', K.ink(), 2.4) + P('M' + x + ' ' + n(top - w * 1.5 - 10) + 'l12 3.5l-12 4Z', GOLD, 2) +
        R(x - 3, top + 16, 6, 12, '#4B2E7A', 2, 3);
    }

    return {
      id: 'unicorn', name: 'Unicorn hill',
      tokens: { wall: SKY, wallLine: '#B6A0E8', wallInk: '#2A1650', ink: '#2A1650', boardA: '#F8F3FF', boardB: '#ECE3FB',
        ghost: '#6B4E9E', shutterA: '#FFFFFF', shutterB: '#E4F1FF', junk: '#FFD34D', junkEdge: '#FFEAA0', solidA: '#4B2E7A',
        solidB: '#7656AD', fog: '#FDFAFF', button: '#FFF9FE', buttonInk: '#2A1650', chosen: '#6B2FA8', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () {
        return unicorn(-2, 54, 0.78, 1, false);
      } },
      music: { bpm: 132, beats: 3, key: 69, scale: 'major', lead: 'bell', loud: 0.8, // a waltz on a cloud
        chords: '1 3 4 5 6 4 2 5 1 5 4 1 2 5 1 1',
        melody: ["3 . 5 . 1' .", '7 - - . 5 .', "6 . 4 . 1' .", '5 - - . 2 .', "6 . 3 . 1' .", '6 - - . 4 .', '4 . 2 . 6 .', '5 - - . . .',
            "3 . 5 . 1' .", "2' - - . 7 .", "1' . 6 . 4 .", '5 - - 3 2 .', '4 . 6 . 5 .', '3 . 5 . 2 .', '1 - - - . .', '. . . . . .'],
        bass: 'r . . . . .', comp: '. . x . x .', drums: 'k . h . h .' },
      look: { frame: '#FFF3FF', inside: '#FFF0F7', stripe: '#FFE0EF', sill: '#FFC2DD', under: '#D9779F' },
      awningHeight: 50,
      // a little row of pearls and one star on the awning
      awningTop: function (w, h, ol) {
        var s = '', k, count = Math.max(3, Math.round(w / 30));
        for (k = 0; k < count; k++) s += C(w / count * (k + 0.5), ol + 1.5, Math.max(1.5, h * 0.07), W, 1.5);
        return s;
      },
      // two sleepy clouds pulled shut
      closed: function (x, y, w, h) {
        var half = w / 2, s = R(x, y, w, h, '#8FCBF7', 3), k;
        for (k = 0; k < 2; k++) {
          var cx = x + half * (k + 0.5);
          s += R(cx - half / 2 + 2, y + 30, half - 4, h - 32, W, 0, 8) + C(cx - 13, y + 36, 17, W) + C(cx + 12, y + 32, 19, W) +
            L('M' + (cx - 20) + ' ' + (y + 72) + 'q8 8 16 0M' + (cx + 6) + ' ' + (y + 72) + 'q8 8 16 0', K.ink(), 3) +
            E(cx - 17, y + 85, 6, 4, '#FFB3D1') + E(cx + 17, y + 85, 6, 4, '#FFB3D1') + L('M' + (cx - 24) + ' ' + (y + 116) + 'q12 9 24 0q12 9 24 0', '#BFDFFA', 4);
        }
        s += E(x + half / 2, y + 96, 4, 5, '#7A2F5E', 2) + L('M' + (x + half * 1.5 - 5) + ' ' + (y + 95) + 'q5 4 10 0', K.ink(), 2.4);
        return s + L('M' + (x + half) + ' ' + y + 'v' + h, K.ink(), 3) + L('M' + (x + half + 20) + ' ' + (y + 46) + 'h9l-9 10h9', '#4B2E7A', 2.6);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, SKY), k;
        s += rainbow(360, 290, 290, 13);
        s += star(34, 30, 9, GOLD) + star(192, 18, 6, W) + star(318, 36, 5, GOLD) + star(520, 14, 7, W) + star(690, 26, 9, GOLD) + star(8, 130, 5, W) + star(712, 140, 6, W);
        s += cloud(112, 30, 0.6, false) + cloud(610, 36, 0.7, true) + cloud(250, 46, 0.4, false);
        var roofs = ['#FF7EB6', '#69BDF5', '#A98BEB', '#7ED99A', '#FF7EB6'];
        for (k = 0; k < 5; k++) s += turret(24 + k * 168, 296, k % 2 ? 76 : 88, 22, roofs[k]);
        return s;
      },
      front: function () {
        var s = P('M-400 286Q-120 262 90 278Q220 256 360 276Q520 258 640 280Q800 266 1120 284V700H-400Z', '#7ED99A', 3);
        s += L('M40 290q40 -8 80 -2M430 284q40 -10 80 -2', '#A9EDBB', 4);
        s += mushroom(30, 292, 1.05) + mushroom(58, 297, 0.65, '#A98BEB') + mushroom(532, 292, 0.9, PINK) + mushroom(690, 294, 1.2);
        s += unicorn(184, 297, 0.54, 1, true);
        // a treasure that is mostly carrots
        s += G(384, 292, 1, P('M-18 -15l3 -15l9 15ZM-6 -15l8 -19l5 19ZM7 -15l12 -13l-2 13Z', '#FFA64D', 2.4) +
          R(-24, -16, 48, 20, '#B9774A', 3, 3) + R(-4, -16, 8, 20, GOLD, 2));
        s += G(636, 298, 1, cloud(0, -16, 0.7, true));
        var f = [[108, 284, PINK], [296, 290, W], [460, 292, GOLD], [580, 286, W]], k;
        for (k = 0; k < f.length; k++) s += C(f[k][0] - 5, f[k][1], 4, f[k][2], 2) + C(f[k][0] + 5, f[k][1], 4, f[k][2], 2) + C(f[k][0], f[k][1] - 5, 4, f[k][2], 2) + C(f[k][0], f[k][1] + 4, 4, f[k][2], 2) + C(f[k][0], f[k][1], 3, '#FFA64D', 1.6);
        return s;
      },
      // 1200 x 800: phones see the middle column or the middle band, so that stays quiet
      backdrop: function () {
        var s = R(-10, -10, 1220, 820, SKY), k;
        s += rainbow(600, 760, 720, 17);
        for (k = 0; k < 24; k++) s += star((k * 211 + 40) % 1200, k % 4 === 3 ? 560 + k * 3 : (k * 47 + 24) % 190, k % 3 ? 5 : 9, k % 2 ? W : GOLD);
        s += cloud(430, 176, 1.1, true) + cloud(790, 130, 0.9, false) + cloud(96, 180, 1.5, true) + cloud(1090, 120, 1.3, false) + cloud(1120, 330, 0.9, true) + cloud(70, 390, 0.8, false);
        s += P('M-10 610Q160 540 340 660Q600 720 860 660Q1040 540 1210 600V810H-10Z', '#A6E3B4', 3);
        s += turret(70, 640, 500, 56, PINK) + turret(130, 660, 556, 42, '#69BDF5') + turret(1130, 640, 490, 56, '#A98BEB') + turret(1066, 660, 560, 42, PINK);
        s += P('M-10 708Q200 668 420 718Q600 742 800 714Q1000 668 1210 700V810H-10Z', '#7ED99A', 3);
        s += unicorn(226, 708, 1.3, 1, false) + unicorn(734, 772, 0.95, -1, true);
        s += mushroom(420, 750, 1.8) + mushroom(462, 762, 1.1, '#A98BEB') + mushroom(806, 752, 1.4, PINK) + mushroom(1040, 738, 2.1) + mushroom(1096, 750, 1.3, '#69BDF5') +
          mushroom(70, 744, 1.6, PINK) + cloud(952, 726, 0.9, true) + star(520, 746, 10, GOLD) + star(352, 724, 7, W);
        return s;
      },
      picture: function () {
        return rainbow(82, 92, 74, 5) + star(14, 16, 6, GOLD) + star(146, 44, 5, W) + cloud(132, 22, 0.42, true) +
          turret(142, 92, 56, 16, PINK) + P('M-2 84Q50 68 90 82Q130 72 162 80V98H-2Z', '#7ED99A', 2.6) +
          unicorn(60, 90, 0.55, 1, false) + mushroom(17, 91, 0.6) + mushroom(122, 92, 0.5, '#A98BEB');
      },
      winnerBack: function () {
        return rainbow(80, 176, 108, 7) + star(12, 20, 6, GOLD) + star(146, 26, 7, W) + star(150, 112, 5, GOLD) + cloud(24, 46, 0.4, false) + cloud(138, 58, 0.36, false);
      },
      winnerFront: function () {
        return unicorn(32, 197, 0.36, 1, false) + mushroom(132, 196, 0.8) + mushroom(150, 198, 0.5, '#A98BEB');
      },
      // treasure chest painted in the sender's colour
      junk: function (g, x, y, s, color, path, u, lw) {
        var p = lw / 2, w = s - lw, ink = K.ink();
        K.box2(g, x + p, y + p, w, w, s * 0.18, color, 0);
        K.rect(g, x + lw, y + u(0.24), s - 2 * lw, Math.max(1, u(0.1)), '#FFD34D');
        K.rect(g, x + lw, y + u(0.34), s - 2 * lw, Math.max(1, lw * 0.6), ink);
        K.rect(g, x + u(0.1), y + lw, Math.max(1, u(0.09)), s - 2 * lw, '#FFD34D');
        K.rect(g, x + s - u(0.1) - Math.max(1, u(0.09)), y + lw, Math.max(1, u(0.09)), s - 2 * lw, '#FFD34D');
        if (s >= 20) { K.rect(g, x + u(0.24), y + u(0.08), u(0.3), Math.max(1, u(0.06)), '#FFFFFF'); K.mark(g, path, color, x + s / 2, y + u(0.65), u(0.48)); }
        else K.dot(g, x + s / 2, y + u(0.55), Math.max(1.5, s * 0.12), '#FFD34D');
        K.box2(g, x + p, y + p, w, w, s * 0.18, null, lw, ink);
      },
      // castle wall with a gold star now and then
      solid: function (g, x, y, s, col, u) {
        var m = Math.max(1, u(0.08)), t = '#7656AD';
        K.rect(g, x, y + u(0.12), u(0.5) - m, u(0.34), t);
        K.rect(g, x + u(0.5), y + u(0.12), s - u(0.5) - m, u(0.34), t);
        K.rect(g, x, y + u(0.54), u(0.25) - m, u(0.34), t);
        K.rect(g, x + u(0.25), y + u(0.54), u(0.5) - m, u(0.34), t);
        K.rect(g, x + u(0.75), y + u(0.54), s - u(0.75), u(0.34), t);
        if ((col | 0) % 2 === 0) {
          var cx = x + s / 2, cy = y + s / 2, a = s * 0.3, b = s * 0.08;
          K.poly(g, [cx, cy - a, cx + b, cy - b, cx + a, cy, cx + b, cy + b, cx, cy + a, cx - b, cy + b, cx - a, cy, cx - b, cy - b], '#FFD34D');
        }
      }
    };
  });
})();
