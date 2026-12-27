/* Cosy fireplace: slippers off, chocolate hot, and the cat got the rug first. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#F2C9A0', WALL2 = '#E7B687', INK = '#3A1A22', BRICK = '#C8553D', BRICK2 = '#A8402F', WOOD = '#9C6240',
    FLOOR = '#B9804F', ORANGE = '#FF9A2E', YEL = '#FFD84A', CREAM = '#FFF3DC', GREEN = '#5E9C76', BLUE = '#5B84C4', PINK = '#F59AAE', CAT = '#8C93A8', CAT2 = '#C3C8D6', RED = '#D94A55';

  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  function shut(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', K.ink(), 2.8); }
  function cheeks(x, y, d, r) { return E(x - d, y, r, r * 0.65, PINK) + E(x + d, y, r, r * 0.65, PINK); }
  function zed(x, y, s) { return G(x, y, s, L('M-6 -6h11l-11 11h11', K.ink(), 2.8)); }
  function flame(x, y, s) {
    return G(x, y, s, K.live('wag', P('M-28 0C-40 -24 -18 -30 -20 -50C-8 -42 -8 -34 -6 -30C-10 -50 2 -56 4 -70C16 -56 20 -44 14 -32C20 -36 24 -42 24 -48C38 -30 36 -12 26 0Z', ORANGE, 3) +
      P('M-14 0C-22 -16 -6 -20 -4 -34C6 -24 4 -18 6 -16C10 -20 10 -24 12 -26C20 -14 18 -4 12 0Z', YEL, 2)));
  }
  function fireplace(x, y, s) { // stands on y
    var o = R(-60, -124, 120, 124, BRICK, 3), r, c;
    for (r = -110; r < 0; r += 18) o += L('M-58 ' + r + 'H58', BRICK2, 3);
    for (r = 0; r < 6; r++) for (c = -40 + (r % 2) * 16; c < 56; c += 34) o += L('M' + c + ' ' + (-124 + r * 18) + 'v14', BRICK2, 3);
    o += P('M-38 -4V-62Q0 -96 38 -62V-4Z', INK, 3) + flame(0, -12, 0.85) + R(-30, -16, 60, 9, WOOD, 2.6, 4) + R(-70, -136, 140, 15, WOOD, 3, 4) + R(-68, -8, 136, 10, WOOD, 3, 3);
    // a clock and a frame on the shelf
    o += C(-36, -150, 13, CREAM, 3) + L('M-36 -150v-8M-36 -150h6', K.ink(), 2.4) + R(20, -162, 28, 26, YEL, 3, 3) + C(34, -149, 6, PINK, 2);
    return G(x, y, s, o);
  }
  // a cat asleep in a ball, lying on y
  function sleepcat(x, y, s) {
    var o = E(8, -24, 42, 26, CAT, 3) + L('M16 -46q10 6 9 16M32 -40q8 6 8 14', CAT2, 4) + P('M-42 -30L-42 -56L-28 -46Q-20 -48 -14 -44L-2 -52L-2 -30Z', CAT, 3) + E(-22, -24, 24, 21, CAT, 3);
    o += E(-22, -16, 13, 9, CAT2) + shut(-32, -28, 5) + shut(-12, -28, 5) + P('M-25 -20h6l-3 4Z', PINK, 1.8) + cheeks(-22, -18, 16, 4.5);
    o += L('M48 -20C62 -2 30 2 -2 -4', K.ink(), 14) + L('M48 -20C62 -2 30 2 -2 -4', CAT, 8);
    return G(x, y, s, o + zed(20, -62, 0.9) + zed(36, -76, 1.2));
  }
  function mug(x, y, s) { // hot chocolate with marshmallows, stands on y
    var o = L('M22 -32c22 0 22 24 -2 22', K.ink(), 10) + L('M22 -32c22 0 22 24 -2 22', RED, 4) + P('M-24 -42H24L20 -6Q0 4 -20 -6Z', RED, 3) + E(0, -42, 24, 7, '#7A4228', 2.6);
    o += R(-13, -50, 12, 10, W, 2.2, 3) + R(3, -48, 11, 9, CREAM, 2.2, 3) + C(-8, -24, 3, K.ink()) + C(8, -24, 3, K.ink()) + smile(0, -18, 5) + cheeks(0, -18, 14, 3.5);
    return G(x, y, s, o + K.live('wag', L('M-8 -56q-8 -9 0 -18t0 -16M10 -56q-8 -9 0 -18', W, 4)));
  }
  function slipper(x, y, s, col, flip) {
    var o = P('M-28 0C-32 -20 -8 -26 4 -18C14 -28 34 -18 32 -4Q30 0 24 0Z', col, 3) + E(12, -18, 11, 9, CREAM, 2.6) + L('M-26 -5H28', CREAM, 3);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + o + '</g>';
  }
  function rug(x, y, rx, ry) { return E(x, y, rx, ry, GREEN, 3) + E(x, y, rx * 0.76, ry * 0.7, CREAM) + E(x, y, rx * 0.5, ry * 0.42, RED); }
  function yarn(x, y, s) { return G(x, y, s, L('M10 8q20 12 38 0t30 2', BLUE, 3) + C(0, 0, 15, BLUE, 3) + L('M-11 -8q14 2 20 16M-14 1q10 2 14 12M-2 -14q12 6 16 16', W, 2)); }
  function armchair(x, y, s) {
    return G(x, y, s, R(-40, -96, 80, 66, BLUE, 3, 22) + R(-44, -44, 88, 34, BLUE, 3, 8) + R(-58, -58, 24, 48, BLUE, 3, 11) + R(34, -58, 24, 48, BLUE, 3, 11) + R(-30, -48, 60, 14, '#7AA0DA', 2.6, 7) + L('M-44 -10v10M44 -10v10', K.ink(), 7));
  }
  function frame(x, y, s, col) { return G(x, y, s, R(-24, -20, 48, 40, col, 3, 4) + R(-16, -13, 32, 26, CREAM, 2) + P('M-16 13L-4 -2L4 8L9 3L16 13Z', GREEN, 1.8) + C(7, -6, 4, YEL, 1.8)); }
  function logs(x, y, s) {
    var o = '', at = [[-18, -11], [4, -11], [-7, -30]], i;
    for (i = 0; i < 3; i++) o += C(at[i][0], at[i][1], 11, WOOD, 3) + C(at[i][0], at[i][1], 5, CREAM, 2);
    return G(x, y, s, o);
  }
  function paper(x1, y1, w, h) {
    var s = '', x;
    for (x = x1; x < x1 + w; x += 56) s += L('M' + x + ' ' + y1 + 'v' + h, WALL2, 14);
    return s;
  }
  function floor(y, h) {
    var s = R(-400, y, 1700, h, FLOOR, 3), x;
    for (x = -20; x < 1220; x += 74) s += L('M' + x + ' ' + (y + 2) + 'v' + h, K.ink(), 2);
    return s;
  }

  return {
    id: 'fireplace', group: 'cute', name: 'Cosy fireplace',
    tokens: { wall: WALL, wallLine: WALL2, wallInk: INK, ink: INK, boardA: '#FFF9F0', boardB: '#FBEEDD',
      ghost: '#8A5A4A', shutterA: GREEN, shutterB: CREAM, junk: WOOD, junkEdge: '#C68E66', solidA: '#A8402F',
      solidB: BRICK, fog: '#FFFBF5', button: CREAM, buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: WOOD, inside: '#FFF0D8', stripe: '#FFE0B8', sill: WOOD, under: '#7A4A30' },
    frame: 'arch',
    awningHeight: 50,
    awningTop: function (w, h, ol) { // a wooden shelf edge with brass knobs
      var r = Math.max(1.5, h * 0.08), s = R(ol / 2, ol / 2, w - ol, r * 2, WOOD, 1.5, 2), k, n = Math.max(3, Math.round(w / 44));
      for (k = 0; k < n; k++) s += C(w * (k + 0.5) / n, r + ol / 2, r * 0.7, YEL, 1);
      return s;
    },
    sillTop: function (x, sy, w) { return mug(x + 8, sy + 1, 0.4) + slipper(x + w - 12, sy + 1, 0.45, PINK, true); },
    // drawn curtains
    closed: function (x, y, w, h) {
      var cx = x + w / 2, s = R(x, y, w, h, GREEN, 3), k;
      for (k = 1; k < 6; k++) s += L('M' + K.n(x + k * w / 6) + ' ' + (y + 3) + 'V' + (y + h - 3), '#46805E', 6);
      s += L('M' + cx + ' ' + y + 'v' + h, K.ink(), 3) + C(cx, y + h * 0.5, 27, CREAM, 3) + flame(cx, y + h * 0.5 + 18, 0.55);
      return s + slipper(cx - 26, y + h - 6, 0.6, RED) + slipper(cx + 26, y + h - 6, 0.6, RED, true);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL) + paper(-20, 0, 760, 300);
      s += frame(192, 32, 0.8, WOOD) + frame(528, 32, 0.8, BRICK) + C(360, 30, 20, CREAM, 3) + L('M360 30v-12M360 30h9', K.ink(), 3);
      return s + frame(20, 100, 0.7, BLUE) + frame(700, 130, 0.7, GREEN) + R(186, 150, 12, 26, YEL, 2.5, 4) + R(522, 150, 12, 26, YEL, 2.5, 4) + flame(192, 150, 0.22) + flame(528, 150, 0.22);
    },
    front: function () {
      var s = floor(268, 432);
      s += armchair(52, 294, 0.6) + slipper(130, 292, 0.6, RED) + slipper(166, 296, 0.6, RED) + mug(236, 290, 0.6) + rug(360, 284, 80, 15);
      return s + sleepcat(362, 290, 0.66) + yarn(456, 284, 0.6) + fireplace(560, 296, 0.5) + logs(668, 296, 0.9);
    },
    backdrop: function () {
      var s = paper(20, -10, 1190, 700);
      s += R(-10, -10, 1220, 40, WOOD, 3) + frame(300, 110, 1.5, WOOD) + frame(900, 120, 1.4, BRICK) + frame(70, 130, 1.1, BLUE) + frame(1140, 140, 1.2, GREEN);
      s += R(440, 30, 14, 50, CREAM, 2.5) + R(746, 30, 14, 50, CREAM, 2.5) + flame(447, 32, 0.4) + flame(753, 32, 0.4);
      s += floor(690, 130);
      s += fireplace(190, 694, 2.1) + logs(355, 694, 1.5);
      s += armchair(1040, 700, 2.1) + sleepcat(1040, 596, 1.2) + slipper(890, 694, 1.1, RED) + slipper(940, 704, 1.1, RED);
      s += rug(600, 752, 270, 46) + sleepcat(600, 768, 1.4) + mug(440, 766, 1.1) + mug(760, 764, 1) + yarn(830, 770, 1.3);
      return s + slipper(150, 768, 1.3, BLUE) + slipper(240, 776, 1.3, BLUE) + mug(330, 772, 0.9) + logs(1140, 780, 1.1);
    },
    picture: function () {
      return paper(14, 1, 140, 72) + R(1, 74, 158, 21, FLOOR, 2.6) + fireplace(46, 90, 0.52) + rug(116, 84, 38, 8) + sleepcat(114, 88, 0.62) + mug(146, 92, 0.42);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? K.star(x, y, 6, col, 1.8) : k % 3 === 1 ? G(x, y, 1, R(-4, -4, 8, 8, W, 1.8, 3), rot) : C(x, y, 3.5, col, 1.8);
    },
    winnerBack: function () {
      return paper(14, 1, 150, 198) + frame(20, 30, 0.5, WOOD) + frame(142, 34, 0.45, BLUE) + flame(14, 130, 0.3) + flame(147, 120, 0.3);
    },
    winnerFront: function () {
      return R(1.5, 182, 157, 17, FLOOR, 3) + sleepcat(34, 196, 0.48) + mug(134, 194, 0.55) + slipper(84, 196, 0.5, RED);
    },
    pet: { move: 'hop',
      draw: function () { // the cat woke up and brought its own slipper
        var s = K.live('wag', L('M-30 20C-58 16 -62 -8 -48 -22', K.ink(), 14) + L('M-30 20C-58 16 -62 -8 -48 -22', CAT, 8));
        s += E(-8, 20, 32, 26, CAT, 3.5) + E(-20, 46, 11, 7, CAT2, 3) + E(12, 46, 11, 7, CAT2, 3);
        s += P('M-4 -22L-2 -52L16 -38Q24 -40 30 -38L48 -52L46 -20Z', CAT, 3.5) + E(22, -12, 30, 26, CAT, 3.5) + E(24, -1, 17, 11, CAT2);
        s += C(11, -18, 8, W, 2.4) + C(13, -17, 5, K.ink()) + C(33, -18, 8, W, 2.4) + C(35, -17, 5, K.ink()) + C(15, -20, 1.8, W) + C(37, -20, 1.8, W);
        return s + P('M20 -5h8l-4 5Z', PINK, 2) + smile(24, 3, 5) + cheeks(23, -4, 22, 5) + slipper(36, 34, 0.75, RED);
      }
    },
    // a wooden toy box with a cushion in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.12, WOOD, 0);
      K.box2(g, x + u(0.18), y + u(0.18), u(0.64), u(0.64), s * 0.2, color, thin, k);
      K.box2(g, x + p, y + p, w, w, s * 0.12, null, lw, k);
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + s / 2, u(0.4));
    },
    // fireplace bricks
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2, t = Math.max(1, u(0.07));
      K.rect(g, x, y, s, s, BRICK);
      K.rect(g, x, y + u(0.48), s, t, BRICK2);
      K.rect(g, x + u(a ? 0.3 : 0.68), y, t, u(0.48), BRICK2);
      K.rect(g, x + u(a ? 0.68 : 0.3), y + u(0.48), t, u(0.52), BRICK2);
    }
  };
});
