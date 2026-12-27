/* Dino valley: babies only. One looks into every window, one cannot reach his ice cream, and the volcano makes popcorn. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#DCE58A', WALL2 = '#C9D770', INK = '#1E3315', GREEN = '#6CC24A', GREEN2 = '#A5DB6E', LEAF = '#3F9B52',
    ORANGE = '#FF9A3D', PURPLE = '#A57BE0', BLUE = '#62B5EC', PINK = '#FF8FB8', CHEEK = '#FF8A80', YEL = '#FFD83D',
    RED = '#EF604D', CREAM = '#FFF4D2', BROWN = '#B9794A', ROCK = '#C98F5B', ROCK2 = '#A86F45', WATER = '#9FDCF2';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.4) + C(x + r * 0.22, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.45, y - r * 0.2, r * 0.2, W); }
  function cheek(x, y) { return E(x, y, 6.5, 4, CHEEK); }
  function smile(x, y, w) { return L('M' + f(x - w) + ' ' + y + 'q' + w + ' ' + f(w) + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  function flip(x, y, s, fl, inner) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (fl ? -s : s) + ' ' + s + ')">' + inner + '</g>'; }
  function heart(x, y, s, col) { return G(x, y, s, P('M0 14C-30 -4 -14 -26 0 -10C14 -26 30 -4 0 14Z', col || PINK, 2.8)); }
  function popcorn(x, y, s) { return G(x, y, s, P('M-8 6C-20 6 -18 -10 -7 -8C-8 -20 10 -20 8 -8C19 -11 21 7 8 6C9 16 -9 16 -8 6Z', CREAM, 2.6) + C(-2, -2, 1.5, K.ink()) + C(5, -2, 1.5, K.ink()) + L('M-1 3q3 3 5 0', K.ink(), 1.6)); }
  function flower(x, y, s, col) {
    var b = '', i;
    for (i = 0; i < 5; i++) b += C(9 * Math.cos(i * 1.256), 9 * Math.sin(i * 1.256), 7, col, 2.4);
    return G(x, y, s, b + C(0, 0, 6, YEL, 2.4));
  }
  function fern(x, y, s, fl, col) { // roots at y
    var b = '', i, a, len;
    var fronds = [[-66, -70], [-30, -112], [10, -128], [48, -104], [78, -62]];
    for (i = 0; i < 5; i++) {
      var ex = fronds[i][0], ey = fronds[i][1], mx = ex * 0.2, my = ey * 0.85;
      b += P('M0 0Q' + f(mx - 24) + ' ' + f(my - 4) + ' ' + ex + ' ' + ey + 'Q' + f(mx + 24) + ' ' + f(my + 16) + ' 0 0Z', col || (i % 2 ? GREEN : LEAF), 3) + L('M0 0Q' + f(mx) + ' ' + f(my + 6) + ' ' + f(ex * 0.85) + ' ' + f(ey * 0.9), K.ink(), 2);
    }
    return flip(x, y, s, fl, b);
  }
  function footprint(x, y, s, rot) { return G(x, y, s, E(0, 4, 11, 9, ROCK2) + E(-11, -9, 4.5, 6, ROCK2) + E(0, -12, 4.5, 6.5, ROCK2) + E(11, -9, 4.5, 6, ROCK2), rot); }
  // the long neck's head on top of a neck; base of the neck at x,y
  function longneck(x, y, s, h, fl) {
    var neck = 'M0 0C6 ' + f(-h * 0.5) + ' -16 ' + f(-h * 0.7) + ' 8 ' + -h;
    var b = L(neck, K.ink(), 46) + L(neck, BLUE, 40);
    b += C(-2, -h * 0.28, 7, '#8FD0F5') + C(-6, -h * 0.55, 5.5, '#8FD0F5') + C(4, -h * 0.75, 4.5, '#8FD0F5');
    b += E(22, -h - 8, 36, 27, BLUE, 3.2) + eye(14, -h - 18, 10) + eye(36, -h - 17, 9) + cheek(6, -h - 2) + cheek(46, -h - 2) + smile(30, -h + 1, 10) + C(40, -h - 6, 1.8, K.ink()) + C(48, -h - 7, 1.8, K.ink());
    b += flower(2, -h - 34, 0.9, PINK);
    return flip(x, y, s, fl, b);
  }
  function rexHead(col, x, y, open) {
    return E(x + 4, y, 34, 29, col, 3.2) + eye(x - 4, y - 9, 10.5) + eye(x + 21, y - 8, 9.5) + cheek(x - 14, y + 8) + cheek(x + 30, y + 8) +
      (open ? P('M' + (x - 4) + ' ' + (y + 7) + 'q12 24 28 0Z', '#8E2F3A', 2.6) + E(x + 10, y + 17, 6, 3.5, CHEEK) + P('M' + (x + 1) + ' ' + (y + 8) + 'l5 7l5 -7Z', W, 1.6) : smile(x + 9, y + 9, 11) + P('M' + (x + 4) + ' ' + (y + 13) + 'l4 6l4 -5Z', W, 1.6));
  }
  function iceRex(x, y, s, fl) { // tiny arms, the cone on the ground: hopeless
    var b = K.live('wag', P('M-16 -18Q-58 -12 -64 -46Q-38 -30 -12 -46Z', GREEN, 3));
    b += E(-12, -3, 15, 9, GREEN, 3) + E(18, -3, 15, 9, GREEN, 3) + E(0, -34, 30, 32, GREEN, 3.2) + E(9, -30, 17, 21, CREAM);
    b += rexHead(GREEN, 0, -80, true);
    b += L('M16 -46l20 6M6 -38l18 10', K.ink(), 11) + L('M16 -46l20 6M6 -38l18 10', GREEN, 6);
    // the ice cream, just too far
    b += P('M60 0L48 -30H72Z', '#E0A458', 3) + L('M52 -20l14 -10M56 -12l12 -9', K.ink(), 1.4) + C(60, -40, 14, PINK, 3) + C(60, -56, 11, CREAM, 3) + C(60, -68, 4, RED, 2);
    b += L('M38 -62q8 -4 14 -2M40 -52h10', K.ink(), 2.4);
    return flip(x, y, s, fl, b);
  }
  function trike(x, y, s, fl) { // flowers on his horns, stands on y
    var i, b = '';
    b += R(-44, -26, 18, 26, PURPLE, 3, 7) + R(-12, -26, 18, 26, PURPLE, 3, 7) + P('M-40 -46Q-74 -40 -72 -20Q-56 -28 -34 -24Z', PURPLE, 3);
    b += E(-16, -42, 40, 28, PURPLE, 3.2) + C(-30, -50, 6, '#C3A0F0') + C(-14, -56, 4.5, '#C3A0F0');
    for (i = 0; i < 6; i++) b += C(30 + 38 * Math.cos(Math.PI * (0.9 + i * 0.24)), -52 + 38 * Math.sin(Math.PI * (0.9 + i * 0.24)), 10, YEL, 3);
    b += C(30, -52, 36, '#C3A0F0', 3.2) + P('M12 -68L2 -100L24 -78Z', CREAM, 3) + P('M44 -76L60 -104L58 -68Z', CREAM, 3);
    b += E(34, -42, 30, 27, PURPLE, 3.2) + eye(24, -50, 9) + eye(46, -50, 9) + cheek(14, -36) + cheek(58, -36) + smile(36, -30, 9) + P('M30 -40L36 -28L42 -40Z', CREAM, 2.4);
    b += flower(2, -100, 0.95, PINK) + flower(60, -104, 0.95, RED);
    return flip(x, y, s, fl, b);
  }
  function stego(x, y, s, fl) { // bunting from plate to plate
    var i, b = '', at = [[-44, -56], [-14, -74], [20, -70], [48, -50]];
    b += R(-40, -24, 16, 24, ORANGE, 3, 6) + R(20, -24, 16, 24, ORANGE, 3, 6) + K.live('wag', P('M-44 -40Q-80 -30 -86 -56Q-66 -38 -44 -58Z', ORANGE, 3) + P('M-82 -50l-6 -18l14 10Z', RED, 2.6));
    for (i = 0; i < 4; i++) b += P('M' + (at[i][0] - 16) + ' ' + (at[i][1] + 16) + 'L' + at[i][0] + ' ' + (at[i][1] - 20) + 'L' + (at[i][0] + 16) + ' ' + (at[i][1] + 16) + 'Z', RED, 3);
    b += P('M-56 -22C-52 -82 46 -82 52 -22Z', ORANGE, 3.2) + C(-24, -44, 6, YEL) + C(2, -52, 5, YEL) + C(22, -40, 4, YEL);
    b += C(60, -34, 24, ORANGE, 3.2) + eye(56, -42, 8) + eye(73, -40, 7) + cheek(50, -26) + smile(66, -24, 7);
    var str = 'M-44 -76Q-30 -70 -14 -94Q4 -72 20 -90Q34 -66 48 -70', flags = [[-36, -77, BLUE], [-24, -83, PINK], [-2, -84, YEL], [9, -83, BLUE], [30, -79, PINK], [40, -71, YEL]];
    b += L(str, K.ink(), 2);
    for (i = 0; i < flags.length; i++) b += P('M' + (flags[i][0] - 5) + ' ' + flags[i][1] + 'h11l-5 14Z', flags[i][2], 2);
    return flip(x, y, s, fl, b);
  }
  function egg(x, y, s, col, peep, rot) { // sits on y
    var b;
    if (peep) b = P('M-24 -30C-22 -74 22 -74 24 -30Z', GREEN) + eye(-9, -40, 8) + eye(10, -40, 8) +
      P('M-24 -32l8 8l8 -9l8 9l8 -9l8 9l8 -8C28 4 -28 4 -24 -32Z', CREAM, 3) + G(3, -66, 1, P('M-22 8C-18 -18 18 -18 22 8l-8 -6l-7 7l-7 -7l-7 7l-6 -5Z', CREAM, 3), 14) + C(-9, -13, 4.5, col) + C(11, -9, 3.5, col);
    else b = P('M0 -68C30 -68 34 0 0 0C-34 0 -30 -68 0 -68Z', CREAM, 3) + C(-9, -40, 6, col) + C(9, -24, 8, col) + C(5, -52, 4, col);
    return G(x, y, s, b, rot);
  }
  function volcano(x, y, s) { // stands on y, puffs popcorn and hearts
    var b = P('M-100 0L-36 -120H36L100 0Z', ROCK, 3.5) + P('M-36 -120H36L44 -104Q38 -82 28 -98Q20 -66 8 -96Q-4 -74 -12 -98Q-24 -80 -30 -100L-44 -105Z', RED, 3);
    b += eye(-18, -52, 11) + eye(18, -52, 11) + cheek(-36, -34) + cheek(36, -34) + P('M-14 -34Q0 -10 14 -34Z', '#8E2F3A', 2.8) + L('M-62 -20h16M52 -36h12', K.ink(), 2.4);
    b += popcorn(-24, -138, 1.2) + popcorn(20, -150, 1) + heart(-4, -172, 0.9, PINK) + popcorn(-42, -176, 0.8) + heart(38, -188, 0.7, RED) + popcorn(4, -208, 0.9) + popcorn(56, -124, 0.7);
    return G(x, y, s, b);
  }
  function bath(x, y, s) { // a dino in a tub, stands on y
    var b = L('M-48 -10L-56 0M48 -10L56 0', K.ink(), 8);
    var neck = 'M10 -46Q22 -70 14 -92';
    b += L(neck, K.ink(), 30) + L(neck, GREEN2, 24) + E(22, -100, 27, 22, GREEN2, 3) + eye(16, -106, 8) + eye(34, -105, 7.5) + cheek(8, -92) + cheek(42, -92) + smile(27, -92, 8);
    b += C(12, -122, 9, W, 2.6) + C(24, -126, 11, W, 2.6) + C(36, -119, 8, W, 2.6) + P('M-44 -54q4 -12 -8 -22q18 0 20 20Z', GREEN2, 3);
    b += P('M-62 -52H62C62 -4 40 -6 0 -6C-40 -6 -62 -4 -62 -52Z', W, 3.5) + R(-70, -60, 140, 12, BLUE, 3, 6) + C(-46, -62, 10, W, 2.6) + C(-30, -66, 13, W, 2.6) + C(46, -62, 9, W, 2.6);
    b += C(-22, -30, 3, K.ink()) + C(22, -30, 3, K.ink()) + smile(0, -28, 9) + C(-66, -100, 7, WATER, 2.4) + C(58, -86, 5, WATER, 2.4) + C(-52, -124, 4, WATER, 2.2);
    return G(x, y, s, b);
  }

  return {
    id: 'dinos', group: 'adventure', name: 'Dino valley',
    tokens: { wall: WALL, wallLine: WALL2, wallInk: INK, ink: INK, boardA: '#FAFBEC', boardB: '#EEF2D4',
      ghost: '#5C6E3A', shutterA: GREEN, shutterB: GREEN2, junk: '#C98F5B', junkEdge: '#E5B98C', solidA: '#C98F5B',
      solidB: '#E0AE78', fog: '#FAFBEC', button: '#FFF9E4', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: ROCK, inside: '#FFF9E4', stripe: '#F8EFCB', sill: GREEN2, under: LEAF },
    frame: 'arch',
    awningHeight: 50,
    // the lower edge is a row of back plates, pointing down
    awningEdge: function (o) {
      var s = '', k, x, r = o.sw / 2, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'Q' + f(x + r * 1.3) + ' ' + f(o.bh + d * 0.4) + ' ' + f(x + r) + ' ' + f(o.bh + d) + 'Q' + f(x + r * 0.7) + ' ' + f(o.bh + d * 0.4) + ' ' + f(x) + ' ' + o.bh + 'Z', o.col, o.ol);
      }
      return s;
    },
    awningTop: function (w, h) {
      if (h < 30) return '';
      return flower(w * 0.12, h * 0.34, h / 55, PINK) + popcorn(w * 0.86, h * 0.36, h / 60);
    },
    sillTop: function (x, sy, w) { return egg(x + 6, sy + 1, 0.3, ORANGE) + flower(x + w - 6, sy - 5, 0.65, PINK); },
    // a big egg that has started to peep
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168), cols = [BLUE, PINK, GREEN, PURPLE];
      var s = R(x, y, w, h, GREEN2, 3);
      s += L('M' + (x + 10) + ' ' + (y + h - 6) + 'q4 -30 -2 -48M' + (x + w - 10) + ' ' + (y + h - 6) + 'q-4 -36 2 -56', LEAF, 7);
      return s + egg(cx, y + h - 6, Math.min(w / 60, h / 92), cols[i & 3], true, i % 2 ? 4 : -4);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL), i;
      s += P('M-400 150Q-100 40 100 120Q250 40 420 118Q560 46 720 120Q900 50 1120 140V700H-400Z', WALL2);
      for (i = 0; i < 9; i++) s += footprint(i * 88 + 14, 44 + (i % 2) * 18, 0.6, 90);
      s += heart(192, 66, 0.6) + popcorn(528, 66, 0.9) + popcorn(360, 40, 0.8);
      return s;
    },
    front: function () {
      var s = fern(2, 284, 0.95) + fern(718, 284, 0.95, true);
      s += P('M-400 274Q0 262 360 272T1120 272V700H-400Z', ROCK, 3) + L('M-400 290Q0 280 360 290T1120 288', ROCK2, 4);
      s += longneck(30, 296, 0.6, 190) + iceRex(196, 290, 0.6) + egg(286, 290, 0.6, BLUE, true) + trike(366, 292, 0.6) + egg(452, 290, 0.5, PINK) + stego(540, 292, 0.6) + volcano(658, 292, 0.45);
      return s;
    },
    backdrop: function () {
      var s = P('M-10 560Q120 440 250 540Q340 500 420 690H-10Z', WALL2) + P('M780 690Q870 500 970 540Q1090 440 1210 560V690Z', WALL2);
      // the volcano's snacks drift along the top
      s += popcorn(330, 60, 1.6) + heart(440, 44, 1.1) + popcorn(540, 70, 1.2) + heart(660, 56, 0.9, RED) + popcorn(764, 40, 1.4) + heart(140, 90, 1.2) + popcorn(60, 50, 1.3);
      // left: the long neck peers in, the little one cannot reach
      s += fern(10, 560, 1.4) + longneck(70, 700, 1.45, 340) + stego(236, 300, 1.05) + P('M120 300H340Q320 330 230 326Q140 330 120 300Z', ROCK, 3);
      s += iceRex(222, 712, 1.35);
      // right: the volcano, and a bath
      s += volcano(1062, 420, 1.25) + P('M900 420H1220Q1200 450 1060 446Q920 450 900 420Z', GREEN2, 3) + fern(1196, 706, 1.6, true);
      s += bath(990, 700, 1.3) + trike(1130, 610, 0.9, true) + P('M1060 610H1220V630Q1130 642 1060 610Z', ROCK, 3) + flower(310, 230, 1.4, PINK) + flower(892, 250, 1.6, RED);
      // the floor, in layers
      s += P('M-10 696Q200 676 420 704T800 700Q1000 678 1210 694V810H-10Z', ROCK, 3.5) + L('M-10 732Q300 714 600 738T1210 728', ROCK2, 7) + L('M-10 772Q300 756 600 778T1210 766', ROCK2, 7);
      s += fern(344, 740, 0.9, false) + egg(420, 750, 1.1, BLUE, true, -6) + trike(560, 770, 1.05) + egg(690, 756, 1.15, PINK, true, 6) + egg(752, 766, 0.8, GREEN) + stego(850, 768, 0.85, true);
      s += footprint(60, 752, 1.3, 80) + footprint(130, 778, 1.3, 100) + footprint(300, 772, 1.1, 85) + footprint(1090, 752, 1.2, -80) + footprint(1170, 776, 1.2, -100);
      s += fern(16, 790, 1.2) + fern(1186, 790, 1.2, true) + egg(486, 784, 0.7, ORANGE) + flower(630, 786, 1.2, PINK) + flower(372, 782, 1.1, RED);
      return s;
    },
    pet: { move: 'hop',
      draw: function () { // a chubby baby t-rex with an eggshell hat
        var s = K.live('wag', P('M-20 14Q-54 24 -58 -8Q-40 8 -18 -8Z', ORANGE, 3.2) + C(-44, 9, 3.5, YEL));
        s += K.live('flap', E(10, 40, 15, 8.5, ORANGE, 3.2)) + E(-20, 40, 15, 8.5, ORANGE, 3.2);
        s += E(-6, 16, 28, 26, ORANGE, 3.4) + E(3, 21, 16, 18, CREAM);
        s += P('M-30 4l-13 -2l8 -11ZM-33 20l-13 3l9 -12Z', PURPLE, 2.6);
        s += rexHead(ORANGE, 6, -14, true);
        s += L('M14 17l16 3', K.ink(), 12) + L('M14 17l16 3', ORANGE, 7) + L('M10 28l15 7', K.ink(), 12) + L('M10 28l15 7', ORANGE, 7);
        s += G(3, -40, 1, P('M-27 4C-26 -30 26 -30 27 4l-9 -7l-9 9l-9 -9l-9 9l-9 -8Z', CREAM, 3.2) + C(-9, -12, 4, PURPLE) + C(10, -8, 3, PURPLE), -10);
        return s + heart(-46, -34, 0.55) + K.star(50, -42, 8, W);
      }
    },
    picture: function () {
      var s = P('M1 60Q40 24 80 56Q120 24 159 56V95H1Z', WALL2);
      s += popcorn(58, 18, 0.55) + heart(84, 14, 0.45) + popcorn(108, 22, 0.45) + fern(8, 84, 0.4) + volcano(128, 82, 0.34);
      s += P('M1 80Q40 74 80 80T159 80V95H1Z', ROCK, 2.4) + longneck(20, 86, 0.4, 120) + iceRex(68, 90, 0.42) + trike(112, 90, 0.34) + egg(146, 90, 0.34, PINK, true);
      return s;
    },
    winnerBack: function () {
      return popcorn(20, 24, 0.55) + heart(52, 14, 0.42) + popcorn(82, 18, 0.6) + heart(112, 12, 0.36, RED) + popcorn(140, 26, 0.55) + fern(6, 180, 0.55) + fern(154, 180, 0.55, true);
    },
    winnerFront: function () {
      return P('M1.5 184Q40 176 80 184T158.5 184V199H1.5Z', ROCK, 2.4) + egg(20, 198, 0.42, BLUE, true) + stego(68, 198, 0.3) + egg(104, 197, 0.3, PINK) + volcano(136, 196, 0.24) + footprint(120, 193, 0.35, 90);
    },
    // a crate with a nest and a spotted egg, the spots in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.1, '#C98F5B', 0);
      g.beginPath();
      g.ellipse(x + s / 2, y + u(0.5), u(0.3), u(0.39), 0, 0, 7);
      g.fillStyle = color; g.fill();
      g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      K.dot(g, x + u(0.36), y + u(0.3), s * 0.055, CREAM);
      K.dot(g, x + u(0.66), y + u(0.4), s * 0.045, CREAM);
      K.poly(g, [x + lw, y + u(0.66), x + u(0.26), y + u(0.78), x + u(0.42), y + u(0.68), x + u(0.58), y + u(0.8), x + u(0.74), y + u(0.68), x + s - lw, y + u(0.74), x + s - lw, y + s - lw, x + lw, y + s - lw], '#E8C36A');
      K.box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.47), u(0.36));
    },
    // layers of rock, now and then a small spiral fossil
    solid: function (g, x, y, s, col, u) {
      var k = (col | 0) % 2;
      K.rect(g, x, y, s, u(0.3), '#E0AE78');
      K.rect(g, x, y + u(0.68), s, u(0.14), ROCK2);
      if (k) {
        K.dot(g, x + u(0.5), y + u(0.49), u(0.2), CREAM);
        g.beginPath();
        g.arc(x + u(0.5), y + u(0.49), u(0.13), 0, Math.PI * 1.6);
        g.arc(x + u(0.52), y + u(0.5), u(0.06), Math.PI * 1.6, Math.PI * 3.1);
        g.lineWidth = Math.max(1, u(0.05)); g.strokeStyle = K.ink(); g.stroke();
      } else {
        K.box2(g, x + u(0.18), y + u(0.42), u(0.24), u(0.13), u(0.06), ROCK2, 0);
        K.box2(g, x + u(0.6), y + u(0.5), u(0.18), u(0.11), u(0.05), '#E0AE78', 0);
      }
    }
  };
});
