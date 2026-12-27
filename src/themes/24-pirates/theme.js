/* Pirate ship: the whole block went to sea, and the treasure turns out to include a rubber duck. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SEA = '#2A74A8', SEA2 = '#236593', DEEP = '#0E2A3F', FOAM = '#D6F1F6', SKY = '#BFE6F5',
    WOOD = '#B9773F', WOOD2 = '#8C5328', WOOD3 = '#D89A5C', SAIL = '#FFF3DA', RED = '#E9574C', GOLD = '#FFD23F', GOLD2 = '#E5A51D',
    GREEN = '#3FAE5A', LIME = '#A4D65E', PINK = '#F48FB1', PURPLE = '#8E6CC8', ORANGE = '#F7902F', GREY = '#7F99AC', PAPER = '#F5DFA9';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.25, y + r * 0.1, r * 0.52, K.ink()) + C(x + r * 0.45, y - r * 0.22, r * 0.19, W); }
  function cheek(x, y) { return E(x, y, 6, 4, '#FF8E9E'); }
  function coin(x, y, r) { return C(x, y, r, GOLD, 2.4) + C(x, y, r * 0.5, GOLD2); }
  function gem(x, y, s, col) { return G(x, y, s, P('M-10 -4L-5 -11H5L10 -4L0 10Z', col, 2.4) + L('M-10 -4H10M-4 -4L0 9M4 -4L0 9', W, 1.4)); }
  function waves(x1, x2, y, step) {
    var d = 'M' + x1 + ' ' + y, x;
    for (x = x1; x < x2; x += step) d += 'q' + step / 4 + ' ' + -step / 4 + ' ' + step / 2 + ' 0t' + step / 2 + ' 0';
    return d;
  }
  function cloud(x, y, s) { return G(x, y, s, P('M-40 12C-58 12 -56 -14 -34 -10C-34 -34 2 -36 8 -16C24 -30 48 -18 40 -2C60 -2 58 12 40 12Z', W, 2.6)); }
  function gull(x, y, s) { return G(x, y, s, K.live('flap', L('M-22 -8Q-10 -16 0 0Q10 -16 22 -8', K.ink(), 6) + L('M-22 -8Q-10 -16 0 0Q10 -16 22 -8', W, 2.5)) + C(0, 2, 6, W, 2.4) + P('M5 1l9 3l-9 3Z', ORANGE, 1.6)); }
  function planks(x, y, w, h, n) {
    var s = R(x, y, w, h, WOOD, 3, 6), i;
    for (i = 1; i < n; i++) s += L('M' + (x + 3) + ' ' + f(y + h * i / n) + 'h' + (w - 6), WOOD2, 3);
    for (i = 0; i < w - 20; i += 64) s += C(x + 16 + i, y + h / (n * 2), 2.4, DEEP) + C(x + 44 + i, y + h - h / (n * 2), 2.4, DEEP);
    return s;
  }
  // a mast with one striped, patched sail; x,y is the foot
  function mast(x, y, s, stripe, flag) {
    var sail = 'M-78 -232Q0 -214 78 -232Q58 -168 82 -96Q0 -74 -82 -96Q-58 -168 -78 -232Z';
    var b = R(-8, -262, 16, 262, WOOD2, 3, 6) + P(sail, SAIL, 3);
    b += P('M-72 -192Q0 -174 72 -192Q68 -178 68 -164Q0 -145 -68 -164Q-68 -178 -72 -192Z', stripe) + P('M-74 -134Q0 -115 74 -134L78 -116Q0 -95 -78 -116Z', stripe) + L(sail, K.ink(), 3);
    b += G(38, -148, 1, R(-13, -13, 26, 26, PINK, 2.4, 3) + L('M-17 -5h8M-17 6h8M9 -5h8M9 6h8M-5 -17v8M6 9v8', K.ink(), 1.8), 8);
    b += R(-90, -240, 180, 13, WOOD, 3, 6);
    if (flag) b += K.live('wag', P('M8 -262Q34 -274 62 -262V-226Q34 -238 8 -226Z', DEEP, 3) + boneFish(35, -246, 0.7));
    else b += K.live('wag', P('M8 -262L48 -252L8 -240Z', stripe, 3));
    return G(x, y, s, b);
  }
  function boneFish(x, y, s) { // the friendly flag: a grinning fish bone
    return G(x, y, s, L('M-18 0H14M-12 -9l6 9l-6 9M-1 -9l6 9l-6 9', W, 4) + P('M-18 0L-30 -10V10Z', W) + P('M12 -12Q34 -10 32 0Q34 12 12 12Z', W) + C(20, -3, 3.2, DEEP) + L('M18 5q5 4 10 -1', DEEP, 2.2));
  }
  function ladder(x, y, h) {
    var s = '', i;
    for (i = 14; i < h; i += 24) s += L('M' + x + ' ' + (y + i) + 'h34', K.ink(), 8) + L('M' + x + ' ' + (y + i) + 'h34', WOOD3, 4);
    return L('M' + x + ' ' + y + 'v' + h + 'M' + (x + 34) + ' ' + y + 'v' + h, K.ink(), 7) + L('M' + x + ' ' + y + 'v' + h + 'M' + (x + 34) + ' ' + y + 'v' + h, PAPER, 3) + s;
  }
  function duck(x, y, s) {
    return G(x, y, s, P('M-18 -2Q-30 -10 -24 -16Q-16 -8 -6 -10C-12 -34 24 -36 20 -12C28 2 16 12 0 12C-14 12 -20 8 -18 -2Z', '#FFE45C', 2.6) + eye(8, -20, 4.5) + P('M18 -17q14 0 13 5q-6 5 -15 1Z', ORANGE, 2) + L('M-9 0q8 7 16 1', K.ink(), 2));
  }
  function chest(x, y, s) { // overflowing, stands on y
    var b = P('M-58 -52C-64 -104 64 -104 58 -52Z', WOOD2, 3) + P('M-48 -54C-50 -88 50 -88 48 -54Z', '#5E3518');
    var i, at = [[-40, -56], [-22, -64], [-2, -58], [18, -66], [38, -56], [-30, -50], [8, -52], [28, -50], [-12, -70]];
    for (i = 0; i < at.length; i++) b += coin(at[i][0], at[i][1], 11);
    b += gem(-26, -74, 1.2, RED) + gem(34, -72, 1.1, GREEN) + gem(2, -80, 0.9, PURPLE) + duck(16, -84, 0.95);
    b += R(-58, -52, 116, 52, WOOD, 3, 8) + R(-42, -52, 12, 52, GOLD, 2.4) + R(30, -52, 12, 52, GOLD, 2.4) + R(-13, -38, 26, 26, GOLD, 2.6, 5) + C(0, -28, 4.5, DEEP) + L('M0 -26v8', DEEP, 4);
    return G(x, y, s, b + coin(-68, -8, 10) + coin(70, -6, 9) + coin(60, -20, 8));
  }
  function parrot(x, y, s) { // on a perch, x,y the feet
    var b = K.live('wag', P('M-8 -14Q-30 10 -34 34L-22 30L-18 40Q-2 14 6 -8Z', '#3D7BE0', 3));
    b += P('M-20 -30C-26 -70 28 -76 26 -40C26 -12 10 0 -4 0C-18 -2 -20 -14 -20 -30Z', RED, 3) + E(8, -20, 11, 15, GOLD);
    b += K.live('flap', P('M-14 -38Q6 -40 4 -18Q0 -2 -16 2Q-28 -18 -14 -38Z', GREEN, 3));
    b += eye(10, -48, 8) + P('M20 -50Q40 -48 32 -30Q28 -38 20 -38Z', GOLD2, 2.6) + E(9, -35, 5, 3, PINK) + L('M-6 0v8M8 0v8', ORANGE, 5);
    b += L('M-14 -62L22 -44', K.ink(), 2.5) + E(-4, -54, 7, 7, DEEP);
    return G(x, y, s, b);
  }
  function octopus(x, y, s) { // steering; x,y is under the wheel
    var sp = '', i, a;
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; sp += L('M0 0L' + f(Math.cos(a) * 46) + ' ' + f(Math.sin(a) * 46), K.ink(), 11) + L('M0 0L' + f(Math.cos(a) * 45) + ' ' + f(Math.sin(a) * 45), WOOD3, 6); }
    var wheel = K.live('spin', sp + C(0, 0, 31, 'none', 0) + L('M-31 0a31 31 0 1 0 62 0a31 31 0 1 0 -62 0', K.ink(), 13) + L('M-31 0a31 31 0 1 0 62 0a31 31 0 1 0 -62 0', WOOD, 8) + C(0, 0, 9, GOLD, 2.6));
    var arms = 'M-34 -78C-70 -70 -70 -30 -38 -20M34 -78C70 -70 70 -30 38 -20M-26 -56C-40 -30 -60 4 -76 -8M26 -56C40 -30 60 4 76 -8';
    var head = P('M-40 -62C-52 -146 52 -146 40 -62Q0 -44 -40 -62Z', PURPLE, 3) + eye(-14, -92, 10) + eye(14, -92, 10) + cheek(-28, -76) + cheek(28, -76) + P('M-8 -76q8 12 16 0Z', DEEP, 2) +
      P('M-30 -122Q0 -146 30 -122Q0 -130 -30 -122Z', RED, 2.6) + P('M28 -124l18 -6l-6 14Z', RED, 2.4);
    return G(x, y, s, L(arms, K.ink(), 17) + L(arms, PURPLE, 11) + head + G(0, -20, 1, wheel) + C(-38, -20, 7, PURPLE, 2.4) + C(38, -20, 7, PURPLE, 2.4));
  }
  function barrel(x, y, s, cat) {
    var b = '';
    if (cat) b += P('M-24 -74L-27 -106L-10 -94Q0 -98 10 -94L27 -106L24 -74Z', ORANGE, 3) + eye(-10, -84, 6.5) + eye(10, -84, 6.5) + P('M-3 -76h6l-3 4Z', PINK, 1.6);
    b += P('M-30 -74H30Q44 -38 30 0H-30Q-44 -38 -30 -74Z', WOOD, 3) + L('M-35 -58H35M-35 -16H35', K.ink(), 9) + L('M-35 -58H35M-35 -16H35', GREY, 5) + L('M-13 -70q-7 33 0 66M13 -70q7 33 0 66', WOOD2, 2.6);
    if (cat) b += E(-15, -73, 8, 5, ORANGE, 2.4) + E(15, -73, 8, 5, ORANGE, 2.4);
    return G(x, y, s, b);
  }
  function map(x, y, s, rot) {
    return G(x, y, s, P('M-62 -42Q-30 -50 0 -42Q30 -34 62 -44V40Q30 50 0 42Q-30 34 -62 44Z', PAPER, 3) + P('M-46 18q10 -22 28 -8q4 16 -10 18Z', LIME, 2) +
      L('M-36 8C-20 -40 6 -8 10 6S36 16 36 -12', DEEP, 3, ' stroke-dasharray="6 7"') + L('M28 -24l18 18M46 -24l-18 18', RED, 7) + L('M-6 30q6 -5 12 0t12 0', SEA, 2.6), rot);
  }
  function whale(x, y, s) { // x,y on the water line
    var spout = L('M-6 -58Q-6 -86 -26 -88M-6 -58Q-4 -88 16 -92M-6 -60v-34', K.ink(), 9) + L('M-6 -58Q-6 -86 -26 -88M-6 -58Q-4 -88 16 -92M-6 -60v-34', FOAM, 5);
    return G(x, y, s, K.live('wag', spout) + K.live('wag', P('M50 -10Q68 -22 66 -44Q76 -36 82 -46Q94 -20 70 -8Z', '#6FA8DC', 3)) +
      P('M-70 0C-72 -44 -34 -60 4 -58C44 -54 64 -28 76 0Z', '#6FA8DC', 3) + eye(-40, -26, 9) + cheek(-24, -13) + L('M-64 -13q14 14 30 2', K.ink(), 3) + L(waves(-86, 76, 0, 28), FOAM, 5));
  }
  function bottle(x, y, s, rot) {
    return G(x, y, s, P('M-30 -14H14Q22 -7 32 -7V7Q22 7 14 14H-30Q-38 0 -30 -14Z', '#9FE0C4', 3) + R(32, -8, 10, 16, WOOD3, 2.4, 2) + R(-22, -8, 30, 16, PAPER, 2.2, 3) + L('M-16 -2h18M-16 4h12', DEEP, 1.6) + L('M-28 -8h10', W, 3), rot);
  }

  return {
    id: 'pirates', group: 'adventure', name: 'Pirate ship',
    tokens: { wall: SEA, wallLine: SEA2, wallInk: W, ink: DEEP, boardA: '#FBF6EA', boardB: '#F1E8D3',
      ghost: '#4A6C83', shutterA: RED, shutterB: SAIL, junk: WOOD, junkEdge: WOOD3, solidA: WOOD2,
      solidB: WOOD, fog: '#F2FAFC', button: SAIL, buttonInk: DEEP, chosen: GOLD, chosenInk: DEEP, dark: false },
    look: { frame: WOOD3, inside: '#FFF6E4', stripe: '#FBE9C8', sill: WOOD, under: WOOD2 },
    frame: 'round',
    awningHeight: 50,
    // the lower edge is a little sail cut into points
    awningEdge: function (o) {
      var s = '', k, x, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'L' + f(x + o.sw / 2) + ' ' + f(o.bh + d) + 'Z', k % 2 ? SAIL : o.col, o.ol);
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.1) + 'H' + (w - ol), WOOD2, Math.max(2, h * 0.1));
      if (h >= 30) s += coin(w * 0.88, h * 0.32, f(h * 0.13));
      return s;
    },
    sillTop: function (x, sy, w) {
      return coin(x + 7, sy - 5, 6) + coin(x + 13, sy - 2, 5) + gem(x + w - 6, sy - 6, 0.7, RED);
    },
    // a porthole; somebody keeps watch behind it
    closed: function (x, y, w, h) {
      var cx = x + w / 2, cy = y + h * 0.52, r = Math.min(w, h) * 0.36, i = Math.round(x / 168) & 3, s = R(x, y, w, h, WOOD, 3, 12), k;
      s += L('M' + (x + 4) + ' ' + f(y + h * 0.18) + 'h' + (w - 8) + 'M' + (x + 4) + ' ' + f(y + h * 0.86) + 'h' + (w - 8), WOOD2, 3);
      s += C(cx, cy, r + 8, GOLD, 3) + C(cx, cy, r, DEEP, 3);
      if (i % 2) s += C(cx, cy + 6, r * 0.62, PURPLE, 2.4) + eye(f(cx - 9), f(cy), 7) + eye(f(cx + 9), f(cy), 7) + L('M' + f(cx - 5) + ' ' + f(cy + 13) + 'q5 5 10 0', W, 2.4);
      else s += P('M' + f(cx - r * 0.6) + ' ' + f(cy + r * 0.6) + 'L' + f(cx - r * 0.55) + ' ' + f(cy - r * 0.55) + 'L' + f(cx - r * 0.15) + ' ' + f(cy - r * 0.15) + 'H' + f(cx + r * 0.15) + 'L' + f(cx + r * 0.55) + ' ' + f(cy - r * 0.55) + 'L' + f(cx + r * 0.6) + ' ' + f(cy + r * 0.6) + 'Z', ORANGE, 2.4) +
        eye(f(cx - 9), f(cy + 6), 7) + eye(f(cx + 9), f(cy + 6), 7) + P('M' + f(cx - 3) + ' ' + f(cy + 15) + 'h6l-3 4Z', PINK, 1.6);
      for (k = 0; k < 4; k++) s += C(cx + (k % 2 ? 1 : -1) * (r + 4) * 0.72, cy + (k < 2 ? -1 : 1) * (r + 4) * 0.72, 2.2, K.ink());
      return s;
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SEA), x;
      s += R(-400, -400, 1520, 450, SKY) + P(waves(-24, 744, 50, 64) + 'V80H-24Z', SEA, 3) + L(waves(-24, 744, 60, 64), FOAM, 4);
      s += cloud(70, 22, 0.55) + cloud(520, 24, 0.5) + gull(190, 24, 0.8) + gull(650, 20, 0.7);
      s += mast(360, 62, 0.22, RED, true) + whale(528, 56, 0.4) + bottle(200, 68, 0.5, -14);
      for (x = 40; x < 720; x += 130) s += L('M' + x + ' ' + (110 + x % 90) + 'q10 -9 20 0t20 0', FOAM, 3);
      return s;
    },
    front: function () {
      var s = planks(-400, 270, 1520, 120, 4);
      s += barrel(44, 298, 0.62, true) + chest(196, 298, 0.56) + parrot(280, 284, 0.8) + map(366, 282, 0.45, -6) + octopus(486, 300, 0.56) + barrel(580, 298, 0.55) + chest(672, 298, 0.48);
      return s;
    },
    backdrop: function () {
      var s = R(-10, -10, 1220, 140, SKY);
      s += P(waves(-30, 1230, 108, 120) + 'V810H-30Z', SEA, 3.5) + L(waves(-30, 1230, 128, 120), FOAM, 6);
      s += L('M380 250q18 -16 36 0t36 0M700 430q18 -16 36 0t36 0M460 570q18 -16 36 0t36 0M760 210q18 -16 36 0t36 0', SEA2, 6);
      // top edge
      s += C(520, 46, 30, GOLD, 3) + eye(510, 40, 5) + eye(530, 40, 5) + L('M510 56q10 8 20 0', K.ink(), 3) + cloud(640, 52, 1) + cloud(300, 44, 1.1) + cloud(1020, 56, 0.9) + gull(430, 56, 1.1) + gull(742, 40, 1) + gull(882, 66, 0.8);
      // left: mast, ladder, parrot, map
      s += mast(150, 700, 1.7, RED, true) + ladder(266, 310, 390) + parrot(283, 312, 1.35) + map(150, 590, 1.25, -7);
      // right: mast, whale, bottle
      s += mast(1052, 470, 1.25, '#3D7BE0') + whale(1010, 540, 1.3) + bottle(905, 330, 1.2, -16) + L(waves(866, 950, 350, 28), FOAM, 4);
      // the deck
      s += planks(-10, 690, 1220, 130, 4);
      s += barrel(46, 760, 1.25) + barrel(268, 748, 1.3, true) + chest(446, 782, 1.15) + octopus(748, 776, 1.1) + chest(1100, 770, 0.95) + barrel(950, 758, 1.2) + duck(600, 768, 1.2) + coin(560, 776, 12) + coin(636, 780, 10) + gem(860, 772, 1.5, GREEN);
      return s;
    },
    pet: { move: 'fly',
      draw: function () {
        // tail, then the far wing, body, near wing, face, hat and coin
        var s = K.live('wag', P('M-24 12Q-52 16 -66 36L-48 34L-52 48Q-28 38 -12 26Z', '#3D7BE0', 3) + P('M-22 16Q-40 24 -46 34Q-30 34 -16 26Z', GOLD, 2.4));
        s += K.live('flap', P('M-6 -8C-20 -34 -40 -38 -54 -28C-44 -24 -48 -18 -40 -16C-46 -10 -36 -4 -30 -6C-30 4 -16 4 -6 2Z', '#2E8C46', 3));
        s += P('M-28 6C-30 -28 6 -36 24 -28C46 -18 46 18 30 32C16 46 -14 42 -24 26Q-28 18 -28 6Z', RED, 3);
        s += P('M2 14C18 6 36 12 34 24C28 40 8 40 -2 32Z', GOLD);
        s += K.live('flap', P('M4 -2C-12 -10 -36 -2 -46 16C-36 16 -38 24 -28 22C-28 30 -16 28 -14 24C2 26 12 12 4 -2Z', GREEN, 3) + L('M-30 14q12 2 22 -8M-20 20q10 0 16 -8', LIME, 3));
        s += E(22, -10, 17, 18, W, 2.6) + C(26, -12, 9, K.ink()) + C(29, -16, 3.4, W) + C(23, -8, 1.6, W) + cheek(20, 8);
        s += P('M37 -16C58 -18 62 6 46 16Q46 4 36 4Z', ORANGE, 3) + P('M37 6Q46 8 44 15Q38 16 34 9Z', GOLD2, 2.4);
        // eye patch on the far side of the face
        s += L('M-4 -28Q14 -24 40 -22', K.ink(), 2.6) + P('M30 -26Q44 -28 43 -18Q37 -10 31 -18Z', DEEP, 2);
        // hat with a heart
        s += P('M-20 -28Q-12 -60 10 -56Q32 -60 40 -30Q10 -40 -20 -28Z', DEEP, 3) + L('M-16 -30Q10 -41 36 -32', GOLD, 3) + P('M11 -43C4 -48 6 -55 11 -50C16 -55 18 -48 11 -43Z', PINK, 1.6);
        s += coin(52, 18, 11) + L('M46 16q4 -5 9 -3', W, 2);
        s += L('M-2 40v10M14 40v10', ORANGE, 6);
        return s;
      }
    },
    picture: function () {
      var s = R(1, 1, 158, 40, SKY) + P(waves(1, 145, 36, 48) + 'L159 36V95H1Z', SEA, 2.4);
      s += cloud(30, 16, 0.4) + gull(128, 14, 0.6) + mast(82, 80, 0.26, RED, true) + whale(130, 62, 0.4);
      s += planks(1, 76, 158, 19, 2) + chest(36, 92, 0.42) + barrel(84, 93, 0.36, true) + octopus(132, 94, 0.3);
      return s;
    },
    winnerBack: function () {
      return R(1, 1, 158, 40, SKY) + P(waves(1, 145, 34, 48) + 'L159 34V150H1Z', SEA) + L(waves(1, 145, 34, 48), K.ink(), 2.4) + mast(25, 174, 0.34, RED) + mast(137, 174, 0.34, '#3D7BE0') + cloud(80, 18, 0.4);
    },
    winnerFront: function () {
      return planks(1.5, 176, 157, 22.5, 2) + chest(30, 196, 0.36) + barrel(132, 196, 0.34, true) + coin(70, 188, 5) + coin(94, 190, 4) + duck(114, 188, 0.4);
    },
    // a little treasure chest, its lock in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.16, '#B9773F', 0);
      K.rect(g, x + lw, y + u(0.28), s - 2 * lw, Math.max(1, u(0.07)), '#8C5328');
      K.rect(g, x + u(0.14), y + lw, Math.max(1, u(0.07)), s - 2 * lw, GOLD);
      K.rect(g, x + u(0.79), y + lw, Math.max(1, u(0.07)), s - 2 * lw, GOLD);
      K.box2(g, x + u(0.24), y + u(0.36), u(0.52), u(0.52), u(0.12), color, thin, K.ink());
      K.box2(g, x + p, y + p, w, w, s * 0.16, null, lw, K.ink());
      if (s >= 20) { K.dot(g, x + s / 2, y + u(0.57), s * 0.08, K.ink()); K.rect(g, x + u(0.47), y + u(0.59), Math.max(1, u(0.06)), u(0.16), K.ink()); }
    },
    // ship planks with a lost coin now and then
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      K.rect(g, x, y + u(0.47), s, Math.max(1, u(0.07)), '#5E3518');
      K.rect(g, x + u(a ? 0.3 : 0.68), y, Math.max(1, u(0.06)), u(0.47), '#5E3518');
      K.dot(g, x + u(0.14), y + u(0.24), s * 0.05, DEEP);
      if ((col | 0) % 3 === 1) { K.dot(g, x + u(0.5), y + u(0.74), s * 0.17, GOLD); K.dot(g, x + u(0.5), y + u(0.74), s * 0.07, GOLD2); }
      else K.dot(g, x + u(0.82), y + u(0.74), s * 0.05, DEEP);
    }
  };
});
