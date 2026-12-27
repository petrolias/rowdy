/* Jungle: huge leaves, a monkey upside down, a snake tied in a bow and a tiger cub who thinks one leaf hides him. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#277A4F', WALL2 = '#216B45', INK = '#0E2A1C', CREAM = '#FFF6D8', LEAF = '#5FBF45', LEAF2 = '#A6DB52',
    LEAF3 = '#3E9E4A', VINE = '#8CC63F', BROWN = '#B0713F', BROWN2 = '#85502B', TAN = '#F6D2A0', YEL = '#FFD83D', ORANGE = '#F99A2E',
    RED = '#EF5B4C', PINK = '#FF8FC0', PURPLE = '#A877E0', WATER = '#66CBEA', FOAM = '#DDF6FB', STONE = '#B9C0AE', STONE2 = '#8F9886', SLOTH = '#C4A587';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.4) + C(x + r * 0.2, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.45, y - r * 0.2, r * 0.2, W); }
  function cheek(x, y) { return E(x, y, 6, 4, '#FF8E86'); }
  function smile(x, y, w) { return L('M' + f(x - w) + ' ' + y + 'q' + w + ' ' + f(w * 1.1) + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  // a pointed leaf growing from x,y; len long, turned by rot (0 = to the right)
  function leaf(x, y, len, rot, col) {
    var w = len * 0.34;
    return G(x, y, 1, P('M0 0Q' + f(len * 0.4) + ' ' + f(-w * 1.3) + ' ' + len + ' 0Q' + f(len * 0.4) + ' ' + f(w * 1.3) + ' 0 0Z', col || LEAF, 3.2) +
      L('M' + f(len * 0.08) + ' 0H' + f(len * 0.82) + 'M' + f(len * 0.3) + ' 0l' + f(len * 0.12) + ' ' + f(-w * 0.45) + 'M' + f(len * 0.3) + ' 0l' + f(len * 0.12) + ' ' + f(w * 0.45) + 'M' + f(len * 0.54) + ' 0l' + f(len * 0.11) + ' ' + f(-w * 0.38) + 'M' + f(len * 0.54) + ' 0l' + f(len * 0.11) + ' ' + f(w * 0.38), K.ink(), 1.8), rot);
  }
  function liana(x1, y1, x2, y2, sag) { var d = 'M' + x1 + ' ' + y1 + 'Q' + f((x1 + x2) / 2) + ' ' + sag + ' ' + x2 + ' ' + y2; return L(d, K.ink(), 10) + L(d, VINE, 5); }
  function flower(x, y, s, col) {
    var b = '', i, a;
    for (i = 0; i < 6; i++) { a = i * Math.PI / 3; b += C(19 * Math.cos(a), 19 * Math.sin(a), 13, col, 3); }
    b += C(0, 0, 17, YEL, 3) + C(-6, -4, 2.8, K.ink()) + C(6, -4, 2.8, K.ink()) + smile(0, 4, 7) + E(-10, 4, 3.5, 2.5, RED) + E(10, 4, 3.5, 2.5, RED);
    return G(x, y, s, b);
  }
  function monkeyHead(x, y, s, open) {
    var b = C(-30, -2, 12, BROWN, 3) + C(-30, -2, 6, TAN) + C(30, -2, 12, BROWN, 3) + C(30, -2, 6, TAN) + C(0, 0, 29, BROWN, 3.2);
    b += P('M-20 -6C-22 -24 -4 -22 0 -12C4 -22 22 -24 20 -6C28 4 18 24 0 24C-18 24 -28 4 -20 -6Z', TAN, 2.6);
    b += eye(-9, -6, 7.5) + eye(9, -6, 7.5) + C(-3, 6, 1.6, K.ink()) + C(3, 6, 1.6, K.ink()) + (open ? P('M-10 11Q0 26 10 11Z', '#8E2F3A', 2.4) : smile(0, 12, 9)) + cheek(-19, 8) + cheek(19, 8);
    b += P('M-6 -28q-2 -12 8 -12q-3 5 2 6q6 -4 9 2l-6 6Z', BROWN, 2.6);
    return G(x, y, s, b);
  }
  function hangingMonkey(x, y, s) { // x,y is where the tail holds on
    var tail = 'M0 0C24 14 -20 26 0 48';
    var b = L(tail, K.ink(), 13) + L(tail, BROWN, 7);
    b += L('M-16 66Q-36 46 -24 28M16 66Q36 46 26 30', K.ink(), 13) + L('M-16 66Q-36 46 -24 28M16 66Q36 46 26 30', BROWN, 7);
    b += E(0, 72, 22, 28, BROWN, 3.2) + E(0, 76, 13, 17, TAN);
    var arm = 'M-18 80Q-38 104 -34 140M18 80Q38 104 36 134';
    b += L(arm, K.ink(), 13) + L(arm, BROWN, 7) + C(-34, 142, 8, TAN, 2.6) + banana(40, 140, 0.8, 20);
    b += G(0, 114, 1, monkeyHead(0, 0, 1, true), 180);
    return G(x, y, s, b);
  }
  function banana(x, y, s, rot) { return G(x, y, s, P('M-20 -12C-16 12 8 20 24 6L20 0C6 8 -8 2 -12 -16Z', YEL, 2.8) + L('M-18 -16l4 -6', K.ink(), 5), rot); }
  function toucan(x, y, s, flip) { // sits on y
    var b = K.live('wag', P('M-18 -20L-44 6L-28 10L-8 -12Z', '#24324A', 3));
    b += E(0, -30, 25, 32, '#24324A', 3.2) + P('M-4 -52C24 -50 28 -20 12 -8C-6 -8 -10 -30 -4 -52Z', CREAM, 2.6) + E(-12, -28, 9, 18, '#3A4C6E', 2.4);
    b += P('M10 -58C38 -74 72 -56 70 -32C58 -44 34 -40 14 -40Z', ORANGE, 3) + P('M58 -55C68 -50 72 -40 70 -32C66 -38 60 -40 54 -41Z', RED, 2.4) + L('M16 -48Q42 -52 62 -44', K.ink(), 2);
    b += eye(6, -52, 9) + cheek(3, -38) + L('M-6 0v6M8 0v6M-12 6h12M2 6h12', ORANGE, 4);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + b + '</g>';
  }
  function snake(x, y, s) { // tied itself in a bow, very proud
    var loops = 'M0 0C-30 -44 -76 -34 -64 -4C-58 22 -22 18 0 0C30 -44 76 -34 64 -4C58 22 22 18 0 0M-4 4Q-26 30 -44 44M4 4Q16 26 36 30';
    var b = L(loops, K.ink(), 19) + L(loops, PINK, 13) + L(loops, PURPLE, 13, ' stroke-dasharray="3 17"') + E(0, 0, 12, 11, PINK, 3);
    b += G(48, 32, 1, L('M20 4l12 4l8 -5M32 8l7 6', RED, 3) + E(4, 0, 20, 16, PINK, 3) + eye(-1, -12, 8) + eye(14, -10, 7) + smile(12, 2, 6) + cheek(0, 3), 8);
    return G(x, y, s, b);
  }
  function sloth(x, y, s) { // hangs under y, holding a cup
    var b = L('M-34 -2V34M34 -2V34', K.ink(), 19) + L('M-34 -2V34M34 -2V34', SLOTH, 13) + L('M-40 -4q6 -10 14 0M26 -4q6 -10 14 0', K.ink(), 4);
    b += E(0, 54, 40, 34, SLOTH, 3.2) + C(0, 30, 28, SLOTH, 3.2) + E(0, 33, 22, 18, CREAM, 2.6);
    b += E(-10, 29, 9, 6, BROWN2) + E(10, 29, 9, 6, BROWN2) + L('M-15 30q5 4 10 0M5 30q5 4 10 0', W, 2.4) + E(0, 38, 4, 3, K.ink()) + smile(0, 43, 8) + cheek(-18, 40) + cheek(18, 40);
    b += L('M-30 58Q-8 74 8 66M30 58Q34 70 24 68', K.ink(), 14) + L('M-30 58Q-8 74 8 66M30 58Q34 70 24 68', SLOTH, 9);
    b += L('M28 58q14 2 4 14', K.ink(), 4) + R(2, 54, 26, 24, RED, 3, 5) + L('M10 48q-4 -6 2 -10M20 48q-4 -6 2 -10', W, 2.6);
    return G(x, y, s, b);
  }
  function tiger(x, y, s, flip) { // hiding (badly) behind one leaf that stands on y
    var tail = 'M26 -20C66 -12 70 -58 50 -66';
    var b = K.live('wag', L(tail, K.ink(), 17) + L(tail, ORANGE, 11) + L('M58 -30l8 -4M60 -48l9 2', K.ink(), 4));
    b += E(0, -30, 34, 30, ORANGE, 3) + C(-28, -84, 11, ORANGE, 3) + C(28, -84, 11, ORANGE, 3) + C(-28, -84, 5, PINK) + C(28, -84, 5, PINK);
    b += E(0, -62, 36, 30, ORANGE, 3.2) + L('M-8 -90l3 11M0 -92v12M8 -90l-3 11M-34 -66l11 2M34 -66l-11 2', K.ink(), 4) + E(0, -52, 18, 13, CREAM, 2.4);
    b += eye(-13, -68, 9) + eye(13, -68, 9) + P('M-5 -58h10l-5 6Z', PINK, 2) + smile(0, -48, 7) + cheek(-25, -54) + cheek(25, -54);
    b += leaf(0, 8, 56, -90, LEAF2) + E(-24, -8, 11, 8, ORANGE, 3) + E(24, -8, 11, 8, ORANGE, 3);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + b + '</g>';
  }
  function ruin(x, y, s) { // a little temple with a smiling stone face, stands on y
    var b = R(-70, -18, 140, 18, STONE2, 3) + R(-58, -100, 116, 82, STONE, 3) + R(-68, -116, 136, 18, STONE2, 3) + P('M-44 -116V-136H-20V-152H16V-134H44V-116Z', STONE, 3);
    b += L('M-24 -76q9 -10 18 0M8 -76q9 -10 18 0', K.ink(), 4) + P('M-8 -70h16l4 18h-24Z', STONE2, 2.6) + P('M-26 -42Q0 -20 26 -42Q0 -34 -26 -42Z', K.ink(), 2) + cheek(-36, -54) + cheek(36, -54);
    b += L('M-58 -60h14M44 -36h14M-34 -18v-10', K.ink(), 2.2) + leaf(-56, -102, 34, 100, LEAF) + leaf(52, -112, 30, 68, LEAF2) + flower(22, -144, 0.4, PINK);
    return G(x, y, s, b);
  }
  function waterfall(x, y, w, h) {
    var s = R(x, y, w, h, WATER, 3), i;
    for (i = 1; i < 4; i++) s += L('M' + f(x + w * i / 4) + ' ' + (y + 10 + (i % 2) * 30) + 'v' + f(h * 0.3) + 'm0 30v' + f(h * 0.22), FOAM, 6);
    for (i = 0; i < 5; i++) s += C(x + i * w / 4, y + h, 15 + (i % 2) * 6, FOAM, 3);
    return P('M' + (x - 30) + ' ' + (y + 14) + 'Q' + (x - 6) + ' ' + (y - 26) + ' ' + (x + w / 2) + ' ' + (y - 10) + 'Q' + (x + w + 16) + ' ' + (y - 26) + ' ' + (x + w + 30) + ' ' + (y + 16) + 'Z', STONE2, 3) + s;
  }
  function firefly(x, y, s) { return G(x, y, s, E(-5, -5, 6, 4, FOAM, 1.8) + E(5, -5, 6, 4, FOAM, 1.8) + C(0, 2, 7, YEL, 2.2) + C(-2.5, 0, 1.4, K.ink()) + C(2.5, 0, 1.4, K.ink())); }
  function mushroom(x, y, s, col) { return G(x, y, s, R(-7, -18, 14, 18, CREAM, 2.6, 5) + P('M-20 -16C-20 -42 20 -42 20 -16Z', col, 3) + C(-7, -27, 3.5, W) + C(8, -23, 2.8, W) + C(-3, -9, 1.6, K.ink()) + C(3, -9, 1.6, K.ink())); }
  function bananas(x, y, s) { return G(x, y, s, banana(-14, 6, 1, 30) + banana(2, 14, 1.1, 4) + banana(18, 4, 1, -30) + R(-4, -18, 8, 14, BROWN2, 2.6, 2)); }

  return {
    id: 'jungle', group: 'adventure', name: 'Jungle',
    tokens: { wall: WALL, wallLine: WALL2, wallInk: CREAM, ink: INK, boardA: '#F4F9EA', boardB: '#E5F0D6',
      ghost: '#3F6B4C', shutterA: BROWN, shutterB: '#D9A05E', junk: '#C98A52', junkEdge: '#EBC08C', solidA: '#8A5A36',
      solidB: '#A8744A', fog: '#F4F9EA', button: '#FFF8E2', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: true },
    look: { frame: BROWN, inside: '#FFF8E2', stripe: '#F7ECC9', sill: LEAF2, under: LEAF3 },
    frame: 'round',
    awningHeight: 50,
    // the lower edge is a fringe of leaves
    awningEdge: function (o) {
      var s = '', k, x, r = o.sw / 2, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'Q' + f(x + o.sw) + ' ' + f(o.bh + d * 0.8) + ' ' + f(x + r) + ' ' + f(o.bh + d) + 'Q' + f(x) + ' ' + f(o.bh + d * 0.8) + ' ' + f(x) + ' ' + o.bh + 'Z', o.col, o.ol) +
          L('M' + f(x + r) + ' ' + o.bh + 'v' + f(d * 0.65), K.ink(), 1.4);
      }
      return s;
    },
    awningTop: function (w, h) {
      if (h < 30) return '';
      return flower(w * 0.12, h * 0.34, h / 130, PINK) + leaf(w * 0.82, h * 0.5, h * 0.48, -30, LEAF2);
    },
    sillTop: function (x, sy, w) { return leaf(x + 4, sy, 30, -150, LEAF) + mushroom(x + w - 6, sy + 1, 0.55, RED); },
    // leaf curtains with somebody peeping between them
    closed: function (x, y, w, h) {
      var cx = x + w / 2, cy = y + h * 0.54, i = Math.round(x / 168);
      var s = R(x, y, w, h, INK, 3, 16);
      s += eye(cx - 13, cy, 11) + eye(cx + 13, cy, 11) + P('M' + (cx - 6) + ' ' + (cy + 18) + 'h12l-6 7Z', [PINK, YEL, ORANGE, PINK][i & 3], 2);
      s += leaf(x + 6, y + 4, h * 0.5, 80, LEAF) + leaf(x + w - 6, y + 4, h * 0.5, 100, LEAF3) + leaf(x + 3, y + h - 6, w * 0.55, -14, LEAF2) + leaf(x + w - 3, y + h - 6, w * 0.5, 194, LEAF);
      return s + firefly(x + w - 20, y + h * 0.28, 0.7);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL), i;
      for (i = -3; i < 14; i++) s += leaf(i * 72, -6, 70, 60 + (i % 3) * 30, i % 2 ? LEAF3 : LEAF);
      s += liana(-20, 30, 200, 20, 90) + liana(520, 20, 740, 30, 90) + toucan(358, 68, 0.6) + flower(192, 56, 0.5, PINK) + flower(528, 56, 0.5, PURPLE);
      s += firefly(30, 110, 0.8) + firefly(690, 120, 0.8) + firefly(440, 40, 0.6) + firefly(280, 44, 0.6);
      return s;
    },
    front: function () {
      var s = P('M-400 274Q0 260 360 272T1120 272V700H-400Z', LEAF3, 3), i;
      for (i = 0; i < 2; i++) s += leaf(i ? 720 : 0, 296, 110, i ? -140 : -40, LEAF) + leaf(i ? 720 : 0, 296, 90, i ? -105 : -75, LEAF2);
      s += tiger(192, 292, 0.6) + snake(360, 270, 0.55) + ruin(528, 290, 0.5) + bananas(270, 280, 0.8) + mushroom(440, 292, 0.8, RED) + mushroom(462, 294, 0.55, ORANGE) + flower(96, 280, 0.6, RED) + flower(636, 278, 0.6, PINK);
      return s;
    },
    backdrop: function () {
      var s = '', i;
      // far leaves, quiet
      for (i = 0; i < 5; i++) s += leaf(-20, 150 + i * 130, 190, -20 + (i % 2) * 40, WALL2) + leaf(1220, 120 + i * 135, 190, 200 - (i % 2) * 40, WALL2);
      // the waterfall and the lianas
      s += waterfall(954, 420, 90, 270);
      s += liana(-20, 120, 420, 30, 190) + liana(400, 30, 800, 40, 110) + liana(780, 40, 1220, 130, 200) + liana(-20, 250, 180, 90, 230);
      // top edge
      for (i = 0; i < 17; i++) s += leaf(i * 76, -14, 92 + (i % 3) * 20, 58 + (i % 4) * 22, [LEAF, LEAF3, LEAF2][i % 3]);
      s += hangingMonkey(210, 96, 1.25) + sloth(1010, 112, 1.3) + snake(600, 96, 0.8) + flower(440, 76, 0.7, PINK) + flower(768, 80, 0.7, RED);
      // left
      s += leaf(-20, 470, 210, -18, LEAF) + toucan(120, 436, 1.5) + liana(-20, 432, 250, 420, 470) + bananas(272, 300, 1.3) + liana(272, 150, 272, 276, 210);
      // right
      s += leaf(1220, 420, 200, 196, LEAF) + toucan(1096, 368, 1.2, true) + liana(930, 350, 1220, 360, 400);
      s += firefly(300, 200, 1.3) + firefly(70, 330, 1) + firefly(900, 300, 1.2) + firefly(1150, 250, 1) + firefly(290, 560, 1.1) + firefly(900, 120, 1);
      // the ground
      s += P('M-10 696Q200 668 420 704T800 700Q1000 676 1210 694V810H-10Z', LEAF3, 3.5) + P('M880 712Q980 686 1080 710Q1000 736 880 712Z', WATER, 3);
      // side plants
      s += leaf(-10, 720, 240, -62, LEAF) + leaf(-10, 740, 250, -30, LEAF2) + leaf(1210, 720, 250, 242, LEAF) + leaf(1210, 746, 240, 210, LEAF2);
      s += tiger(188, 730, 1.45) + ruin(1090, 712, 1.25) + flower(70, 690, 1.4, RED) + flower(312, 704, 0.9, PURPLE) + flower(870, 708, 1, PINK);
      s += monkeyHead(562, 748, 1.15) + leaf(562, 820, 62, -158, LEAF2) + leaf(562, 820, 62, -22, LEAF) + banana(660, 748, 1.5, -20) + tiger(736, 778, 0.85, true);
      s += mushroom(418, 746, 1.5, RED) + mushroom(452, 752, 1, ORANGE) + flower(486, 778, 0.8, PINK) + bananas(820, 742, 1.2) + mushroom(1170, 772, 1.4, PURPLE) + mushroom(330, 774, 1.1, ORANGE);
      s += leaf(330, 812, 120, -125, LEAF) + leaf(860, 812, 120, -55, LEAF2);
      return s;
    },
    pet: { move: 'hop',
      draw: function () { // a little monkey swinging along with his banana
        var tail = 'M-18 24C-48 34 -62 6 -50 -10C-42 -20 -28 -12 -36 -4';
        var s = K.live('wag', L(tail, K.ink(), 14) + L(tail, BROWN, 8));
        s += L('M-14 30Q-22 40 -28 40M6 32Q14 42 22 40', K.ink(), 15) + L('M-14 30Q-22 40 -28 40M6 32Q14 42 22 40', BROWN, 9) + E(-30, 40, 9, 6, TAN, 2.6) + E(24, 40, 9, 6, TAN, 2.6);
        s += E(-4, 20, 22, 21, BROWN, 3.2) + E(0, 23, 13, 14, TAN);
        s += L('M-18 12Q-34 2 -34 -14', K.ink(), 14) + L('M-18 12Q-34 2 -34 -14', BROWN, 8) + C(-34, -17, 7, TAN, 2.6);
        s += monkeyHead(4, -16, 1.08, true);
        s += L('M12 16Q28 24 40 12', K.ink(), 14) + L('M12 16Q28 24 40 12', BROWN, 8) + banana(46, 6, 1.05, -55) + C(40, 13, 7.5, TAN, 2.6);
        return s + leaf(-4, -48, 20, -150, LEAF2) + leaf(-4, -48, 17, -40, LEAF);
      }
    },
    picture: function () {
      var s = '', i;
      for (i = 0; i < 6; i++) s += leaf(i * 32 - 4, -4, 34, 60 + (i % 3) * 30, i % 2 ? LEAF2 : LEAF);
      s += P('M1 80Q40 72 80 80T159 80V95H1Z', LEAF3, 2.4) + hangingMonkey(46, 8, 0.4) + sloth(116, 14, 0.42) + toucan(82, 80, 0.55) + tiger(28, 90, 0.4) + ruin(132, 88, 0.3) + flower(60, 84, 0.3, PINK) + flower(100, 84, 0.3, RED);
      return s;
    },
    winnerBack: function () {
      var s = '', i;
      for (i = 0; i < 6; i++) s += leaf(i * 32 - 4, -4, 32, 60 + (i % 3) * 30, i % 2 ? LEAF2 : LEAF);
      return s + leaf(1, 130, 40, -60, LEAF) + leaf(159, 130, 40, 240, LEAF) + flower(14, 34, 0.32, PINK) + flower(146, 34, 0.32, RED);
    },
    winnerFront: function () {
      return P('M1.5 184Q40 176 80 184T158.5 184V199H1.5Z', LEAF3, 2.4) + tiger(24, 198, 0.36) + ruin(134, 196, 0.28) + bananas(76, 188, 0.5) + mushroom(98, 196, 0.45, RED) + flower(56, 192, 0.28, PINK);
    },
    // a wooden crate, a big leaf on it and a band in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.1, '#C98A52', 0);
      K.rect(g, x + lw, y + u(0.34), s - 2 * lw, u(0.42), color);
      K.rect(g, x + lw, y + u(0.34), s - 2 * lw, thin, K.ink());
      K.rect(g, x + lw, y + u(0.76), s - 2 * lw, thin, K.ink());
      g.beginPath();
      g.moveTo(x + u(0.14), y + u(0.3));
      g.quadraticCurveTo(x + u(0.34), y - u(0.04), x + u(0.82), y + u(0.14));
      g.quadraticCurveTo(x + u(0.54), y + u(0.46), x + u(0.14), y + u(0.3));
      g.closePath();
      g.fillStyle = LEAF2; g.fill();
      g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      K.box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.56), u(0.38));
    },
    // earth with roots, moss on top and now and then a mushroom
    solid: function (g, x, y, s, col, u) {
      var k = (col | 0) % 2;
      K.rect(g, x, y, s, u(0.24), LEAF);
      K.dot(g, x + u(0.25), y + u(0.24), u(0.1), LEAF);
      K.dot(g, x + u(0.72), y + u(0.24), u(0.13), LEAF);
      K.poly(g, [x, y + u(0.56), x + u(0.5), y + u(0.68), x + s, y + u(0.56), x + s, y + u(0.64), x + u(0.5), y + u(0.78), x, y + u(0.64)], '#C99461');
      if (k) {
        K.rect(g, x + u(0.45), y + u(0.46), u(0.12), u(0.2), CREAM);
        K.poly(g, [x + u(0.3), y + u(0.5), x + u(0.38), y + u(0.34), x + u(0.52), y + u(0.3), x + u(0.66), y + u(0.36), x + u(0.72), y + u(0.5)], RED);
        K.dot(g, x + u(0.5), y + u(0.4), s * 0.045, W);
      } else K.dot(g, x + u(0.3), y + u(0.46), s * 0.08, '#5E3A20');
    }
  };
});
