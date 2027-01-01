/* Rowdy - Sushi bar. A wooden counter where plates go round: lanterns, a blue curtain, fish and a smiling nigiri. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var SALMON = '#F58A5B', TUNA = '#D94B4B', EGG = '#FFD35C', NORI = '#244038', RICE = '#FFFDF6';
    var WOOD = '#D9A566', WOOD2 = '#B9803F', BLUE = '#2E5C8A', RED = '#D8432F', GREEN = '#8FC45A', WALL = '#F6E7C8';
    var COLS = [RED, BLUE, GREEN, EGG, '#F2709C'];

    function face(y) {
      var k = K.ink();
      return C(-8, y, 2.8, k) + C(8, y, 2.8, k) + E(-15, y + 6, 3.5, 2.4, '#F59A9A') + E(15, y + 6, 3.5, 2.4, '#F59A9A') + L('M-5 ' + (y + 6) + 'q5 6 10 0', k, 2.4);
    }
    function nigiri(x, y, s, col, happy) { // rice with fish on top, stands on y
      return G(x, y, s, R(-28, -26, 56, 26, RICE, 3, 12) +
        P('M-34 -22Q-34 -44 0 -44Q36 -44 35 -22Q34 -16 26 -18Q0 -32 -26 -18Q-34 -16 -34 -22Z', col, 3) +
        L('M-16 -37l8 9M0 -40l8 9M16 -38l8 9', W, 3) + (happy ? face(-14) : ''));
    }
    function maki(x, y, s, col) { // a roll seen from above, stands on y
      return G(x, y, s, R(-17, -24, 34, 24, NORI, 3, 6) + E(0, -24, 17, 9, NORI, 3) + E(0, -24, 13, 6.5, RICE, 2) + E(-2, -24, 6, 3.5, col, 1.6) + E(5, -23, 3, 2, GREEN));
    }
    function plate(x, y, s, what, col) { // stands on y
      return G(x, y, s, E(0, 0, 36, 8, col, 3) + E(0, -2, 26, 4, W) +
        (what ? nigiri(0, -2, 0.75, what) : maki(-12, -2, 0.75, SALMON) + maki(14, -2, 0.75, TUNA)));
    }
    function lantern(x, y, s, col) { // hangs from y
      return G(x, y, s, L('M0 0v10', K.ink(), 3) + E(0, 34, 20, 24, col, 3) + L('M-17 24h34M-20 34h40M-17 44h34', '#A82E1E', 2) +
        R(-10, 6, 20, 7, NORI, 2.4, 2) + R(-10, 55, 20, 7, NORI, 2.4, 2));
    }
    function fish(x, y, s, col, rot) {
      var k = K.ink();
      return G(x, y, s, P('M14 0L32 -12V12Z', col, 3) + E(0, 0, 20, 13, col, 3) + C(-9, -3, 2.6, k) + L('M-18 4q4 2 7 0', k, 2) + L('M2 -8q7 8 0 16', W, 2.5), rot || 0);
    }
    function cup(x, y, s) {
      return G(x, y, s, P('M-13 -30H13L10 0H-10Z', '#7FA86A', 3) + E(0, -30, 13, 4.5, '#C9DB8A', 2.4) + L('M-5 -40q-5 -6 0 -12M6 -40q5 -6 0 -12', '#9AA4AE', 2.5));
    }
    function sticks(x, y, s, rot) {
      return G(x, y, s, L('M-26 -3L28 -8M-26 5L28 2', K.ink(), 6) + L('M-26 -3L28 -8M-26 5L28 2', WOOD, 3), rot || 0);
    }
    function curtain(x, y, w, h) { // short blue flaps with a wave circle
      var s = R(x, y - 8, w, 8, WOOD2, 2.6), i, n = Math.round(w / 56), sw = w / n;
      for (i = 0; i < n; i++) {
        s += P('M' + (x + i * sw + 2) + ' ' + y + 'h' + (sw - 4) + 'v' + h + 'h' + (4 - sw) + 'Z', BLUE, 2.6);
        if (i % 2) s += C(x + i * sw + sw / 2, y + h / 2, h * 0.22, W) + L('M' + (x + i * sw + sw / 2 - h * 0.18) + ' ' + (y + h / 2) + 'q' + h * 0.09 + ' ' + (-h * 0.1) + ' ' + h * 0.18 + ' 0t' + h * 0.18 + ' 0', BLUE, 2);
      }
      return s;
    }
    function counter(x, y, w, h) {
      var s = R(x, y, w, h, WOOD, 3), i;
      for (i = y + 16; i < y + h; i += 18) s += L('M' + x + ' ' + i + 'h' + w, WOOD2, 2.5);
      return s;
    }

    return {
      id: 'sushibar', group: 'fun', name: 'Sushi bar',
      tokens: { wall: WALL, wallLine: '#EBD3A4', wallInk: '#1E2F38', ink: '#1E2F38', boardA: '#FBF8F0', boardB: '#F2ECDD',
        ghost: '#55707E', shutterA: WOOD, shutterB: '#EBC188', junk: '#5C8A6A', junkEdge: '#A9C9A0', solidA: '#7A5230',
        solidB: WOOD2, fog: '#FDFBF4', button: '#FFF8E8', buttonInk: '#1E2F38', chosen: BLUE, chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () { return nigiri(0, 40, 1.6, SALMON, true) + K.live('bob', maki(-48, -18, 0.9, TUNA)) + K.live('bob', maki(48, -26, 0.75, EGG)); } },
      look: { frame: WOOD, inside: '#FBF8F0', stripe: '#F1E8D4', sill: WOOD2, under: NORI },
      awningHeight: 46,
      awningTop: function (w, h) { // two little fish
        return h >= 30 ? fish(w * 0.12, h * 0.18, h / 120, EGG) + fish(w * 0.86, h * 0.18, h / 120, EGG) : '';
      },
      closed: function (x, y, w, h) { // a sliding paper door
        var s = R(x, y, w, h, '#FFF9EC', 3), i;
        for (i = 1; i < 4; i++) s += L('M' + (x + i * w / 4) + ' ' + y + 'v' + h, WOOD2, 3);
        for (i = 1; i < 5; i++) s += L('M' + x + ' ' + (y + i * h / 5) + 'h' + w, WOOD2, 3);
        return s + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 4) + fish(x + w / 2, y + h / 2, w / 90, SALMON, -12);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, WALL), i;
        for (i = 20; i < 720; i += 44) s += R(i, 40, 12, 240, '#EBD3A4');
        s += R(-400, -400, 1520, 420, WOOD2, 3) + curtain(-400, 24, 1520, 30);
        return s + lantern(20, 66, 1, RED) + lantern(700, 66, 1, RED) + fish(360, 74, 0.8, SALMON);
      },
      front: function () {
        var s = counter(-400, 266, 1520, 300) + R(-400, 258, 1520, 12, WOOD2, 3);
        s += plate(24, 292, 0.9, TUNA, RED) + cup(108, 294, 0.8) + plate(192, 292, 0.9, null, BLUE) + nigiri(360, 296, 0.9, SALMON, true);
        return s + plate(528, 292, 0.9, EGG, GREEN) + cup(612, 294, 0.8) + plate(696, 292, 0.9, null, RED) + sticks(282, 286, 0.8, -6) + sticks(442, 286, 0.8, 8);
      },
      backdrop: function () {
        var s = '', i;
        for (i = 30; i < 1200; i += 90) s += R(i, 0, 22, 700, '#EBD3A4');
        for (i = 0; i < 18; i++) s += fish(60 + (i * 293) % 1090, 180 + (i * i * 71 + i * 37) % 360, 0.9 + (i % 3) * 0.3, [SALMON, EGG, '#5AA9E6', '#F2709C'][i % 4], (i % 5 - 2) * 8);
        s += R(-10, -10, 1220, 44, WOOD2, 3) + curtain(-10, 42, 1224, 76);
        for (i = 0; i < 6; i++) s += lantern(90 + i * 204, 118, 1.5, i % 2 ? '#FFF1D0' : RED);
        s += counter(-10, 690, 1220, 120) + R(-10, 676, 1220, 18, WOOD2, 3);
        for (i = 0; i < 9; i++) s += plate(60 + i * 135, 670, 1.25, [TUNA, null, EGG, SALMON, null][i % 5], COLS[i % 5]);
        return s + nigiri(470, 756, 1.5, TUNA, true) + nigiri(600, 776, 2.1, SALMON, true) + nigiri(730, 756, 1.5, EGG, true) +
          cup(240, 756, 1.6) + cup(960, 756, 1.6) + sticks(340, 744, 1.8, -10) + sticks(860, 744, 1.8, 10);
      },
      picture: function () {
        return curtain(1, 9, 158, 16) + lantern(18, 26, 0.6, RED) + lantern(142, 26, 0.6, RED) + fish(80, 40, 0.7, SALMON) +
          counter(1, 74, 158, 21) + plate(36, 80, 0.7, TUNA, BLUE) + plate(124, 80, 0.7, null, RED) + nigiri(80, 88, 0.8, SALMON, true);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, WALL) + curtain(2, 10, 156, 18) + lantern(12, 60, 0.45, RED) + lantern(148, 90, 0.45, RED) + counter(2, 178, 156, 20);
      },
      winnerFront: function () { return plate(30, 188, 0.65, TUNA, BLUE) + plate(130, 188, 0.65, null, RED) + nigiri(80, 196, 0.65, SALMON, true); },
      confetti: function (k, x, y, rot, col) { return k % 3 ? fish(x, y, 0.32, col, rot) : maki(x, y + 6, 0.42, SALMON); },
      junk: function (g, x, y, s, color, path, u, lw) { // a square plate in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.14, color, lw, k);
        K.box2(g, x + u(0.18), y + u(0.18), u(0.64), u(0.64), s * 0.1, RICE, Math.max(1, lw * 0.5), k);
        if (s >= 20) K.mark(g, path, RICE, x + s / 2, y + s / 2, u(0.44));
      },
      solid: function (g, x, y, s, col, u) { // a wooden board with a roll on it
        K.rect(g, x, y + u(0.66), s, u(0.2), WOOD);
        K.dot(g, x + u(0.5), y + u(0.42), s * 0.24, NORI);
        K.dot(g, x + u(0.5), y + u(0.42), s * 0.16, RICE);
        K.dot(g, x + u(0.5), y + u(0.42), s * 0.07, (col | 0) % 2 ? SALMON : GREEN);
      }
    };
  });
})();
