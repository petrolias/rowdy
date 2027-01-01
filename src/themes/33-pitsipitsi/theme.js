/* Rowdy - Pitsi Pitsi. A pink garden of hearts: two little hearts live here, and hearts grow, float and hang everywhere. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var RED = '#E8486B', PINK = '#FF8FB1', ROSE = '#FFC2D4', SKY = '#FFE3EC', LILAC = '#B99BE8', YEL = '#FFD35C';
    var MINT = '#7FD6B0', LEAF = '#4FA97A';
    var COLS = [RED, PINK, LILAC, YEL, MINT];

    // a heart around 0,0, about 40 wide
    function shape(col, sw) {
      return P('M0 18C-13 9 -21 1 -21 -8C-21 -15 -16 -19 -10 -19C-5 -19 -2 -16 0 -12C2 -16 5 -19 10 -19C16 -19 21 -15 21 -8C21 1 13 9 0 18Z', col, sw);
    }
    function heart(x, y, s, col, rot) {
      return G(x, y, s, shape(col, 3 / Math.max(s, 0.7)) + L('M-15 -9q1 -5 6 -6', W, 3), rot);
    }
    // one of the two little hearts: a face, two arms and two feet
    function buddy(x, y, s, col, wave, bow) {
      var k = K.ink();
      var b = L('M-6 20v9h-6M6 20v9h6', k, 3) + L(wave < 0 ? 'M-19 -2q-9 -4 -10 -13' : 'M-19 0q-8 3 -9 10', k, 3) +
        L(wave > 0 ? 'M19 -2q9 -4 10 -13' : 'M19 0q8 3 9 10', k, 3) + G(0, 0, 1.15, shape(col, 2.8)) +
        C(-8, -6, 2.8, k) + C(8, -6, 2.8, k) + C(-9, -7, 0.9, W) + C(7, -7, 0.9, W) +
        E(-14, 1, 3.6, 2.4, ROSE) + E(14, 1, 3.6, 2.4, ROSE) + P('M-6 1q6 9 12 0Z', W, 2) + L('M-19 -12q1 -6 8 -8', W, 3);
      if (bow) b += P('M8 -20L-2 -27V-14ZM8 -20L18 -27V-14Z', YEL, 2.4) + C(8, -20, 3.4, YEL, 2.2);
      return G(x, y, s, b);
    }
    function pair(x, y, s) { // side by side, waving, with a tiny heart between them
      return G(x, y, s, buddy(-25, 0, 1, RED, -1, false) + buddy(25, 2, 0.92, PINK, 1, true) + K.live('bob', heart(0, -30, 0.45, LILAC)));
    }
    function flower(x, y, h, col) { // a heart on a stalk, stands on y
      return L('M' + x + ' ' + y + 'q6 ' + (-h / 2) + ' 0 ' + (-h), LEAF, 4) +
        E(x + 8, y - h * 0.35, 9, 4.5, MINT, 2) + heart(x, y - h - 10, 0.75, col);
    }
    function cloud(x, y, s) {
      return G(x, y, s, P('M-34 12a13 13 0 0 1 4 -24a18 18 0 0 1 32 -6a15 15 0 0 1 24 10a11 11 0 0 1 6 20Z', W, 3));
    }
    function balloon(x, y, s, col) {
      return G(x, y, s, L('M0 18q-8 16 0 30t0 30', K.ink(), 2) + shape(col, 2.6) + L('M-15 -9q1 -5 6 -6', W, 3));
    }
    function hedge(x, y, w, h) {
      var s = R(x, y, w, h, MINT, 3), i;
      for (i = x + 20; i < x + w - 10; i += 44) s += heart(i, y + 20 + (i % 3) * 3, 0.38, i % 88 ? ROSE : W);
      return s;
    }
    function bunting(x, y, w, n) { // small hearts on a sagging string
      var s = L('M' + x + ' ' + y + 'Q' + (x + w / 2) + ' ' + (y + 60) + ' ' + (x + w) + ' ' + y, K.ink(), 2.5), i, t;
      for (i = 1; i < n; i++) {
        t = i / n;
        s += heart(x + t * w, y + 120 * t * (1 - t) + 10, 0.55, COLS[i % 5], (i % 3 - 1) * 10);
      }
      return s;
    }

    return {
      id: 'pitsipitsi', group: 'cute', name: 'Pitsi Pitsi',
      tokens: { wall: SKY, wallLine: '#FFCBDA', wallInk: '#4A1730', ink: '#4A1730', boardA: '#FFF5F8', boardB: '#FFE8EF',
        ghost: '#8E4A66', shutterA: PINK, shutterB: ROSE, junk: PINK, junkEdge: ROSE, solidA: '#A8395C',
        solidB: '#C5557A', fog: '#FFF9FB', button: '#FFF8EE', buttonInk: '#4A1730', chosen: '#B4204F', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'float', draw: function () { return pair(0, 4, 1.15); } },
      look: { frame: PINK, inside: '#FFF5F8', stripe: '#FFE6EE', sill: ROSE, under: RED },
      awningHeight: 50,
      awningTop: function (w, h) { // a heart on the roof
        return h >= 30 ? heart(w * 0.12, h * 0.22, h / 95, W, -12) + heart(w * 0.88, h * 0.22, h / 95, W, 12) : '';
      },
      closed: function (x, y, w, h) { // two shutters with a big heart
        var s = R(x, y, w / 2, h, PINK, 3) + R(x + w / 2, y, w / 2, h, PINK, 3), j;
        for (j = 1; j < 6; j++) s += L('M' + (x + 5) + ' ' + (y + j * h / 6) + 'h' + (w - 10), ROSE, 4);
        return s + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 3) + heart(x + w / 2, y + h / 2, w / 72, RED);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, SKY), i;
        for (i = 0; i < 18; i++) s += heart(20 + i * 41, 62 + (i % 3) * 78, 0.4, ROSE, (i % 5 - 2) * 9);
        s += cloud(40, 66, 0.8) + cloud(690, 58, 0.7) + R(-400, -400, 1520, 424, RED, 3);
        for (i = 0; i < 25; i++) s += heart(8 + i * 30, 26, 0.9, i % 2 ? PINK : ROSE);
        return s;
      },
      front: function () {
        var s = hedge(-400, 264, 1520, 300), i, xs = [22, 188, 276, 520, 698];
        for (i = 0; i < 5; i++) s += flower(xs[i] - 10, 288, i % 2 ? 22 : 34, COLS[i]) + flower(xs[i] + 14, 290, i % 2 ? 34 : 20, COLS[(i + 2) % 5]);
        return s + pair(360, 268, 0.62) + balloon(24, 150, 1, RED) + balloon(696, 146, 1, LILAC);
      },
      backdrop: function () {
        var s = '', i;
        for (i = 0; i < 40; i++) s += heart(40 + (i * 293) % 1140, 90 + (i * 167) % 560, 0.6 + (i % 3) * 0.25, '#FFCBDA', (i % 5 - 2) * 11);
        s += bunting(-10, 14, 600, 12) + bunting(590, 14, 620, 12);
        s += cloud(420, 130, 1.5) + cloud(780, 190, 1.1) + cloud(100, 230, 1.6) + cloud(1090, 160, 1.5);
        s += balloon(70, 380, 2, RED) + balloon(190, 470, 1.5, YEL) + balloon(1130, 370, 2, LILAC) + balloon(1010, 480, 1.5, PINK);
        s += hedge(-10, 700, 1220, 110);
        for (i = 0; i < 17; i++) s += flower(30 + i * 72, 790 - (i % 2) * 14, 34 + (i % 3) * 14, COLS[i % 5]);
        return s + pair(600, 690, 1.35) + pair(130, 668, 1.6) + pair(1080, 672, 1.6);
      },
      picture: function () {
        return heart(22, 24, 0.5, ROSE, -15) + heart(140, 22, 0.6, PINK, 14) + heart(80, 14, 0.4, LILAC) +
          R(1, 76, 158, 19, MINT, 2.6) + flower(16, 88, 20, RED) + flower(144, 88, 24, LILAC) + pair(80, 54, 1);
      },
      winnerBack: function () {
        var s = '', i;
        for (i = 0; i < 10; i++) s += heart(16 + (i * 53) % 130, 14 + (i * 31) % 150, 0.4 + (i % 3) * 0.15, ROSE, (i % 5 - 2) * 12);
        return s;
      },
      winnerFront: function () {
        return buddy(30, 180, 0.62, RED, -1, false) + buddy(132, 180, 0.6, PINK, 1, true) + heart(80, 188, 0.45, LILAC);
      },
      confetti: function (k, x, y, rot, col) { return heart(x, y, 0.28, col, rot); },
      junk: function (g, x, y, s, color, path, u, lw) { // a heart box in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.14, ROSE, lw, k);
        g.beginPath(); g.moveTo(x + u(0.5), y + u(0.86));
        g.bezierCurveTo(x + u(0.02), y + u(0.54), x + u(0.06), y + u(0.14), x + u(0.31), y + u(0.14));
        g.bezierCurveTo(x + u(0.43), y + u(0.14), x + u(0.5), y + u(0.24), x + u(0.5), y + u(0.31));
        g.bezierCurveTo(x + u(0.5), y + u(0.24), x + u(0.57), y + u(0.14), x + u(0.69), y + u(0.14));
        g.bezierCurveTo(x + u(0.94), y + u(0.14), x + u(0.98), y + u(0.54), x + u(0.5), y + u(0.86));
        g.fillStyle = color; g.fill(); g.lineWidth = Math.max(1, lw * 0.6); g.strokeStyle = k; g.stroke();
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + u(0.45), u(0.4));
      },
      solid: function (g, x, y, s, col, u) { // a row of little hearts on the ledge
        K.rect(g, x, y, s, u(0.24), PINK);
        var c = (col | 0) % 2 ? W : ROSE;
        K.dot(g, x + u(0.39), y + u(0.52), s * 0.13, c);
        K.dot(g, x + u(0.61), y + u(0.52), s * 0.13, c);
        K.poly(g, [x + u(0.26), y + u(0.57), x + u(0.74), y + u(0.57), x + u(0.5), y + u(0.84)], c);
      }
    };
  });
})();
