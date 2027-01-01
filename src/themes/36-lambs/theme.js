/* Rowdy - Lambs. A green meadow with fences and daisies, little lambs, and a shy wolf far away behind a hill. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var SKY = '#CDEBFA', GRASS = '#8FD06A', GRASS2 = '#72BA52', WOOD = '#C98F55', FACE = '#F2D2B6', DARK = '#5A4A52';
    var PINK = '#F59AB5', YEL = '#FFD35C', RED = '#E2574C', WOLF = '#9AA3B5';
    var COLS = [PINK, YEL, RED, '#A98BE0', W];

    function wool(col) { // a fluffy body around 0,0
      return P('M-24 8a11 11 0 0 1 -4 -20a13 13 0 0 1 14 -14a15 15 0 0 1 24 -2a13 13 0 0 1 18 10a11 11 0 0 1 0 20a12 12 0 0 1 -14 12a16 16 0 0 1 -22 2a13 13 0 0 1 -16 -8Z', col, 3);
    }
    function lamb(x, y, s, bell) { // stands on y
      var k = K.ink();
      return G(x, y, s, R(-19, -18, 8, 18, DARK, 3, 3) + R(11, -18, 8, 18, DARK, 3, 3) + G(0, -30, 1, wool(W)) +
        E(-18, -46, 10, 5, FACE, 2.6) + E(18, -46, 10, 5, FACE, 2.6) + E(0, -42, 14, 16, FACE, 3) +
        P('M-13 -52q2 -11 13 -9q11 -2 13 9q-7 -4 -13 0q-6 -4 -13 0Z', W, 2.6) + C(-5.5, -44, 2.4, k) + C(5.5, -44, 2.4, k) +
        E(-9, -37, 3, 2, PINK) + E(9, -37, 3, 2, PINK) + L('M-4 -34q4 4 8 0', k, 2) +
        (bell ? C(0, -22, 6, YEL, 2.6) + L('M-9 -27q9 5 18 0', RED, 3.5) : ''));
    }
    function wolf(x, y, s) { // only head and shoulders, smiling, peeping from behind a hill; stands on y
      var k = K.ink();
      return G(x, y, s, E(0, 0, 18, 14, WOLF, 2.6) + P('M-17 -20L-20 -44L-5 -32ZM17 -20L20 -44L5 -32Z', WOLF, 2.6) +
        E(0, -18, 19, 17, WOLF, 2.6) + E(0, -10, 11, 9, '#E4E7EE', 2.2) + C(-7, -23, 2.4, k) + C(7, -23, 2.4, k) +
        E(0, -15, 4, 3, k) + L('M-6 -8q6 5 12 0', k, 2) + L('M-11 -29l7 2M11 -29l-7 2', k, 2));
    }
    function flower(x, y, s, col) {
      return G(x, y, s, C(0, -7, 5, col, 2) + C(7, -2, 5, col, 2) + C(4, 6, 5, col, 2) + C(-4, 6, 5, col, 2) + C(-7, -2, 5, col, 2) + C(0, 0, 4, YEL, 2));
    }
    function fence(x, y, n) { // posts stand on y
      var s = R(x - 4, y - 28, n * 22, 6, WOOD, 2.6) + R(x - 4, y - 14, n * 22, 6, WOOD, 2.6), i;
      for (i = 0; i < n; i++) s += P('M' + (x + i * 22) + ' ' + y + 'V' + (y - 34) + 'l5 -6l5 6V' + y + 'Z', WOOD, 2.6);
      return s;
    }
    function cloud(x, y, s) {
      return G(x, y, s, P('M-34 12a13 13 0 0 1 4 -24a18 18 0 0 1 32 -6a15 15 0 0 1 24 10a11 11 0 0 1 6 20Z', W, 3));
    }
    function hill(x, y, w, h, col) { return P('M' + x + ' ' + y + 'q' + w / 2 + ' ' + (-h * 2) + ' ' + w + ' 0Z', col, 3); }
    function tree(x, y, s) {
      return G(x, y, s, R(-7, -34, 14, 34, '#9A6A45', 3) + C(-18, -40, 18, GRASS2, 3) + C(18, -40, 18, GRASS2, 3) + C(0, -58, 24, GRASS2, 3) +
        C(-8, -58, 4, RED, 2) + C(12, -46, 4, RED, 2) + C(-16, -38, 4, RED, 2));
    }

    return {
      id: 'lambs', group: 'cute', name: 'Lambs',
      tokens: { wall: SKY, wallLine: '#B5DDF2', wallInk: '#1F3A2E', ink: '#1F3A2E', boardA: '#F5FBF2', boardB: '#E8F5E2',
        ghost: '#4F6B58', shutterA: WOOD, shutterB: '#E2B27C', junk: '#B9824F', junkEdge: '#E2B27C', solidA: '#8A6038',
        solidB: '#B9824F', fog: '#FAFDF8', button: '#FFF8E8', buttonInk: '#1F3A2E', chosen: '#2F6B34', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () { return lamb(0, 48, 1.7, true) + K.live('bob', flower(-50, -30, 1.1, PINK)) + flower(52, 40, 1, YEL); } },
      look: { frame: WOOD, inside: '#FFF6EA', stripe: '#FBEBD6', sill: '#E2B27C', under: GRASS2 },
      awningHeight: 50,
      awningTop: function (w, h) { // daisies on the roof
        return h >= 30 ? flower(w * 0.12, h * 0.2, h / 70, W) + flower(w * 0.5, h * 0.14, h / 80, PINK) + flower(w * 0.88, h * 0.2, h / 70, W) : '';
      },
      closed: function (x, y, w, h) { // a barn door
        var s = R(x, y, w, h, WOOD, 3), i;
        for (i = 1; i < 5; i++) s += L('M' + (x + i * w / 5) + ' ' + (y + 3) + 'v' + (h - 6), '#A9733F', 2.5);
        return s + L('M' + (x + 6) + ' ' + (y + 8) + 'L' + (x + w - 6) + ' ' + (y + h - 8) + 'M' + (x + w - 6) + ' ' + (y + 8) + 'L' + (x + 6) + ' ' + (y + h - 8), '#F6E2C4', 8) +
          flower(x + w / 2, y + h / 2, w / 60, W);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, SKY);
        s += cloud(40, 60, 0.9) + cloud(276, 44, 0.7) + cloud(600, 54, 0.8);
        s += wolf(360, 76, 0.72) + hill(250, 268, 220, 194, '#B7E296') + hill(-100, 280, 420, 60, '#A9DC86') + hill(400, 280, 440, 70, GRASS);
        return s + tree(16, 220, 1) + tree(704, 210, 1);
      },
      front: function () {
        var s = R(-400, 262, 1520, 300, GRASS, 3), i, xs = [20, 108, 276, 444, 612, 700];
        s += fence(-8, 280, 5) + fence(620, 280, 5);
        for (i = 0; i < 6; i++) s += flower(xs[i], 286, 0.8, COLS[i % 5]);
        return s + lamb(192, 296, 0.75) + lamb(360, 298, 0.85, true) + lamb(528, 296, 0.7);
      },
      backdrop: function () {
        var s = '', i;
        s += C(1060, 130, 55, YEL, 3) + cloud(180, 130, 1.8) + cloud(520, 90, 1.3) + cloud(840, 190, 1.5);
        s += wolf(760, 478, 1.5) + hill(580, 624, 360, 154, '#B7E296');
        s += hill(-200, 640, 760, 130, '#A9DC86') + hill(500, 660, 900, 110, GRASS) + R(-10, 620, 1220, 190, GRASS, 0) + L('M-10 620H1210', K.ink(), 3);
        s += tree(70, 620, 2.2) + tree(1130, 620, 2.2) + fence(180, 670, 9) + fence(830, 670, 9);
        for (i = 0; i < 24; i++) s += flower(30 + (i * 293) % 1150, 690 + (i * 167) % 101, 1 + (i % 3) * 0.2, COLS[i % 5]);
        return s + lamb(440, 724, 1.5) + lamb(600, 750, 1.9, true) + lamb(760, 716, 1.3) + lamb(150, 748, 1.6) + lamb(1060, 744, 1.5, true);
      },
      picture: function () {
        return C(138, 20, 11, YEL, 2.4) + cloud(34, 22, 0.5) + wolf(100, 52, 0.5) + hill(74, 62, 60, 10, '#A9DC86') +
          R(1, 62, 158, 33, GRASS, 2.6) + fence(6, 76, 3) + fence(100, 76, 3) + lamb(80, 92, 0.85, true) + lamb(32, 90, 0.5) + lamb(130, 90, 0.5);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, SKY) + cloud(34, 22, 0.5) + cloud(128, 38, 0.45) + hill(-20, 196, 200, 20, GRASS);
      },
      winnerFront: function () { return lamb(26, 198, 0.6) + lamb(134, 198, 0.55, true) + flower(66, 188, 0.8, W) + flower(94, 190, 0.8, PINK); },
      confetti: function (k, x, y, rot, col) { return flower(x, y, 0.5, col); },
      junk: function (g, x, y, s, color, path, u, lw) { // a ball of wool in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.32, W, lw, k);
        K.dot(g, x + s / 2, y + s / 2, s * 0.3, color);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.42));
      },
      solid: function (g, x, y, s, col, u) { // two fence rails
        K.rect(g, x, y + u(0.2), s, Math.max(1, u(0.16)), '#E2B27C');
        K.rect(g, x, y + u(0.62), s, Math.max(1, u(0.16)), '#E2B27C');
        K.poly(g, [x + u(0.4), y + u(0.9), x + u(0.4), y + u(0.18), x + u(0.5), y + u(0.06), x + u(0.6), y + u(0.18), x + u(0.6), y + u(0.9)], '#E2B27C');
      }
    };
  });
})();
