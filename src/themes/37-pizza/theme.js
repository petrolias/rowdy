/* Rowdy - Pizza. A pizzeria with a wood oven, checked cloths and Special, a happy slice of pizza. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var RED = '#D8432F', CHEESE = '#FFD35C', CRUST = '#E3A04F', GREEN = '#3F8F52', BRICK = '#C4644A', DARK = '#5A2F22';
    var CREAM = '#FBE8CC', WOOD = '#B9773F', MUSH = '#F1DDC0';
    var COLS = [RED, CHEESE, GREEN, '#3FA7E0', '#F2882E'];

    function pepper(x, y, r) { return C(x, y, r, RED, 2) + C(x - r * 0.3, y - r * 0.3, r * 0.18, '#F08A72') + C(x + r * 0.3, y + r * 0.2, r * 0.15, '#F08A72'); }
    function basil(x, y, s, rot) { return G(x, y, s, P('M0 -10Q11 -4 0 10Q-11 -4 0 -10Z', GREEN, 2.2) + L('M0 -6v12', '#8FD06A', 1.6), rot || 0); }
    function olive(x, y, r) { return C(x, y, r, '#3B3340', 2) + C(x, y, r * 0.4, CHEESE); }
    function mush(x, y, s) { return G(x, y, s, R(-4, -2, 8, 11, MUSH, 2, 3) + P('M-11 0Q-11 -12 0 -12Q11 -12 11 0Z', MUSH, 2.2)); }
    function slice(x, y, s, face) { // point down, around 0,0
      var k = K.ink();
      var b = P('M-34 -30Q0 -44 34 -30L3 40Q0 44 -3 40Z', CHEESE, 3) +
        P('M-38 -32Q0 -56 38 -32Q38 -24 32 -24Q0 -40 -32 -24Q-38 -24 -38 -32Z', CRUST, 3) +
        pepper(-18, -20, 8) + pepper(17, -21, 7) + pepper(1, 22, 6) + basil(2, -28, 0.9, 40) + olive(-11, 14, 4) + L('M-27 -22l9 20', W, 3);
      if (face) b += C(-9, -6, 4.5, W, 2) + C(9, -6, 4.5, W, 2) + C(-8, -5, 2.6, k) + C(8, -5, 2.6, k) +
        E(-17, 2, 4, 2.6, '#F59A7A') + E(17, 2, 4, 2.6, '#F59A7A') + P('M-9 3q9 13 18 0Z', DARK, 2.2);
      return G(x, y, s, b);
    }
    function special(x, y, s) { // the slice with arms, legs and a chef hat; stands on y
      var k = K.ink();
      return G(x, y, s, L('M-7 -14v12h-8M7 -14v12h8', k, 4) + L('M-22 -54q-16 2 -18 -14', k, 4) + L('M22 -54q16 4 18 18', k, 4) +
        slice(0, -54, 1, true) + R(-14, -112, 28, 16, W, 3, 2) + C(-12, -114, 9, W, 3) + C(12, -114, 9, W, 3) + C(0, -119, 11, W, 3) + R(-13, -110, 26, 12, W, 0));
    }
    function pie(x, y, s) { // a whole pizza seen a little from above
      return G(x, y, s, E(0, 0, 34, 18, CRUST, 3) + E(0, -1, 27, 13, CHEESE, 2) + pepper(-13, -3, 5) + pepper(11, 3, 5) + pepper(8, -7, 4) +
        basil(-2, 3, 0.6, 70) + olive(17, -2, 2.6));
    }
    function oven(x, y, s) { // a brick oven with a fire, stands on y
      var b = P('M-52 0V-46Q-52 -88 0 -88Q52 -88 52 -46V0Z', BRICK, 3), i;
      for (i = -70; i < -8; i += 14) b += L('M-47 ' + i + 'h94', '#A24F3A', 2.2);
      b += P('M-28 0V-26Q-28 -50 0 -50Q28 -50 28 -26V0Z', DARK, 3) +
        P('M-18 -2Q-22 -22 -10 -26Q-10 -16 -3 -14Q-6 -34 8 -38Q6 -24 16 -20Q24 -14 18 -2Z', '#F2882E', 2.4) + P('M-7 -2q-4 -14 7 -20q0 8 7 11q5 5 2 9Z', CHEESE);
      return G(x, y, s, b + R(-9, -104, 18, 18, BRICK, 3));
    }
    function checks(x, y, w, h) { // a red checked cloth
      var s = R(x, y, w, h, CREAM, 3), i, j;
      for (j = 0; j * 14 < h; j++) for (i = j % 2; i * 14 < w; i += 2) s += R(x + i * 14, y + j * 14, 14, Math.min(14, h - j * 14), RED);
      return s;
    }
    function bunting(x, y, w) {
      var s = L('M' + x + ' ' + y + 'h' + w, K.ink(), 2.5), i;
      for (i = 0; i < w / 30; i++) s += P('M' + (x + i * 30 + 3) + ' ' + y + 'h24l-12 20Z', [GREEN, W, RED][i % 3], 2.2);
      return s;
    }

    return {
      id: 'pizza', group: 'fun', name: 'Pizza',
      tokens: { wall: CREAM, wallLine: '#F2D7AE', wallInk: '#4A1F14', ink: '#4A1F14', boardA: '#FFF8EC', boardB: '#FBEDD5',
        ghost: '#8A5A45', shutterA: RED, shutterB: '#F07A5E', junk: CRUST, junkEdge: CHEESE, solidA: '#9A4232',
        solidB: BRICK, fog: '#FFFCF6', button: '#FFF6E4', buttonInk: '#4A1F14', chosen: '#A82E1E', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () { return special(0, 54, 0.88) + K.live('bob', basil(-48, -30, 1.5, -30)) + K.live('bob', mush(48, -34, 1.2)); } },
      look: { frame: WOOD, inside: '#FFF8EC', stripe: '#FBE9CE', sill: CRUST, under: RED },
      awningHeight: 50,
      awningTop: function (w, h) { // basil on the roof
        return h >= 30 ? basil(w * 0.1, h * 0.2, h / 45, -40) + basil(w * 0.9, h * 0.2, h / 45, 40) : '';
      },
      closed: function (x, y, w, h) { // green shutters with a slice
        var s = R(x, y, w, h, GREEN, 3), j;
        for (j = 1; j < 8; j++) s += L('M' + (x + 5) + ' ' + (y + j * h / 8) + 'h' + (w - 10), '#2F6F3E', 4);
        return s + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 3) + slice(x + w / 2, y + h / 2, w / 110, false);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, CREAM), i;
        for (i = 0; i < 40; i++) s += R(-20 + (i % 20) * 40 + (i < 20 ? 0 : 20), i < 20 ? 60 : 90, 34, 12, '#F2D7AE', 0, 3);
        s += R(-400, -400, 1520, 424, BRICK, 3) + bunting(-390, 24, 1500);
        return s + basil(18, 120, 1.6, -30) + basil(702, 150, 1.6, 30) + mush(20, 210, 1.3) + mush(700, 90, 1.3);
      },
      front: function () {
        var s = checks(-406, 266, 1526, 56) + R(-400, 258, 1520, 10, WOOD, 3);
        s += oven(24, 292, 0.8) + pie(190, 280, 0.9) + special(360, 298, 0.66) + pie(528, 280, 0.9) + oven(696, 292, 0.8);
        return s + basil(108, 282, 1.2, 60) + olive(276, 282, 8) + mush(444, 282, 1.3) + pepper(612, 282, 10);
      },
      backdrop: function () {
        var s = '', i, x, y;
        for (i = 0; i < 36; i++) {
          x = 40 + (i * 293) % 1130; y = 110 + (i * i * 71 + i * 37) % 450;
          s += [pepper(x, y, 13), basil(x, y, 1.5, (i * 47) % 180 - 90), mush(x, y, 1.4), olive(x, y, 9)][i % 4];
        }
        s += R(-10, -10, 1220, 60, BRICK, 3) + bunting(-10, 50, 1230);
        s += checks(-10, 690, 1226, 126) + R(-10, 680, 1220, 14, WOOD, 3);
        s += oven(120, 690, 2.4) + oven(1080, 690, 2.4) + pie(340, 722, 1.8) + pie(860, 722, 1.8);
        return s + special(600, 760, 1.5) + slice(420, 300, 1, false) + slice(790, 270, 1, false);
      },
      picture: function () {
        return bunting(1, 2, 150) + checks(1, 72, 158, 23) + oven(30, 74, 0.6) + pie(128, 76, 0.8) + special(82, 92, 0.65) +
          pepper(124, 38, 8) + basil(146, 54, 1, 30);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, CREAM) + bunting(2, 2, 150) + pepper(12, 70, 6) + basil(148, 100, 1, 30) + checks(2, 176, 156, 22);
      },
      winnerFront: function () { return pie(30, 184, 0.7) + pie(130, 184, 0.7) + slice(80, 180, 0.35, true); },
      confetti: function (k, x, y, rot, col) { return k % 3 === 0 ? pepper(x, y, 5) : k % 3 === 1 ? basil(x, y, 0.6, rot) : R(x - 5, y - 2, 10, 4, col, 1.6, 2); },
      junk: function (g, x, y, s, color, path, u, lw) { // a pizza box with a label in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.1, MUSH, lw, k);
        K.dot(g, x + s / 2, y + s / 2, s * 0.32, color);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.42));
      },
      solid: function (g, x, y, s, col, u) { // a shelf of oven bricks
        K.rect(g, x, y, s, u(0.2), CRUST);
        K.rect(g, x, y + u(0.52), s, Math.max(1, u(0.08)), CREAM);
        K.rect(g, x + u((col | 0) % 2 ? 0.25 : 0.7), y + u(0.2), Math.max(1, u(0.08)), u(0.34), CREAM);
        K.rect(g, x + u((col | 0) % 2 ? 0.7 : 0.25), y + u(0.58), Math.max(1, u(0.08)), u(0.3), CREAM);
      }
    };
  });
})();
