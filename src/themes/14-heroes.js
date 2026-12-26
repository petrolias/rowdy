/* Hero rooftops: the neighbours pinned on the bath towels and are now saving teddies between naps. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', CREAM = '#FFF3DC', NAVY = '#14213D', SUNNY = '#FFD23F', SUN2 = '#FFC41F';
  var TEAL = '#2EB5A8', PEACH = '#FFB08A', LILAC = '#B79BEA', LIME = '#BCE04E', PINK = '#F472A8', MUST = '#E3A51C';
  var BRICK = '#E98A62', BRICK2 = '#CC6A47', TILE = '#8E6BBF', TILE2 = '#B79BEA', STEEL = '#C3CFDA', STEEL2 = '#8D9DB0',
    FUR = '#FFF3DC', PATCH = '#A7ADBF', WOOD = '#B9824F';
  var DUOS = [[TEAL, PEACH], [LILAC, LIME], [PINK, MUST]];

  // a comic pop, no words
  function burst(x, y, r, col, col2) {
    function spikes(a, b) {
      var d = '', k, q, t;
      for (k = 0; k < 24; k++) {
        q = k % 2 ? b : a * (k % 4 ? 0.86 : 1); t = k * Math.PI / 12;
        d += (k ? 'L' : 'M') + K.n(x + q * Math.cos(t)) + ' ' + K.n(y + q * Math.sin(t));
      }
      return d + 'Z';
    }
    return P(spikes(r, r * 0.66), col, 3) + (col2 ? P(spikes(r * 0.56, r * 0.38), col2, 0) : '');
  }
  function dots(x, y, cols, rows, gap, r, col) { // halftone: rows of shrinking dots
    var s = '', i, j;
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) s += C(x + i * gap + (j % 2) * gap / 2, y + j * gap, r * (1 - j / (rows + 0.6)), col);
    return s;
  }
  function cloud(x, y, s) {
    return G(x, y, s, P('M-58 18C-78 16 -74 -10 -50 -8C-50 -32 -16 -38 -4 -20C8 -44 48 -36 46 -10C74 -14 78 18 54 18Z', W, 3));
  }
  function heart(x, y, s, col) { return G(x, y, s, P('M0 8C-16 -2 -10 -14 0 -6C10 -14 16 -2 0 8Z', col, 2.4)); }
  function egg(x, y, s) { return G(x, y, s, P('M-9 -2C-8 -11 6 -10 8 -4C13 3 6 10 -1 7C-9 10 -13 4 -9 -2Z', W, 2) + C(0, -1, 4, '#FFB01F', 1.6)); }
  function mask(x, y, s, col, open) { // round eye mask
    return G(x, y, s, P('M-22 -2C-22 -13 -8 -12 0 -7C8 -12 22 -13 22 -2C22 10 7 11 0 4C-7 11 -22 10 -22 -2Z', col, 3) +
      E(-10, -1, 5.5, 5, open || CREAM, 2) + E(10, -1, 5.5, 5, open || CREAM, 2));
  }
  // a cape hanging from y downwards, 60 wide and 66 long at s = 1. kind: 0 dots, 1 checks, 2 tea-towel stripes
  function cape(x, y, s, duo, kind) {
    var a = duo[0], b = duo[1], d = 'M-18 0H18L30 62Q20 70 10 63Q0 71 -10 63Q-20 70 -30 62Z', t = P(d, a), i, j;
    if (kind === 0) {
      var at = [[-9, 12], [9, 14], [0, 30], [-17, 34], [17, 36], [-9, 50], [11, 52]];
      for (i = 0; i < at.length; i++) t += C(at[i][0], at[i][1], 4.6, b);
    } else if (kind === 1) {
      for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) if ((i + j) % 2) t += R(-20 + i * 10, 2 + j * 15, 10, 15, b);
    } else {
      t += P('M-21 14H21L23 24H-23ZM-25 38H25L27 48H-27Z', b) + L('M-22 29H22M-26 53H26', b, 3);
    }
    return G(x, y, s, t + L(d, K.ink(), 3));
  }
  function peg(x, y) { return R(x - 4, y - 9, 8, 17, WOOD, 2.2, 3); }
  // washing line with capes and odd things drying
  function line(x1, x2, y, sag, n, s) {
    var t = L('M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + sag * 2) + ' ' + x2 + ' ' + y, K.ink(), 3), i, u, px, py;
    for (i = 0; i < n; i++) {
      u = (i + 0.5) / n; px = x1 + (x2 - x1) * u; py = y + 4 * sag * u * (1 - u);
      if (i % 4 === 3) t += mask(px, py + 16 * s, s, DUOS[i % 3][0], SUNNY) + peg(px - 16 * s, py + 3) + peg(px + 16 * s, py + 3);
      else t += cape(px, py, s, DUOS[i % 3], i % 3) + peg(px - 14 * s, py + 1) + peg(px + 14 * s, py + 1);
    }
    return t;
  }
  function chimney(x, y, w, h) { // stands on y
    return R(x, y - h, w, h, BRICK, 3) + L('M' + x + ' ' + (y - h * 0.66) + 'h' + w + 'M' + x + ' ' + (y - h * 0.33) + 'h' + w +
      'M' + (x + w / 2) + ' ' + (y - h) + 'v' + h * 0.34 + 'M' + (x + w / 2) + ' ' + (y - h * 0.33) + 'v' + h * 0.33, BRICK2, 3) + R(x - 5, y - h - 10, w + 10, 13, BRICK2, 3, 3);
  }
  function tank(x, y, s) { // water tank on legs, feet at y
    return G(x, y, s, L('M-30 0L-24 -34M30 0L24 -34M-27 -17L27 -30M27 -17L-27 -30', K.ink(), 5) + R(-38, -96, 76, 62, STEEL, 3, 6) +
      L('M-37 -78H37M-37 -54H37', STEEL2, 5) + L('M-28 -90v50', W, 5) + P('M-42 -96Q0 -130 42 -96Z', TILE, 3) + C(0, -115, 5, MUST, 2.5));
  }
  function ledge(x, y, w, h, col) { // a house front with a tiled lip
    var s = R(x, y, w, h, col, 3), i;
    for (i = x; i < x + w - 4; i += 28) s += P('M' + i + ' ' + (y + 14) + 'a14 12 0 0 0 ' + Math.min(28, x + w - i) + ' 0Z', TILE, 2.6);
    return s + R(x - 3, y - 4, w + 6, 18, TILE, 3, 4) + L('M' + (x + 6) + ' ' + (y + 1) + 'H' + (x + w - 8), TILE2, 3);
  }
  function pane(x, y) { return R(x, y, 44, 52, CREAM, 3, 6) + L('M' + (x + 22) + ' ' + y + 'v52M' + x + ' ' + (y + 26) + 'h44', K.ink(), 2.5); }
  function catOnRoof(x, y, s) { // sits on y, wearing a mask
    var k = K.ink();
    return G(x, y, s, K.live('wag', L('M22 -10C52 -6 52 -36 40 -46', k, 14) + L('M22 -10C52 -6 52 -36 40 -46', PATCH, 8)) +
      E(2, -22, 27, 23, FUR, 3) + P('M-26 -52L-30 -82L-10 -70Q0 -74 10 -70L30 -82L26 -52C28 -28 -28 -28 -26 -52Z', FUR, 3) +
      P('M11 -70L27 -78L25 -58Z', PATCH) + mask(0, -55, 0.94, PINK, W) + C(-9, -56, 3, k) + C(9, -56, 3, k) +
      P('M-3 -45H3L0 -41Z', PINK, 1.6) + L('M0 -41q-4 5 -8 2M0 -41q4 5 8 2', k, 2) + E(-12, -2, 9, 6, FUR, 2.6) + E(14, -2, 9, 6, FUR, 2.6));
  }
  function duck(x, y, s) { // stands on y, tiny cape
    var k = K.ink();
    return G(x, y, s, P('M-6 -34Q-34 -36 -48 -8Q-38 -12 -34 -4Q-24 -12 -18 -8L2 -22Z', TEAL, 2.8) + C(-30, -14, 3, PEACH) + C(-18, -22, 3, PEACH) +
      P('M-24 -28C-32 4 26 8 28 -18L32 -34L14 -26Z', SUNNY, 3) + C(6, -42, 17, SUNNY, 3) + P('M19 -44q18 -2 18 5q-8 7 -19 2Z', '#F2882E', 2.6) +
      C(11, -46, 3, k) + C(12, -47, 1, W) + L('M-8 -16q10 9 20 0', MUST, 3) + L('M-6 -30q10 7 20 1', k, 3));
  }
  function teddy(x, y, s) {
    var k = K.ink(), c = '#C98F5E';
    return G(x, y, s, C(-11, -38, 7, c, 2.6) + C(11, -38, 7, c, 2.6) + E(0, -6, 14, 15, c, 2.8) + C(0, -28, 14, c, 2.8) + E(0, -23, 7, 5, CREAM, 1.8) +
      C(-5, -31, 2.2, k) + C(5, -31, 2.2, k) + C(0, -25, 2.2, k) + L('M-13 -8l-9 -12M13 -8l9 -12', k, 9) + L('M-13 -8l-9 -12M13 -8l9 -12', c, 4));
  }
  function face(x, y, mood) {
    var k = K.ink();
    return E(x - 10, y, 7, 9, W, 2.4) + E(x + 10, y, 7, 9, W, 2.4) + C(x - 8, y + 1, 3.6, k) + C(x + 12, y + 1, 3.6, k) +
      C(x - 7, y - 1, 1.2, W) + C(x + 13, y - 1, 1.2, W) + E(x - 18, y + 13, 6, 3.5, PINK) + E(x + 20, y + 13, 6, 3.5, PINK) +
      (mood ? P('M' + (x - 6) + ' ' + (y + 13) + 'q7 12 14 0Z', k, 2) : L('M' + (x - 5) + ' ' + (y + 15) + 'q6 6 12 0', k, 2.6));
  }
  function limb(d) { return L(d, K.ink(), 8); }
  function glove(x, y, col, rot) { // washing-up glove
    return G(x, y, 1, P('M-7 12V0C-14 -4 -12 -12 -6 -7V-14C-6 -19 1 -19 1 -14V-10C2 -17 9 -16 8 -10V-6C10 -11 15 -8 13 -3L8 12Z', col, 2.6) + R(-9, 10, 19, 7, col, 2.4, 3), rot);
  }
  function mitt(x, y, rot) { // oven glove
    return G(x, y, 1, P('M-10 12V-4C-10 -18 12 -18 11 -4C18 -10 22 0 11 6V12Z', PINK, 2.6) + L('M-7 -4l12 12M5 -6l-12 14', MUST, 2) + R(-11, 10, 23, 8, MUST, 2.4, 3), rot);
  }
  function pan(x, y, rot) { // frying pan shield with a fried egg
    return G(x, y, 1, R(-5, 20, 10, 30, NAVY, 2.5, 4) + C(0, 0, 25, '#4A5570', 3) + C(0, 0, 18, '#69769A') + egg(0, 1, 1.35) + L('M-18 -10q6 -10 16 -11', W, 3), rot);
  }
  function colander(x, y) { // helmet
    var s = P('M-36 2C-36 -44 36 -44 36 2Z', STEEL, 3), at = [[-20, -12], [-7, -19], [8, -19], [21, -12], [-12, -6], [1, -8], [14, -6]], i;
    for (i = 0; i < at.length; i++) s += C(at[i][0], at[i][1], 2.8, K.ink());
    return G(x, y, 1, L('M-9 -30q9 -14 18 0', K.ink(), 6) + s + R(-42, -2, 84, 9, STEEL2, 3, 4) + L('M-28 -20q8 -10 18 -12', W, 3));
  }
  function mop(x, y) {
    var s = R(-4, -70, 8, 118, WOOD, 2.5, 3), i, d;
    for (i = -3; i <= 3; i++) { d = 'M0 -74q' + i * 9 + ' -10 ' + i * 8 + ' ' + (18 - Math.abs(i) * 2); s += L(d, K.ink(), 10) + L(d, W, 5); }
    return G(x, y, 1, s + R(-9, -78, 18, 10, TEAL, 2.5, 3));
  }
  // a neighbour in costume, feet at y. kind 0: colander and pan. kind 1: mop and oven gloves
  function kid(x, y, s, kind) {
    var body = kind ? LILAC : PEACH, t = limb('M-14 -20L-18 -3M14 -20L18 -3');
    t += cape(kind ? 4 : -4, -68, 1.04, DUOS[kind ? 2 : 1], kind ? 1 : 0);
    t += E(-20, -1, 12, 7, kind ? TEAL : LILAC, 2.8) + E(20, -1, 12, 7, kind ? TEAL : LILAC, 2.8);
    t += P('M-30 -30C-34 -86 34 -86 30 -30C28 -10 -28 -10 -30 -30Z', body, 3.2) + face(0, -58, true);
    t += kind ? heart(0, -27, 1, PINK) : G(0, -26, 1, P('M-6 -9H3V1L9 5Q11 11 4 11L-6 4Z', TEAL, 2.2) + L('M-6 -5H3', W, 2));
    if (kind) t += mop(46, -46) + limb('M26 -40Q38 -30 45 -34') + mitt(46, -35, 10) + limb('M-28 -40Q-46 -40 -46 -58') + mitt(-46, -66, -10) +
      P('M-24 -74Q0 -92 24 -74Q0 -82 -24 -74Z', TEAL, 2.6);
    else t += limb('M27 -40Q44 -40 46 -62') + glove(46, -74, LIME, 14) + limb('M-28 -40Q-38 -36 -42 -36') + pan(-50, -38, -12) + glove(-36, -30, LIME, -70) + colander(0, -76);
    return G(x, y, s, t);
  }
  // flying neighbour: towel cape and an umbrella, centred on 0,0
  function flyer(x, y, s) {
    var t = K.live('wag', P('M-4 -8Q-48 -30 -86 -10Q-74 -2 -84 10Q-70 12 -74 26Q-36 14 0 14Z', PINK, 3) + L('M-66 -12L-58 16M-48 -16L-40 14', CREAM, 6) + L('M-30 -15L-24 13', MUST, 6));
    t += limb('M-18 18L-44 34M-4 26L-22 46') + E(-47, 36, 9, 7, TEAL, 2.6) + E(-25, 48, 9, 7, TEAL, 2.6);
    t += E(2, 6, 28, 26, LIME, 3.2) + face(7, -1, true) + mask(7, -2, 1.05, LILAC, W) + C(-1, -2, 3.4, K.ink()) + C(17, -2, 3.4, K.ink());
    t += L('M42 -4V-52', K.ink(), 4) + P('M4 -48C10 -86 74 -86 80 -48Q67 -58 55 -48Q42 -58 29 -48Q17 -58 4 -48Z', TEAL, 3) + P('M29 -48C30 -68 36 -76 42 -77C48 -76 54 -68 55 -48Q42 -58 29 -48Z', PEACH, 2.4) +
      limb('M24 12Q36 8 41 -4') + glove(42, -6, PINK, 0);
    return G(x, y, s, t);
  }
  // the flower pot to the rescue, teddy held up high, feet at y
  function potHero(x, y, s) {
    var t = cape(-14, -52, 0.85, DUOS[0], 2) + limb('M-12 -12L-18 -1M12 -12L18 -1');
    t += L('M-8 -54q-6 -20 -22 -20', '#3F8F4E', 4) + E(-30, -76, 9, 6, LIME, 2.4) + C(-4, -72, 7, PINK, 2.4) + C(-4, -72, 2.5, SUNNY) + L('M-4 -54v-12', '#3F8F4E', 4);
    t += P('M-26 -50H26L18 -10H-18Z', BRICK, 3) + R(-30, -58, 60, 12, BRICK2, 3, 3) + face(0, -36, false) +
      limb('M22 -32Q42 -30 44 -52') + teddy(46, -54, 0.9) + C(44, -52, 5.5, W, 2.5) + limb('M-22 -32l-14 8') + C(-37, -23, 5.5, W, 2.5);
    return G(x, y, s, t);
  }
  function plane(x, y, s) {
    return G(x, y, s, L('M-40 8q-30 14 -52 -2', K.ink(), 2.5, ' stroke-dasharray="2 9"') + P('M-32 -4L34 -18L-4 20L-10 6Z', W, 3) + P('M-10 6L34 -18L-18 2Z', STEEL, 3));
  }

  return {
    id: 'heroes', name: 'Hero rooftops',
    tokens: { wall: SUNNY, wallLine: SUN2, wallInk: NAVY, ink: NAVY, boardA: '#FFF9EA', boardB: '#FBEFD2',
      ghost: '#5C5A86', shutterA: TEAL, shutterB: PEACH, junk: PEACH, junkEdge: '#FFD6C2', solidA: '#5E478A',
      solidB: TILE, fog: '#FFFBF0', button: '#FFF9EA', buttonInk: NAVY, chosen: TEAL, chosenInk: NAVY, dark: false },
    music: { bpm: 126, key: 60, scale: 'major', lead: 'brass', // brave until dinner time
      chords: '1 4 1 5 1 4 5 1',
      melody: ['1 . 3 5 . 5 . .', '6 . 5 4 . 6 . .', '5 . 3 1 . 3 5 .', '2 - - . 5, 6, 7, .', '1 . 1 3 6 . 5 .', "4 . 6 1' . 1' 6 .", '7 . 5 . 2 . 4 .', "1 - . 5 1' . . ."],
      bass: 'r . r f r . f .', comp: '. . x . . . x .', drums: 'k h s k k h s h' },
    look: { frame: TEAL, inside: '#FFF6DF', stripe: '#FFEDC0', sill: PEACH, under: BRICK2 },
    awningHeight: 50,
    // a tiny mask pinned on the awning
    awningTop: function (w, h, ol) {
      var k = Math.max(0.22, Math.min(h / 110, 0.5));
      return mask(w * 0.86, 12 * k + 2, k, ol > 2 ? PINK : LILAC, CREAM);
    },
    // tea towels drawn shut, a mask pinned in the middle
    closed: function (x, y, w, h) {
      var s = R(x, y, w, h, CREAM, 3), i, half = w / 2;
      for (i = 0; i < 2; i++) {
        var sx = x + i * half;
        s += R(sx + 10, y + 1, 9, h - 2, i ? PINK : TEAL) + R(sx + half - 19, y + 1, 9, h - 2, i ? PINK : TEAL) +
          R(sx + 1, y + h - 36, half - 2, 9, i ? MUST : PEACH) + R(sx + 1, y + h - 22, half - 2, 4, i ? MUST : PEACH);
      }
      return s + L('M' + (x + half) + ' ' + y + 'v' + h, K.ink(), 3) + mask(x + half, y + h * 0.48, 1.2, LILAC, CREAM) + peg(x + half, y + h * 0.48 - 8);
    },
    // checked tea-towel curtains tied back, and a little cape drying on the sill
    sillTop: function (x, sy, w) {
      var i = Math.round((x - 44) / 168), top = sy - 137, duo = DUOS[((i % 3) + 3) % 3], s = '', k, d, ex, dir;
      for (k = 0; k < 2; k++) {
        ex = k ? x + w : x; dir = k ? -1 : 1;
        d = 'M' + ex + ' ' + top + 'h' + dir * 22 + 'Q' + (ex + dir * 18) + ' ' + (top + 56) + ' ' + (ex + dir * 7) + ' ' + (top + 84) + 'L' + (ex + dir * 17) + ' ' + (sy - 2) + 'H' + ex + 'Z';
        s += P(d, duo[0], 2.6) + L('M' + (ex + dir * 6) + ' ' + (top + 4) + 'v68', duo[1], 4) + R(k ? ex - 11 : ex, top + 80, 11, 8, duo[1], 2, 2);
      }
      return s + cape(x + (i % 2 ? w - 30 : 30), sy + 4, 0.42, DUOS[(((i + 1) % 3) + 3) % 3], (i + 3) % 3) + peg(x + (i % 2 ? w - 30 : 30), sy + 5);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SUNNY), x, k;
      for (k = 0; k < 6; k++) s += dots(k * 140 - 20, 52, 4, 4, 13, 4, SUN2);
      // roof tiles along the top
      s += R(-400, -400, 1520, 418, TILE, 3);
      for (x = -16; x < 730; x += 32) s += P('M' + x + ' 18a16 13 0 0 0 32 0Z', TILE, 3);
      s += L('M0 8H720', TILE2, 4) + L('M0 40Q360 56 720 40', K.ink(), 2);
      for (k = 0; k < 8; k++) s += cape(20 + k * 97, 44 + (k === 0 || k === 7 ? -2 : 4), 0.36, DUOS[k % 3], k % 3);
      // little masks on hooks between the windows
      var mx = [20, 192, 360, 528, 700];
      for (k = 0; k < 5; k++) s += L('M' + mx[k] + ' 126v12', K.ink(), 2.5) + C(mx[k], 125, 3, K.ink()) + mask(mx[k], 147, 0.48, DUOS[k % 3][0], SUNNY);
      return s;
    },
    front: function () {
      var s = ledge(-400, 270, 1520, 300, BRICK);
      s += chimney(4, 268, 30, 40) + catOnRoof(196, 270, 0.6) + tank(708, 270, 0.55);
      s += duck(362, 290, 0.75) + teddy(528, 286, 0.8) + burst(104, 280, 17, PINK, W) + burst(618, 280, 17, TEAL, W) + plane(456, 282, 0.55) + egg(274, 281, 1.3);
      return s;
    },
    backdrop: function () {
      var s = '', k;
      // calm middle, pale pop dots
      s += dots(24, 130, 7, 5, 26, 8, SUN2) + dots(1020, 140, 7, 5, 26, 8, SUN2) + dots(430, 160, 4, 3, 24, 6, SUN2) + dots(690, 600, 4, 3, 24, 6, SUN2);
      s += cloud(150, 150, 1) + cloud(1075, 215, 0.9) + cloud(300, 370, 0.55) + cloud(930, 420, 0.6);
      // washing line across the top
      s += line(-10, 400, 16, 16, 4, 0.9) + line(400, 800, 16, 12, 5, 0.82) + line(800, 1210, 16, 16, 4, 0.9) + peg(400, 17) + peg(800, 17);
      // flying neighbour and paper plane
      s += flyer(190, 250, 1.25) + plane(945, 160, 1.1) + burst(1130, 130, 38, PINK, W) + burst(52, 385, 30, TEAL, W);
      // left houses
      s += chimney(34, 520, 46, 74) + catOnRoof(150, 516, 1.15) + ledge(-10, 520, 250, 300, BRICK) + pane(30, 560) + pane(140, 560);
      s += kid(272, 660, 1.1, 0) + ledge(204, 662, 140, 160, LILAC) + pane(250, 700);
      // right houses
      s += tank(1140, 470, 1.15) + potHero(994, 468, 1.3) + ledge(930, 470, 280, 340, TEAL) + pane(970, 520) + pane(1110, 520);
      s += chimney(1150, 660, 36, 54) + kid(918, 660, 1.1, 1) + ledge(860, 662, 140, 160, PEACH) + pane(908, 700) + ledge(1090, 650, 120, 170, BRICK);
      // the near roof along the bottom
      s += burst(742, 706, 44, PINK, W);
      s += ledge(-10, 750, 1220, 70, BRICK);
      for (k = 0; k < 9; k++) s += R(30 + k * 145, 778, 50, 14, BRICK2, 2.5, 3);
      s += chimney(400, 750, 34, 46) + duck(540, 752, 1.5) + potHero(658, 750, 0.95) + teddy(478, 750, 1.1) + catOnRoof(752, 752, 0.8) + tank(100, 750, 0.85) + plane(330, 716, 0.8) + burst(1045, 710, 30, LIME, W);
      return s;
    },
    picture: function () {
      var s = dots(8, 40, 4, 3, 11, 3.4, SUN2) + line(-4, 164, 6, 4, 5, 0.34);
      s += ledge(1, 80, 158, 15, BRICK) + kid(46, 80, 0.56, 0) + flyer(114, 48, 0.5) + duck(130, 82, 0.55) + burst(98, 76, 9, PINK, W);
      return s;
    },
    winnerBack: function () {
      return burst(80, 110, 92, SUN2) + line(-2, 162, 6, 6, 5, 0.34);
    },
    winnerFront: function () {
      return ledge(1.5, 185, 157, 14, BRICK) + duck(132, 188, 0.62) + teddy(30, 187, 0.62) + burst(80, 188, 9, PINK, W);
    },
    // a lunch box with a cape knotted round it in the sender's colour
    junk: function (g, x, y, s, color, path, u, lw) {
      var k = K.ink(), p = lw / 2, th = Math.max(1, lw * 0.7);
      K.box2(g, x + p, y + u(0.1), s - lw, s - u(0.1) - p, s * 0.18, PEACH, lw, k);
      K.box2(g, x + u(0.32), y + p, u(0.36), u(0.16), s * 0.06, TEAL, th, k);
      K.box2(g, x + p, y + u(0.36), s - lw, u(0.36), 0, color, th, k);
      K.rect(g, x + lw, y + u(0.24), s - 2 * lw, Math.max(1, u(0.05)), k); // the lid
      if (s >= 20) {
        g.lineWidth = th; g.strokeStyle = k;
        [-1, 1].forEach(function (d) {
          K.poly(g, [x + u(0.5), y + u(0.68), x + u(0.5 + d * 0.34), y + u(0.93), x + u(0.5 + d * 0.12), y + u(0.95)], color); g.stroke();
        });
        K.box2(g, x + u(0.28), y + u(0.32), u(0.44), u(0.44), s * 0.13, color, th, k);
        K.mark(g, path, color, x + s / 2, y + u(0.54), u(0.38));
      } else {
        K.box2(g, x + u(0.32), y + u(0.34), u(0.36), u(0.4), s * 0.15, color, 1, k);
      }
    },
    // roof tiles
    solid: function (g, x, y, s, col, u, lw) {
      var k = K.ink(), th = Math.max(1, lw * 0.6), i;
      function tile(cx, cy, r, fill) {
        g.beginPath(); g.arc(cx, cy, r, 0, Math.PI); g.closePath(); g.fillStyle = fill; g.fill();
        g.lineWidth = th; g.strokeStyle = k; g.stroke();
      }
      for (i = 0; i < 2; i++) tile(x + u(0.25 + i * 0.5), y + u(0.55), u(0.25), (col + i) % 2 ? TILE : TILE2);
      tile(x + u(0.5), y + u(0.2), u(0.25), (col | 0) % 2 ? TILE2 : TILE);
      if (s >= 15) K.rect(g, x + u(0.14), y + u(0.62), u(0.16), Math.max(1, u(0.07)), W);
    },
    pet: { move: 'fly', draw: function () {
      var k = K.ink(), s = '';
      // checked tea-towel cape, waving behind
      var d = 'M2 -6C-18 -24 -38 -6 -66 -22Q-58 -6 -68 4Q-56 12 -62 30C-40 18 -22 32 4 18Z';
      s += K.live('wag', P(d, TEAL) +
        P('M-12 -13Q-20 -11 -27 -12L-27 3L-12 2ZM-42 -12L-55 -17L-55 -1L-42 1ZM-27 3L-42 1L-42 18Q-34 20 -27 22ZM-55 -1L-65 -1L-57 12L-55 13ZM-12 2L2 3L2 17L-12 21ZM-55 13L-59 25L-55 23Z', PEACH) + L(d, k, 3.2));
      // tail and back legs
      s += L('M-24 22C-46 30 -52 14 -44 6', k, 15) + L('M-24 22C-46 30 -52 14 -44 6', PATCH, 9);
      s += G(-22, 30, 1, E(0, 0, 13, 8, FUR, 3), -25);
      // body
      s += E(-4, 16, 28, 20, FUR, 3.2) + P('M-24 4C-14 -4 -2 -3 2 2C-4 12 -16 14 -28 12Z', PATCH);
      s += G(-2, 35, 1, E(0, 0, 12, 7, FUR, 3), -12);
      // head
      s += P('M-1 -18L-2 -46L18 -33Q27 -35 36 -33L52 -46L53 -18C62 22 -10 24 -1 -18Z', FUR, 3.4);
      s += P('M3 -38L13 -31L4 -23ZM49 -38L41 -31L49 -23Z', PINK, 1.6) + P('M18 -32Q27 -34 34 -32Q31 -23 26 -22Q21 -24 18 -32Z', PATCH);
      s += P('M1 -18C2 -28 18 -26 27 -20C36 -26 52 -28 53 -18C55 -3 36 0 27 -8C18 0 0 -3 1 -18Z', LILAC, 2.8);
      s += E(15, -15, 7.5, 8, W, 2) + E(40, -15, 7.5, 8, W, 2) + C(17, -14, 4.8, k) + C(42, -14, 4.8, k) + C(19, -16.5, 1.8, W) + C(44, -16.5, 1.8, W);
      s += E(8, 1, 6, 3.6, PINK) + E(48, 1, 5, 3.6, PINK) + P('M25 -3H33L29 2Z', PINK, 2) + P('M22 5Q29 8 37 5Q34 15 29 15Q24 14 22 5Z', '#B3405F', 2.4);
      s += L('M10 6L-3 7M11 10L0 15M49 6L60 5M48 10L58 15', k, 1.8);
      // the paw stretched ahead
      s += L('M16 24Q34 28 52 19', k, 17) + L('M16 24Q34 28 52 19', FUR, 11) + C(56, 17, 9, FUR, 3) + L('M60 12l4 2M62 18h4', k, 1.8);
      return s;
    } }
  };
});
