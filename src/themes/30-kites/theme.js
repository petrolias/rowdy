/* Kite day: a windy spring hill where every string has a neighbour at the other end. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SKY = '#A9E2FA', SKY2 = '#8DD3F4', INK = '#0F3450', GRASS = '#9DD466', GRASS2 = '#7FC04E', LEAF = '#3F8A40',
    RED = '#EA4E45', YEL = '#FFD63A', ORANGE = '#FF9432', PINK = '#FF8FB4', BLUE = '#3F72E0', PURPLE = '#9465D6', CREAM = '#FFF4DA', WOOD = '#B9774A';
  var COLS = [RED, YEL, BLUE, PINK, ORANGE, PURPLE];

  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.15, y + r * 0.1, r * 0.56, K.ink()) + C(x + r * 0.4, y - r * 0.22, r * 0.22, W); }
  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  function cheeks(x, y, d, r) { return E(x - d, y, r, r * 0.65, PINK) + E(x + d, y, r, r * 0.65, PINK); }
  function tail(y, col, col2) {
    var s = L('M0 ' + y + 'q-24 18 -5 36t-3 38', K.ink(), 2.6), at = [[-12, y + 16], [-5, y + 38], [-9, y + 62]], i;
    for (i = 0; i < 3; i++) s += P('M' + at[i][0] + ' ' + at[i][1] + 'l-11 -7v14ZM' + at[i][0] + ' ' + at[i][1] + 'l11 -7v14Z', i % 2 ? col2 : col, 2);
    return K.live('wag', s);
  }
  // diamond kite, middle at x,y
  function kite(x, y, s, a, b, rot) {
    var o = tail(46, b, a) + P('M0 -52L36 -8L0 46L-36 -8Z', a, 3) + P('M0 -52L36 -8H0ZM0 -8V46L-36 -8Z', b) + L('M0 -52V46M-36 -8H36', K.ink(), 2) + P('M0 -52L36 -8L0 46L-36 -8Z', 'none', 3);
    return G(x, y, s, o + eye(-10, -22, 7) + eye(10, -22, 7) + smile(0, 3, 9) + cheeks(0, 2, 20, 5), rot);
  }
  // six-sided paper kite of the spring holiday
  function hexa(x, y, s, a, b, rot) {
    var d = 'M-24 -40H24L44 0L24 40H-24L-44 0Z', o = tail(40, a, b) + P(d, a, 3);
    o += P('M0 0L-24 -40H24ZM0 0L44 0L24 40ZM0 0L-24 40L-44 0Z', b) + L('M-24 -40L24 40M24 -40L-24 40M-44 0H44', K.ink(), 2) + P(d, 'none', 3) + C(0, 0, 9, CREAM, 2.4);
    return G(x, y, s, o, rot);
  }
  function string(x1, y1, x2, y2) { return L('M' + x1 + ' ' + y1 + 'Q' + (x1 + x2) / 2 + ' ' + (y1 + y2) / 2 + ' ' + x2 + ' ' + y2 + '', K.ink(), 1.8); }
  function child(x, y, s, col) { // waving with one hand, string in the other; feet at y
    var o = L('M-8 -18V0h-8M8 -18V0h8', K.ink(), 6) + L('M-14 -44L-30 -30M14 -44L30 -68', K.ink(), 7) + C(30, -69, 6, '#F6C39A', 2.4);
    o += P('M-16 -52H16L22 -16H-22Z', col, 3) + C(0, -68, 20, '#F6C39A', 3) + P('M-21 -72Q-18 -98 6 -90Q22 -90 21 -72Q4 -86 -21 -72Z', WOOD, 2.6) + eye(-7, -70, 5) + eye(9, -70, 5) + smile(1, -60, 6);
    return G(x, y, s, o);
  }
  function flower(x, y, s, col) {
    var o = L('M0 0v16', LEAF, 3), i, a;
    for (i = 0; i < 5; i++) { a = i * Math.PI * 2 / 5; o += C(K.n(Math.cos(a) * 7), K.n(Math.sin(a) * 7), 5.5, col, 2); }
    return G(x, y, s, o + C(0, 0, 4.5, YEL, 1.8));
  }
  function tuft(x, y, s) { return G(x, y, s, P('M-14 0L-12 -16L-5 -5L0 -22L6 -5L13 -17L14 0Z', LEAF, 2.4)); }
  function cloud(x, y, s) { return G(x, y, s, P('M-40 12c-18 0 -18 -26 2 -24c0 -22 34 -28 42 -8c14 -12 36 0 30 14c18 0 16 20 0 18Z', W, 3)); }
  function blanket(x, y, s) { // picnic cloth with bread and olives; stands on y
    var o = P('M-52 -18H52L70 8H-70Z', W, 3), i;
    for (i = -44; i < 52; i += 24) o += P('M' + i + ' -17h12l' + (i * 0.3 + 4) + ' 24h-14Z', RED);
    o += P('M-52 -18H52L70 8H-70Z', 'none', 3) + E(-20, -14, 22, 11, '#E8B066', 2.8) + L('M-30 -20l6 9M-20 -22l6 9M-10 -20l5 8', CREAM, 2.5);
    return G(x, y, s, o + E(24, -10, 17, 8, BLUE, 2.6) + C(18, -15, 4.5, LEAF, 2) + C(26, -17, 4.5, '#4A2A55', 2) + C(33, -14, 4.5, LEAF, 2));
  }
  function hills(y) {
    return P('M-400 ' + y + 'Q-200 ' + (y - 14) + ' 0 ' + (y - 2) + 'Q180 ' + (y - 16) + ' 360 ' + (y - 2) + 'Q540 ' + (y - 14) + ' 720 ' + (y - 2) + 'Q900 ' + (y - 14) + ' 1120 ' + y + 'V700H-400Z', GRASS, 3);
  }

  return {
    id: 'kites', group: 'fun', name: 'Kite day',
    tokens: { wall: SKY, wallLine: SKY2, wallInk: INK, ink: INK, boardA: '#F5FBFF', boardB: '#E7F4FD',
      ghost: '#3F6C8C', shutterA: BLUE, shutterB: CREAM, junk: CREAM, junkEdge: W, solidA: '#8A5A33',
      solidB: GRASS2, fog: '#FAFDFF', button: CREAM, buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: WOOD, inside: '#FFF8E6', stripe: '#FDEBD0', sill: YEL, under: ORANGE },
    awningHeight: 50,
    awningTop: function (w, h, ol) { // a kite tail strung along the rail
      var s = L('M' + ol + ' ' + K.n(h * 0.14) + 'H' + (w - ol), K.ink(), 1.4), k, n = Math.max(3, Math.round(w / 44)), r = Math.max(2, h * 0.11), x;
      for (k = 0; k < n; k++) { x = K.n(w * (k + 0.5) / n); s += P('M' + x + ' ' + K.n(h * 0.14) + 'l' + -r * 1.4 + ' ' + -r * 0.7 + 'v' + r * 1.4 + 'ZM' + x + ' ' + K.n(h * 0.14) + 'l' + r * 1.4 + ' ' + -r * 0.7 + 'v' + r * 1.4 + 'Z', COLS[k % 6], 1.2); }
      return s;
    },
    sillTop: function (x, sy, w) { return flower(x + 8, sy - 10, 0.75, PINK) + flower(x + w - 8, sy - 10, 0.75, W); },
    // shutters closed against the wind, a kite painted on them
    closed: function (x, y, w, h) {
      var s = R(x, y, w, h, BLUE, 3), i;
      for (i = 1; i < 8; i++) s += L('M' + (x + 4) + ' ' + K.n(y + i * h / 8) + 'H' + (x + w - 4), '#2F58B4', 4);
      return s + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 3) + hexa(x + w / 2, y + h * 0.36, 0.72, x % 336 < 168 ? RED : ORANGE, YEL);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SKY), x;
      s += cloud(96, 30, 0.6) + cloud(372, 22, 0.45) + cloud(640, 34, 0.55);
      for (x = 192; x < 600; x += 168) s += string(x, 130, x - 30, 290) + kite(x, 110, 0.55, COLS[x % 6], COLS[(x + 1) % 6], x % 2 ? 12 : -12);
      return s + hexa(18, 80, 0.5, RED, YEL, -15) + hexa(704, 100, 0.55, PURPLE, ORANGE, 15) + kite(236, 26, 0.3, PINK, W, -20) + kite(528, 24, 0.3, YEL, ORANGE, 20);
    },
    front: function () {
      var s = hills(266), x;
      s += child(56, 294, 0.66, RED) + blanket(196, 286, 0.75) + child(344, 294, 0.6, YEL) + hexa(466, 274, 0.42, ORANGE, BLUE, 62) + child(548, 294, 0.6, PURPLE) + blanket(652, 288, 0.55);
      for (x = 20; x < 720; x += 90) s += flower(x + 80, 280, 0.6, COLS[(x / 90 | 0) % 6]) + tuft(x + 30, 300, 0.6);
      return s;
    },
    backdrop: function () {
      var s = cloud(250, 60, 1.1) + cloud(930, 44, 1) + cloud(620, 28, 0.6) + cloud(60, 350, 0.9) + cloud(1140, 380, 0.8);
      s += string(160, 220, 250, 640) + string(330, 150, 300, 650) + string(1040, 230, 940, 620) + string(880, 130, 900, 640);
      s += kite(160, 220, 1.55, RED, YEL, -12) + hexa(320, 130, 0.9, PURPLE, PINK, -8) + hexa(1040, 230, 1.45, ORANGE, BLUE, 14) + kite(880, 120, 0.85, PINK, W, 16);
      s += kite(80, 80, 0.6, BLUE, W, -20) + hexa(1145, 70, 0.6, RED, CREAM, 10) + kite(470, 70, 0.55, BLUE, YEL, 18) + hexa(735, 80, 0.55, RED, YEL, -16);
      s += P('M-10 560Q180 470 420 570Q600 540 780 570Q1010 460 1210 550V820H-10Z', GRASS2, 3);
      s += P('M-10 660Q300 610 600 690Q900 610 1210 660V820H-10Z', GRASS, 3);
      s += child(250, 660, 1.3, YEL) + child(330, 680, 1.1, BLUE) + child(920, 650, 1.35, RED) + blanket(1090, 680, 1.3) + blanket(150, 760, 1.5);
      s += blanket(600, 765, 1.4) + child(460, 780, 1, PURPLE) + child(760, 782, 1, ORANGE) + hexa(1010, 764, 0.8, BLUE, YEL, 24) + kite(330, 750, 0.6, RED, W, -70);
      var at = [[40, 620], [120, 550], [380, 640], [860, 620], [1000, 560], [1170, 610], [60, 720], [280, 775], [540, 710], [690, 720], [900, 760], [1160, 750]], i;
      for (i = 0; i < at.length; i++) s += flower(at[i][0], at[i][1], 1.3, i % 3 ? W : COLS[i % 6]);
      return s + tuft(200, 700, 1.2) + tuft(830, 700, 1.3) + tuft(1100, 780, 1.1);
    },
    picture: function () {
      var s = cloud(70, 16, 0.35) + P('M1 72Q40 54 80 68Q120 52 159 66V95H1Z', GRASS, 2.6);
      return s + string(36, 34, 60, 74) + string(122, 30, 110, 74) + kite(36, 32, 0.45, RED, YEL, -12) + hexa(122, 30, 0.45, PURPLE, ORANGE, 14) + child(64, 92, 0.5, YEL) + blanket(116, 88, 0.55) + flower(16, 80, 0.6, W);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? G(x, y, 1, P('M0 -7L5 0L0 7L-5 0Z', col, 1.8), rot) : k % 3 === 1 ? G(x, y, 1, P('M0 0l-7 -4v8ZM0 0l7 -4v8Z', col, 1.6), rot) : C(x, y, 3.5, col, 1.8);
    },
    winnerBack: function () {
      return cloud(30, 20, 0.35) + cloud(132, 34, 0.3) + kite(16, 70, 0.3, RED, YEL, -15) + hexa(146, 86, 0.3, PURPLE, PINK, 15) + P('M1 160Q80 130 159 160V199H1Z', GRASS2, 2.6);
    },
    winnerFront: function () {
      return P('M1 182Q80 172 159 182V199H1Z', GRASS, 2.6) + flower(14, 180, 0.7, PINK) + blanket(46, 192, 0.45) + flower(146, 178, 0.7, W) + tuft(118, 196, 0.6);
    },
    pet: { move: 'float',
      draw: function () { return K.live('bob', kite(0, -16, 0.9, ORANGE, YEL, 8)); }
    },
    // a paper kite in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.14, CREAM, 0);
      g.lineWidth = thin; g.strokeStyle = k;
      K.poly(g, [x + u(0.5), y + u(0.08), x + u(0.9), y + u(0.46), x + u(0.5), y + u(0.92), x + u(0.1), y + u(0.46)], color); g.stroke();
      K.box2(g, x + p, y + p, w, w, s * 0.14, null, lw, k);
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.47), u(0.4));
    },
    // the hill: earth with grass and a daisy
    solid: function (g, x, y, s, col, u) {
      K.rect(g, x, y, s, s, '#8A5A33');
      K.rect(g, x, y, s, u(0.4), GRASS2);
      K.poly(g, [x, y + u(0.4), x + u(0.25), y + u(0.56), x + u(0.5), y + u(0.4), x + u(0.75), y + u(0.56), x + s, y + u(0.4)], GRASS2);
      if ((col | 0) % 2) { K.dot(g, x + u(0.5), y + u(0.24), s * 0.13, W); K.dot(g, x + u(0.5), y + u(0.24), s * 0.055, YEL); }
      else K.dot(g, x + u(0.65), y + u(0.76), s * 0.07, '#6E4424');
    }
  };
});
