/* Dragon castle: the dragon overcooks dinner and the knights complain about the noise. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
  var SKY = '#A9B9D9', STONE = '#D9CBB0', STONE2 = '#BFAE8E', STONE3 = '#EDE3CF', ROOF = '#B8485A', ROOF2 = '#8F3346';
  var GREEN = '#6DBA6A', GREEN2 = '#46935A', BELLY = '#F4E3A1', GOLD = '#F2B93B', WOOD = '#A8693F', WOOD2 = '#84502F';
  var IRON = '#6D7590', STEEL = '#C3CBDA', FLAME = '#F5862E', DARK = '#3A3F5C', PINK = '#EE8C8C', BLUE = '#4A74C9';

  function dot(x, y, r) { return C(x, y, r, K.ink()); }
  // a row of merlons standing on the line y
  function merlons(x1, x2, y, w, h, gap, col) {
    var s = '', x;
    for (x = x1; x < x2; x += w + gap) s += R(x, y - h, w, h + 4, col || STONE, 3, 2) + L('M' + (x + 5) + ' ' + (y - h + 5) + 'h' + (w - 14), STONE3, 3);
    return s;
  }
  function blocks(x, y, w, h, col) { // a few stones picked out on a wall
    var s = '', i, j = 0, k;
    for (i = y + 14; i < y + h - 18; i += 34, j++)
      for (k = x + 10 + (j % 2) * 30; k < x + w - 34; k += 74) s += R(k, i, 26, 13, col || STONE2, 0, 3);
    return s;
  }
  function pennant(x, y, s, col) { // pole stands on y
    return G(x, y, s, L('M0 0V-44', K.ink(), 4) + C(0, -46, 4, GOLD, 2) +
      K.live('wag', P('M1 -42Q18 -48 30 -40Q38 -36 46 -38Q36 -28 30 -28Q18 -30 1 -24Z', col, 2.8)));
  }
  function cone(cx, y, w, h, col) { // roof sitting on y
    return P('M' + (cx - w / 2) + ' ' + y + 'Q' + (cx - w / 6) + ' ' + (y - h * 0.4) + ' ' + cx + ' ' + (y - h) + 'Q' + (cx + w / 6) + ' ' + (y - h * 0.4) + ' ' + (cx + w / 2) + ' ' + y + 'Z', col, 3.5) +
      L('M' + (cx - w * 0.3) + ' ' + (y - 9) + 'Q' + (cx - w * 0.1) + ' ' + (y - h * 0.4) + ' ' + (cx - 3) + ' ' + (y - h * 0.75), '#E2808C', 4);
  }
  function slit(x, y, s) { return G(x, y, s, P('M-11 24V-10Q-11 -24 0 -26Q11 -24 11 -10V24Z', DARK, 3) + L('M0 -22V24M-10 0H10', WOOD, 3)); }
  function shield(x, y, s, col, kind) {
    var m = kind === 1 ? C(0, -2, 8, GOLD, 2.2) : kind === 2 ? P('M-18 -8L0 4L18 -8V3L0 15L-18 3Z', W, 2) :
      kind === 3 ? E(0, 3, 8, 6, W, 2) + C(-9, -6, 3.5, W, 1.8) + C(0, -10, 3.5, W, 1.8) + C(9, -6, 3.5, W, 1.8) : P('M0 14C-22 0 -14 -16 0 -6C14 -16 22 0 0 14Z', W, 2);
    return G(x, y, s, P('M-21 -21H21V0Q19 18 0 27Q-19 18 -21 0Z', col, 3) + m + L('M-16 -16v14', '#FFFFFF', 2.5));
  }
  function flame(x, y, s) {
    return G(x, y, s, P('M0 0C-14 -2 -13 -18 -3 -30C-2 -22 2 -20 5 -24C14 -14 13 -2 0 0Z', FLAME, 2.8) + P('M0 -2C-7 -4 -6 -12 0 -18C7 -11 6 -4 0 -2Z', '#FFD45C'));
  }
  function torch(x, y, s) {
    return G(x, y, s, P('M-6 2H6L3 30H-3Z', WOOD, 2.8) + R(-9, -3, 18, 9, IRON, 2.6, 2) + flame(0, -4, 1));
  }
  function puff(x, y, s) {
    return G(x, y, s, C(0, 0, 9, W, 2.8) + C(13, -8, 12, W, 2.8) + C(30, -6, 8, W, 2.8) + C(11, -5, 9, W));
  }
  function sock(x, y, s, col, rot) {
    return G(x, y, s, P('M-6 -18H6V0Q6 4 10 4Q17 5 16 11Q15 16 7 15Q-6 14 -6 4Z', col, 2.6) + L('M-6 -12H6M-6 -7H6', W, 2.5), rot);
  }
  function chest(x, y, s) { // stands on y, full of socks
    return G(x, y, s, P('M-40 -44L-34 -78H34L40 -44Z', WOOD2, 3) + sock(-24, -52, 1.1, ROOF, -30) + sock(-3, -60, 1.2, BLUE, 6) + sock(21, -52, 1.1, GREEN, 32) + sock(10, -42, 0.9, GOLD, -12) +
      R(-42, -40, 84, 40, WOOD, 3, 5) + R(-42, -40, 84, 9, IRON, 2.8, 2) + R(-28, -31, 8, 31, IRON, 2.2) + R(20, -31, 8, 31, IRON, 2.2) + C(0, -22, 7, GOLD, 2.5) + dot(0, -22, 2) +
      sock(36, -30, 1, PINK, -20));
  }
  function potBaby(x, y, s) { // a baby dragon in a cooking pot, stands on y
    var head = P('M-17 -48L-22 -66L-9 -58ZM13 -58L25 -66L21 -48Z', GOLD, 2.6) + E(0, -44, 23, 20, GREEN, 3) + E(2, -35, 15, 9, '#8FD184', 2.6) +
      C(-8, -50, 6, W, 2.2) + C(10, -50, 6, W, 2.2) + dot(-7, -49, 3) + dot(9, -49, 3) + dot(-2, -37, 1.6) + dot(7, -37, 1.6) + L('M-3 -32q5 4 10 0', K.ink(), 2.2);
    return G(x, y, s, head + R(-30, -34, 60, 9, IRON, 3, 4) + P('M-27 -25H27Q30 2 0 2Q-30 2 -27 -25Z', DARK, 3) + L('M-20 -18q-1 10 6 14', STEEL, 3) +
      E(-20, -33, 7, 6, GREEN, 2.6) + E(20, -33, 7, 6, GREEN, 2.6));
  }
  function helmet(x, y, s) { // bucket helmet, centred
    return G(x, y, s, L('M-22 -18Q0 -44 22 -18', K.ink(), 3.5) + P('M-22 -20H22L26 22Q0 30 -26 22Z', STEEL, 3) + R(-24, -23, 48, 8, IRON, 2.8, 3) +
      R(-17, -8, 34, 11, DARK, 2.6, 5) + C(-7, -3, 3.4, W) + C(8, -3, 3.4, W) + dot(-6, -3, 1.6) + dot(9, -3, 1.6) +
      dot(-12, 12, 1.8) + dot(-4, 13, 1.8) + dot(4, 13, 1.8) + dot(12, 12, 1.8) + L('M-18 -10l-2 24', W, 3));
  }
  function broom(x, y, s, rot) {
    return G(x, y, s, L('M0 30V-62', K.ink(), 9) + L('M0 30V-62', WOOD, 4) + P('M-9 -60H9L19 -96Q0 -90 -19 -96Z', GOLD, 3) + L('M-8 -68l-5 -24M0 -68v-23M8 -68l5 -24', WOOD2, 2.5) + R(-11, -66, 22, 9, ROOF, 2.6, 2), rot);
  }
  // the sleeper, head on the right, lies on y = 0
  function sleeper(x, y, s, noTail) {
    var body = 'M-118 -86C-160 -40 -120 -8 -60 -16C-20 -22 30 -40 62 -24';
    var b = noTail ? '' : K.live('wag', P('M-124 -86Q-142 -112 -122 -132Q-118 -114 -102 -112Q-100 -92 -108 -76Z', GREEN, 3.5));
    b += L(body, K.ink(), 49) + L(body, GREEN, 42);
    b += P('M-100 -48l-4 -22l20 10ZM-64 -37l4 -24l17 16ZM-26 -46l8 -23l13 19Z', GOLD, 3);
    b += P('M-56 -28Q-46 -82 -8 -74Q-22 -64 -14 -54Q-28 -52 -28 -40Q-42 -44 -56 -28Z', GREEN2, 3);
    b += L('M-96 -4Q-44 4 22 -18', BELLY, 9);
    b += E(-20, -8, 18, 10, GREEN, 3) + L('M-30 -3v5M-21 -2v6', K.ink(), 2.2);
    b += P('M40 -68l-6 -22l20 14ZM70 -76l10 -20l9 22Z', GOLD, 3);
    b += E(62, -40, 38, 37, GREEN, 3.5) + E(96, -22, 32, 22, GREEN, 3.5) + E(72, -30, 30, 20, GREEN) +
      L('M47 -48q9 9 19 0M74 -52q8 8 17 0', K.ink(), 3.5) + E(56, -30, 8, 5, PINK) + dot(108, -32, 3) + dot(120, -28, 3) + L('M86 -10q18 6 34 -5', K.ink(), 3);
    b += puff(130, -46, 1);
    return G(x, y, s, b);
  }
  function tower(cx, top, w, bottom, roofH, col) {
    return R(cx - w / 2, top, w, bottom - top, STONE, 3.5) + blocks(cx - w / 2, top + 10, w, bottom - top) +
      R(cx - w / 2 - 10, top - 4, w + 20, 24, STONE2, 3.5, 4) + cone(cx, top - 4, w + 44, roofH, col);
  }
  function gate(x, y, s) { // arched door with a lowered drawbridge, stands on y
    return G(x, y, s, P('M-70 0V-62Q-70 -118 0 -122Q70 -118 70 -62V0Z', STONE2, 3.5) + P('M-52 0V-60Q-52 -100 0 -102Q52 -100 52 -60V0Z', DARK, 3.5) +
      L('M-32 -88V-20M-11 -100V-20M11 -100V-20M32 -88V-20M-50 -66H50M-50 -42H50', IRON, 5) +
      L('M-60 -70L-72 6M60 -70L72 6', K.ink(), 6) + L('M-60 -70L-72 6M60 -70L72 6', STEEL, 2.5, ' stroke-dasharray="4 6"') +
      P('M-54 -10H54L76 22H-76Z', WOOD, 3.5) + L('M-30 -8L-40 20M0 -8V20M30 -8L40 20', WOOD2, 4) + R(-60, -12, 120, 9, IRON, 2.8, 3));
  }

  return {
    id: 'castle', name: 'Dragon castle', frame: 'arch',
    tokens: { wall: SKY, wallLine: '#96A8CC', wallInk: '#1E2244', ink: '#1E2244', boardA: '#F5F2EA', boardB: '#E8E4D8',
      ghost: '#5A648A', shutterA: WOOD, shutterB: '#C98E5E', junk: WOOD, junkEdge: '#E8B98A', solidA: '#4F5773',
      solidB: IRON, fog: '#F8F8FB', button: '#FFF7E6', buttonInk: '#1E2244', chosen: '#93304A', chosenInk: '#FFFFFF', dark: false },
    music: { bpm: 100, key: 62, scale: 'mixolydian', lead: 'reed', // a parade with one drum too many
      chords: '1 7 4 1 1 7 4 1',
      melody: ['1 . 1 2 3 . 5 .', '4 . 2 . 7, . 2 .', "4 . 4 5 6 . 1' .", '5 - - . 3 . . .', "1' . 7 6 5 . 3 .", '4 . 2 . 4 5 4 .', '6 . 4 . 5 . 2 .', '1 - - . 1 1 1 .'],
      bass: 'r . f . r . f .', comp: '. . x . . . x .', drums: 'k . t t k . s .' },
    look: { frame: STONE3, inside: '#FFEBC2', stripe: '#FADFA6', sill: STONE2, under: '#97876A' },
    awningHeight: 50,
    // tiny gold finials on the window canopy
    awningTop: function (w, h, ol) {
      var t = Math.max(3, h * 0.14), n = Math.max(3, Math.round(w / 34)), step = (w - ol) / n, s = '', i;
      for (i = 0; i < n; i++) s += R(ol / 2 + i * step + step * 0.18, ol / 2, step * 0.64, t, STONE, ol > 2 ? 2 : 1, 1);
      return s;
    },
    closed: function (x, y, w, h) { // two plank shutters with iron bands and a shield
      var half = w / 2, s = '', k, j, sx;
      for (k = 0; k < 2; k++) {
        sx = x + k * half;
        s += R(sx, y, half, h, WOOD, 3);
        for (j = 1; j < 3; j++) s += L('M' + (sx + j * half / 3) + ' ' + (y + 3) + 'v' + (h - 6), WOOD2, 3);
        s += R(sx + 3, y + 24, half - 6, 10, IRON, 2.4, 3) + R(sx + 3, y + h - 34, half - 6, 10, IRON, 2.4, 3);
      }
      return s + shield(x + half, y + h * 0.52, 1.15, BLUE, 3);
    },
    back: function () {
      var s = R(-400, -400, 1520, 800, SKY), i;
      s += merlons(-396, 1100, 34, 34, 24, 22) + R(-400, 34, 1520, 600, STONE, 3.5) + blocks(-10, 36, 760, 230);
      s += L('M-400 46H1120', STONE2, 4);
      var tx = [[6, ROOF], [714, BLUE]];
      for (i = 0; i < 2; i++) s += R(tx[i][0] - 26, 56, 52, 260, STONE3, 3) + cone(tx[i][0], 58, 68, 44, tx[i][1]) + pennant(tx[i][0], 18, 0.5, GOLD) + slit(tx[i][0], 130, 0.7);
      for (i = 0; i < 3; i++) s += torch([192, 360, 528][i], 142, 0.9);
      return s;
    },
    front: function () {
      var s = R(-400, 272, 1520, 300, '#7D9A62', 3.5) + L('M-10 280H730', '#98B27A', 4), i;
      var cols = [ROOF, BLUE, GREEN2, '#8A5FB0'];
      s += shield(108, 266, 0.75, cols[0], 0) + shield(612, 266, 0.75, cols[1], 2);
      s += gate(360, 283, 0.42) + chest(262, 296, 0.62) + potBaby(460, 297, 0.75) + sleeper(96, 297, 0.34);
      for (i = 0; i < 2; i++) s += L('M' + [192, 528][i] + ' 252v4', K.ink(), 3);
      s += P('M176 252h32v30l-16 -9l-16 9Z', ROOF, 2.6) + dot(192, 263, 4) + P('M512 252h32v30l-16 -9l-16 9Z', BLUE, 2.6) + C(528, 263, 4, GOLD, 2);
      s += helmet(664, 276, 0.72) + broom(698, 284, 0.55, 12);
      return s;
    },
    backdrop: function () {
      var s = '', i;
      // clouds and the far wall
      s += puff(252, 190, 1.6) + puff(890, 250, 1.3);
      s += merlons(-10, 1210, 640, 44, 30, 30, STONE2) + R(-10, 640, 1220, 100, STONE2, 3.5) + blocks(-10, 640, 1220, 100, '#A8977A');
      // battlements along the top, with a neighbour peeking over
      s += merlons(-6, 1210, 46, 52, 34, 32) + helmet(526, 24, 0.95) + puff(656, 24, 0.9);
      s += R(-10, 46, 1220, 46, STONE, 3.5);
      for (i = 20; i < 1200; i += 96) s += R(i, 62, 34, 13, STONE2, 0, 3);
      s += L('M360 92Q600 156 840 92', K.ink(), 3);
      for (i = 1; i < 10; i++) {
        var bx = 360 + i * 48, by = 92 + 128 * (i / 10) * (1 - i / 10);
        s += P('M' + (bx - 14) + ' ' + by + 'h28l-14 28Z', [ROOF, GOLD, BLUE, GREEN][i % 4], 2.8);
      }
      // the dragon's tail goes round behind the left tower and comes out on the other side
      var tail = 'M34 660C10 590 110 566 232 596';
      s += L(tail, K.ink(), 40) + L(tail, GREEN, 33);
      s += K.live('wag', P('M224 578Q252 586 262 566Q258 552 270 540Q296 570 282 598Q262 626 226 614Z', GREEN, 3.5) + P('M262 566Q258 552 270 540L278 551Z', GOLD, 2.6));
      // the left tower
      s += pennant(140, 130, 1.25, GOLD) + tower(140, 260, 150, 730, 132, ROOF);
      s += slit(140, 340, 1.3) + slit(105, 470, 1) + shield(178, 470, 1.1, BLUE, 1);
      // the right tower with the complaining knight
      s += pennant(1060, 130, 1.25, ROOF) + tower(1060, 260, 150, 730, 132, BLUE);
      s += P('M1006 462V370Q1010 326 1060 320Q1110 326 1114 370V462Z', DARK, 3.5);
      s += broom(1008, 440, 1.35, -34);
      s += P('M1032 462Q1030 412 1064 410Q1098 412 1096 462Z', ROOF, 3) + helmet(1064, 390, 1.4);
      s += L('M1046 432Q1012 448 1000 426', K.ink(), 14) + L('M1046 432Q1012 448 1000 426', STEEL, 8) + C(1001, 427, 9, STEEL, 2.8);
      s += R(996, 460, 128, 18, STONE2, 3.5, 4);
      // his cross words are two little clouds of grumbling
      s += L('M988 340l-22 -10M986 366h-24M1004 316l-12 -20', K.ink(), 4);
      s += shield(1060, 560, 1.5, GREEN2, 2) + slit(1060, 660, 1.1);
      // walls beside the towers
      s += torch(268, 420, 1.3) + shield(280, 498, 1.15, ROOF, 0) + torch(932, 420, 1.3) + shield(918, 540, 1.2, '#8A5FB0', 3);
      s += pennant(296, 640, 1, BLUE) + pennant(948, 610, 1, GOLD);
      // the yard
      s += P('M-10 726Q300 706 600 722Q900 706 1210 726V810H-10Z', '#7D9A62', 3.5);
      s += gate(600, 772, 1.1) + potBaby(462, 778, 1.25) + chest(744, 776, 1.15);
      s += sleeper(178, 752, 1.25, true);
      s += helmet(952, 750, 1.2) + broom(1000, 770, 0.9, 18) + shield(1122, 752, 1.3, GOLD, 2);
      for (i = 0; i < 8; i++) {
        var gx = [30, 346, 372, 830, 868, 1060, 1176, 520][i], gy = [782, 774, 786, 770, 788, 782, 772, 792][i];
        s += L('M' + gx + ' ' + gy + 'l-5 -11M' + gx + ' ' + gy + 'v-14M' + gx + ' ' + gy + 'l6 -10', '#4F6E3E', 3);
      }
      return s;
    },
    picture: function () {
      var s = merlons(36, 120, 46, 14, 10, 9) + R(34, 44, 92, 44, STONE, 2.6) + pennant(22, 22, 0.4, GOLD) + pennant(138, 22, 0.4, ROOF);
      s += R(6, 36, 32, 52, STONE, 2.6) + R(122, 36, 32, 52, STONE, 2.6) + cone(22, 38, 40, 22, ROOF) + cone(138, 38, 40, 22, BLUE);
      s += helmet(138, 58, 0.42) + slit(22, 54, 0.4) + shield(56, 62, 0.45, BLUE, 1) + shield(104, 62, 0.45, ROOF, 0);
      s += R(1, 86, 158, 9, '#7D9A62', 2.4) + gate(80, 88, 0.36) + sleeper(46, 92, 0.3) + potBaby(122, 93, 0.45);
      return s;
    },
    winnerBack: function () {
      return R(1, 26, 158, 172, STONE) + merlons(5, 160, 28, 20, 14, 12) + L('M2 28H158', K.ink(), 2.6) + blocks(2, 30, 160, 170) +
        pennant(16, 16, 0.3, ROOF) + pennant(140, 16, 0.3, BLUE);
    },
    winnerFront: function () {
      return R(1.5, 186, 157, 13, '#7D9A62', 2.6) + chest(32, 195, 0.45) + potBaby(128, 196, 0.55) + helmet(80, 188, 0.4);
    },
    // a wooden chest, an iron band and a wax seal in the sender's colour
    junk: function (g, x, y, s, color, path, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw, t = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.16, WOOD, 0);
      K.rect(g, x + lw, y + lw, s - 2 * lw, Math.max(1, u(0.1)), '#C98E5E');
      K.box2(g, x + p, y + u(0.28), w, u(0.18), 0, IRON, t, k);
      K.box2(g, x + p, y + p, w, w, s * 0.16, null, lw, k);
      var r = s >= 20 ? s * 0.3 : s * 0.24, cx = x + s / 2, cy = y + u(0.58);
      K.dot(g, cx, cy, r + t, k);
      K.dot(g, cx, cy, r, color);
      if (s >= 20) K.mark(g, path, color, cx, cy, u(0.42));
    },
    // castle stones with a little battlement on top
    solid: function (g, x, y, s, col, u, lw) {
      var a = (col | 0) % 2, k = K.ink(), t = Math.max(1, lw * 0.6);
      K.rect(g, x, y, s, u(0.3), K.ink());
      K.box2(g, x + u(0.1), y + u(0.06), u(0.34), u(0.3), 0, STEEL, t, k);
      K.box2(g, x + u(0.62), y + u(0.06), u(0.3), u(0.3), 0, STEEL, t, k);
      K.rect(g, x, y + u(0.32), s, u(0.14), STEEL);
      K.box2(g, x + u(a ? 0.08 : 0.3), y + u(0.52), u(0.58), u(0.18), u(0.05), IRON, 0);
      K.box2(g, x + u(a ? 0.56 : 0.06), y + u(0.75), u(0.36), u(0.17), u(0.05), '#8C93AB', 0);
    },
    pet: { move: 'fly',
      draw: function () {
        var ink = K.ink();
        var wing = 'M-18 -8C-30 -26 -30 -44 -20 -54C-14 -44 -6 -46 -2 -50C0 -40 8 -40 14 -44C14 -28 8 -14 0 -8Z';
        var s = K.live('flap', G(14, -4, 0.85, P(wing, '#3F8454', 3.5)));
        // tail
        s += K.live('wag', P('M-28 14C-48 20 -58 10 -56 -4L-66 -2L-55 -22L-44 -4L-49 -5C-48 4 -40 6 -28 0Z', GREEN, 3.5));
        s += E(-12, 36, 9, 8, GREEN2, 3);
        s += E(-9, 12, 29, 26, GREEN, 4) + E(-3, 19, 18, 16, BELLY, 2.8) + L('M-18 15H12M-18 24H11', GOLD, 2.6) + E(5, 36, 10, 8, GREEN, 3);
        // head
        s += P('M-1 -32L-8 -52L12 -41ZM22 -43L31 -56L33 -37Z', GOLD, 3);
        s += E(16, -18, 26, 23, GREEN, 4) + E(36, -10, 19, 14, GREEN, 4) + E(24, -12, 17, 12, GREEN);
        s += C(11, -26, 8.5, W, 3) + C(30, -28, 8, W, 3) + dot(14, -25, 4.5) + dot(33, -27, 4.3) + C(15.5, -27, 1.5, W) + C(34.5, -29, 1.5, W);
        s += dot(43, -15, 2.2) + dot(50, -13, 2.2) + E(9, -9, 6, 4, PINK) + P('M26 -5Q38 9 50 -4Q38 0 26 -5Z', ROOF2, 3) + P('M32 -2l3 5l3 -4Z', W, 1.6);
        s += K.live('flap', G(-13, 2, 0.8, P(wing, '#A7D98B', 3.5) + L('M-18 -12L-20 -46M-10 -14L-3 -42', ink, 2.5)));
        // a freshly toasted sausage on a fork
        s += L('M16 22L50 8', ink, 8) + L('M16 22L50 8', STEEL, 3.5) + L('M46 4l12 -5M50 12l12 -5M46 4q-2 6 4 8', ink, 4);
        s += G(58, 1, 1, R(-8, -17, 16, 34, '#C8603E', 3, 8) + L('M-5 -7l9 4M-5 3l9 4', '#7E3624', 3) + L('M-3 -12v5', '#F0A184', 2.5), 22);
        s += E(17, 22, 8, 7, GREEN, 3);
        s += L('M56 -24q-6 -7 0 -13q5 -6 1 -12M66 -22q-4 -5 0 -10', W, 3.5);
        return s;
      }
    }
  };
});
