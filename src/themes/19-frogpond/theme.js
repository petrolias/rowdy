/* Frog pond: the whole block floats among the lily pads, and everybody has something to do but the heron. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', POND = '#7FD0B0', POND2 = '#70C3A3', INK = '#0C2E22', SKY = '#DFF6FF', PAD = '#4FA84F', PAD2 = '#2F8547',
    FROG = '#8ED63F', FROG2 = '#4DBB6A', FROG3 = '#B7D93A', BELLY = '#F4F7B0', PINK = '#F58FB8', PINK2 = '#FFD0E2', YEL = '#FFD83D',
    ORANGE = '#F39A34', RED = '#E8584F', BROWN = '#9B6436', WOOD = '#D99A55', STONE = '#9FB3B0', STONE2 = '#738C8A', BLUE = '#4FA9E0';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.2, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.42, y - r * 0.2, r * 0.2, W); }
  function cheeks(x, y, d, r) { return E(x - d, y, r, r * 0.65, PINK) + E(x + d, y, r, r * 0.65, PINK); }
  function ripple(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w / 2 + ' 8 ' + w + ' 0t' + w + ' 0', '#D9FAEC', 3.5); }
  function pad(x, y, rx, col) { // lily leaf with a notch
    var ry = f(rx * 0.3);
    return P('M' + x + ' ' + y + 'L' + f(x + rx * 0.5) + ' ' + f(y - ry * 0.87) + 'A' + rx + ' ' + ry + ' 0 1 0 ' + f(x + rx * 0.92) + ' ' + f(y - ry * 0.4) + 'Z', col || PAD, 3) +
      L('M' + x + ' ' + y + 'l' + f(-rx * 0.65) + ' ' + f(-ry * 0.3) + 'M' + x + ' ' + y + 'l' + f(-rx * 0.4) + ' ' + f(ry * 0.6) + 'M' + x + ' ' + y + 'l' + f(rx * 0.55) + ' ' + f(ry * 0.45), PAD2, 2.5);
  }
  function lily(x, y, s, col) {
    var c = col || PINK;
    return G(x, y, s, P('M-4 0Q-30 -2 -30 -18Q-14 -18 -4 0ZM4 0Q30 -2 30 -18Q14 -18 4 0Z', c, 2.5) + P('M-6 0Q-24 -18 -14 -30Q-2 -20 -2 0ZM6 0Q24 -18 14 -30Q2 -20 2 0Z', PINK2, 2.5) +
      P('M0 2Q-14 -20 0 -36Q14 -20 0 2Z', c, 2.5) + E(0, -2, 9, 5, YEL, 2));
  }
  // a sitting frog, stands on y. mood: 0 grin, 1 sleepy, 2 surprised, 3 giggling
  function frog(x, y, s, col, mood, extra, flip) {
    var o = E(-28, -10, 16, 11, col, 3) + E(28, -10, 16, 11, col, 3) + E(0, -27, 34, 27, col, 3) + E(0, -18, 21, 17, BELLY) +
      C(-17, -52, 15, col, 3) + C(17, -52, 15, col, 3) + E(0, -42, 31, 17, col);
    if (mood === 1) o += L('M-25 -53q8 7 16 0M9 -53q8 7 16 0', K.ink(), 3) + L('M-9 -34q9 5 18 0', K.ink(), 3);
    else if (mood === 3) o += L('M-25 -50q8 -10 16 0M9 -50q8 -10 16 0', K.ink(), 3) + P('M-15 -38Q0 -14 15 -38Z', RED, 2.6);
    else {
      o += eye(-17, -53, 10) + eye(17, -53, 10);
      o += mood === 2 ? E(0, -33, 6, 8, '#8E2F4A', 2.6) : L('M-16 -38q16 14 32 0', K.ink(), 3);
    }
    o += cheeks(0, -37, 23, 6) + L('M-12 -10v9h-7M-12 -1h6M12 -10v9h7M12 -1h-6', K.ink(), 3) + (extra || '');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + o + '</g>';
  }
  function banjo(x, y, s) {
    return frog(x, y, s, FROG2, 3, G(4, -16, 1, L('M0 0L46 -30', K.ink(), 11) + L('M0 0L46 -30', BROWN, 6) + R(42, -38, 14, 11, BROWN, 2.5, 3) + C(-4, 4, 17, WOOD, 3) + C(-4, 4, 11, '#FFF3D6', 2) + L('M-9 7L44 -28', K.ink(), 1.5)) +
      K.live('wag', E(-4, -10, 9, 7, FROG2, 2.6))) + note(x + 44 * s, y - 78 * s, s) + note(x - 48 * s, y - 62 * s, s * 0.8);
  }
  function note(x, y, s) { return G(x, y, s, L('M6 10V-14l14 6', K.ink(), 4) + E(0, 11, 7, 5.5, K.ink())); }
  function ringFrog(x, y, s) { // floats in a swimming ring, y is the water line
    var ring = 'M-48 -16a48 17 0 0 0 96 0';
    return G(x, y, s, L('M-48 -16a48 17 0 0 1 96 0', K.ink(), 23) + L('M-48 -16a48 17 0 0 1 96 0', RED, 17) + frog(0, -4, 0.85, FROG3, 0) +
      L(ring, K.ink(), 25) + L(ring, RED, 19) + L('M-40 -6l7 3M-12 1h9M20 -1l8 -2', W, 14) + ripple(0, 10, 50));
  }
  function catcher(x, y, s, flip) { // tongue out to a bubble
    var t = 'M0 -34Q26 -20 62 -66';
    return frog(x, y, s, FROG, 2, L(t, K.ink(), 12) + L(t, PINK, 7) + C(66, -74, 14, SKY, 2.6) + L('M59 -76q2 -6 8 -7', W, 3), flip);
  }
  function duck(x, y, s, col, big) {
    return G(x, y, s, P('M-30 -16L-42 -32Q-24 -30 -18 -24Q10 -34 28 -18Q36 4 4 6Q-30 6 -30 -16Z', col, 3) + C(20, -34, big ? 18 : 17, col, 3) +
      P('M34 -36Q52 -36 52 -30Q46 -24 33 -27Z', ORANGE, 2.5) + eye(22, -39, 6) + E(20, -27, 5, 3.5, PINK) + L('M-16 -12q12 10 24 0', K.ink(), 2.6) +
      (big ? P('M10 -50Q20 -68 30 -50Z', BLUE, 2.5) + C(20, -64, 4, YEL, 2) : '') + ripple(0, 8, 34));
  }
  function ducks(x, y, s) { return duck(x + 62 * s, y, s * 1.15, W, true) + duck(x, y + 4 * s, s * 0.62, YEL) + duck(x - 44 * s, y + 6 * s, s * 0.56, YEL) + duck(x - 84 * s, y + 4 * s, s * 0.5, YEL); }
  function snail(x, y, s) { // on a leaf boat with a petal sail
    return G(x, y, s, L('M-6 -14V-92', K.ink(), 5) + K.live('wag', P('M-4 -90Q36 -70 26 -42L-4 -46Z', PINK, 3)) +
      P('M-20 -8C-20 -20 0 -18 26 -20Q28 -44 38 -44Q50 -42 46 -22Q48 -8 34 -6Z', '#F4C77B', 3) + C(-12, -30, 22, ORANGE, 3) + L('M-12 -30a5 5 0 0 1 8 4a10 10 0 0 1 -16 4a15 15 0 0 1 6 -22', K.ink(), 2.6) +
      L('M34 -42l-4 -16M42 -42l8 -14', K.ink(), 3.5) + eye(30, -60, 6) + eye(51, -58, 6) + L('M34 -20q5 5 10 0', K.ink(), 2.4) +
      P('M-48 -12Q0 -2 62 -14Q42 14 0 12Q-34 12 -48 -12Z', PAD, 3) + L('M-30 -2Q4 8 40 -2', PAD2, 2.5) + ripple(4, 16, 46));
  }
  function tadpole(x, y, s, flip) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + K.live('wag', P('M-8 -6Q-24 -12 -40 2Q-24 -2 -8 8Z', '#2F6B58', 2.6)) +
      E(2, 0, 16, 13, '#2F6B58', 2.6) + eye(1, -4, 6.5) + eye(13, -3, 6) + L('M4 6q4 4 8 0', K.ink(), 2) + '</g>';
  }
  function dragonfly(x, y, s) {
    return G(x, y, s, K.live('flap', E(-8, -20, 9, 22, SKY, 2.6) + E(12, -20, 9, 22, SKY, 2.6) + E(-12, 16, 7, 16, SKY, 2.6) + E(8, 16, 7, 16, SKY, 2.6)) +
      L('M10 0H-46', K.ink(), 12) + L('M10 0H-46', BLUE, 7) + L('M-16 -4v8M-28 -4v8M-40 -4v8', K.ink(), 2.5) + C(20, -2, 13, BLUE, 3) + eye(18, -6, 6) + eye(29, -4, 5.5) + L('M20 5q4 4 8 0', K.ink(), 2));
  }
  function cattail(x, y, h, s) { // rooted at x,y
    return K.live('wag', L('M' + x + ' ' + y + 'q' + -8 * s + ' ' + -h / 2 + ' 0 ' + -h, K.ink(), 8 * s) + L('M' + x + ' ' + y + 'q' + -8 * s + ' ' + -h / 2 + ' 0 ' + -h, PAD, 4 * s) +
      G(x, y - h + 22 * s, s, R(-9, -26, 18, 46, BROWN, 3, 9) + L('M0 -26v-12', K.ink(), 3))) +
      P('M' + x + ' ' + y + 'q' + 8 * s + ' ' + -h * 0.45 + ' ' + 30 * s + ' ' + -h * 0.6 + 'q' + -8 * s + ' ' + h * 0.3 + ' ' + -18 * s + ' ' + h * 0.6 + 'Z', PAD2, 2.5);
  }
  function heron(x, y, s) { // asleep on one leg, stands on y
    return G(x, y, s, L('M-4 -84V0M-4 0h-14M-4 0h12', K.ink(), 6) + L('M8 -86l18 18l-18 14', K.ink(), 6) +
      P('M-48 -84Q-30 -138 14 -132Q34 -112 24 -92Q8 -74 -20 -84Z', '#B9CBE0', 3) + L('M-36 -92q20 8 40 -8M-26 -104q14 8 30 -4', K.ink(), 2.5) +
      L('M10 -116C36 -130 36 -158 18 -168', K.ink(), 17) + L('M10 -116C36 -130 36 -158 18 -168', '#B9CBE0', 11) + C(14, -172, 17, W, 3) +
      P('M26 -170L66 -146L22 -160Z', YEL, 3) + L('M6 -174q7 6 14 0', K.ink(), 2.8) + E(10, -165, 5, 3, PINK) + L('M4 -188q-14 -8 -26 2', K.ink(), 5) +
      L('M38 -196h10l-10 11h10M56 -218h13l-13 14h13', K.ink(), 3));
  }

  return {
    id: 'frogpond', group: 'cute', name: 'Frog pond',
    tokens: { wall: POND, wallLine: POND2, wallInk: INK, ink: INK, boardA: '#F2FBF5', boardB: '#E2F4EA',
      ghost: '#3D7360', shutterA: PAD2, shutterB: FROG, junk: WOOD, junkEdge: '#EFC18A', solidA: STONE2,
      solidB: STONE, fog: '#F6FDF8', button: '#FFF9E6', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: PAD, inside: '#EEFBF0', stripe: '#DCF5E3', sill: WOOD, under: BROWN },
    frame: 'round',
    awningHeight: 50,
    // a fringe of little lily leaves
    awningEdge: function (o) {
      var s = '', k, x;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'q0 ' + f(o.sd) + ' ' + f(-o.sw / 2) + ' ' + f(o.sd - o.m) + 'q' + f(-o.sw / 2) + ' ' + f(o.m) + ' ' + f(-o.sw / 2) + ' ' + f(-o.sd + o.m) + 'Z', k % 2 ? PAD : o.col, o.ol);
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.12) + 'H' + (w - ol), W, Math.max(1.5, h * 0.06));
      if (h >= 30) s += lily(f(w * 0.89), f(h * 0.42), h / 100);
      return s;
    },
    sillTop: function (x, sy, w) { return lily(x + 6, sy, 0.5) + E(x + w - 6, sy - 3, 11, 5, STONE, 2) + E(x + w + 6, sy - 2, 6, 4, PAD, 2); },
    // shut: a big lily leaf, somebody's eyes over the water
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168), s = R(x, y, w, h, '#2C7F6B', 3, 16);
      s += R(x + 2, y + h * 0.62, w - 4, h * 0.38 - 2, '#1F6456', 0, 14) + ripple(cx, f(y + h * 0.66), 46);
      s += C(cx - 16, f(y + h * 0.58), 15, FROG, 3) + C(cx + 16, f(y + h * 0.58), 15, FROG, 3) + E(cx, f(y + h * 0.68), 34, 10, FROG, 3) + eye(cx - 16, f(y + h * 0.57), 10) + eye(cx + 16, f(y + h * 0.57), 10);
      return s + pad(x + (i % 2 ? w - 36 : 36), y + h - 22, 30) + lily(x + (i % 2 ? 26 : w - 26), y + 46, 0.7, i % 2 ? W : PINK);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, POND), x;
      s += P('M-400 -400H1120V46Q900 30 720 46Q540 30 360 46Q180 30 0 46Q-200 30 -400 46Z', SKY, 3);
      s += dragonfly(196, 36, 0.62) + G(528, 36, 0.6, dragonfly(0, 0, 1));
      for (x = 24; x < 720; x += 168) s += ripple(x + 168, 90, 20) + ripple(x + 160, 190, 14);
      s += tadpole(192, 140, 0.8) + tadpole(360, 178, 0.8, true) + tadpole(528, 130, 0.8) + lily(360, 80, 0.55) + frog(360, 52, 0.55, FROG, 0);
      s += cattail(16, 250, 190, 0.8) + cattail(706, 250, 180, 0.8);
      return s;
    },
    front: function () {
      var s = P('M-400 268Q-200 256 0 266Q180 256 360 266Q540 256 720 266Q900 256 1120 268V700H-400Z', '#4FB595', 3);
      s += pad(60, 288, 56) + pad(196, 292, 48, FROG2) + pad(360, 292, 58) + pad(512, 292, 46, FROG2) + pad(650, 288, 56);
      s += banjo(70, 290, 0.66) + ringFrog(206, 288, 0.6) + catcher(350, 290, 0.6) + snail(474, 284, 0.55) + ducks(590, 284, 0.58);
      s += lily(128, 296, 0.6) + lily(286, 296, 0.55, W) + lily(704, 296, 0.6) + cattail(6, 300, 80, 0.55) + cattail(716, 300, 90, 0.55);
      return s;
    },
    backdrop: function () {
      var s = P('M-10 -10H1210V80Q1050 52 880 80Q740 56 600 80Q450 54 310 82Q150 56 -10 84Z', SKY, 3.5);
      s += ripple(250, 130, 30) + ripple(960, 140, 30) + ripple(70, 390, 26) + ripple(1120, 420, 26) + ripple(300, 510, 22) + ripple(900, 320, 22);
      s += dragonfly(470, 52, 0.95) + dragonfly(914, 130, 1.1) + frog(670, 84, 0.8, FROG3, 1) + pad(670, 86, 46) + lily(756, 80, 0.9);
      // left third
      s += pad(150, 262, 110) + banjo(150, 262, 1.4) + tadpole(290, 330, 1.2) + tadpole(250, 372, 0.9, true) + ringFrog(190, 468, 1.4) +
        pad(110, 610, 96, FROG2) + catcher(100, 610, 1.3) + lily(280, 590, 1.4);
      // right third
      s += heron(1055, 372, 1.25) + pad(1052, 374, 70) + snail(960, 480, 1.35) + pad(1090, 620, 100) + frog(1088, 618, 1.3, FROG2, 3) + lily(924, 612, 1.3, W) + tadpole(920, 240, 1.1, true) + tadpole(1150, 500, 1);
      s += cattail(34, 700, 250, 1.3) + cattail(300, 712, 130, 1) + cattail(1176, 690, 280, 1.3) + cattail(906, 712, 140, 1);
      // the floor
      s += P('M-10 694Q150 668 330 704Q470 690 600 708Q760 690 880 704Q1050 668 1210 692V810H-10Z', '#4FB595', 3.5);
      s += ducks(540, 738, 1.2) + pad(420, 782, 80) + frog(420, 780, 0.95, FROG, 0) + pad(790, 780, 76, FROG2) + frog(790, 778, 0.9, FROG3, 2) + pad(170, 766, 90) + lily(170, 764, 1.5) +
        pad(1040, 766, 90, FROG2) + lily(1040, 764, 1.4) + tadpole(300, 766, 1.1) + tadpole(900, 756, 1.1, true) + lily(668, 790, 1) + pad(40, 790, 60, FROG2) + pad(1190, 790, 60);
      return s;
    },
    pet: { move: 'hop',
      draw: function () {
        var s = E(-32, 30, 20, 16, FROG, 3.5) + E(32, 30, 20, 16, FROG, 3.5) + P('M-44 40l-12 8h30ZM44 40l14 8h-30Z', FROG, 3) + E(0, 12, 40, 34, FROG, 3.5) + E(3, 22, 26, 22, BELLY);
        s += C(-20, -20, 22, FROG, 3.5) + C(24, -20, 22, FROG, 3.5) + E(2, -5, 40, 23, FROG);
        s += C(-19, -20, 15.5, W, 2.8) + C(25, -20, 15.5, W, 2.8) + C(-15, -18, 10, INK) + C(29, -18, 10, INK) + C(-11, -23, 4, W) + C(33, -23, 4, W) + C(-19, -13, 1.8, W) + C(25, -13, 1.8, W);
        s += E(-24, 6, 9, 5.5, PINK) + E(33, 6, 8, 5.5, PINK) + P('M-9 4Q4 9 19 4Q5 27 -9 4Z', '#C4405C', 3) + E(5, 14, 6, 3.5, PINK);
        s += E(-13, 41, 9, 7, FROG, 3) + E(20, 41, 9, 7, FROG, 3);
        s += P('M-12 -36L-15 -57L-5 -48L3 -59L10 -48L20 -57L17 -36Q2 -41 -12 -36Z', YEL, 3) + C(3, -45, 3, RED) + K.star(48, -44, 8, YEL);
        return s;
      }
    },
    picture: function () {
      var s = P('M1 1H159V18Q120 10 80 18Q40 10 1 18Z', SKY, 2.4) + dragonfly(34, 24, 0.4) + tadpole(70, 40, 0.5) + heron(132, 66, 0.3) + lily(96, 32, 0.45);
      s += pad(40, 82, 32) + banjo(40, 82, 0.5) + pad(92, 90, 26, FROG2) + frog(92, 88, 0.45, FROG, 0) + ringFrog(132, 84, 0.4) + lily(68, 93, 0.4) + lily(154, 94, 0.3, W);
      return s;
    },
    winnerBack: function () {
      return P('M1 1H159V30Q120 20 80 30Q40 20 1 30Z', SKY, 2.4) + dragonfly(26, 30, 0.34) + dragonfly(138, 24, 0.32) + cattail(9, 190, 120, 0.55) + cattail(151, 190, 100, 0.55) + ripple(80, 44, 14);
    },
    winnerFront: function () {
      return P('M1.5 182Q40 176 80 182Q120 176 158.5 182V199H1.5Z', '#4FB595', 2.4) + pad(28, 193, 24) + frog(28, 192, 0.35, FROG, 3) + pad(130, 193, 24, FROG2) + frog(130, 192, 0.35, FROG3, 0) + lily(80, 196, 0.45) + tadpole(62, 189, 0.3) + tadpole(100, 189, 0.3, true);
    },
    // a crate wrapped in a lily leaf, a water lily in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6), i;
      K.box2(g, x + p, y + p, w, w, s * 0.12, WOOD, 0);
      K.rect(g, x + lw, y + u(0.18), s - 2 * lw, Math.max(1, u(0.05)), BROWN);
      K.rect(g, x + lw, y + u(0.8), s - 2 * lw, Math.max(1, u(0.05)), BROWN);
      // the leaf wrapped round the middle
      K.rect(g, x + p, y + u(0.34), w, u(0.34), PAD);
      K.rect(g, x + p, y + u(0.62), w, u(0.06), PAD2);
      // eight petals
      g.fillStyle = color; g.strokeStyle = K.ink(); g.lineWidth = thin;
      for (i = 0; i < 8; i++) {
        g.beginPath();
        g.arc(x + s / 2 + Math.cos(i * Math.PI / 4) * u(0.23), y + u(0.5) + Math.sin(i * Math.PI / 4) * u(0.23), u(0.13), 0, 7);
        g.fill(); g.stroke();
      }
      K.dot(g, x + s / 2, y + u(0.5), u(0.26), color);
      K.box2(g, x + p, y + p, w, w, s * 0.12, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.5), u(0.4));
    },
    // pond stones with a cap of moss
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      K.rect(g, x, y, s, s, '#547371');
      K.box2(g, x + u(0.03), y + u(0.12), u(a ? 0.56 : 0.4), u(0.42), u(0.18), STONE, 0);
      K.box2(g, x + u(a ? 0.64 : 0.48), y + u(0.14), u(a ? 0.33 : 0.49), u(0.4), u(0.16), STONE2, 0);
      K.box2(g, x + u(0.06), y + u(0.6), u(a ? 0.36 : 0.52), u(0.36), u(0.16), STONE2, 0);
      K.box2(g, x + u(a ? 0.47 : 0.63), y + u(0.6), u(a ? 0.48 : 0.32), u(0.36), u(0.16), STONE, 0);
      K.rect(g, x, y, s, u(0.14), PAD);
      K.dot(g, x + u(a ? 0.24 : 0.7), y + u(0.14), s * 0.1, PAD);
      K.dot(g, x + u(a ? 0.4 : 0.54), y + u(0.12), s * 0.07, PAD);
    }
  };
});
