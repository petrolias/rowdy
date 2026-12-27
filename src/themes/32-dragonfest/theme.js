/* Dragon festival: a long smiling dragon dances through a street of red lanterns, drums, dumplings and fireworks. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SKY = '#3F4C9A', SKY2 = '#4A58AA', INK = '#2A1030', RED = '#E23B35', DEEP = '#A8232C', GOLD = '#FFD34D',
    ORANGE = '#FF9432', GREEN = '#3FBF7F', LEAF = '#2C9465', PINK = '#FF8FB4', CREAM = '#FFF3DC', TEAL = '#35C3D0', WOOD = '#8A4A34', SKIN = '#F6C39A', HAIR = '#3B2434';
  var COLS = [RED, GOLD, GREEN, TEAL, PINK, ORANGE];

  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.15, y + r * 0.1, r * 0.56, K.ink()) + C(x + r * 0.4, y - r * 0.22, r * 0.22, W); }
  // the dragon's face, looking right, middle at 0,0
  function head() {
    var s = P('M-24 -20Q-48 -30 -46 -4Q-58 8 -38 14Q-44 30 -22 24Z', ORANGE, 3);
    s += L('M-8 -26Q-18 -50 -32 -46M8 -28Q6 -54 -8 -56', K.ink(), 9) + L('M-8 -26Q-18 -50 -32 -46M8 -28Q6 -54 -8 -56', GOLD, 4.5);
    s += E(0, 0, 30, 28, GREEN, 3.5) + P('M10 -4Q52 -12 54 8Q52 20 30 18Q12 20 8 14Z', GREEN, 3.5);
    s += P('M12 15Q32 24 50 13Q46 36 28 36Q14 34 12 15Z', DEEP, 3) + E(31, 30, 11, 5, PINK) + P('M20 18l5 8l5 -7ZM36 18l5 7l4 -10Z', W, 2);
    s += C(43, -2, 2.6, K.ink()) + C(33, -3, 2.6, K.ink()) + eye(-7, -15, 11) + eye(16, -19, 11) + E(-4, 8, 7, 4.5, PINK);
    s += L('M48 12q18 2 16 -14M44 16q10 18 24 10', K.ink(), 3) + P('M-20 24Q-12 42 0 30Q4 44 14 34L8 24Z', GOLD, 2.6);
    return s;
  }
  // the whole dragon, head at x,y, body trailing to the left in n hoops; poles of length pole (0 = flying)
  function dragon(x, y, s, n, pole, amp) {
    var o = '', p = '', i, px, py, r;
    for (i = n; i >= 1; i--) {
      px = -i * 30; py = K.n(Math.sin(i * 0.85) * amp); r = i > n - 3 ? 13 + (n - i) * 3.5 : 23;
      if (pole && i % 3 === 1) p += L('M' + px + ' ' + py + 'v' + pole, K.ink(), 8) + L('M' + px + ' ' + py + 'v' + pole, WOOD, 4);
      if (i === n) o += P('M' + px + ' ' + py + 'q-34 -30 -44 -8q14 2 14 10q-16 4 -16 20q24 8 46 -12Z', ORANGE, 3);
      o += P('M' + (px - 10) + ' ' + (py - r + 3) + 'l8 -17l12 16Z', ORANGE, 2.6) + C(px, py, r, i % 2 ? GREEN : LEAF, 3) +
        L('M' + (px - r * 0.6) + ' ' + K.n(py + r * 0.35) + 'q' + K.n(r * 0.6) + ' ' + K.n(r * 0.6) + ' ' + K.n(r * 1.2) + ' 0', GOLD, 5);
    }
    return G(x, y, s, p + K.live('bob', o + head()));
  }
  // a paper lantern hanging from x,y
  function lantern(x, y, s, len) {
    var t = len || 10;
    return G(x, y, s, L('M0 0V' + t, K.ink(), 2.4) + K.live('wag', G(0, t, 1, E(0, 20, 22, 18, RED, 3) + E(0, 20, 10, 18, 'none', 2) + R(-10, -1, 20, 7, GOLD, 2.4, 2) + R(-10, 34, 20, 7, GOLD, 2.4, 2) + L('M-5 42v11M0 42v14M5 42v11', GOLD, 2.6))));
  }
  function firework(x, y, s, col) {
    var o = '', i, a, c, d;
    for (i = 0; i < 10; i++) {
      a = i * Math.PI / 5; c = Math.cos(a); d = Math.sin(a);
      o += L('M' + K.n(c * 14) + ' ' + K.n(d * 14) + 'L' + K.n(c * 34) + ' ' + K.n(d * 34), col, 5) + C(c * 46, d * 46, 4, i % 2 ? W : col);
    }
    return G(x, y, s, o + K.star(0, 0, 10, W));
  }
  function drum(x, y, s) { // stands on y
    return G(x, y, s, L('M-26 -4L-32 0M26 -4L32 0', K.ink(), 7) + P('M-30 -44Q-44 -24 -28 -4Q0 6 28 -4Q44 -24 30 -44Z', RED, 3) + E(0, -44, 30, 10, CREAM, 3) + L('M-30 -30Q0 -18 30 -30M-30 -12Q0 -2 30 -12', GOLD, 4) +
      K.live('wag', L('M-12 -48L-34 -68M12 -48L34 -68', K.ink(), 5) + C(-35, -69, 6, GOLD, 2.4) + C(35, -69, 6, GOLD, 2.4)));
  }
  function dumpling(x, y, s) { // stands on y
    return G(x, y, s, P('M-22 0C-26 -20 -10 -30 0 -30C10 -30 26 -20 22 0Q0 5 -22 0Z', CREAM, 3) + L('M-10 -27q3 7 -1 11M0 -30v12M10 -27q-3 7 1 11', K.ink(), 2) + C(-8, -10, 2.6, K.ink()) + C(8, -10, 2.6, K.ink()) + L('M-4 -6q4 4 8 0', K.ink(), 2) + E(-14, -6, 4, 2.6, PINK) + E(14, -6, 4, 2.6, PINK));
  }
  function basket(x, y, s) { // a steamer full of dumplings
    return G(x, y, s, dumpling(-20, -22, 0.8) + dumpling(20, -22, 0.8) + dumpling(0, -24, 0.95) + P('M-44 -24H44V-4Q0 8 -44 -4Z', '#E8B066', 3) + L('M-44 -14Q0 -4 44 -14', WOOD, 3) + L('M-22 -23v22M0 -23v25M22 -23v22', WOOD, 2.4));
  }
  function child(x, y, s, col) { // cheering, feet at y
    var o = L('M-8 -18V0h-8M8 -18V0h8', K.ink(), 6) + L('M-13 -44L-30 -66M13 -44L30 -66', K.ink(), 7) + C(-30, -67, 6, SKIN, 2.4) + C(30, -67, 6, SKIN, 2.4);
    o += P('M-16 -52H16L22 -16H-22Z', col, 3) + L('M0 -50V-18', GOLD, 3) + C(-17, -86, 8, HAIR, 2.4) + C(17, -86, 8, HAIR, 2.4) + C(0, -68, 20, SKIN, 3) + P('M-20 -72Q-16 -92 0 -90Q16 -92 20 -72Q4 -84 -20 -72Z', HAIR, 2.6);
    return G(x, y, s, o + eye(-7, -69, 5) + eye(9, -69, 5) + P('M-6 -60Q1 -50 8 -60Z', DEEP, 2));
  }
  function sparks(x1, y1, w, h, n, seed) {
    var s = '', i;
    for (i = 0; i < n; i++) s += K.star(x1 + (i * 97 + seed * 31) % w, y1 + (i * 61 + seed * 17) % h, 4 + i % 3 * 2, i % 2 ? GOLD : W);
    return s;
  }
  function garland(x1, x2, y, sag, n) {
    var s = L('M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + sag * 2) + ' ' + x2 + ' ' + y, K.ink(), 2), k, t;
    for (k = 0; k < n; k++) { t = (k + 0.5) / n; s += lantern(K.n(x1 + (x2 - x1) * t), K.n(y + 4 * sag * t * (1 - t)), 0.45, 4); }
    return s;
  }
  function street(y, h) {
    var s = R(-400, y, 1700, h, '#C9785A', 3), x;
    for (x = -20; x < 1220; x += 70) s += L('M' + x + ' ' + (y + 2) + 'l-14 ' + h, '#A85C45', 3);
    return s;
  }

  return {
    id: 'dragonfest', group: 'fun', name: 'Dragon festival',
    tokens: { wall: SKY, wallLine: SKY2, wallInk: W, ink: INK, boardA: '#FFF9F2', boardB: '#FCEFE0',
      ghost: '#8A5A70', shutterA: RED, shutterB: GOLD, junk: GOLD, junkEdge: '#FFE79A', solidA: DEEP,
      solidB: GOLD, fog: '#FFFBF4', button: CREAM, buttonInk: INK, chosen: GOLD, chosenInk: INK, dark: true },
    look: { frame: RED, inside: '#FFF0D8', stripe: '#FFE3BC', sill: GOLD, under: '#C9962A' },
    awningHeight: 50,
    awningTop: function (w, h, ol, m, top) { // gold knobs on the roof
      return C(w * 0.08, top + 3, 3.5, GOLD, 1.5) + C(w * 0.92, top + 3, 3.5, GOLD, 1.5);
    },
    sillTop: function (x, sy, w) { return lantern(x - 2, sy - 112, 0.45, 8) + lantern(x + w + 2, sy - 112, 0.45, 8) + dumpling(x + 8, sy + 1, 0.4); },
    // red doors with golden knockers
    closed: function (x, y, w, h) {
      var s = R(x, y, w, h, RED, 3), cx = x + w / 2, k, j;
      for (j = 0; j < 3; j++) for (k = 0; k < 2; k++) s += C(x + 18 + k * 20, y + 24 + j * 42, 4.5, GOLD, 1.8) + C(x + w - 18 - k * 20, y + 24 + j * 42, 4.5, GOLD, 1.8);
      return s + L('M' + cx + ' ' + y + 'v' + h, K.ink(), 3) + C(cx - 13, y + h * 0.5, 8, 'none', 3) + C(cx + 13, y + h * 0.5, 8, 'none', 3);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SKY), x;
      for (x = 14; x < 720; x += 56) s += L('M' + x + ' 0V300', SKY2, 10);
      s += firework(24, 92, 0.6, GOLD) + firework(696, 96, 0.6, PINK) + sparks(0, 6, 720, 60, 22, 1);
      for (x = 192; x < 600; x += 168) s += lantern(x, 56, 0.8, 30) + firework(x, 190, 0.45, COLS[(x - 24) / 168]);
      return s + dragon(610, 38, 0.6, 31, 0, 8);
    },
    front: function () {
      var s = street(268, 432);
      return s + child(60, 296, 0.6, TEAL) + drum(192, 296, 0.6) + basket(330, 294, 0.6) + child(456, 296, 0.6, PINK) + drum(550, 296, 0.5) + basket(656, 294, 0.6);
    },
    backdrop: function () {
      var s = firework(170, 250, 1.8, GOLD) + firework(1040, 220, 2, PINK) + firework(330, 420, 1, TEAL) + firework(880, 440, 1.1, ORANGE) + firework(600, 90, 0.8, GOLD);
      s += sparks(0, 40, 1200, 560, 46, 3) + garland(-10, 405, 6, 22, 5) + garland(405, 795, 6, 22, 5) + garland(795, 1210, 6, 22, 5);
      s += lantern(40, 0, 1.7, 80) + lantern(1160, 0, 1.7, 80) + street(690, 120);
      s += dragon(760, 610, 1.25, 17, 100, 26);
      s += child(120, 760, 1.4, TEAL) + child(930, 750, 1.4, PINK) + child(1100, 780, 1.3, ORANGE) + drum(1010, 786, 1.2) + drum(420, 786, 1.3) + basket(620, 784, 1.3) + basket(260, 784, 1) + child(780, 790, 1.1, GOLD);
      return s;
    },
    picture: function () {
      return firework(20, 20, 0.35, GOLD) + firework(146, 56, 0.28, PINK) + lantern(146, 0, 0.55, 8) + sparks(30, 6, 90, 20, 5, 4) + R(1, 80, 158, 15, '#C9785A', 2.6) + dragon(122, 52, 0.56, 4, 56, 12);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? K.star(x, y, 7, GOLD) : k % 3 === 1 ? G(x, y, 1, R(-4, -6, 8, 12, RED, 1.8, 1), rot) : C(x, y, 3.5, col, 1.8);
    },
    winnerBack: function () {
      return firework(34, 30, 0.4, GOLD) + firework(128, 24, 0.35, PINK) + garland(2, 158, 4, 6, 5) + sparks(8, 40, 140, 130, 10, 8);
    },
    winnerFront: function () {
      return R(1.5, 184, 157, 15, '#C9785A', 3) + drum(28, 196, 0.5) + basket(128, 196, 0.5) + dumpling(78, 197, 0.5);
    },
    pet: { move: 'fly',
      draw: function () { // a little dragon
        var s = L('M-22 14Q-44 34 -54 12Q-58 0 -66 4', K.ink(), 17) + L('M-22 14Q-44 34 -54 12Q-58 0 -66 4', GREEN, 11) + P('M-66 4l-4 -16l14 10Z', ORANGE, 2.6);
        s += E(-12, 14, 24, 21, GREEN, 3.5) + E(-8, 22, 13, 10, GOLD, 2.4) + K.live('flap', P('M-18 0Q-40 -44 -54 -20Q-44 -22 -42 -10Q-32 -16 -18 0Z', ORANGE, 3));
        return s + L('M-24 33v8M2 33v8', K.ink(), 7) + G(12, -12, 0.78, head());
      }
    },
    // a red envelope-like lantern box in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.14, RED, 0);
      K.rect(g, x + u(0.24), y + u(0.08), u(0.52), u(0.12), GOLD); K.rect(g, x + u(0.24), y + u(0.8), u(0.52), u(0.12), GOLD);
      K.box2(g, x + u(0.12), y + u(0.24), u(0.76), u(0.52), s * 0.24, color, thin, k);
      K.box2(g, x + p, y + p, w, w, s * 0.14, null, lw, k);
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.5), u(0.42));
    },
    // dragon scales
    solid: function (g, x, y, s, col, u) {
      K.rect(g, x, y, s, s, LEAF);
      K.dot(g, x + u(0.5), y + u(0.42), s * 0.34, (col | 0) % 2 ? GREEN : '#57D193');
      K.dot(g, x + u(0.5), y + u(0.42), s * 0.12, GOLD);
    }
  };
});
