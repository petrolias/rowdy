/* Rowdy - Cheese. Hills made of cheese, a little dairy, milk churns and Tyraki, a mouse who loves holes. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var CHEESE = '#FFD35C', LIGHT = '#FFE9A0', RIND = '#E39A2D', HOLE = '#C98A1E', SKY = '#CDEBF5';
    var GRASS = '#8CC63F', GREEN = '#4E8F3A', MOUSE = '#B9B4C4', PINK = '#F59AAB', WOOD = '#B9773F', BLUE = '#2F5FA8';

    function holes(list) { return list.map(function (h) { return E(h[0], h[1], h[2], h[2] * 0.75, HOLE, 2.4); }).join(''); }
    function wedge(x, y, s, rot) { // a piece of cheese, around 0,0
      return G(x, y, s, P('M-34 -2L20 -24Q34 -18 34 -6V22H-34Z', CHEESE, 3) + P('M-34 -2L20 -24Q34 -18 34 -6Q2 -10 -34 -2Z', LIGHT, 2.4) +
        holes([[-18, 10, 6], [4, 4, 4], [18, 13, 7]]), rot || 0);
    }
    function wheel(x, y, s) { // a whole round cheese lying down, stands on y
      return G(x, y, s, P('M-34 -34V-6Q-34 6 0 6Q34 6 34 -6V-34Z', RIND, 3) + E(0, -34, 34, 12, CHEESE, 3) + holes([[-14, -34, 5], [12, -36, 4], [4, -30, 3]]));
    }
    function churn(x, y, s) { // a milk churn, stands on y
      return G(x, y, s, P('M-18 0V-34Q-18 -44 -10 -48V-58H10V-48Q18 -44 18 -34V0Z', '#DDE6EE', 3) + R(-13, -64, 26, 8, '#B8C6D4', 3, 3) +
        L('M-18 -12h36M-18 -32h36', '#9AABBD', 3));
    }
    function mouse(x, y, s, cheese) { // Tyraki, stands on y
      var k = K.ink();
      var b = L('M20 -8q30 4 24 -26', k, 7) + L('M20 -8q30 4 24 -26', PINK, 3) +
        E(0, -20, 25, 21, MOUSE, 3) + C(-22, -50, 14, MOUSE, 3) + C(22, -50, 14, MOUSE, 3) + C(-22, -50, 7, PINK) + C(22, -50, 7, PINK) +
        C(0, -38, 22, MOUSE, 3) + C(-8, -42, 5, W, 2) + C(8, -42, 5, W, 2) + C(-7, -41, 2.8, k) + C(9, -41, 2.8, k) +
        E(-14, -31, 4, 2.6, PINK) + E(14, -31, 4, 2.6, PINK) + E(0, -32, 4.5, 3.2, PINK, 2) + L('M-6 -29q-12 -1 -20 2M6 -29q12 -1 20 2', k, 1.8) +
        P('M-6 -27q6 9 12 0Z', '#5A2F22', 2) + E(-12, 0, 9, 4.5, PINK, 2.6) + E(12, 0, 9, 4.5, PINK, 2.6);
      if (cheese) b += wedge(0, -12, 0.55, -6) + C(-17, -13, 5, MOUSE, 2.6) + C(18, -11, 5, MOUSE, 2.6);
      return G(x, y, s, b);
    }
    function hill(x, y, w, h) { // a hill of cheese standing on y
      return P('M' + (x - w / 2) + ' ' + y + 'Q' + (x - w / 3) + ' ' + (y - h) + ' ' + x + ' ' + (y - h) + 'Q' + (x + w / 3) + ' ' + (y - h) + ' ' + (x + w / 2) + ' ' + y + 'Z', CHEESE, 3) +
        holes([[x - w * 0.16, y - h * 0.5, w * 0.06], [x + w * 0.1, y - h * 0.74, w * 0.035], [x + w * 0.2, y - h * 0.3, w * 0.05]]);
    }
    function dairy(x, y, s) { // a little white dairy with a red roof, stands on y
      return G(x, y, s, R(-40, -54, 80, 54, W, 3, 3) + P('M-50 -50L0 -90L50 -50Z', '#D8432F', 3) + R(-12, -32, 24, 32, BLUE, 3, 6) +
        R(-32, -40, 14, 14, SKY, 2.4, 2) + R(18, -40, 14, 14, SKY, 2.4, 2) + wedge(0, -63, 0.4, 0));
    }
    function flower(x, y) { return C(x, y, 6, W, 2) + C(x, y, 2.4, CHEESE); }
    function cloud(x, y, s) { return G(x, y, s, P('M-34 10Q-46 -8 -24 -10Q-20 -30 2 -24Q22 -34 28 -10Q46 -8 36 10Z', W, 3)); }

    return {
      id: 'cheese', group: 'fun', name: 'Cheese',
      tokens: { wall: '#FFF0C2', wallLine: '#F6DE95', wallInk: '#4A2E0A', ink: '#4A2E0A', boardA: '#FFFBEC', boardB: '#FCF2D6',
        ghost: '#8A6A35', shutterA: BLUE, shutterB: '#5B86C8', junk: RIND, junkEdge: CHEESE, solidA: '#8A5A2E',
        solidB: WOOD, fog: '#FFFDF4', button: '#FFF7DC', buttonInk: '#4A2E0A', chosen: '#1F467F', chosenInk: '#FFFFFF', dark: false },
      pet: { move: 'hop', draw: function () { return mouse(0, 50, 1.25, true) + K.live('bob', wedge(-46, -34, 0.55, -18)) + K.live('bob', wedge(46, -38, 0.5, 20)); } },
      look: { frame: WOOD, inside: '#FFFBEC', stripe: '#FCEFC4', sill: RIND, under: BLUE },
      awningHeight: 50,
      awningTop: function (w, h) { // two pieces of cheese on the roof
        return h >= 30 ? wedge(w * 0.1, h * 0.35, h / 90, -8) + wedge(w * 0.9, h * 0.35, h / 90, 8) : '';
      },
      closed: function (x, y, w, h) { // blue shutters with a piece of cheese
        var s = R(x, y, w, h, BLUE, 3), j;
        for (j = 1; j < 8; j++) s += L('M' + (x + 5) + ' ' + (y + j * h / 8) + 'h' + (w - 10), '#1F467F', 4);
        return s + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 3) + wedge(x + w / 2, y + h / 2, w / 110, -10);
      },
      back: function () {
        return R(-400, -400, 1520, 1100, SKY) + cloud(20, 70, 1) + cloud(700, 50, 1.1) + hill(-40, 300, 300, 170) + hill(770, 300, 320, 200) +
          hill(360, 300, 420, 90) + wedge(22, 140, 0.8, -14) + wedge(700, 190, 0.8, 14);
      },
      front: function () {
        var s = R(-406, 270, 1526, 56, GRASS, 3) + R(-400, 262, 1520, 10, WOOD, 3), i;
        for (i = -380; i < 1100; i += 92) s += flower(i, 300 + (i % 3) * 5);
        return s + dairy(28, 292, 0.85) + churn(122, 288, 0.8) + wheel(192, 288, 0.9) + mouse(360, 296, 0.8, true) + wheel(528, 288, 0.9) +
          wheel(528, 258, 0.65) + churn(598, 288, 0.8) + dairy(694, 292, 0.85) + wedge(268, 286, 0.7, -8) + wedge(452, 286, 0.7, 8);
      },
      backdrop: function () {
        var s = R(-10, -10, 1220, 830, SKY), i;
        s += cloud(150, 110, 1.8) + cloud(560, 70, 1.4) + cloud(1040, 140, 1.8);
        s += hill(120, 690, 620, 400) + hill(1090, 690, 660, 460) + hill(600, 690, 760, 240);
        s += R(-10, 690, 1226, 126, GRASS, 3) + R(-10, 680, 1220, 14, WOOD, 3);
        for (i = 20; i < 1200; i += 110) s += flower(i, 740 + (i % 4) * 14);
        return s + dairy(150, 692, 2) + dairy(1050, 692, 1.7) + wheel(350, 730, 1.6) + churn(870, 720, 1.5) + mouse(600, 750, 1.7, true) +
          mouse(780, 640, 0.7, false) + wedge(420, 300, 1, -12) + wedge(800, 250, 1, 14);
      },
      picture: function () {
        return R(1, 1, 158, 94, SKY) + hill(28, 76, 96, 56) + hill(140, 76, 100, 66) + R(1, 74, 158, 21, GRASS, 3) +
          dairy(30, 78, 0.6) + wheel(128, 82, 0.6) + mouse(80, 90, 0.9, true) + flower(54, 86) + flower(108, 88);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, SKY) + hill(20, 180, 120, 90) + hill(145, 180, 130, 110) + cloud(34, 30, 0.6) + R(2, 176, 156, 22, GRASS, 3);
      },
      winnerFront: function () { return wheel(28, 192, 0.7) + wedge(132, 182, 0.65, 8) + mouse(80, 196, 0.45, false); },
      confetti: function (k, x, y, rot, col) { return k % 2 === 0 ? wedge(x, y, 0.22, rot) : R(x - 5, y - 2, 10, 4, col, 1.6, 2); },
      junk: function (g, x, y, s, color, path, u, lw) { // a block of cheese with a label in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.18, CHEESE, lw, k);
        K.dot(g, x + s / 2, y + s / 2, s * 0.32, color);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.42));
      },
      solid: function (g, x, y, s, col, u) { // a wooden shelf of the cheese cellar
        K.rect(g, x, y, s, u(0.2), RIND);
        K.rect(g, x, y + u(0.52), s, Math.max(1, u(0.08)), LIGHT);
        K.rect(g, x + u((col | 0) % 2 ? 0.25 : 0.7), y + u(0.2), Math.max(1, u(0.08)), u(0.34), LIGHT);
        K.rect(g, x + u((col | 0) % 2 ? 0.7 : 0.25), y + u(0.58), Math.max(1, u(0.08)), u(0.3), LIGHT);
      }
    };
  });
})();
