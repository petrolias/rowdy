/* Cowboy town: a rodeo and a milk-shake saloon on one street, where the fiercest bull likes daisies. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SAND = '#EDB06F', SAND2 = '#E29E5C', DARK = '#3B1F0E', SKY = '#FFE7BD', SUN = '#FF8A3D', SUN2 = '#FFD24A',
    MESA = '#C9603F', MESA2 = '#A94A33', WOOD = '#B5723B', WOOD2 = '#8A4F25', WOOD3 = '#D99A57', HAY = '#F4C84A', HAY2 = '#C8952A',
    CACTUS = '#4C9A50', CACTUS2 = '#357A3D', PINK = '#F58FB8', RED = '#D8483C', BLUE = '#3C79C9', TEAL = '#2E9E94', CREAM = '#FFF4DC',
    BULL = '#8E5A44', PONY = '#A5622F';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.25, y + r * 0.1, r * 0.52, K.ink()) + C(x + r * 0.45, y - r * 0.22, r * 0.19, W); }
  function cheek(x, y) { return E(x, y, 6, 4, '#FF8E9E'); }
  function rope(d, w) { return L(d, K.ink(), w + 4) + L(d, '#EBCB8B', w); }
  function hat(x, y, s, col, rot) { // sits on y
    return G(x, y, s, P('M-19 -5C-22 -36 -8 -34 0 -28C8 -34 22 -36 19 -5Z', col, 3) + R(-19, -13, 38, 8, RED, 2.2) + P('M-40 -12Q-30 4 0 3Q30 4 40 -12Q22 -3 0 -5Q-22 -3 -40 -12Z', col, 3), rot);
  }
  function flower(x, y, r) {
    var s = '', i;
    for (i = 0; i < 5; i++) s += C(x + r * Math.cos(i * 1.2566), y + r * Math.sin(i * 1.2566), r * 0.7, W, 2);
    return s + C(x, y, r * 0.65, SUN2, 2);
  }
  function cactus(x, y, s, withHat) {
    var arms = 'M-8 -50H-32V-84M8 -36H32V-70';
    var b = L(arms, K.ink(), 23) + L(arms, CACTUS, 17) + R(-17, -112, 34, 112, CACTUS, 3, 17);
    b += L('M-6 -96v80M7 -96v80', CACTUS2, 2.6) + eye(-7, -76, 6.5) + eye(8, -76, 6.5) + cheek(-11, -63) + cheek(12, -63) + L('M-5 -62q6 7 11 0', K.ink(), 2.6);
    b += withHat ? hat(0, -106, 0.8, withHat, -8) : flower(2, -114, 7);
    return G(x, y, s, b);
  }
  function bale(x, y, s) { return G(x, y, s, R(-40, -46, 80, 46, HAY, 3, 8) + L('M-16 -46v46M16 -46v46', WOOD2, 5) + L('M-32 -34l10 3M-6 -18l12 -4M24 -30l9 4M-30 -10l9 -3M26 -10l8 -2M-4 -38l8 2', HAY2, 3) + L('M-40 -38l-10 -5M40 -16l11 3M-12 -46l-4 -9', HAY2, 3)); }
  function barrel(x, y, s) { return G(x, y, s, P('M-28 -68H28Q42 -34 28 0H-28Q-42 -34 -28 -68Z', BLUE, 3) + L('M-33 -52H33M-33 -16H33', K.ink(), 8) + L('M-33 -52H33M-33 -16H33', CREAM, 4) + K.star(0, -34, 11, SUN2)); }
  function fence(x1, x2, y, h) {
    var s = '', x;
    s += R(x1, y - h * 0.8, x2 - x1, h * 0.18, WOOD3, 3, 3) + R(x1, y - h * 0.42, x2 - x1, h * 0.18, WOOD3, 3, 3);
    for (x = x1 + 8; x < x2 - 10; x += 76) s += R(x, y - h, 17, h, WOOD, 3, 4);
    return s;
  }
  function wheel(x, y, r) {
    var s = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += L('M0 0L' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r), K.ink(), 9) + L('M0 0L' + f(Math.cos(a) * r) + ' ' + f(Math.sin(a) * r), WOOD3, 4.5); }
    var rim = 'M' + -r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0';
    return G(x, y, 1, K.live('spin', s + L(rim, K.ink(), 14) + L(rim, WOOD, 8) + C(0, 0, r * 0.22, RED, 3)));
  }
  function weedball(x, y, s) { // a tumbleweed with eyes
    return G(x, y, s, C(0, 0, 30, HAY2, 3) + L('M-26 -6C-10 -34 30 -14 20 10C10 34 -28 16 -18 -6C-8 -28 28 4 4 20C-16 30 -20 4 -2 -2M-22 16C0 -6 14 26 26 -8', WOOD2, 3) + L('M-30 -10l-9 -6M24 -20l10 -8M20 24l9 7M-18 26l-6 9', WOOD2, 3) + eye(-7, -5, 9) + eye(12, -5, 9) + L('M-4 10q7 7 14 0', K.ink(), 3) +
      L('M-48 8h-16M-44 22h-12', K.ink(), 3));
  }
  function bull(x, y, s) { // head and shoulders; grumpy brows, a daisy in the mouth. x,y is the bottom
    var b = P('M-52 0C-60 -50 -30 -66 0 -66C30 -66 60 -50 52 0Z', BULL, 3);
    b += P('M-30 -92C-58 -88 -72 -108 -62 -126C-58 -108 -44 -104 -26 -108ZM30 -92C58 -88 72 -108 62 -126C58 -108 44 -104 26 -108Z', CREAM, 3);
    b += E(-42, -82, 15, 8, BULL, 3) + E(42, -82, 15, 8, BULL, 3) + P('M-36 -98C-36 -128 36 -128 36 -98L32 -58Q0 -36 -32 -58Z', BULL, 3);
    b += eye(-15, -88, 9) + eye(15, -88, 9) + L('M-28 -104L-6 -96M28 -104L6 -96', K.ink(), 5) + E(0, -56, 30, 19, '#E8B59A', 3) + E(-12, -60, 4, 6, DARK) + E(12, -60, 4, 6, DARK) + L('M-12 -46q12 7 24 0', K.ink(), 2.6);
    b += C(0, -42, 8, 'none', 0) + L('M6 -44q22 6 34 -6', CACTUS2, 4) + flower(44, -52, 9) + cheek(-30, -72) + cheek(30, -72);
    b += P('M-10 -122q4 -18 12 -4q10 -12 10 4Z', DARK, 2);
    return G(x, y, s, b);
  }
  function rockingHorse(x, y, s) {
    var b = L('M-64 -12Q0 22 64 -12', K.ink(), 15) + L('M-64 -12Q0 22 64 -12', RED, 9);
    b += L('M-28 -36L-40 -4M26 -36L38 -4', K.ink(), 15) + L('M-28 -36L-40 -4M26 -36L38 -4', CREAM, 9);
    b += K.live('wag', P('M-36 -58Q-66 -60 -62 -26Q-48 -36 -34 -42Z', DARK, 2.6));
    b += E(-2, -48, 40, 21, CREAM, 3) + P('M16 -56L32 -98Q52 -106 66 -82Q70 -68 54 -68L44 -72L36 -40Z', CREAM, 3) + P('M32 -98L34 -114L44 -100Z', CREAM, 2.6) + P('M30 -100Q12 -88 16 -60L28 -68Z', DARK, 2.4);
    b += eye(46, -88, 6) + C(62, -76, 2.2, DARK) + L('M54 -72q6 3 10 -1', K.ink(), 2) + P('M-18 -68H12Q14 -46 -4 -44Q-20 -48 -18 -68Z', TEAL, 3) + C(-24, -50, 6, BLUE) + C(6, -36, 4, BLUE);
    return G(x, y, s, b);
  }
  function boot(x, y, s, col, star) { // hangs from x,y
    return G(x, y, s, P('M-14 4H14V34Q16 40 32 44Q40 48 36 56H-14Z', col, 3) + L('M-14 56H36', WOOD2, 6) + L('M-9 10q9 7 18 0', CREAM, 2.6) + K.star(0, 30, 9, star) + R(-5, -6, 10, 12, HAY, 2.2, 2));
  }
  function line(x, y, w) {
    return L('M' + x + ' ' + y + 'q' + w / 2 + ' 30 ' + w + ' 0', K.ink(), 3) +
      K.live('wag', boot(x + w * 0.2, y + 12, 0.85, RED, SUN2)) + K.live('wag', boot(x + w * 0.5, y + 17, 0.85, TEAL, CREAM)) + K.live('wag', boot(x + w * 0.8, y + 12, 0.85, WOOD3, RED));
  }
  function shake(x, y, s) { // a milk shake with a face
    return G(x, y, s, L('M8 -40L22 -70', K.ink(), 9) + L('M8 -40L22 -70', TEAL, 5) + P('M-20 -30C-30 -40 -18 -52 -8 -46C-8 -62 16 -60 14 -46C26 -52 30 -36 20 -30Z', CREAM, 2.6) + C(-6, -56, 7, RED, 2.4) +
      P('M-22 -30H22L15 24H-15Z', PINK, 3) + eye(-8, -10, 5) + eye(8, -10, 5) + L('M-6 4q6 6 12 0', K.ink(), 2.4) + R(-18, 24, 36, 7, CREAM, 2.4, 3));
  }
  function saloon(x, y, s) { // stands on y
    var b = P('M-92 0V-150H-66V-176H-30V-196H30V-176H66V-150H92V0Z', TEAL, 3) + R(-98, -152, 196, 12, CREAM, 3, 3);
    b += C(0, -168, 30, CREAM, 3) + G(0, -166, 0.6, shake(0, 8, 1));
    b += R(-44, -96, 88, 96, DARK, 3, 4);
    b += K.live('flap', P('M-42 -70q19 -18 38 0V-24q-19 -8 -38 0ZM42 -70q-19 -18 -38 0V-24q19 -8 38 0Z', WOOD3, 3) + L('M-36 -58h26M-36 -46h26M-36 -34h26M10 -58h26M10 -46h26M10 -34h26', WOOD2, 3));
    b += eye(-10, -80, 6) + eye(10, -80, 6);
    b += R(-82, -112, 28, 40, SUN2, 3, 14) + R(54, -112, 28, 40, SUN2, 3, 14) + L('M-68 -112v40M68 -112v40M-82 -92h28M54 -92h28', K.ink(), 2);
    b += R(-102, -130, 204, 13, RED, 3, 4) + R(-100, -4, 200, 12, WOOD, 3, 3);
    return G(x, y, s, b);
  }
  function mesa(x, y, w, h, col) { return P('M' + x + ' ' + y + 'l' + f(w * 0.12) + ' ' + -h * 0.5 + 'l' + f(w * 0.06) + ' ' + -h * 0.5 + 'h' + f(w * 0.56) + 'l' + f(w * 0.08) + ' ' + h * 0.55 + 'l' + f(w * 0.18) + ' ' + h * 0.45 + 'Z', col, 3) + L('M' + f(x + w * 0.18) + ' ' + (y - h * 0.66) + 'h' + f(w * 0.56) + 'M' + f(x + w * 0.1) + ' ' + (y - h * 0.3) + 'h' + f(w * 0.74), MESA2, 4); }
  function sunset(x, y, r) { return C(x, y, r * 1.3, '#FFC45C') + C(x, y, r, SUN, 3) + eye(x - r * 0.3, y - r * 0.25, r * 0.17) + eye(x + r * 0.3, y - r * 0.25, r * 0.17) + L('M' + f(x - r * 0.22) + ' ' + f(y + r * 0.08) + 'q' + f(r * 0.22) + ' ' + f(r * 0.22) + ' ' + f(r * 0.44) + ' 0', K.ink(), 3) + cheek(x - r * 0.52, y + r * 0.04) + cheek(x + r * 0.52, y + r * 0.04); }

  return {
    id: 'cowboys', group: 'adventure', name: 'Cowboy town',
    tokens: { wall: SAND, wallLine: SAND2, wallInk: DARK, ink: DARK, boardA: '#FCF6EA', boardB: '#F4E9D4',
      ghost: '#8C6248', shutterA: RED, shutterB: CREAM, junk: HAY, junkEdge: '#FFE08A', solidA: WOOD,
      solidB: WOOD3, fog: '#FFF7EA', button: CREAM, buttonInk: DARK, chosen: SUN2, chosenInk: DARK, dark: false },
    look: { frame: WOOD, inside: '#FFF3D9', stripe: '#FBE4BC', sill: WOOD3, under: WOOD2 },
    awningHeight: 50,
    // a leather fringe
    awningEdge: function (o) {
      var s = '', k, j, x, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        for (j = 0; j < 3; j++) {
          x = o.m + k * o.sw + j * o.sw / 3;
          s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw / 3) + 'v' + f(d * 0.55) + 'l' + f(-o.sw / 6) + ' ' + f(d * 0.45) + 'l' + f(-o.sw / 6) + ' ' + f(-d * 0.45) + 'Z', k % 2 ? WOOD3 : o.col, 1.5);
        }
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.12) + 'H' + (w - ol), WOOD2, Math.max(2, h * 0.1));
      if (h >= 30) s += K.star(w * 0.88, h * 0.34, f(h * 0.18), SUN2);
      return s;
    },
    sillTop: function (x, sy, w) {
      return flower(x + 8, sy - 6, 5) + G(x + w - 4, sy, 0.2, cactus(0, 0, 1));
    },
    // saloon doors, with somebody peeping over the top
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168) & 3, s = R(x, y, w, h, DARK, 3, 8), dy = y + h * 0.44, dh = h * 0.42, k;
      var who = [PONY, '#C9C2B8', HAY, BULL][i];
      s += P('M' + f(cx - 24) + ' ' + f(dy + 14) + 'L' + f(cx - 26) + ' ' + f(dy - 40) + 'L' + f(cx - 10) + ' ' + f(dy - 22) + 'Q' + f(cx) + ' ' + f(dy - 26) + ' ' + f(cx + 10) + ' ' + f(dy - 22) + 'L' + f(cx + 26) + ' ' + f(dy - 40) + 'L' + f(cx + 24) + ' ' + f(dy + 14) + 'Z', who, 2.6);
      s += eye(f(cx - 9), f(dy - 10), 7.5) + eye(f(cx + 9), f(dy - 10), 7.5);
      for (k = -1; k <= 1; k += 2) {
        s += P('M' + f(cx + k * 2) + ' ' + f(dy + 8) + 'Q' + f(cx + k * w * 0.24) + ' ' + f(dy - 14) + ' ' + f(cx + k * (w / 2 - 5)) + ' ' + f(dy + 4) + 'V' + f(dy + dh) + 'L' + f(cx + k * 2) + ' ' + f(dy + dh - 4) + 'Z', WOOD3, 3);
        s += L('M' + f(cx + k * 8) + ' ' + f(dy + dh * 0.45) + 'H' + f(cx + k * (w / 2 - 12)) + 'M' + f(cx + k * 8) + ' ' + f(dy + dh * 0.7) + 'H' + f(cx + k * (w / 2 - 12)), WOOD2, 4);
      }
      return s + K.star(cx, y + 18, 9, SUN2);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SAND);
      s += R(-400, -400, 1520, 470, SKY) + sunset(362, 56, 30) + mesa(-60, 70, 190, 52, MESA) + mesa(176, 70, 130, 36, MESA) + mesa(440, 70, 160, 44, MESA) + mesa(640, 70, 140, 56, MESA);
      s += L('M-400 70H1120', K.ink(), 3) + cactus(194, 72, 0.38) + cactus(526, 72, 0.34) + weedball(30, 66, 0.35);
      return s;
    },
    front: function () {
      var s = P('M-400 270Q0 262 360 270T1120 268V700H-400Z', '#D9914F', 3);
      s += fence(-20, 740, 292, 40);
      s += bale(46, 298, 0.7) + cactus(112, 296, 0.6, WOOD) + rockingHorse(212, 290, 0.62) + bull(362, 300, 0.56) + barrel(462, 297, 0.6) + saloon(590, 298, 0.34) + weedball(684, 280, 0.55);
      return s;
    },
    backdrop: function () {
      var s = R(-10, -10, 1220, 820, SKY);
      s += sunset(600, 64, 46) + P('M-10 118Q200 92 420 116T880 110T1210 112V810H-10Z', SAND, 3);
      s += mesa(-20, 118, 230, 96, MESA) + mesa(930, 114, 260, 92, MESA) + mesa(330, 114, 130, 46, MESA) + mesa(730, 112, 150, 56, MESA);
      s += L('M380 260q14 -8 28 0M740 390q14 -8 28 0M430 520q14 -8 28 0M790 610q14 -8 28 0', SAND2, 6);
      // left: saloon, boots on a line, cactus
      s += saloon(170, 390, 1.15) + R(12, 414, 14, 130, WOOD, 3, 4) + R(294, 414, 14, 130, WOOD, 3, 4) + line(20, 430, 280) + cactus(62, 650, 1.5, BLUE) + rockingHorse(235, 640, 1.25);
      // right: the rodeo ring
      s += cactus(1150, 330, 1.2, RED) + R(920, 300, 20, 120, WOOD, 3, 4) + wheel(930, 300, 56) + bale(930, 446, 1) + rope('M1040 150C1000 190 1020 250 1080 240C1140 228 1120 160 1060 172C1010 182 990 240 930 244', 6) + weedball(1090, 440, 1.2);
      s += fence(880, 1215, 610, 120) + bull(1040, 660, 1.45) + barrel(915, 668, 1.15) + hat(1162, 492, 1.1, WOOD2, 12);
      // the street
      s += P('M-10 690Q300 668 600 694T1210 682V810H-10Z', '#D9914F', 3.5);
      s += bale(60, 752, 1.4) + bale(150, 784, 1.2) + bale(104, 696, 1) + cactus(330, 746, 0.9) + bale(440, 770, 1.2) + wheel(548, 742, 42) + weedball(668, 746, 1.3) + cactus(778, 772, 1, WOOD) + barrel(1130, 776, 1.2) + bale(960, 776, 1.1);
      s += flower(386, 768, 8) + flower(720, 784, 7) + flower(870, 746, 8);
      return s;
    },
    pet: { move: 'hop',
      draw: function () {
        var legs = 'M-24 16Q-36 28 -50 26M-8 22Q-6 36 -18 44M14 22Q28 32 26 45M28 14Q46 18 52 32';
        var hooves = 'M-50 26l-6 -1M-18 44l-6 3M26 45l1 5M52 32l3 5';
        var s = K.live('wag', P('M-30 -4C-52 -24 -72 -6 -62 14C-60 4 -52 2 -50 6C-58 16 -52 28 -44 30C-48 18 -38 14 -26 12Z', DARK, 3));
        s += L(legs, K.ink(), 16) + L(legs, PONY, 10) + L(hooves, DARK, 10);
        s += E(-4, 8, 33, 23, PONY, 3) + P('M-20 -8C-8 -14 2 -4 -6 4C-16 8 -26 0 -20 -8Z', CREAM) + C(-20, 17, 5, CREAM);
        s += P('M8 0L14 -26Q18 -44 34 -42Q52 -40 56 -20Q66 -12 62 0Q54 10 42 2Q34 8 30 12Z', PONY, 3);
        s += P('M14 -34Q-6 -34 -4 -16Q4 -18 8 -14Q0 -4 8 2Q12 -8 20 -12Z', DARK, 3);
        s += E(52, -4, 13, 10, CREAM, 2.6) + C(58, -6, 2.4, DARK) + L('M45 1q7 6 14 0', K.ink(), 2.6);
        s += C(33, -20, 9.5, W, 2.6) + C(36, -19, 5.6, DARK) + C(38, -22, 2.2, W) + L('M24 -29l-5 -3M27 -32l-3 -5', K.ink(), 2) + cheek(28, -7);
        // scarf, then the hat
        s += K.live('flap', P('M10 4L-8 -2L2 14Z', RED, 2.6)) + P('M8 0Q22 10 38 6L24 24Z', RED, 3) + C(20, 9, 1.8, W) + C(28, 13, 1.8, W);
        s += hat(24, -32, 0.72, '#E8B368', -10);
        return s;
      }
    },
    picture: function () {
      var s = R(1, 1, 158, 50, SKY) + sunset(80, 26, 16) + mesa(4, 50, 58, 30, MESA) + mesa(100, 50, 58, 24, MESA) + P('M1 48H159V95H1Z', SAND, 2.4);
      s += saloon(36, 74, 0.3) + fence(70, 159, 80, 24) + bull(116, 88, 0.42) + cactus(146, 92, 0.38, BLUE) + bale(24, 93, 0.45) + weedball(70, 80, 0.34);
      return s;
    },
    winnerBack: function () {
      return R(1, 1, 158, 60, SKY) + sunset(80, 24, 14) + P('M1 56H159V190H1Z', SAND, 2.4) + mesa(2, 56, 48, 30, MESA) + mesa(110, 56, 48, 26, MESA) + cactus(14, 180, 0.6, BLUE) + cactus(148, 180, 0.5);
    },
    winnerFront: function () {
      return P('M1.5 178Q80 170 158.5 178V199H1.5Z', '#D9914F', 2.4) + bale(28, 196, 0.45) + bale(132, 196, 0.45) + weedball(80, 189, 0.3) + flower(58, 190, 4) + flower(102, 190, 4);
    },
    // a hay bale tied with a scarf in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.18, '#F4C84A', 0);
      K.rect(g, x + u(0.16), y + u(0.16), u(0.24), Math.max(1, u(0.06)), '#C8952A');
      K.rect(g, x + u(0.58), y + u(0.78), u(0.26), Math.max(1, u(0.06)), '#C8952A');
      K.rect(g, x + lw, y + u(0.36), s - 2 * lw, u(0.26), color);
      K.poly(g, [x + u(0.36), y + u(0.5), x + u(0.64), y + u(0.5), x + u(0.5), y + u(0.86)], color);
      K.box2(g, x + p, y + p, w, w, s * 0.18, null, lw, K.ink());
      K.box2(g, x + u(0.34), y + u(0.32), u(0.32), u(0.32), u(0.1), color, thin, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.48), u(0.3));
    },
    // fence boards, a horseshoe now and then
    solid: function (g, x, y, s, col, u) {
      K.rect(g, x, y + u(0.47), s, Math.max(1, u(0.08)), '#6E3D1B');
      K.dot(g, x + u(0.14), y + u(0.23), s * 0.05, DARK); K.dot(g, x + u(0.86), y + u(0.77), s * 0.05, DARK);
      if ((col | 0) % 3 === 1) {
        K.dot(g, x + u(0.5), y + u(0.46), s * 0.28, '#C9D2D8'); K.dot(g, x + u(0.5), y + u(0.46), s * 0.15, '#B5723B');
        K.rect(g, x + u(0.38), y + u(0.54), u(0.24), u(0.22), '#B5723B');
      }
    }
  };
});
