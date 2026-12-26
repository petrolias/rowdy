/* Rowdy - Candy shop. A place in its own file: sweets, drips, wafers and a jelly bear. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var PINK = '#F2709C', RED = '#E2445C', MINT = '#2FAE93', YEL = '#FFD35C', LILAC = '#A98BE0', BLUE = '#5AA9E6';
    var CHOC = '#6B3F2A', CHOC2 = '#8B5637', WAF = '#E9B96A', WAF2 = '#C98F45', CAKE = '#F9A8C4';
    var COLS = [RED, BLUE, YEL, MINT, LILAC, PINK];

    // drawn parts
    function lolly(x, y, s, col) {
      var k = K.ink();
      return G(x, y, s, R(-4, -2, 8, 62, W, 3, 3) + C(0, -24, 30, col, 3) +
        L('M0 -24a5 5 0 0 1 10 0a11 11 0 0 1 -22 0a17 17 0 0 1 34 0a23 23 0 0 1 -44 4', W, 5) +
        L('M-22 -34q5 -11 16 -15', W, 3) + P('M0 10l-14 -7v15ZM0 10l14 -7v15Z', YEL, 2.5) + C(0, 10, 4, k));
    }
    function cane(x, y, h, w) { // striped upright drainpipe with a hook
      var s = R(x, y, w, h, W, 3, w / 2), t;
      for (t = y + 8; t < y + h - w; t += w * 1.5) s += P('M' + x + ' ' + (t + w * 0.7) + 'L' + (x + w) + ' ' + t + 'v' + (w * 0.6) + 'L' + x + ' ' + (t + w * 1.3) + 'Z', RED, 1.6);
      return s + R(x, y, w, h, 'none', 3, w / 2) + L('M' + (x + 4) + ' ' + (y + 10) + 'v' + (h - 20), W, 2);
    }
    function sweet(x, y, s, col, rot) {
      return G(x, y, s, P('M-10 0L-22 -10Q-18 0 -22 10ZM10 0L22 -10Q18 0 22 10Z', col, 2.5) + E(0, 0, 13, 10, col, 3) +
        L('M-4 -8q-5 8 0 16M4 -8q5 8 0 16', W, 2.5), rot);
    }
    function jar(x, y, s, col, col2) { // stands on y
      var b = R(-20, -44, 40, 44, '#E7F7F8', 3, 9), i;
      var at = [[-10, -9], [2, -8], [12, -11], [-9, -21], [5, -20], [-2, -30], [11, -30]];
      for (i = 0; i < at.length; i++) b += C(at[i][0], at[i][1], 6.2, i % 2 ? col2 : col, 2);
      return G(x, y, s, b + L('M-14 -38v22', W, 3.5) + R(-16, -53, 32, 10, col2, 3, 3) + C(0, -57, 4.5, col, 2.5));
    }
    function gumball(x, y, s) { // stands on y
      var k = K.ink(), b = C(0, -62, 25, '#E7F7F8', 3), i;
      var at = [[-13, -52], [-1, -49], [12, -52], [-17, -63], [-5, -61], [8, -63], [17, -59], [-9, -73], [4, -74]];
      for (i = 0; i < at.length; i++) b += C(at[i][0], at[i][1], 6, COLS[i % 6], 2);
      return G(x, y, s, b + L('M-18 -70q4 -10 13 -13', W, 3.5) + R(-8, -93, 16, 8, RED, 3, 3) +
        P('M-18 -40H18L24 0H-24Z', RED, 3) + R(-20, -43, 40, 8, YEL, 3, 3) + C(0, -22, 6, W, 2.5) + R(-7, -12, 14, 8, k, 0, 2));
    }
    function bear(x, y, s, col) { // jelly bear, sits on y, waving
      var k = K.ink();
      return G(x, y, s, C(-15, -56, 8, col, 3) + C(15, -56, 8, col, 3) + E(-16, -6, 11, 8, col, 3) + E(16, -6, 11, 8, col, 3) +
        E(0, -22, 20, 22, col, 3) + E(-22, -26, 7, 12, col, 3) + G(23, -34, 1, E(0, 0, 7, 13, col, 3), 40) + C(0, -46, 18, col, 3) +
        C(-7, -49, 2.6, k) + C(7, -49, 2.6, k) + P('M-7 -41q7 10 14 0Z', k, 2) + L('M-12 -57q3 -4 8 -5M-13 -28v14', W, 3.5));
    }
    function drips(x, y, w, n, col, len) { // icing hanging from a straight edge
      var sw = w / n, d = 'M' + x + ' ' + (y - 6) + 'H' + (x + w) + 'V' + y, i, h;
      for (i = n - 1; i >= 0; i--) {
        h = len * [1, 0.45, 0.75, 0.3][i % 4];
        d += 'q' + (-sw * 0.15) + ' 0 ' + (-sw * 0.2) + ' ' + h * 0.6 + 'q' + (-sw * 0.3) + ' ' + h * 0.8 + ' ' + (-sw * 0.6) + ' 0q' + (-sw * 0.05) + ' ' + (-h * 0.6) + ' ' + (-sw * 0.2) + ' ' + (-h * 0.6);
      }
      return P(d + 'Z', col, 3);
    }
    function counter(x, y, w, h) { // chocolate squares
      var s = R(x, y, w, h, CHOC, 3), i;
      for (i = x + 6; i < x + w - 30; i += 46) s += R(i, y + 10, 38, 24, CHOC2, 2.5, 4) + L('M' + (i + 5) + ' ' + (y + 28) + 'v-13h24', '#B4805C', 2.5);
      return s;
    }

    return {
      id: 'candy', name: 'Candy shop',
      tokens: { wall: '#BFEBDD', wallLine: '#9FDCCB', wallInk: '#3B1F35', ink: '#3B1F35', boardA: '#FFF3F6', boardB: '#FBE4EC',
        ghost: '#85506E', shutterA: WAF, shutterB: '#F6D292', junk: PINK, junkEdge: '#FFD0E0', solidA: CHOC,
        solidB: CHOC2, fog: '#FFF9FB', button: '#FFF8EE', buttonInk: '#3B1F35', chosen: '#AE2456', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () {
        return K.live('bob', bear(-4, 52, 1.5, RED)) + lolly(48, -8, 0.62, BLUE);
      } },
      music: { bpm: 132, key: 64, scale: 'major', lead: 'bell', // too much sugar
        chords: '1 4 5 1 6 4 2 5',
        melody: ['5 5 . 6 5 . 3 .', "6 6 . 1' 6 . 4 .", "5 7 . 5 2' . 7 .", "1' . 5 . 3 . . .", '3 3 . 5 6 . 5 .', "6 . 4 . 1' . 6 .", '4 4 . 6 5 . 4 .', '5 . 7 . 5 . . .'],
        bass: 'r . o . r . o .', comp: '. . x . . . x .', drums: 'k h s h k k s h' },
      look: { frame: CAKE, inside: '#FFF3F6', stripe: '#FBE0EA', sill: WAF, under: WAF2 },
      awningHeight: 50,
      awningTop: function (w, h, ol) { // white icing with a cherry
        var t = Math.max(3, h * 0.12), s = drips(ol / 2, t, w - ol, Math.max(4, Math.round(w / 30)), W, h * 0.2);
        if (h >= 30) s += C(w * 0.1, h * 0.16, h * 0.11, RED, 2) + C(w * 0.1 - h * 0.035, h * 0.13, h * 0.025, W);
        return s;
      },
      closed: function (x, y, w, h) { // two wafer shutters
        var half = w / 2, s = '', i, j, sx;
        for (i = 0; i < 2; i++) {
          sx = x + i * half;
          s += R(sx, y, half, h, WAF, 3);
          for (j = 1; j < 7; j++) s += L('M' + (sx + 3) + ' ' + (y + j * h / 7) + 'h' + (half - 6), WAF2, 4);
          for (j = 1; j < 3; j++) s += L('M' + (sx + j * half / 3) + ' ' + (y + 3) + 'v' + (h - 6), WAF2, 4);
        }
        return s + L('M' + (x + half) + ' ' + y + 'v' + h, K.ink(), 3) + sweet(x + half, y + h * 0.58, 1.3, RED, -15);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, '#BFEBDD'), i, x;
        for (x = 12; x < 720; x += 42) s += R(x, 40, 14, 260, '#AEE3D2');
        for (i = 0; i < 4; i++) s += C(K.CX[i] - 84, 66, 5, COLS[i], 2);
        // cake roof with icing
        s += R(-400, -400, 1520, 424, CAKE, 3) + drips(-24, 24, 768, 24, W, 24);
        for (i = 0; i < 26; i++) s += G(14 + i * 28, 10 + (i % 3) * 5, 1, R(-6, -2.5, 12, 5, COLS[i % 6], 1.6, 2.5), (i * 47) % 160 - 80);
        s += cane(14, 40, 250, 12) + cane(694, 40, 250, 12) + cane(354, 44, 244, 12);
        return s;
      },
      front: function () {
        var s = counter(-400, 266, 1520, 300) + R(-400, 260, 1520, 10, W, 3);
        s += lolly(22, 236, 0.8, PINK) + jar(186, 262, 1, RED, YEL) + jar(225, 262, 0.75, MINT, LILAC);
        s += gumball(360, 292, 0.86) + bear(524, 292, 0.92, '#F2882E') + jar(578, 262, 0.7, BLUE, PINK);
        s += lolly(698, 236, 0.75, LILAC) + sweet(108, 280, 1, BLUE, 12) + sweet(276, 282, 0.9, PINK, -18) + sweet(444, 280, 1, MINT, 20) + sweet(628, 281, 1, YEL, -10);
        return s;
      },
      backdrop: function () {
        var s = '', i, x;
        for (x = 20; x < 1200; x += 80) s += R(x, 0, 28, 800, '#B5E7D8');
        // shelves of jars at both sides
        var sh = [[14, 300], [14, 470], [1050, 290], [1050, 460]];
        for (i = 0; i < 4; i++) {
          x = sh[i][0];
          var y = sh[i][1];
          s += jar(x + 34, y, 1.25, COLS[i], COLS[i + 2]) + jar(x + 100, y, 1, COLS[(i + 3) % 6], COLS[(i + 1) % 6]) + R(x, y, 136, 14, WAF, 3, 4);
        }
        s += lolly(214, 560, 1.7, RED) + lolly(984, 550, 1.8, BLUE) + lolly(290, 620, 1, YEL) + lolly(910, 624, 1, MINT);
        // roof, icing and a string of sweets
        s += R(-10, -10, 1220, 70, CAKE, 3) + drips(-10, 60, 1220, 30, W, 46);
        for (i = 0; i < 44; i++) s += G(20 + i * 27.5, 22 + (i % 3) * 9, 1, R(-9, -3.5, 18, 7, COLS[i % 6], 2, 3.5), (i * 47) % 160 - 80);
        s += L('M370 122Q600 210 830 122', K.ink(), 2.5);
        for (i = 1; i < 8; i++) s += sweet(370 + i * 57.5, 122 + 176 * (i / 8) * (1 - i / 8), 1, COLS[i % 6], (i - 4) * 7);
        s += cane(176, 96, 600, 20) + cane(1004, 96, 600, 20);
        // counter and floor
        s += counter(-10, 700, 1220, 120) + counter(-10, 748, 1220, 60) + R(-10, 690, 1220, 14, W, 3);
        s += gumball(452, 738, 1.25) + bear(740, 736, 1.3, '#F2882E') + jar(532, 700, 0.9, RED, YEL) + sweet(628, 724, 1.4, LILAC, -12);
        s += gumball(96, 726, 1.6) + bear(1118, 730, 1.6, RED) + jar(230, 730, 1.3, MINT, PINK) + jar(975, 730, 1.3, YEL, BLUE) + sweet(340, 736, 1.3, BLUE, 15) + sweet(866, 738, 1.3, PINK, -15);
        return s;
      },
      picture: function () {
        var s = R(1, 1, 158, 13, CAKE, 2) + drips(1, 14, 158, 8, W, 10);
        s += R(40, 36, 68, 46, W, 2.6) + R(48, 46, 24, 22, '#FFF3F6', 2.4) + R(82, 52, 18, 30, WAF, 2.4, 2) +
          P('M34 36H114V42q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0q-8 9 -16 0Z', PINK, 2.6) + sweet(74, 29, 0.6, YEL, -8);
        s += R(1, 80, 158, 15, CHOC, 2.6) + lolly(21, 56, 0.55, RED) + gumball(131, 90, 0.66) + jar(52, 90, 0.42, MINT, YEL) + bear(100, 92, 0.42, '#F2882E');
        return s;
      },
      winnerBack: function () {
        var s = '', x;
        for (x = 10; x < 160; x += 32) s += R(x, 2, 12, 196, '#AEE3D2');
        return s + drips(2, 8, 156, 7, W, 16);
      },
      winnerFront: function () {
        return lolly(20, 172, 0.55, PINK) + gumball(140, 198, 0.55) + jar(50, 198, 0.5, RED, YEL) + bear(108, 199, 0.45, '#F2882E');
      },
      junk: function (g, x, y, s, color, path, u, lw) { // wrapped sweet in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.14, '#FFD0E0', lw, k);
        g.lineWidth = Math.max(1, lw * 0.6); g.strokeStyle = k;
        [[u(0.05), u(0.3)], [s - u(0.05), s - u(0.3)]].forEach(function (e) {
          K.poly(g, [x + e[0], y + u(0.2), x + e[1], y + u(0.5), x + e[0], y + u(0.8)], color); g.stroke();
        });
        K.box2(g, x + u(0.22), y + u(0.14), u(0.56), u(0.72), s * 0.26, color, Math.max(1, lw * 0.8), k);
        if (s >= 15) K.dot(g, x + u(0.36), y + u(0.28), Math.max(1, s * 0.05), W);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + u(0.52), u(0.46));
      },
      solid: function (g, x, y, s, col, u, lw) { // chocolate bar with pink icing on top
        K.box2(g, x + u(0.1), y + u(0.36), u(0.8), u(0.52), s * 0.1, CHOC2, Math.max(1, lw * 0.7), K.ink());
        K.rect(g, x + u(0.2), y + u(0.46), u(0.5), Math.max(1, u(0.08)), '#B4805C');
        K.rect(g, x, y, s, u(0.2), PINK);
        K.dot(g, x + u(0.25), y + u(0.2), s * 0.11, PINK);
        K.dot(g, x + u(0.72), y + u(0.18), s * 0.08, PINK);
        if (s >= 15) K.rect(g, x + u(0.5), y + u(0.07), u(0.16), Math.max(1, u(0.07)), (col | 0) % 2 ? YEL : W);
      }
    };
  });
})();
