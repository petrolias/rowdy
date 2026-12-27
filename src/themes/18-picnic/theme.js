/* Picnic: lunch is on the blanket, and lunch has its own plans. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', GRASS = '#B5DE7E', GRASS2 = '#A5D36C', LEAF = '#4E9A45', INK = '#2E3A14', SKY = '#CBEFFA',
    RED = '#E8504A', PINK = '#F79BB0', YEL = '#FFD83D', ORANGE = '#F59A33', BREAD = '#F6D49A', CRUST = '#C98A45',
    BASKET = '#D9A05B', BASKET2 = '#A96F35', EARTH = '#A9703F', CREAM = '#FFF3D6', BROWN = '#8A5A33';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.2, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.42, y - r * 0.2, r * 0.2, W); }
  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  function cheeks(x, y, d, r) { return E(x - d, y, r, r * 0.65, PINK) + E(x + d, y, r, r * 0.65, PINK); }
  // the checked cloth: a slanted quad x1..x2 on top, spread wider at the bottom
  function blanket(x1, x2, y, h, spread, n, rows) {
    var w = (x2 - x1) / n, b = (x2 - x1 + 2 * spread) / n, o = P('M' + x1 + ' ' + y + 'H' + x2 + 'L' + (x2 + spread) + ' ' + (y + h) + 'H' + (x1 - spread) + 'Z', W), i, j;
    function px(i, t) { return f(x1 + i * w + t * (x1 - spread + i * b - x1 - i * w)); }
    for (j = 0; j < rows; j++) for (i = 0; i < n; i++) if ((i + j) % 2 === 0 || i % 2 === 0) {
      var t = j / rows, u = (j + 1) / rows;
      o += P('M' + px(i, t) + ' ' + f(y + h * t) + 'L' + px(i + 1, t) + ' ' + f(y + h * t) + 'L' + px(i + 1, u) + ' ' + f(y + h * u) + 'L' + px(i, u) + ' ' + f(y + h * u) + 'Z', (i % 2 === 0 && j % 2 === 0) ? RED : PINK);
    }
    return o + L('M' + x1 + ' ' + y + 'H' + x2 + 'L' + (x2 + spread) + ' ' + (y + h) + 'M' + (x1 - spread) + ' ' + (y + h) + 'L' + x1 + ' ' + y, K.ink(), 3);
  }
  function daisy(x, y, s) {
    var o = '', i, a;
    for (i = 0; i < 7; i++) { a = i * Math.PI * 2 / 7; o += C(f(Math.cos(a) * 9), f(Math.sin(a) * 9), 6, W, 2); }
    return G(x, y, s, o + C(0, 0, 6, YEL, 2));
  }
  function strawberry(x, y, s, rot) {
    return G(x, y, s, P('M0 16C-12 10 -18 -2 -14 -9C-10 -16 -3 -12 0 -10C3 -12 10 -16 14 -9C18 -2 12 10 0 16Z', RED, 2.6) +
      P('M0 -10L-10 -15L-3 -15L0 -21L3 -15L10 -15Z', LEAF, 2) + C(-6, -2, 1.5, YEL) + C(5, -3, 1.5, YEL) + C(0, 6, 1.5, YEL), rot);
  }
  function cherry(x, y, s) { return G(x, y, s, L('M0 -5q1 -8 7 -11', LEAF, 2.5) + C(0, 0, 6.5, RED, 2.2) + C(-2, -2, 1.8, W)); }
  function ant(x, y, s) {
    return G(x, y, s, L('M-12 2l-5 9M-4 4l-1 9M4 4l5 9M11 -14q2 -8 8 -9M7 -14q-2 -8 -7 -9', K.ink(), 2.4) +
      E(-13, 0, 9, 7, BROWN, 2.4) + C(-1, 0, 5.5, BROWN, 2.4) + C(10, -7, 9, BROWN, 2.4) + eye(8, -9, 3.6) + eye(16, -8, 3.2) + smile(12, -3, 3.5));
  }
  // three ants carrying one strawberry
  function ants(x, y, s) {
    return G(x, y, s, ant(-38, 0, 0.9) + ant(2, 2, 0.9) + ant(40, 0, 0.9) + K.live('wag', strawberry(2, -30, 1.7, -70)));
  }
  function sandwich(x, y, s, flip) { // running away on its own legs, to the right; stands on y
    var o = L('M-10 -14L-22 -3h-8M8 -14L20 -2h9', K.ink(), 6) + L('M-28 -46l-18 3M-30 -32h-22M-27 -18l-16 -2', K.ink(), 2.6);
    o += P('M-24 -20L0 -66Q4 -70 8 -66L32 -20Q30 -13 22 -13H-16Q-24 -13 -24 -20Z', BREAD, 3);
    o += P('M-24 -24q8 8 14 0t14 0t14 0t14 0v7q-30 10 -56 0Z', LEAF, 2.4) + R(-22, -17, 52, 6, RED, 2.2, 3);
    o += eye(-3, -40, 7) + eye(13, -40, 7) + E(5, -28, 4, 5, K.ink()) + L('M-20 -34q-10 -2 -14 -12M26 -34q10 -2 12 -14', K.ink(), 3);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + o + '</g>';
  }
  function melon(x, y, s, rot) { // a slice, smiling
    return G(x, y, s, P('M-44 0Q-44 42 0 42Q44 42 44 0Z', LEAF, 3) + P('M-37 0Q-37 34 0 34Q37 34 37 0Z', CREAM) + P('M-32 0Q-32 28 0 28Q32 28 32 0Z', RED) +
      L('M-44 0H44', K.ink(), 3) + eye(-10, 9, 5.5) + eye(10, 9, 5.5) + smile(0, 17, 5) + cheeks(0, 16, 20, 4.5) +
      E(-22, 6, 1.8, 3, K.ink()) + E(23, 6, 1.8, 3, K.ink()) + E(0, 26, 1.8, 2.6, K.ink()), rot);
  }
  function basket(x, y, s) { // stands on y
    var o = L('M-40 -56C-44 -118 44 -118 40 -56', K.ink(), 15) + L('M-40 -56C-44 -118 44 -118 40 -56', BASKET, 9);
    o += G(-14, -74, 1.1, P('M-9 12V-12q9 -14 18 0V12Z', BREAD, 2.6) + L('M-4 -10l8 5M-4 0l8 5', CRUST, 2.5), -22);
    o += C(16, -66, 15, RED, 2.8) + L('M16 -81q0 -7 7 -9', K.ink(), 2.6);
    o += P('M-52 -58H52L42 0H-42Z', BASKET, 3) + L('M-48 -38H48M-45 -18H45M-26 -56L-22 -2M0 -56V-2M26 -56L22 -2', BASKET2, 3);
    o += R(-58, -66, 116, 14, BASKET2, 3, 6) + eye(-16, -35, 9) + eye(16, -35, 9) + P('M-10 -20Q0 -6 10 -20Z', RED, 2.6) + cheeks(0, -22, 30, 7);
    return G(x, y, s, o);
  }
  function jug(x, y, s) { // lemonade, stands on y
    return G(x, y, s, L('M24 -66c28 -2 28 40 0 42', K.ink(), 12) + L('M24 -66c28 -2 28 40 0 42', SKY, 6) +
      P('M-28 -82H28L24 -70Q34 -30 26 0H-26Q-34 -30 -24 -70L-34 -84Z', SKY, 3) + P('M-28 -54Q-12 -60 0 -54T28 -54Q30 -26 24 -3H-24Q-30 -26 -28 -54Z', YEL, 2) +
      L('M10 -52L26 -102', K.ink(), 8) + L('M10 -52L26 -102', RED, 4) + C(-24, -84, 13, YEL, 2.8) + L('M-24 -95v22M-35 -84h22M-32 -92l16 16M-32 -76l16 -16', W, 2) +
      eye(-9, -34, 6.5) + eye(11, -34, 6.5) + smile(1, -22, 7) + cheeks(1, -22, 18, 5));
  }
  function kite(x, y, s) {
    var tail = 'M0 46q-26 18 -6 36t-4 40';
    return G(x, y, s, K.live('wag', L(tail, K.ink(), 2.8) + P('M-16 66l-12 -6v14ZM-16 66l12 -4l-2 14Z', PINK, 2) + P('M-8 92l-13 -2l6 12ZM-8 92l12 -8l2 14Z', YEL, 2) + P('M-9 118l-12 0l8 11ZM-9 118l11 -7l2 12Z', PINK, 2)) +
      P('M0 -54L36 -6L0 46L-36 -6Z', ORANGE, 3) + P('M0 -54L36 -6H0ZM0 -6V46L-36 -6Z', YEL) + L('M0 -54V46M-36 -6H36', K.ink(), 2) + P('M0 -54L36 -6L0 46L-36 -6Z', 'none', 3) +
      eye(-10, -20, 7) + eye(10, -20, 7) + smile(0, 3, 9) + cheeks(0, 2, 20, 5), 14);
  }
  function bee(x, y, s) { // sleepy, a napkin tucked under the chin
    return G(x, y, s, K.live('flap', E(-14, -24, 13, 18, W, 2.6) + E(8, -26, 12, 17, W, 2.6)) + P('M-32 4l-13 4l13 6Z', K.ink(), 2) +
      E(0, 8, 33, 26, YEL, 3) + P('M-17 -15q7 22 0 45h11q7 -23 0 -48Z', K.ink()) + E(0, 8, 33, 26, 'none', 3) +
      L('M6 -1q5 5 11 0M22 -1q5 5 9 0', K.ink(), 2.6) + E(20, 10, 4, 5, K.ink()) + cheeks(19, 8, 12, 4.5) +
      P('M3 20Q18 25 33 18L24 44Z', W, 2.6) + L('M12 26l12 -1', RED, 2.5) + L('M36 -30h10l-10 11h10M50 -46h8l-8 9h8', K.ink(), 2.6));
  }
  function hedgehog(x, y, s) { // a cherry on every spike; stands on y
    var sp = [[-58, -26], [-52, -50], [-36, -68], [-14, -76], [10, -72], [27, -58]], o = '', i, d = 'M-46 -4';
    var pts = [[-58, -26], [-44, -34], [-52, -50], [-34, -51], [-36, -68], [-18, -60], [-14, -76], [-2, -62], [10, -72], [14, -56], [27, -58], [26, -42]];
    for (i = 0; i < pts.length; i++) d += 'L' + pts[i][0] + ' ' + pts[i][1];
    o += E(-24, -2, 9, 6, BROWN, 2.4) + E(20, -2, 9, 6, BROWN, 2.4) + P(d + 'Q40 -20 34 -4Z', BROWN, 3);
    o += P('M2 -4C-4 -34 16 -48 28 -42Q40 -34 56 -22Q58 -12 46 -10Q36 -2 18 -4Z', BREAD, 3) + C(56, -20, 5, K.ink()) + eye(22, -28, 6) + eye(38, -28, 5) + smile(36, -14, 6) + E(16, -16, 6, 4, PINK);
    for (i = 0; i < sp.length; i++) o += cherry(sp[i][0], sp[i][1], 1);
    return G(x, y, s, o);
  }
  function cake(x, y, s) {
    return G(x, y, s, P('M-32 -30H32V0H-32Z', PINK, 3) + P('M-34 -34q8 14 17 2t17 0t17 0t17 -2v-8H-34Z', CREAM, 2.8) + strawberry(0, -56, 0.9) + eye(-10, -16, 5) + eye(10, -16, 5) + smile(0, -8, 5));
  }
  function tuft(x, y, s) { return G(x, y, s, P('M-14 0L-12 -16L-5 -5L0 -22L6 -5L13 -17L14 0Z', LEAF, 2.4)); }
  function cloud(x, y, s) { return G(x, y, s, P('M-40 12c-18 0 -18 -26 2 -24c0 -22 34 -28 42 -8c14 -12 36 0 30 14c18 0 16 20 0 18Z', W, 3)); }

  return {
    id: 'picnic', group: 'cute', name: 'Picnic',
    tokens: { wall: GRASS, wallLine: GRASS2, wallInk: INK, ink: INK, boardA: '#F7FBEF', boardB: '#EBF5DC',
      ghost: '#5F7A3A', shutterA: RED, shutterB: PINK, junk: BASKET, junkEdge: '#EFC78C', solidA: '#A9703F',
      solidB: '#7CBF4C', fog: '#FBFFF4', button: '#FFF8E8', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: BASKET, inside: '#FFF8E6', stripe: '#FDEBD0', sill: CRUST, under: BASKET2 },
    frame: 'round',
    awningHeight: 50,
    // a tablecloth edge in little points with a dot on each
    awningEdge: function (o) {
      var s = '', k, x;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'L' + f(x + o.sw / 2) + ' ' + f(o.bh + o.sd - o.m) + 'Z', k % 2 ? W : o.col, o.ol);
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.12) + 'H' + (w - ol), W, Math.max(1.5, h * 0.07));
      if (h >= 30) s += daisy(f(w * 0.9), f(h * 0.3), h / 90);
      return s;
    },
    sillTop: function (x, sy, w) { return strawberry(x + 6, sy - 6, 0.6, -12) + daisy(x + w - 6, sy - 4, 0.7); },
    // a shut hamper; two ant eyes look out of the gap
    closed: function (x, y, w, h) {
      var cx = x + w / 2, s = R(x, y, w, h, BASKET, 3, 16), i;
      for (i = 1; i < 6; i++) s += L('M' + (x + 4) + ' ' + f(y + i * h / 6) + 'H' + (x + w - 4), BASKET2, 3);
      for (i = 1; i < 4; i++) s += L('M' + f(x + i * w / 4) + ' ' + (y + 4) + 'V' + (y + h - 4), BASKET2, 3);
      s += R(cx - 36, y + h * 0.4, 72, 30, K.ink(), 3, 14) + eye(cx - 13, f(y + h * 0.4 + 15), 9) + eye(cx + 13, f(y + h * 0.4 + 15), 9);
      return s + (Math.round(x / 168) % 2 ? cherry(x + 24, y + h - 20, 1.6) : strawberry(x + w - 24, y + h - 22, 1.1, 14));
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, GRASS), x;
      s += P('M-400 -400H1120V56Q900 30 720 52Q540 26 360 52Q180 28 0 52Q-200 30 -400 56Z', SKY, 3);
      s += cloud(192, 24, 0.55) + cloud(540, 22, 0.45) + G(360, 30, 0.34, kite(0, 0, 1)) + G(664, 32, 0.6, bee(0, 0, 1));
      for (x = 24; x < 720; x += 168) s += daisy(x + 168, 70, 0.7) + tuft(x + 150, 200, 0.8) + daisy(x + 160, 150, 0.5);
      return s;
    },
    front: function () {
      var s = P('M-400 266Q-200 254 0 264Q180 254 360 264Q540 254 720 264Q900 254 1120 266V700H-400Z', GRASS2, 3);
      s += blanket(150, 570, 270, 30, 30, 12, 2);
      s += hedgehog(56, 294, 0.66) + basket(196, 292, 0.55) + ants(338, 284, 0.62) + melon(450, 270, 0.6) + jug(526, 294, 0.56) + sandwich(626, 294, 0.72);
      s += daisy(12, 280, 0.7) + tuft(120, 300, 0.9) + daisy(690, 284, 0.8) + tuft(712, 298, 0.8) + tuft(592, 300, 0.7);
      return s;
    },
    backdrop: function () {
      var s = P('M-10 -10H1210V92Q1050 54 880 90Q760 58 600 92Q440 56 310 94Q150 60 -10 96Z', SKY, 3.5);
      s += cloud(250, 40, 1) + cloud(930, 34, 0.9) + cloud(660, 24, 0.55);
      s += C(770, 40, 27, YEL, 3) + eye(761, 37, 6) + eye(779, 37, 6) + smile(770, 49, 7) + cheeks(770, 49, 17, 4);
      // string from the kite down to the grass
      s += L('M150 190Q260 330 200 470', K.ink(), 2) + kite(150, 170, 1.45);
      s += bee(470, 56, 1.1);
      // left third
      s += sandwich(214, 452, 1.35, true) + L('M286 452h26M296 440h14', K.ink(), 2.6) + jug(90, 600, 1.45) + melon(262, 560, 1.15, -12);
      // right third
      s += G(1080, 190, 1.4, bee(0, 0, 1)) + sandwich(960, 340, 1.5) + hedgehog(1070, 520, 1.45) + melon(930, 565, 1.2, 14) + daisy(1150, 300, 1.7) + daisy(890, 240, 1.3);
      s += daisy(44, 330, 1.6) + daisy(300, 220, 1.1) + daisy(1170, 600, 1.5) + daisy(890, 450, 1) + tuft(40, 470, 1.6) + tuft(1150, 410, 1.5) + tuft(290, 640, 1.2) + tuft(900, 650, 1.2);
      // the floor
      s += blanket(60, 1140, 694, 120, 70, 18, 3);
      s += basket(150, 768, 1.3) + ants(470, 750, 1.25) + cake(600, 762, 1.15) + jug(690, 766, 0.9) + melon(790, 728, 1.1, -6) + hedgehog(930, 770, 0.95) + sandwich(1090, 768, 1.1);
      s += daisy(20, 710, 1.4) + daisy(1180, 700, 1.3) + strawberry(300, 745, 1.5, 18) + cherry(385, 772, 2);
      return s;
    },
    pet: { move: 'fly',
      draw: function () {
        var s = K.live('flap', E(-24, -30, 15, 24, SKY, 3) + E(0, -34, 14, 23, W, 3) + L('M-28 -42q-3 8 -1 14M-3 -46q-3 8 -1 14', SKY, 3));
        s += P('M-40 0l-18 6l18 9Z', INK, 2.5);
        s += E(-3, 6, 42, 36, YEL, 3.5);
        s += P('M-31 -21Q-20 6 -30 34Q-25 38 -18 40Q-8 8 -19 -28Q-26 -26 -31 -21Z', INK) + P('M-7 -30Q4 8 -6 42Q0 42 5 40Q13 8 5 -28Q-1 -30 -7 -30Z', INK) + E(-3, 6, 42, 36, 'none', 3.5);
        s += L('M14 -26Q12 -46 2 -50M28 -24Q34 -44 46 -44', INK, 3) + C(2, -50, 5, INK) + C(46, -44, 5, INK);
        s += C(14, -4, 9.5, W, 2.6) + C(16, -3, 6, INK) + C(19, -6, 2.4, W) + C(33, -4, 8.5, W, 2.6) + C(34.5, -3, 5.4, INK) + C(37, -6, 2.2, W);
        s += E(7, 11, 7, 4.5, PINK) + E(37, 10, 5, 4, PINK) + P('M17 9Q24 22 31 9Z', RED, 2.6);
        s += strawberry(25, 36, 1.35, -10) + E(8, 30, 8, 6, YEL, 2.8) + E(41, 29, 7, 6, YEL, 2.8);
        return s;
      }
    },
    picture: function () {
      var s = P('M1 1H159V26Q120 14 80 26Q40 14 1 28Z', SKY, 2.4) + kite(30, 27, 0.38) + cloud(90, 14, 0.3) + daisy(62, 40, 0.6) + G(126, 30, 0.55, bee(0, 0, 1));
      s += blanket(24, 136, 66, 29, 20, 7, 2) + basket(80, 88, 0.48) + sandwich(130, 86, 0.6) + hedgehog(30, 92, 0.5);
      return s;
    },
    winnerBack: function () {
      return P('M1 1H159V36Q120 24 80 36Q40 24 1 38Z', SKY, 2.4) + kite(24, 30, 0.34) + G(134, 30, 0.45, bee(0, 0, 1)) + daisy(12, 90, 0.7) + daisy(150, 120, 0.7) + tuft(10, 160, 0.7) + tuft(150, 80, 0.6);
    },
    winnerFront: function () {
      return blanket(14, 146, 178, 21, 12, 8, 2) + basket(28, 196, 0.36) + melon(80, 180, 0.38) + sandwich(132, 196, 0.45);
    },
    // a wicker lunch basket with a cloth in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.14, BASKET, 0);
      K.rect(g, x + lw, y + u(0.44), s - 2 * lw, Math.max(1, u(0.06)), BASKET2);
      K.rect(g, x + lw, y + u(0.66), s - 2 * lw, Math.max(1, u(0.06)), BASKET2);
      K.rect(g, x + u(0.24), y + u(0.32), Math.max(1, u(0.06)), u(0.62), BASKET2);
      K.rect(g, x + u(0.7), y + u(0.32), Math.max(1, u(0.06)), u(0.62), BASKET2);
      // the cloth hanging over the rim
      g.beginPath();
      g.moveTo(x + u(0.06), y + u(0.14));
      g.lineTo(x + u(0.94), y + u(0.14));
      g.lineTo(x + u(0.94), y + u(0.34));
      g.lineTo(x + u(0.5), y + u(0.86));
      g.lineTo(x + u(0.06), y + u(0.34));
      g.closePath();
      g.fillStyle = color; g.fill();
      g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      K.box2(g, x + p, y + p, w, w, s * 0.14, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.42), u(0.4));
    },
    // a layer cake of earth with grass on top and a worm now and then
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      K.rect(g, x, y, s, s, EARTH);
      K.rect(g, x, y + u(0.58), s, u(0.14), '#C9935A');
      K.rect(g, x, y, s, u(0.24), '#7CBF4C');
      K.poly(g, [x, y + u(0.24), x + u(0.17), y + u(0.38), x + u(0.34), y + u(0.24), x + u(0.5), y + u(0.38), x + u(0.67), y + u(0.24), x + u(0.83), y + u(0.38), x + s, y + u(0.24)], '#7CBF4C');
      if (a) {
        K.box2(g, x + u(0.18), y + u(0.76), u(0.62), u(0.17), u(0.08), PINK, 0);
        K.box2(g, x + u(0.62), y + u(0.6), u(0.2), u(0.3), u(0.1), PINK, 0);
        K.dot(g, x + u(0.72), y + u(0.68), s * 0.035, INK);
      } else {
        K.dot(g, x + u(0.28), y + u(0.48), s * 0.05, '#6E4424');
        K.dot(g, x + u(0.68), y + u(0.84), s * 0.06, '#6E4424');
      }
    }
  };
});
