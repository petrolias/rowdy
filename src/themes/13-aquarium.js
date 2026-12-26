/* Magic aquarium: the whole block sank to the bottom of an enchanted tank, and only the cat upstairs is pleased. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SEA = '#3FB8C4', SEA2 = '#35A7B6', DEEP = '#0B2A45', FOAM = '#D8F6F4', AIR = '#FFF1DA',
    SAND = '#F2D08A', SAND2 = '#D9AC5E', CORAL = '#F4665C', PINK = '#F58FB8', PURPLE = '#8A63C9', LILAC = '#C3A6EE',
    ORANGE = '#F6962E', YEL = '#FFD83D', GREEN = '#3E9B55', GREEN2 = '#79BE4A', STONE = '#8FA6B8', STONE2 = '#6D8398',
    CAT = '#E9A15B', CAT2 = '#B86F33';

  function f(v) { return Math.round(v * 10) / 10; }
  function bubble(x, y, r) { return L('M' + f(x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0', FOAM, 2.6) + L('M' + f(x - r * 0.5) + ' ' + f(y - r * 0.1) + 'q' + f(r * 0.05) + ' ' + f(-r * 0.45) + ' ' + f(r * 0.5) + ' ' + f(-r * 0.5), W, 2); }
  function bubbles(x, y, s) { return G(x, y, s, bubble(0, 0, 10) + bubble(14, -24, 6) + bubble(2, -42, 4)); }
  function spark(x, y, r, col) { return K.star(x, y, r, col || YEL); }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.25, y + r * 0.1, r * 0.5, K.ink()) + C(x + r * 0.45, y - r * 0.2, r * 0.18, W); }
  // a small round fish, looking right; flip turns it round. face: 0 grin, 1 surprised, 2 sleepy, 3 goggle eyed
  function fish(x, y, s, col, fin, face, flip) {
    var b = K.live('wag', P('M-18 0L-36 -16Q-30 0 -36 16Z', fin, 3));
    b += P('M-8 -18Q-4 -32 10 -27L8 -18Z', fin, 3) + E(0, 0, 23, 20, col, 3) + L('M-13 -9q5 -7 13 -8', W, 2.6);
    b += P('M-7 5q-4 12 8 10q1 -7 -8 -10Z', fin, 2.4) + E(9, 6, 4.5, 3, '#FF8E9E');
    if (face === 2) b += L('M5 -5q5 5 10 0', K.ink(), 2.8) + L('M13 9q4 3 8 -1', K.ink(), 2.4);
    else if (face === 1) b += eye(10, -5, 7) + E(20, 8, 3.5, 4.5, DEEP, 2);
    else if (face === 3) b += eye(2, -9, 6) + eye(15, -7, 8.5) + P('M10 9q6 8 12 -1Z', W, 2.2);
    else b += eye(10, -5, 7) + P('M11 7q6 11 12 -1Z', DEEP, 2.2);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + b + '</g>';
  }
  function fry(x, y, s, col, flip) { // one of the school
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + P('M-7 0l-9 -7v14Z', col, 2) + E(0, 0, 10, 6.5, col, 2) + C(4, -1.5, 1.8, K.ink()) + '</g>';
  }
  function school(x, y, s, col, flip) {
    var at = [[0, 0], [26, -14], [28, 12], [54, -2], [56, -28], [80, 10], [84, -18]], o = '', i;
    for (i = 0; i < at.length; i++) o += fry(x + at[i][0] * s, y + at[i][1] * s, s, col, flip);
    return o;
  }
  function weed(x, y, h, col, s) { // seaweed, rooted at x,y
    var d = 'M' + x + ' ' + y, i, step = h / 4;
    for (i = 0; i < 4; i++) d += 'q' + (i % 2 ? -18 : 18) * s + ' ' + -step / 2 + ' 0 ' + -step;
    return K.live('wag', L(d, K.ink(), 15 * s) + L(d, col, 9 * s));
  }
  function coral(x, y, s, col) {
    var d = 'M0 0V-54M0 -18Q-24 -20 -24 -46M0 -28Q22 -30 24 -60M-24 -34h-12v-14M24 -42h12v-10';
    return G(x, y, s, L(d, K.ink(), 17) + L(d, col, 11) + C(0, -54, 2.5, W) + C(-24, -46, 2.5, W) + C(24, -60, 2.5, W));
  }
  function shell(x, y, s, col) { // scallop, stands on y
    return G(x, y, s, P('M-6 0L-18 -12Q-18 -24 -9 -22Q-6 -30 0 -26Q6 -30 9 -22Q18 -24 18 -12L6 0Z', col, 2.6) + L('M0 -3V-22M-3 -3L-10 -19M3 -3L10 -19', K.ink(), 1.6));
  }
  function pebbles(x1, x2, y, r) {
    var cols = [STONE, '#E8E1D2', STONE2, PINK, SAND2], o = '', k = 0, x;
    for (x = x1; x < x2; x += r * 2.1, k++) o += E(x, y + (k % 3) * 3, r + (k % 2) * 3, r * 0.6 + (k % 3), cols[k % 5], 2.6);
    return o;
  }
  function jelly(x, y, s) {
    var t = '', i;
    for (i = -2; i <= 2; i++) t += L('M' + i * 17 + ' 4q' + (i % 2 ? -10 : 10) + ' 16 0 30t0 ' + (i % 2 ? 24 : 34), K.ink(), 8) + L('M' + i * 17 + ' 4q' + (i % 2 ? -10 : 10) + ' 16 0 30t0 ' + (i % 2 ? 24 : 34), LILAC, 4);
    var top = 'M-48 6C-48 -62 48 -62 48 6';
    return G(x, y, s, K.live('wag', t) + P(top + 'q-12 12 -24 0q-12 12 -24 0q-12 12 -24 0q-12 12 -24 0Z', PINK, 3) +
      P('M-24 -36Q-12 -44 -4 -43L-10 -20H-32Z', W) + P('M8 -43Q18 -42 26 -35L32 -20H12Z', W) + L(top, K.ink(), 3) +
      eye(-13, -8, 8) + eye(13, -8, 8) + L('M-6 6q6 6 12 0', K.ink(), 2.6) + E(-28, 0, 6, 4, CORAL) + E(28, 0, 6, 4, CORAL));
  }
  function seahorse(x, y, s) {
    return G(x, y, s, K.live('flap', P('M-14 -18Q-40 -30 -36 -4Q-28 6 -12 2Z', YEL, 3) + L('M-31 -18L-14 -10M-33 -8L-14 -5', K.ink(), 1.8)) +
      P('M-6 -62C18 -68 24 -48 18 -40L44 -36V-26L14 -24C28 -6 30 18 10 34C0 44 2 56 14 54C22 52 20 42 13 45C14 36 30 38 28 52C26 70 -12 70 -14 48C-16 30 4 28 4 12C4 2 -12 -2 -16 -16C-22 -36 -20 -58 -6 -62Z', ORANGE, 3) +
      P('M-12 -58l-10 -10l14 2l2 -12l9 12l8 -8l1 13Z', CORAL, 2.8) + L('M10 -10q10 4 12 10M10 4q10 2 13 8M7 18q10 1 13 5', '#FFC27A', 4) +
      eye(6, -46, 8) + E(10, -32, 5, 3, CORAL) + C(41, -31, 2, K.ink()));
  }
  function octopus(x, y, s) { // shy, peeking out of a flower pot that stands on y
    var arm = 'M-30 -62C-56 -62 -62 -34 -46 -26M30 -62C56 -66 66 -44 54 -30';
    return G(x, y, s, P('M-38 -60C-42 -128 42 -128 38 -60Z', PURPLE, 3) + L('M-24 -102q7 -10 18 -11', LILAC, 4) +
      eye(-13, -80, 9) + eye(13, -80, 9) + E(-26, -68, 7, 4, PINK) + E(26, -68, 7, 4, PINK) + L('M-4 -67q4 -3 8 0', K.ink(), 2.4) +
      P('M-38 -52H38L28 0H-28Z', '#D9713F', 3) + R(-46, -64, 92, 17, '#EC8A52', 3, 4) + L(arm, K.ink(), 15) + L(arm, PURPLE, 9) +
      // one arm holds up to hide a cheek
      L('M-20 -50Q-36 -62 -28 -76', K.ink(), 14) + L('M-20 -50Q-36 -62 -28 -76', PURPLE, 8) + L('M-12 -36l24 0M-10 -22h20', '#FFC9A0', 3));
  }
  function teacup(x, y, s) { // sunk, tilted, with a lodger
    return G(x, y, s, fry(2, -40, 1.4, YEL) + L('M26 -30c22 -6 22 22 -4 18', K.ink(), 12) + L('M26 -30c22 -6 22 22 -4 18', W, 6) +
      P('M-30 -36H30C30 -10 18 2 0 2C-18 2 -30 -10 -30 -36Z', W, 3) + L('M-27 -24q9 8 18 0t18 0t18 0', CORAL, 4) + C(0, -10, 4, '#3E7BF0'), -9);
  }
  function castle(x, y, s) {
    function tower(tx, h) { return R(tx, -h, 28, h, '#E8D3EE', 3) + P('M' + (tx - 5) + ' ' + -h + 'L' + (tx + 14) + ' ' + (-h - 30) + 'L' + (tx + 33) + ' ' + -h + 'Z', CORAL, 3) + R(tx + 9, -h + 12, 10, 15, DEEP, 2, 5); }
    return G(x, y, s, R(-30, -46, 60, 46, '#D3B6DE', 3) + P('M-30 -46v-10h12v6h12v-6h12v6h12v-6h12v10Z', '#D3B6DE', 3) + tower(-54, 70) + tower(26, 90) +
      P('M-13 0V-18a13 13 0 0 1 26 0V0Z', DEEP, 2.6) + K.live('wag', L('M40 -120v-18', K.ink(), 2.5) + P('M40 -138l18 6l-18 7Z', YEL, 2.4)));
  }
  function clam(x, y, s) { // open, with a glowing yellow pearl
    var lid = 'M-44 -18C-56 -50 -34 -72 -18 -64C-12 -78 12 -78 18 -64C34 -72 56 -50 44 -18Z';
    return G(x, y, s, P(lid, PINK, 3) + L('M0 -20V-68M-14 -20L-24 -60M14 -20L24 -60', K.ink(), 2) + C(0, -23, 16, YEL, 3) + L('M-9 -27q2 -7 9 -9', W, 3.5) +
      P('M-48 -20Q-36 -10 -24 -20Q-12 -10 0 -20Q12 -10 24 -20Q36 -10 48 -20C44 4 20 4 0 4C-20 4 -44 4 -48 -20Z', CORAL, 3) +
      spark(-30, -44, 8, W) + spark(28, -36, 6, W));
  }
  // water line across the tank
  function surface(x1, x2, y, step) {
    var d = 'M' + x1 + ' ' + y, x;
    for (x = x1; x < x2; x += step) d += 'q' + step / 4 + ' ' + -step / 5 + ' ' + step / 2 + ' 0t' + step / 2 + ' 0';
    return d;
  }
  function catHead(x, y, s) { // only ears, eyes and nose peek over the water; y is the water line
    return G(x, y, s, P('M-52 14L-58 -52Q-52 -62 -24 -34Q0 -42 24 -34Q52 -62 58 -52L52 14Z', CAT, 3) +
      P('M-49 -46L-46 -22L-30 -33ZM49 -46L46 -22L30 -33Z', PINK, 2) + L('M-8 -37v10M2 -38v12M11 -36v9', CAT2, 4) +
      C(-21, -13, 12, '#D6F04A', 3) + C(21, -13, 12, '#D6F04A', 3) + E(-19, -11, 6, 9, K.ink()) + E(19, -11, 6, 9, K.ink()) +
      C(-16, -15, 2.5, W) + C(22, -15, 2.5, W) + P('M-6 3H6L0 9Z', PINK, 2) + L('M-34 2l-28 -5M-34 9l-27 4M34 2l28 -5M34 9l27 4', K.ink(), 2));
  }
  function paw(x, y, s) { // dips into the water from above
    return G(x, y, s, P('M-15 -80H15L17 -8C36 -4 34 26 18 24Q12 36 0 28Q-12 36 -18 24C-34 26 -36 -4 -17 -8Z', CAT, 3) +
      L('M-8 18v11M8 18v11', K.ink(), 2.6) + E(0, 8, 9, 7, PINK, 2) + L('M-14 -50h13M-14 -36h9', CAT2, 4));
  }

  return {
    id: 'aquarium', name: 'Magic aquarium',
    tokens: { wall: SEA, wallLine: SEA2, wallInk: DEEP, ink: DEEP, boardA: '#F0FAF7', boardB: '#DFF1EE',
      ghost: '#3F6F80', shutterA: PURPLE, shutterB: LILAC, junk: '#C98A52', junkEdge: '#EBC08C', solidA: '#D9AC5E',
      solidB: SAND, fog: '#F4FCFB', button: '#FFF8E8', buttonInk: DEEP, chosen: '#FFD83D', chosenInk: DEEP, dark: false },
    music: { bpm: 82, key: 58, scale: 'major', lead: 'glow', arp: true, seventh: true, // slow bubbles, a hum behind the glass
      chords: '1 3 4 2 1 3 4 5',
      melody: ['3 - - - 5 - 6 -', '7 - - 5 - - . .', "6 - - - 4 - 1' -", '6 - 4 - 2 - . .', "3 - - - 5 - 1' -", "2' - - 7 - - 5 -", "6 - 1' - 6 - 4 -", '5 - - - . . . .'],
      bass: 'r . . . . . . .', drums: '. . w . . . . w' },
    look: { frame: ORANGE, inside: '#EAFBF8', stripe: '#D5F2EF', sill: SAND, under: SAND2 },
    frame: 'round',
    awningHeight: 50,
    // the lower edge is a row of shells
    awningEdge: function (o) {
      var s = '', k, x, r = o.sw / 2, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'q0 ' + f(d * 0.7) + ' ' + f(-r * 0.6) + ' ' + f(d * 0.75) + 'q' + f(-r * 0.4) + ' ' + f(d * 0.55) + ' ' + f(-r * 0.8) + ' 0q' + f(-r * 0.6) + ' ' + f(-d * 0.05) + ' ' + f(-r * 0.6) + ' ' + f(-d * 0.75) + 'Z', o.col, o.ol) +
          L('M' + f(x + r) + ' ' + o.bh + 'v' + f(d * 0.7), K.ink(), 1.4);
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.1) + 'H' + (w - ol), FOAM, Math.max(1.5, h * 0.06));
      if (h >= 30) s += bubble(w * 0.87, h * 0.26, f(h * 0.1)) + bubble(w * 0.93, h * 0.45, f(h * 0.055));
      return s;
    },
    sillTop: function (x, sy, w) {
      return shell(x + 6, sy + 1, 0.55, PINK) + E(x + w - 9, sy - 3, 9, 5, STONE, 2) + E(x + w + 4, sy - 2, 6, 4, '#E8E1D2', 2);
    },
    // a dark porthole with weed curtains; somebody swims past behind the glass
    closed: function (x, y, w, h) {
      var cx = x + w / 2, cy = y + h * 0.54, r = Math.min(w, h) * 0.36, i = Math.round(x / 168);
      var cols = [YEL, PINK, GREEN2, ORANGE], s = R(x, y, w, h, PURPLE, 3, 16);
      s += C(cx, cy, r + 7, SAND, 3) + C(cx, cy, r, '#1C6F8C', 3);
      s += fish(f(cx + (i % 2 ? 4 : -4)), f(cy + 6), 0.85, cols[i & 3], CORAL, i & 3, i % 2 === 1);
      s += bubble(f(cx + r * 0.45), f(cy - r * 0.45), 5) + bubble(f(cx + r * 0.2), f(cy - r * 0.68), 3) + L('M' + f(cx - r * 0.75) + ' ' + f(cy - r * 0.2) + 'q' + f(r * 0.1) + ' ' + f(-r * 0.45) + ' ' + f(r * 0.5) + ' ' + f(-r * 0.55), W, 3);
      for (i = 0; i < 4; i++) s += C(cx + (i % 2 ? 1 : -1) * (r + 3.5) * 0.72, cy + (i < 2 ? -1 : 1) * (r + 3.5) * 0.72, 2.2, K.ink());
      return s + L('M' + (x + 12) + ' ' + (y + h - 10) + 'q10 -10 0 -22t0 -22', GREEN2, 6) + spark(x + w - 16, y + h - 20, 8);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SEA), x;
      s += R(-400, -400, 1520, 420, AIR) + P(surface(-24, 744, 28, 64) + 'V60H-24Z', SEA, 3) + L(surface(-24, 744, 37, 64), FOAM, 4);
      for (x = 40; x < 720; x += 168) s += L('M' + (x + 140) + ' 56L' + (x + 112) + ' 250', SEA2, 14);
      s += catHead(360, 36, 0.52);
      s += fish(30, 66, 0.55, YEL, ORANGE, 0) + school(196, 62, 0.55, PINK) + fish(522, 66, 0.55, LILAC, PURPLE, 1, true) + school(652, 66, 0.55, YEL, true);
      s += bubbles(192, 190, 0.8) + bubbles(360, 232, 0.7) + bubbles(528, 176, 0.8) + bubbles(16, 180, 0.8) + bubbles(704, 210, 0.8);
      s += spark(192, 108, 8) + spark(528, 100, 7) + spark(360, 82, 6, W);
      return s;
    },
    front: function () {
      var s = P('M-400 272Q-200 258 0 270Q180 258 360 270Q540 258 720 270Q900 258 1120 272V700H-400Z', SAND, 3);
      s += weed(14, 284, 130, GREEN, 0.9) + weed(34, 290, 80, GREEN2, 0.8) + weed(706, 286, 120, GREEN2, 0.9) + weed(360, 278, 56, GREEN, 0.6);
      s += coral(192, 284, 0.75, CORAL) + coral(528, 282, 0.65, PURPLE);
      s += octopus(96, 296, 0.62) + clam(360, 296, 0.68) + teacup(270, 290, 0.8) + castle(622, 292, 0.62) + shell(444, 292, 0.9, ORANGE);
      s += pebbles(2, 56, 295, 8) + pebbles(152, 240, 295, 7) + pebbles(470, 570, 294, 7) + pebbles(672, 730, 294, 8);
      return s;
    },
    backdrop: function () {
      var s = R(-10, -10, 1220, 80, AIR), x;
      s += P(surface(-30, 1230, 62, 120) + 'V810H-30Z', SEA, 3.5) + L(surface(-30, 1230, 78, 120), FOAM, 6);
      // slanting light in the water
      s += P('M150 90H230L130 640H70ZM960 90H1020L1130 620H1060Z', SEA2);
      // the cat from upstairs
      s += catHead(560, 70, 1.05) + paw(682, 68, 1) + L('M630 90q12 9 24 2M712 90q14 6 28 -4', FOAM, 4) + bubble(650, 122, 7) + bubble(722, 112, 4);
      // left side
      s += fish(92, 180, 1.7, ORANGE, YEL, 0) + fish(262, 290, 1.15, PINK, PURPLE, 1, true) + school(60, 330, 1.15, YEL) + fish(120, 440, 1.3, GREEN2, GREEN, 3) +
        fish(268, 150, 0.9, YEL, CORAL, 2) + bubbles(214, 420, 1.3) + bubbles(40, 280, 1);
      // right side
      s += jelly(1080, 205, 1.25) + seahorse(960, 370, 1.3) + fish(1110, 430, 1.5, PURPLE, PINK, 2, true) + school(890, 160, 1, ORANGE, true) +
        fish(930, 540, 1, CORAL, YEL, 3, true) + bubbles(880, 300, 1) + bubbles(1170, 340, 1.2);
      s += spark(318, 120, 14) + spark(190, 230, 10, W) + spark(890, 440, 12) + spark(1160, 130, 10, W) + spark(36, 530, 13) + spark(440, 108, 9, W) + spark(800, 112, 11);
      // the floor
      s += P('M-10 690Q150 650 330 708Q470 690 600 712Q760 692 880 708Q1050 650 1210 686V810H-10Z', SAND, 3.5);
      s += weed(34, 690, 260, GREEN, 1.5) + weed(78, 700, 170, GREEN2, 1.3) + weed(300, 712, 150, GREEN2, 1.1) + weed(1168, 690, 280, GREEN, 1.5) + weed(1120, 690, 160, GREEN2, 1.2) + weed(428, 710, 90, GREEN, 0.9) + weed(786, 712, 100, GREEN2, 0.9);
      s += coral(280, 724, 1.7, CORAL) + coral(1056, 704, 1.9, PINK) + coral(830, 728, 1, PURPLE);
      s += octopus(160, 752, 1.3) + castle(940, 748, 1.25) + teacup(478, 750, 1.3) + clam(600, 766, 1.25) + shell(716, 752, 1.7, ORANGE) + shell(372, 764, 1.3, LILAC) + shell(1090, 760, 1.4, YEL);
      s += bubble(540, 700, 9) + bubble(528, 672, 5) + fish(735, 702, 0.75, YEL, ORANGE, 0, true);
      s += pebbles(0, 1220, 790, 17) + pebbles(226, 260, 760, 11) + pebbles(786, 860, 764, 11);
      return s;
    },
    pet: { move: 'swim',
      draw: function () {
        var s = K.live('wag', P('M-26 4C-36 -4 -46 -22 -56 -20C-52 -6 -50 0 -46 6C-50 12 -54 22 -56 34C-42 34 -36 20 -26 14Z', PURPLE, 3) + L('M-46 -9l10 9M-46 23l10 -9', LILAC, 3));
        s += P('M-14 -20Q-14 -38 4 -30L6 -22Z', PURPLE, 3);
        s += E(4, 8, 36, 31, YEL, 3);
        s += P('M-17 -17Q-6 8 -17 33Q-25 27 -29 20Q-22 8 -29 -4Q-25 -12 -17 -17Z', ORANGE) + P('M-3 -22Q10 8 -3 38Q-7 37 -11 36Q0 8 -11 -20Z', ORANGE) + E(4, 8, 36, 31, 'none', 3);
        s += K.live('flap', P('M-6 18C-22 24 -20 40 -6 36C2 33 4 26 4 20Z', PURPLE, 3));
        s += C(21, 3, 10.5, W, 2.8) + C(24, 4, 6, K.ink()) + C(26.5, 1, 2.4, W) + L('M12 -11q8 -6 17 -1', K.ink(), 3);
        s += E(21, 20, 6.5, 4, CORAL) + P('M27 20Q34 32 40 15Q34 19 27 20Z', '#8E2F4A', 2.4);
        // the wizard hat
        s += P('M-14 -19Q-4 -44 -18 -56Q6 -56 14 -38L24 -20Q6 -28 -14 -19Z', '#4B55B8', 3) + P('M-18 -18Q4 -31 28 -18Q29 -13 24 -13Q4 -24 -15 -12Q-21 -13 -18 -18Z', '#4B55B8', 3);
        s += P('M3 -47L6 -41L12 -40L7.5 -36L9 -30L3 -33.5L-3 -30L-1.5 -36L-6 -40L0 -41Z', YEL, 2);
        s += bubble(-57, -32, 7) + bubble(-46, -46, 4.5) + bubble(52, -14, 4) + spark(44, -38, 8);
        return s;
      }
    },
    picture: function () {
      var s = R(1, 1, 158, 14, AIR) + P(surface(1, 145, 15, 48) + 'L159 15V95H1Z', SEA, 2.4);
      s += catHead(80, 20, 0.3) + jelly(132, 40, 0.42) + fish(32, 40, 0.75, ORANGE, YEL, 0) + fish(88, 46, 0.55, PINK, PURPLE, 1, true) + school(48, 63, 0.45, YEL);
      s += P('M1 82Q40 74 80 82Q120 74 159 82V95H1Z', SAND, 2.4) + weed(10, 86, 40, GREEN, 0.5) + weed(150, 88, 34, GREEN2, 0.5) + clam(80, 93, 0.45) + castle(128, 90, 0.34) + octopus(32, 93, 0.34) + bubbles(108, 66, 0.45);
      return s;
    },
    winnerBack: function () {
      return R(1, 1, 158, 14, AIR) + P(surface(1, 145, 15, 48) + 'L159 15V60H1Z', SEA) + L(surface(1, 145, 15, 48), K.ink(), 2.4) + catHead(80, 20, 0.3) +
        fish(22, 34, 0.45, ORANGE, YEL, 0) + fish(138, 34, 0.45, PINK, PURPLE, 1, true) + weed(10, 196, 130, GREEN, 0.6) + weed(151, 196, 110, GREEN2, 0.6) + bubbles(152, 72, 0.5);
    },
    winnerFront: function () {
      return P('M1.5 184Q40 176 80 184Q120 176 158.5 184V199H1.5Z', SAND, 2.4) + clam(80, 198, 0.42) + octopus(24, 198, 0.34) + castle(134, 196, 0.34) + pebbles(46, 62, 193, 4) + pebbles(100, 116, 193, 4);
    },
    // a wooden crate tangled in seaweed, a shell in the sender's colour on the front
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.1, '#C98A52', 0);
      K.rect(g, x + lw, y + u(0.2), s - 2 * lw, Math.max(1, u(0.05)), '#8F5A2E');
      K.rect(g, x + lw, y + u(0.76), s - 2 * lw, Math.max(1, u(0.05)), '#8F5A2E');
      // the shell
      g.beginPath();
      g.moveTo(x + u(0.38), y + u(0.86));
      g.lineTo(x + u(0.14), y + u(0.54));
      g.quadraticCurveTo(x + u(0.12), y + u(0.24), x + u(0.33), y + u(0.27));
      g.quadraticCurveTo(x + u(0.5), y + u(0.04), x + u(0.67), y + u(0.27));
      g.quadraticCurveTo(x + u(0.88), y + u(0.24), x + u(0.86), y + u(0.54));
      g.lineTo(x + u(0.62), y + u(0.86));
      g.closePath();
      g.fillStyle = color; g.fill();
      g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      // seaweed wrapped round one corner
      g.beginPath();
      g.moveTo(x + p, y + u(0.34));
      g.quadraticCurveTo(x + u(0.3), y + u(0.3), x + u(0.34), y + p);
      g.lineWidth = Math.max(2, u(0.13)); g.strokeStyle = GREEN2; g.stroke();
      K.box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.52), u(0.4));
    },
    // a ledge of sand with pebbles and a small shell now and then
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      K.rect(g, x, y, s, u(0.4), SAND);
      K.box2(g, x + u(a ? 0.56 : 0.08), y + u(0.54), u(0.36), u(0.26), u(0.12), a ? STONE : '#E8E1D2', 0);
      K.box2(g, x + u(a ? 0.14 : 0.62), y + u(a ? 0.66 : 0.6), u(0.24), u(0.2), u(0.1), STONE2, 0);
      if (a) {
        K.poly(g, [x + u(0.32), y + u(0.44), x + u(0.16), y + u(0.24), x + u(0.3), y + u(0.14), x + u(0.42), y + u(0.2), x + u(0.48), y + u(0.3), x + u(0.38), y + u(0.44)], PINK);
      } else K.dot(g, x + u(0.6), y + u(0.24), s * 0.07, W);
    }
  };
});
