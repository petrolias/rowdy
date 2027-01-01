/* Rowdy - Secret garden. A hidden door in a hedge, roses on the walls, a little fountain, butterflies and a ladybird. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var HEDGE = '#3F8F52', HEDGE2 = '#57A864', LEAF = '#8FD06A', SKY = '#D7EEF8', STONE = '#D8D2C4', STONE2 = '#B8B1A2';
    var ROSE = '#E2486B', PINK = '#F59AB5', YEL = '#FFD35C', LILAC = '#A98BE0', BLUE = '#5AA9E6', WOOD = '#B9773F';
    var COLS = [ROSE, PINK, YEL, LILAC, BLUE, W];

    function flower(x, y, s, col) {
      return G(x, y, s, C(0, -8, 6, col, 2) + C(8, -2, 6, col, 2) + C(5, 7, 6, col, 2) + C(-5, 7, 6, col, 2) + C(-8, -2, 6, col, 2) + C(0, 0, 4.5, col === YEL ? '#F2882E' : YEL, 2));
    }
    function rose(x, y, s, col) {
      return G(x, y, s, P('M-14 6Q-24 12 -22 -2Q-14 0 -10 2ZM14 6Q24 12 22 -2Q14 0 10 2Z', LEAF, 2) + C(0, 0, 13, col, 2.6) + L('M-6 0a6 6 0 0 1 11 -3a4 4 0 0 1 -6 6a9 9 0 0 0 10 2', W, 2.2));
    }
    function tulip(x, y, s, col) { // stands on y
      return G(x, y, s, L('M0 0V-26', HEDGE, 4) + P('M0 -8Q-16 -12 -14 -24Q-4 -20 0 -8Z', LEAF, 2) + P('M-10 -44L-4 -36L0 -46L4 -36L10 -44Q14 -24 0 -24Q-14 -24 -10 -44Z', col, 2.6));
    }
    function butterfly(x, y, s, col) {
      return G(x, y, s, E(-10, -6, 10, 9, col, 2.4) + E(10, -6, 10, 9, col, 2.4) + E(-8, 7, 7, 6, col, 2.4) + E(8, 7, 7, 6, col, 2.4) +
        C(-11, -6, 3, W) + C(11, -6, 3, W) + E(0, 0, 3, 11, K.ink()) + L('M-1 -10l-6 -9M1 -10l6 -9', K.ink(), 2));
    }
    function ladybird(x, y, s) { // around 0,0, seen from the front
      var k = K.ink();
      return G(x, y, s, L('M-20 24l-8 10M0 30v10M20 24l8 10', k, 5) + C(0, 2, 32, '#E2484D', 3) + L('M0 2v30', k, 2.5) +
        C(-18, 6, 6, k) + C(18, 6, 6, k) + C(-10, 22, 4.5, k) + C(10, 22, 4.5, k) + L('M-20 -10q3 -9 12 -12', W, 3) +
        L('M-9 -42l-8 -12M9 -42l8 -12', k, 3) + C(-18, -56, 4, k) + C(18, -56, 4, k) + C(0, -26, 20, '#3B3340', 3) +
        C(-8, -29, 5.5, W) + C(8, -29, 5.5, W) + C(-7, -28, 2.8, k) + C(7, -28, 2.8, k) + E(-14, -20, 3.5, 2.4, PINK) + E(14, -20, 3.5, 2.4, PINK) +
        L('M-6 -18q6 6 12 0', W, 2.4));
    }
    function door(x, y, s) { // an arched wooden door in a stone frame, stands on y
      return G(x, y, s, P('M-34 0V-48Q-34 -86 0 -86Q34 -86 34 -48V0Z', STONE, 3) + P('M-25 0V-46Q-25 -74 0 -74Q25 -74 25 -46V0Z', WOOD, 3) +
        L('M-12 -2v-66M0 -2v-70M12 -2v-66', '#8A5528', 2.4) + C(14, -34, 4.5, YEL, 2.4) + C(0, -46, 5, K.ink()) + P('M-3 -44h6l2 11h-10Z', K.ink()) +
        rose(-27, -68, 0.6, ROSE) + rose(2, -84, 0.6, PINK) + rose(28, -66, 0.6, ROSE));
    }
    function fountain(x, y, s) { // stands on y
      return G(x, y, s, L('M0 -54Q-24 -70 -26 -36M0 -54Q24 -70 26 -36', BLUE, 5) + R(-6, -52, 12, 40, STONE, 3) + P('M-22 -34H22L14 -22H-14Z', STONE, 3) +
        E(0, -34, 22, 5, '#BFE6F5', 2.4) + P('M-40 -16H40L32 0H-32Z', STONE, 3) + E(0, -16, 40, 7, '#BFE6F5', 2.6) + C(0, -58, 5, BLUE, 2));
    }
    function hedge(x, y, w, h) { // leaves with small flowers
      var s = R(x, y, w, h, HEDGE, 3), i, j;
      for (j = 0; j * 34 < h - 20; j++) for (i = 0; i * 40 < w - 20; i++) s += P('M' + (x + 10 + i * 40 + (j % 2) * 20) + ' ' + (y + 20 + j * 34) + 'q9 -14 18 0q-9 8 -18 0Z', HEDGE2);
      return s;
    }

    return {
      id: 'secretgarden', group: 'cute', name: 'Secret garden',
      tokens: { wall: SKY, wallLine: '#BFE2F0', wallInk: '#17362A', ink: '#17362A', boardA: '#F6FBF3', boardB: '#EAF5E4',
        ghost: '#4F6B58', shutterA: WOOD, shutterB: '#D9A566', junk: HEDGE2, junkEdge: '#A9D99A', solidA: '#5E7E52',
        solidB: STONE2, fog: '#FBFDF9', button: '#FFF8E8', buttonInk: '#17362A', chosen: '#2B6B3C', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'fly', draw: function () { return ladybird(0, 12, 1.15) + K.live('flap', butterfly(-48, -30, 1, LILAC)) + K.live('flap', butterfly(50, -36, 0.8, YEL)); } },
      look: { frame: STONE, inside: '#FFF9F2', stripe: '#FBEDE4', sill: STONE2, under: HEDGE },
      awningHeight: 50,
      awningTop: function (w, h) { // roses over the window
        return h >= 30 ? rose(w * 0.1, h * 0.18, h / 80, ROSE) + rose(w * 0.5, h * 0.12, h / 95, PINK) + rose(w * 0.9, h * 0.18, h / 80, ROSE) : '';
      },
      closed: function (x, y, w, h) { // a garden gate grown over with flowers
        var s = R(x, y, w, h, '#2E6B45', 3), i;
        for (i = 1; i < 6; i++) s += L('M' + (x + i * w / 6) + ' ' + (y + 4) + 'v' + (h - 8), STONE, 4);
        s += L('M' + x + ' ' + (y + h * 0.3) + 'h' + w + 'M' + x + ' ' + (y + h * 0.75) + 'h' + w, STONE, 5);
        return s + rose(x + w * 0.22, y + h * 0.2, w / 100, PINK) + rose(x + w * 0.76, y + h * 0.84, w / 100, ROSE) + flower(x + w / 2, y + h * 0.52, w / 52, YEL);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, SKY) + hedge(-400, 78, 1520, 222), i;
        for (i = 0; i < 26; i++) s += flower(8 + i * 28, 92 + (i * i * 37 + i * 11) % 150, 0.55, COLS[i % 6]);
        s += R(-400, -400, 1520, 424, HEDGE, 3);
        for (i = 0; i < 18; i++) s += rose(18 + i * 40, 22 + (i % 2) * 8, 0.75, i % 2 ? PINK : ROSE);
        return s + butterfly(18, 66, 0.9, LILAC) + butterfly(360, 58, 0.8, YEL) + butterfly(702, 70, 0.9, BLUE);
      },
      front: function () {
        var s = R(-400, 262, 1520, 300, LEAF, 3), i, xs = [86, 106, 128, 254, 276, 298, 422, 444, 466, 590, 612, 634];
        for (i = 0; i < 12; i++) s += tulip(xs[i], 294 + (i % 2) * 4, 0.7, COLS[i % 5]);
        return s + door(24, 296, 0.9) + fountain(192, 294, 0.75) + ladybird(360, 274, 0.6) + fountain(528, 294, 0.75) + door(696, 296, 0.9);
      },
      backdrop: function () {
        var s = '', i;
        s += hedge(-10, 300, 1220, 400);
        for (i = 0; i < 48; i++) s += flower(30 + (i * 293) % 1150, 330 + (i * i * 71 + i * 37) % 320, 0.8 + (i % 3) * 0.25, COLS[i % 6]);
        s += door(600, 690, 3.4);
        s += butterfly(220, 180, 2, LILAC) + butterfly(960, 150, 2.2, YEL) + butterfly(480, 110, 1.5, BLUE) + butterfly(760, 220, 1.5, PINK);
        s += R(-10, 688, 1220, 128, LEAF, 3) + fountain(240, 724, 1.8) + fountain(960, 724, 1.8);
        for (i = 0; i < 22; i++) s += tulip(30 + i * 54, 794 - (i % 2) * 12, 1.3, COLS[i % 5]);
        return s + ladybird(460, 722, 0.9) + rose(80, 40, 2.2, ROSE) + rose(1120, 40, 2.2, ROSE) + rose(180, 20, 1.6, PINK) + rose(1020, 20, 1.6, PINK);
      },
      picture: function () {
        return hedge(1, 30, 158, 52) + door(80, 82, 0.85) + R(1, 80, 158, 15, LEAF, 2.6) + tulip(22, 90, 0.9, ROSE) + tulip(42, 92, 0.7, YEL) +
          tulip(120, 92, 0.7, LILAC) + tulip(140, 90, 0.9, PINK) + butterfly(30, 18, 0.8, LILAC) + butterfly(130, 20, 0.7, YEL) +
          flower(38, 50, 0.8, PINK) + flower(122, 52, 0.8, W) + ladybird(104, 82, 0.3);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, SKY) + hedge(2, 30, 156, 150) + rose(20, 20, 0.8, ROSE) + rose(140, 22, 0.8, PINK) + flower(12, 90, 0.6, YEL) + flower(148, 120, 0.6, LILAC);
      },
      winnerFront: function () {
        return R(2, 180, 156, 18, LEAF, 2.6) + tulip(16, 196, 0.8, ROSE) + tulip(36, 198, 0.7, YEL) + ladybird(80, 184, 0.3) + tulip(124, 198, 0.7, LILAC) + tulip(144, 196, 0.8, PINK);
      },
      confetti: function (k, x, y, rot, col) { return k % 3 ? flower(x, y, 0.45, col) : butterfly(x, y, 0.4, col); },
      junk: function (g, x, y, s, color, path, u, lw) { // a flower pot plaque in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.3, LEAF, lw, k);
        [[0.5, 0.24], [0.76, 0.43], [0.66, 0.74], [0.34, 0.74], [0.24, 0.43]].forEach(function (a) { K.dot(g, x + u(a[0]), y + u(a[1]), s * 0.16, color); });
        K.dot(g, x + s / 2, y + s / 2, s * 0.24, color);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.38));
      },
      solid: function (g, x, y, s, col, u) { // a trimmed hedge top
        K.rect(g, x, y, s, u(0.26), HEDGE2);
        K.dot(g, x + u(0.25), y + u(0.26), s * 0.12, HEDGE2);
        K.dot(g, x + u(0.75), y + u(0.26), s * 0.12, HEDGE2);
        K.dot(g, x + u(0.5), y + u(0.64), s * 0.14, (col | 0) % 2 ? PINK : YEL);
      }
    };
  });
})();
