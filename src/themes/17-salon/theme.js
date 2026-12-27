/* Hair salon: the silliest neighbours in town are having their hair done, all at once. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', BUB = '#FF9CC2', BUB2 = '#F68BB5', INK = '#3A0F3E', PINK = '#FF5FA2', BLUE = '#4FB3F6', GREEN = '#57C97B', YEL = '#FFD83D',
    PURPLE = '#9B66D9', TEAL = '#39C6BC', RED = '#F2505D', CREAM = '#FFF3E6', WOOL = '#FFF9F0', SKIN = '#F6C9A8', MIRROR = '#D6F4FF', WOOD = '#C98A52';
  var COLS = [PINK, BLUE, GREEN, YEL, PURPLE, TEAL, RED];

  function eyes(x, y, d, r) {
    return C(x - d, y, r, W, 2) + C(x + d, y, r, W, 2) + C(x - d + r * 0.2, y + r * 0.1, r * 0.55, INK) + C(x + d + r * 0.2, y + r * 0.1, r * 0.55, INK) +
      C(x - d + r * 0.4, y - r * 0.2, r * 0.2, W) + C(x + d + r * 0.4, y - r * 0.2, r * 0.2, W);
  }
  function cheeks(x, y, d) { return E(x - d, y, 5, 3, PINK) + E(x + d, y, 5, 3, PINK); }
  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', INK, 2.6); }
  // a fluffy cloud of hair: [x, y, r] circles with one outline round them all
  function fluff(at, col) {
    var a = '', b = '';
    at.forEach(function (c) { a += C(c[0], c[1], c[2], col, 6); b += C(c[0], c[1], c[2], col); });
    return a + b;
  }
  function bow(x, y, s, col) { return G(x, y, s, P('M0 0L-20 -13Q-26 0 -20 13ZM0 0L20 -13Q26 0 20 13Z', col, 2.8) + C(0, 0, 6, col, 2.6)); }
  function bubble(x, y, r) { return C(x, y, r, MIRROR, 2.4) + L('M' + (x - r * 0.6) + ' ' + y + 'q0 ' + -r * 0.6 + ' ' + r * 0.6 + ' ' + -r * 0.6, W, 2.5); }
  function mirror(x, y, r, face) { // round, with bulbs; face: who looks out
    var s = C(x, y, r + 13, PURPLE, 3) + C(x, y, r, MIRROR, 3) + L('M' + (x - r * 0.7) + ' ' + (y - r * 0.1) + 'q' + r * 0.1 + ' ' + -r * 0.6 + ' ' + r * 0.6 + ' ' + -r * 0.65, W, 5), i, a;
    for (i = 0; i < 10; i++) { a = i * 0.6283; s += C(x + (r + 6.5) * Math.cos(a), y + (r + 6.5) * Math.sin(a), Math.max(3, r * 0.08), YEL, 1.8); }
    if (face) s += eyes(x, y - 2, r * 0.28, r * 0.17) + smile(x, y + r * 0.28, r * 0.18) + cheeks(x, y + r * 0.25, r * 0.55);
    return s;
  }
  // a sheep under the dryer hood, very surprised; stands on y
  function dryer(x, y, s) {
    var o = R(-52, -52, 104, 40, TEAL, 3, 16) + R(-6, -14, 12, 14, PURPLE, 2.6) + E(0, 0, 40, 7, PURPLE, 2.6) + L('M46 -40Q66 -60 54 -130L32 -160', INK, 9) + L('M46 -40Q66 -60 54 -130L32 -160', CREAM, 4);
    o += fluff([[-28, -56, 20], [0, -50, 24], [28, -56, 20], [-16, -76, 18], [18, -76, 18]], WOOL);
    o += E(-32, -94, 14, 7, SKIN, 2.6) + E(32, -94, 14, 7, SKIN, 2.6) + E(0, -94, 25, 27, SKIN, 3) + eyes(0, -100, 10, 9) + E(0, -80, 6, 8, INK) + cheeks(0, -84, 17);
    o += P('M-46 -122C-52 -192 52 -192 46 -122Q0 -108 -46 -122Z', YEL, 3) + L('M-30 -154q6 -14 24 -18', W, 5) + P('M-48 -124Q0 -108 48 -124L47 -116Q0 -98 -47 -116Z', PINK, 2.8);
    return G(x, y, s, o);
  }
  function bottle(x, y, s, col, kind) { // stands on y
    var o = (kind ? R(-7, -70, 14, 16, W, 2.6) + P('M-7 -70h20v7h-20Z', W, 2.4) + P('M-18 0V-38Q-18 -54 0 -54Q18 -54 18 -38V0Z', col, 3) : R(-10, -66, 20, 14, W, 2.6, 3) + R(-17, -54, 34, 54, col, 3, 12));
    return G(x, y, s, o + eyes(0, -32, 7, 5) + smile(0, -21, 5));
  }
  function polish(x, y, s, col) {
    return G(x, y, s, R(-8, -58, 16, 30, INK, 2.6, 4) + P('M-10 -30H10L18 -16V0H-18V-16Z', col, 3) + eyes(0, -16, 7, 4.5) + smile(0, -7, 4));
  }
  function brush(x, y, s, col) { // a hairbrush on two legs
    var teeth = '', i;
    for (i = -64; i <= -34; i += 10) teeth += L('M14 ' + i + 'h13', INK, 4);
    var o = L('M-7 -12l-6 12h-8M7 -12l6 12h8', INK, 4) + teeth + R(-6, -34, 12, 24, col, 2.8, 5) + E(0, -52, 17, 24, col, 3) + eyes(-1, -57, 6, 5) + smile(-1, -45, 5);
    return G(x, y, s, o);
  }
  function comb(x, y, s, col) {
    var t = '', i;
    for (i = -26; i <= 26; i += 9) t += R(i - 2.5, -30, 5, 20, col, 2, 2);
    return G(x, y, s, L('M-16 -10l-5 10h-7M16 -10l5 10h7', INK, 4) + t + R(-32, -52, 64, 26, col, 3, 10) + eyes(0, -40, 8, 5) + smile(0, -32, 4));
  }
  function wig(x, y, s, col, kind) { // on a stand, standing on y
    var o = R(-4, -30, 8, 30, WOOD, 2.6) + E(0, 0, 20, 5, WOOD, 2.6) + E(0, -42, 17, 21, CREAM, 3) + eyes(0, -40, 7, 4) + smile(0, -31, 5);
    var at = kind === 1 ? [[0, -62, 16], [2, -84, 13], [-1, -101, 10], [-18, -50, 11], [18, -50, 11]] : kind === 2 ? [[-22, -56, 13], [-9, -66, 15], [10, -66, 15], [23, -54, 13], [-27, -38, 11], [27, -38, 11]] : [[-20, -54, 14], [0, -64, 18], [20, -54, 14], [-24, -34, 12], [24, -34, 12], [-24, -16, 10], [24, -16, 10]];
    return G(x, y, s, o + fluff(at, col) + bow(14, -68, 0.5, kind ? YEL : PINK));
  }
  function chair(x, y, s) { // swivel chair, the foot is a spinning wheel
    return G(x, y, s, K.live('spin', C(0, -12, 12, YEL, 2.6) + L('M-10 -12h20M0 -22v20', INK, 2)) + R(-6, -44, 12, 24, CREAM, 2.6) + R(-34, -122, 18, 72, RED, 3, 9) +
      R(-34, -62, 70, 22, RED, 3, 10) + R(-10, -82, 46, 10, PURPLE, 2.6, 5) + L('M28 -72v12', INK, 6) + eyes(-25, -100, 4, 4.5));
  }
  // the poodle of the pictures with a rainbow hairdo; centred on 0,0, looking right
  function poodle() {
    var s = K.live('wag', L('M-30 14Q-44 8 -46 -4', INK, 10) + L('M-30 14Q-44 8 -46 -4', WOOL, 5) + fluff([[-48, -9, 9], [-52, -2, 6], [-43, -14, 6]], PINK));
    [-24, -10, 8, 21].forEach(function (lx, i) { s += R(lx - 4, 24, 8, 20, SKIN, 2.6, 4) + fluff([[lx, 40, 7]], i % 2 ? WOOL : CREAM) + E(lx + 3, 46, 7, 4, PINK, 2.4); });
    s += fluff([[-22, 16, 16], [-4, 12, 19], [13, 17, 16]], WOOL);
    s += E(21, -2, 23, 21, SKIN, 3) + E(39, 5, 15, 11, CREAM, 3) + E(52, 0, 6, 5, INK) + C(50.5, -1.5, 1.6, W);
    // nose up, eyes happy
    s += eyes(24, -7, 8, 7.5) + L('M11 -18q4 -4 9 -2M28 -21q5 -2 9 2', INK, 2.4) + E(14, 6, 6, 4, PINK) + smile(38, 8, 7);
    s += fluff([[-2, -1, 11], [-6, 10, 9]], PINK);
    // the hairdo, one colour on top of the other
    s += '<g transform="translate(-2 -8)">' + fluff([[4, -23, 12], [19, -27, 13], [34, -23, 11]], PURPLE) + fluff([[10, -37, 10], [23, -39, 11], [33, -34, 8]], BLUE) + fluff([[16, -47, 8], [27, -46, 8]], GREEN) + fluff([[22, -54, 6]], YEL) + '</g>';
    return s + bow(0, -40, 0.75, RED);
  }
  function hatbox(x, y, s, col, rib) { return G(x, y, s, R(-30, -34, 60, 34, col, 3, 4) + R(-35, -46, 70, 14, col, 3, 5) + R(-6, -45, 12, 45, rib, 2.4) + bow(0, -52, 0.8, rib)); }
  function shelf(x, y, w) { return R(x, y, w, 11, WOOD, 3, 4) + P('M' + (x + 14) + ' ' + (y + 11) + 'v18l16 -18ZM' + (x + w - 14) + ' ' + (y + 11) + 'v18l-16 -18Z', WOOD, 2.6); }
  function stripes(x1, x2, y) { // the edge of a striped ceiling
    var s = '', x, i = 0;
    for (x = x1; x < x2; x += 60, i++) s += P('M' + x + ' -12H' + (x + 60) + 'V' + y + 'a30 18 0 0 1 -60 0Z', i % 2 ? W : PURPLE, 3);
    return s;
  }
  function floor(y, h, step) {
    var s = R(-400, y, 2000, h, CREAM, 3), x, i = 0;
    for (x = -10; x < 1220; x += step, i++) s += R(x, y + (i % 2 ? step / 2 : 0), step, step / 2, '#E9B8E0');
    return s + L('M-400 ' + y + 'H1600', INK, 3);
  }

  return {
    id: 'salon', group: 'cute', name: 'Hair salon',
    tokens: { wall: BUB, wallLine: BUB2, wallInk: INK, ink: INK, boardA: '#FFF5F9', boardB: '#FAE7F0',
      ghost: '#8E4579', shutterA: PURPLE, shutterB: TEAL, junk: PURPLE, junkEdge: '#C6A2EC', solidA: WOOD,
      solidB: '#E3AE76', fog: '#FFF9FC', button: CREAM, buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: PURPLE, inside: '#EFFBFF', stripe: '#DFF4FC', sill: CREAM, under: TEAL },
    frame: 'round',
    awningTop: function (w, h) { return h >= 30 ? bow(w * 0.1, h * 0.3, h / 85, YEL) + bow(w * 0.9, h * 0.3, h / 85, TEAL) : ''; },
    sillTop: function (x, sy, w) { var i = Math.round(x / 168); return polish(x + 4, sy + 1, 0.42, COLS[(i + 1) % 7]) + bubble(x + w - 6, sy - 9, 7) + bubble(x + w + 3, sy - 24, 4.5); },
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168), s = R(x, y, w, h, TEAL, 3, 16);
      return s + mirror(cx, y + h * 0.46, 40, true) + fluff([[cx - 18, y + h * 0.46 - 34, 11], [cx, y + h * 0.46 - 42, 14], [cx + 18, y + h * 0.46 - 34, 11]], COLS[i % 5]) +
        bow(cx + 22, y + h * 0.46 - 44, 0.55, YEL) + comb(cx, y + h - 6, 0.7, COLS[(i + 3) % 7]);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, BUB);
      s += stripes(-30, 750, 14) + mirror(192, 64, 24, true) + mirror(528, 64, 24, true) + wig(360, 92, 0.68, BLUE, 1);
      s += bottle(30, 92, 0.6, TEAL, 0) + polish(690, 92, 0.75, RED) + bubble(276, 56, 9) + bubble(444, 44, 7) + bubble(100, 48, 6) + bubble(622, 56, 8);
      return s;
    },
    front: function () {
      var s = floor(276, 424, 36);
      s += bottle(20, 294, 0.8, BLUE, 1) + brush(192, 297, 0.6, TEAL) + comb(276, 297, 0.7, YEL) + hatbox(360, 297, 0.7, PURPLE, YEL) + polish(444, 296, 0.75, RED) + brush(528, 297, 0.6, PURPLE) + bottle(700, 294, 0.8, GREEN, 0);
      return s;
    },
    backdrop: function () {
      var s = stripes(-10, 1210, 18);
      // left: mirror, the sheep, a shelf of bottles
      s += mirror(120, 196, 72, true) + shelf(206, 300, 120) + bottle(234, 300, 1, TEAL, 0) + bottle(284, 300, 1.1, YEL, 1) + dryer(180, 690, 1.45);
      // right: wigs and the chair with the poodle in it
      s += shelf(884, 210, 270) + wig(930, 210, 1, PINK, 0) + wig(1022, 210, 1, BLUE, 1) + wig(1110, 210, 1, GREEN, 2) + mirror(1100, 340, 58, true) + chair(980, 690, 1.6) + G(994, 510, 1.35, poodle());
      s += bubble(316, 130, 14) + bubble(342, 170, 8) + bubble(884, 300, 12) + bubble(60, 370, 15) + bubble(910, 370, 7);
      s += bow(450, 80, 1.3, YEL) + polish(540, 100, 1.1, RED) + comb(660, 108, 1.1, TEAL) + bubble(750, 76, 13) + bubble(600, 62, 8);
      s += floor(690, 120, 70);
      s += brush(52, 760, 1.4, TEAL) + hatbox(330, 758, 1.2, PURPLE, YEL) + polish(440, 768, 1.2, RED) + hatbox(560, 784, 1.5, TEAL, PINK) + brush(664, 778, 1.3, PURPLE) + comb(752, 772, 1.3, YEL) + bottle(850, 764, 1.2, GREEN, 0) + bottle(1150, 766, 1.4, BLUE, 1) + wig(1070, 776, 1.1, YEL, 2);
      return s;
    },
    pet: { move: 'hop', draw: function () { return G(-1, 10, 0.98, poodle()); } },
    picture: function () {
      return stripes(0, 160, 2) + mirror(32, 46, 17, true) + wig(134, 82, 0.6, BLUE, 1) + R(1, 80, 158, 15, CREAM, 2.4) + G(84, 58, 0.7, poodle()) + brush(32, 93, 0.42, TEAL) + bubble(122, 24, 6);
    },
    winnerBack: function () { return stripes(0, 180, 4) + bubble(16, 40, 8) + bubble(146, 46, 6) + bow(80, 36, 0.7, YEL); },
    winnerFront: function () {
      return R(1.5, 182, 157, 17, CREAM, 2.4) + brush(20, 197, 0.45, TEAL) + polish(138, 196, 0.55, RED) + comb(76, 198, 0.4, YEL);
    },
    confetti: function (k, x, y, rot, col) { return k % 3 ? G(x, y, 1, R(-5, -2.8, 10, 5.6, col, 1.8, 1), rot) : bow(x, y, 0.3, col); },
    // a round hat box, tied with a bow in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6), cx = x + s / 2;
      K.box2(g, x + p, y + p, w, w, s * 0.16, '#C6A2EC', 0);
      K.rect(g, x + p, y + u(0.26), w, u(0.12), color);
      [-1, 1].forEach(function (d) {
        K.poly(g, [cx, y + u(0.24), cx + d * u(0.34), y + u(0.07), cx + d * u(0.34), y + u(0.36)], color);
        g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      });
      K.dot(g, cx, y + u(0.23), u(0.1), color); g.lineWidth = thin; g.stroke();
      K.box2(g, x + p, y + p, w, w, s * 0.16, null, lw, K.ink());
      if (s >= 20) { K.dot(g, cx, y + u(0.65), u(0.23), CREAM); K.mark(g, symbolPath, color, cx, y + u(0.65), u(0.34)); }
    },
    // a wooden shelf with a little comb on it
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2, c = a ? PINK : TEAL, i;
      K.rect(g, x, y + u(0.66), s, u(0.34), '#E3AE76');
      K.box2(g, x + u(0.12), y + u(0.14), u(0.76), u(0.24), u(0.1), c, 0);
      for (i = 0; i < 5; i++) K.rect(g, x + u(0.16 + i * 0.15), y + u(0.36), Math.max(1, u(0.08)), u(0.22), c);
    }
  };
});
