/* Silly poop: a very clean, very cheerful little poop lives in the bathroom and wants to play. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#BFE8EE', TILE = '#9FD6DF', INK = '#2A1A3A', POO = '#B5763C', POO2 = '#D59A5A', PINK = '#FF8FB4',
    YEL = '#FFD84A', TEAL = '#35B5A9', TEAL2 = '#208A80', CREAM = '#FFF6DF', RED = '#E8505B', CARD = '#C9955E', SKY = '#DFF6FF';

  function eye(x, y, r) { return C(x, y, r, W, 2.4) + C(x + r * 0.15, y + r * 0.1, r * 0.58, K.ink()) + C(x + r * 0.4, y - r * 0.22, r * 0.22, W); }
  function smile(x, y, w) { return P('M' + (x - w) + ' ' + y + 'Q' + x + ' ' + (y + w * 1.5) + ' ' + (x + w) + ' ' + y + 'Z', RED, 2.4); }
  function cheeks(x, y, d, r) { return E(x - d, y, r, r * 0.65, PINK) + E(x + d, y, r, r * 0.65, PINK); }
  function sparkle(x, y, r) { return K.star(x, y, r, W); }
  // a soft three-storey swirl, stands on y
  function poo(x, y, s, extra) {
    var o = P('M-40 0C-56 0 -54 -28 -36 -29C-46 -34 -40 -56 -20 -55C-26 -68 -8 -74 0 -72C4 -76 2 -84 -4 -88C14 -90 26 -74 20 -55C40 -56 46 -34 36 -29C54 -28 56 0 40 0Z', POO, 3.5);
    o += L('M-34 -29Q0 -22 34 -29M-19 -54Q2 -48 20 -54', K.ink(), 2.4) + L('M-42 -14q2 -8 10 -11M-30 -42q3 -7 11 -8M-12 -66q4 -5 11 -5', POO2, 4);
    o += eye(-12, -40, 9) + eye(12, -40, 9) + smile(0, -18, 10) + cheeks(0, -19, 25, 6);
    return G(x, y, s, o + (extra || ''));
  }
  function fly(x, y, s) {
    return G(x, y, s, K.live('flap', E(-8, -12, 8, 11, W, 2.4) + E(8, -12, 8, 11, W, 2.4)) + E(0, 0, 13, 11, TEAL, 2.8) + eye(-5, -3, 5) + eye(6, -3, 5) + L('M-4 5q4 4 9 0', K.ink(), 2));
  }
  function buzz(d) { return L(d, K.ink(), 2.2, ' stroke-dasharray="2 9"'); }
  function roll(x, y, s, face) { // toilet roll, stands on y
    var o = P('M-28 -52V-8Q0 6 28 -8V-52Z', W, 3) + E(0, -52, 28, 11, CREAM, 3) + E(0, -52, 10, 4.5, CARD, 2.4) + P('M28 -44q18 4 15 26l-4 20l-13 -5q6 -18 2 -41Z', W, 3);
    if (face) o += eye(-10, -28, 6.5) + eye(9, -28, 6.5) + smile(0, -16, 6) + cheeks(0, -17, 19, 4);
    return G(x, y, s, o);
  }
  function toilet(x, y, s) { // stands on y
    return G(x, y, s, R(-30, -92, 60, 40, W, 3, 8) + C(18, -80, 4, YEL, 2) + P('M-36 -52H36Q34 -18 14 -14L18 0H-18L-14 -14Q-34 -18 -36 -52Z', W, 3) + R(-40, -60, 80, 12, TEAL, 3, 6));
  }
  function duck(x, y, s) {
    return G(x, y, s, P('M-30 -16Q-34 6 0 6Q34 6 32 -14Q18 -8 8 -14Q-10 -8 -30 -16Z', YEL, 3) + C(10, -24, 15, YEL, 3) + P('M22 -24l16 3q-6 9 -17 4Z', '#F5882E', 2.4) + eye(12, -28, 4.5));
  }
  function bath(x, y, s) { // tub with foam, stands on y
    var o = duck(-20, -52, 0.8) + R(-66, -48, 132, 12, W, 3, 6) + P('M-60 -36H60Q56 -6 34 -6H-34Q-56 -6 -60 -36Z', PINK, 3) + L('M-38 -6l-6 8M38 -6l6 8', K.ink(), 7);
    var at = [[-48, -52, 11], [-34, -58, 9], [26, -54, 12], [44, -52, 10], [10, -50, 8]], i;
    for (i = 0; i < at.length; i++) o += C(at[i][0], at[i][1], at[i][2], W, 2.4);
    return G(x, y, s, o);
  }
  function bubble(x, y, r) { return C(x, y, r, SKY, 2.2) + L('M' + (x - r * 0.5) + ' ' + (y - r * 0.1) + 'q' + r * 0.1 + ' ' + -r * 0.45 + ' ' + r * 0.5 + ' ' + -r * 0.5, W, 2.6); }
  function tiles(x1, y1, x2, y2, step) {
    var s = '', v;
    for (v = x1; v <= x2; v += step) s += L('M' + v + ' ' + y1 + 'V' + y2, TILE, 3);
    for (v = y1; v <= y2; v += step) s += L('M' + x1 + ' ' + v + 'H' + x2, TILE, 3);
    return s;
  }
  function floor(y, h) {
    var s = R(-400, y, 1700, h, YEL, 3), x;
    for (x = -40; x < 1220; x += 60) s += P('M' + x + ' ' + (y + 2) + 'h30l-16 ' + 30 + 'h-30Z', CREAM);
    return s + L('M-400 ' + y + 'H1300', K.ink(), 3);
  }

  return {
    id: 'poop', group: 'fun', name: 'Silly poop',
    tokens: { wall: WALL, wallLine: TILE, wallInk: INK, ink: INK, boardA: '#F5FCFD', boardB: '#E6F6F8',
      ghost: '#4F7C86', shutterA: TEAL, shutterB: CREAM, junk: W, junkEdge: CREAM, solidA: '#208A80',
      solidB: TEAL, fog: '#FAFEFF', button: CREAM, buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: TEAL, inside: '#FFF8E6', stripe: '#FDEBD0', sill: W, under: TILE },
    frame: 'round',
    awningHeight: 50,
    awningTop: function (w, h, ol) { // bubbles along the rail
      var s = '', k, n = Math.max(3, Math.round(w / 40)), r = Math.max(2, h * 0.1);
      for (k = 0; k < n; k++) s += C(w * (k + 0.5) / n, r + ol / 2, r * (k % 2 ? 0.75 : 1), W, 1.4);
      return s;
    },
    sillTop: function (x, sy, w) { return roll(x + 10, sy + 1, 0.36) + fly(x + w - 8, sy - 100, 0.6); },
    // the door is shut and somebody is singing inside
    closed: function (x, y, w, h) {
      var cx = x + w / 2, s = R(x, y, w, h, TEAL, 3, 16);
      s += R(x + 12, y + 14, w - 24, h - 28, 'none', 3, 10) + C(cx, y + 46, 20, SKY, 3) + eye(cx - 7, y + 46, 6) + eye(cx + 8, y + 46, 6);
      return s + C(x + w - 22, y + h * 0.62, 6, YEL, 2.5) + roll(cx, y + h - 20, 0.6, true);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL) + tiles(-24, 6, 744, 300, 42), x;
      s += buzz('M120 40q60 -40 96 0t96 -6') + fly(318, 30, 0.8) + buzz('M420 24q50 36 96 4') + fly(536, 30, 0.7);
      for (x = 24; x < 720; x += 168) s += bubble(x + 168, 60, 9) + bubble(x + 156, 160, 6) + sparkle(x + 180, 110, 9);
      return s + bubble(20, 90, 14) + bubble(700, 200, 11);
    },
    front: function () {
      var s = floor(268, 432);
      s += toilet(52, 292, 0.72) + poo(178, 294, 0.6) + roll(276, 292, 0.6, true) + bath(400, 292, 0.62) + roll(512, 294, 0.5) + roll(548, 294, 0.5) + roll(530, 266, 0.5, true);
      return s + poo(656, 292, 0.5, sparkle(36, -70, 10)) + fly(226, 252, 0.55);
    },
    backdrop: function () {
      var s = tiles(-4, -4, 1204, 690, 70);
      s += R(-10, -10, 1220, 46, TEAL, 3) + buzz('M300 120q80 -70 150 0t150 -10t150 20') + fly(450, 112, 1.2) + fly(752, 130, 1);
      s += poo(180, 440, 1.9, sparkle(40, -86, 10)) + buzz('M70 250q60 -60 120 -10t100 -40') + fly(292, 196, 1.3);
      s += toilet(120, 640, 1.5) + roll(300, 600, 1.2, true) + bubble(330, 300, 22) + bubble(60, 130, 30) + bubble(290, 420, 13);
      s += bath(1030, 400, 1.7) + bubble(1080, 160, 28) + bubble(900, 220, 16) + bubble(1150, 250, 12) + fly(960, 130, 1.1);
      s += roll(930, 640, 1.2) + roll(1000, 640, 1.2) + roll(965, 578, 1.2, true) + poo(1120, 650, 1.2) + bubble(870, 500, 14);
      s += floor(690, 130);
      s += poo(470, 776, 1) + roll(600, 768, 1.1, true) + duck(720, 766, 1.6) + poo(150, 776, 0.9) + roll(330, 770, 0.9) + roll(1070, 772, 1) + duck(880, 772, 1.2);
      return s + sparkle(540, 720, 14) + sparkle(800, 726, 11) + bubble(400, 726, 12);
    },
    picture: function () {
      return tiles(1, 1, 159, 74, 26) + R(1, 74, 158, 21, YEL, 2.6) + toilet(30, 88, 0.6) + poo(82, 90, 0.82) + roll(132, 89, 0.62, true) + fly(120, 26, 0.7) + fly(40, 20, 0.5) + bubble(148, 16, 7);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? K.star(x, y, 6, col, 1.8) : k % 3 === 1 ? G(x, y, 1, R(-4, -5, 8, 10, W, 1.8, 3), rot) : C(x, y, 4, SKY, 1.8);
    },
    winnerBack: function () {
      return tiles(1, 1, 159, 199, 28) + bubble(16, 70, 8) + bubble(146, 56, 11) + bubble(148, 140, 6) + fly(142, 24, 0.55) + fly(16, 28, 0.45);
    },
    winnerFront: function () {
      return R(1.5, 182, 157, 17, YEL, 3) + poo(28, 194, 0.45) + roll(134, 194, 0.48, true) + duck(82, 192, 0.55);
    },
    pet: { move: 'hop',
      draw: function () {
        return E(-16, 46, 13, 7, POO, 3) + E(18, 46, 13, 7, POO, 3) + poo(0, 44, 1.05) + buzz('M-60 -28q10 -26 28 -18') + fly(-52, -34, 0.8) + sparkle(46, -36, 10);
      }
    },
    // a fresh toilet roll with a band in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw;
      K.box2(g, x + p, y + p, w, w, s * 0.22, W, 0);
      K.rect(g, x + lw, y + u(0.34), s - 2 * lw, u(0.36), color);
      K.box2(g, x + p, y + p, w, w, s * 0.22, null, lw, k);
      K.dot(g, x + u(0.5), y + u(0.18), s * 0.09, CARD);
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.52), u(0.34));
    },
    // bathroom tiles with a bubble
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      K.box2(g, x + u(0.1), y + u(0.14), u(0.8), u(0.72), u(0.1), a ? TEAL : '#4FC9BD', 0);
      K.dot(g, x + u(a ? 0.3 : 0.66), y + u(0.36), s * 0.1, SKY);
      K.dot(g, x + u(a ? 0.27 : 0.63), y + u(0.33), s * 0.035, W);
    }
  };
});
