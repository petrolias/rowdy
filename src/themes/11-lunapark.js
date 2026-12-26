/* Luna park: the neighbours who sold their quiet for a free ride every evening. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#FF9A76', PLUM = '#3A0F33', RED = '#E0314F', YEL = '#FFD23F', TEAL = '#1FA6A0',
    BLUE = '#3D6FE0', PINK = '#FF7FB0', CREAM = '#FFF3DC', WOOD = '#B86A45', SKIN = '#F6C39A', FISH = '#FF8A1F';
  var COLS = [RED, YEL, TEAL, BLUE, PINK];

  function bulb(x, y, r, lit) { return C(x, y, r, lit ? YEL : CREAM, r > 3 ? 2 : 1.4); }
  function bulbs(x1, y, x2, step, r) {
    var s = '', x, k = 0;
    for (x = x1; x <= x2; x += step) s += bulb(x, y, r, k++ % 2);
    return s;
  }
  // flags on a sagging string from (x1,y) to (x2,y)
  function bunting(x1, x2, y, sag, n) {
    var s = L('M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + sag * 2) + ' ' + x2 + ' ' + y, K.ink(), 2), k, t, x, yy;
    for (k = 0; k < n; k++) {
      t = (k + 0.5) / n; x = x1 + (x2 - x1) * t; yy = y + 4 * sag * t * (1 - t);
      s += P('M' + K.n(x - 11) + ' ' + K.n(yy) + 'h22l-11 22Z', COLS[k % 5], 2.5);
    }
    return s;
  }
  // tent roof: stripes from a peak, scalloped hem at y
  function tent(cx, y, w, h, col) {
    var s = '', k, n = 6, sw = w / n, x0 = cx - w / 2, x;
    for (k = 0; k < n; k++) {
      x = x0 + k * sw;
      s += P('M' + cx + ' ' + (y - h) + 'L' + K.n(x + sw) + ' ' + y + 'a' + K.n(sw / 2) + ' ' + K.n(sw * 0.4) + ' 0 0 1 ' + K.n(-sw) + ' 0Z', k % 2 ? CREAM : col, 2.5);
    }
    return s + L('M' + cx + ' ' + (y - h) + 'v-16', K.ink(), 2.5) + K.live('wag', P('M' + cx + ' ' + (y - h - 16) + 'l20 6l-20 7Z', YEL, 2));
  }
  function balloon(x, y, s, col) {
    return G(x, y, s, L('M0 22q-8 14 0 26t-2 26', K.ink(), 1.8) + E(0, 0, 16, 20, col, 3) + P('M-5 24L0 19L5 24Z', col, 2) + L('M-9 -5q2 -9 9 -11', W, 3));
  }
  // feet at y = 0
  function booth(x, y, s) {
    var b = R(-46, -86, 92, 86, TEAL, 3) + R(-30, -74, 60, 38, CREAM, 3, 4) + C(0, -52, 11, SKIN, 2.5) + C(-4, -54, 1.8, K.ink()) + C(4, -54, 1.8, K.ink()) +
      L('M-7 -49q7 6 14 0', K.ink(), 2) + P('M-12 -61q12 -14 24 0Z', RED, 2.5) + R(-38, -38, 76, 9, YEL, 2.5, 2) +
      R(-18, -24, 36, 14, YEL, 2.5, 3) + L('M-8 -17h16', K.ink(), 2);
    return G(x, y, s, b + tent(0, -86, 114, 40, RED));
  }
  function popcorn(x, y, s) {
    var b = L('M38 -30h20v-16', K.ink(), 4) + R(-34, -86, 68, 46, CREAM, 3), k;
    var at = [[-22, -48], [-9, -50], [4, -47], [18, -50], [-15, -58], [-1, -60], [12, -58]];
    for (k = 0; k < at.length; k++) b += C(at[k][0], at[k][1], 8, k % 3 ? '#FFF9E8' : YEL, 2);
    b += L('M-28 -80v22', W, 3) + P('M-42 -84Q0 -118 42 -84Z', RED, 3) + C(0, -102, 5, YEL, 2.5) +
      R(-40, -42, 80, 26, RED, 3, 3) + L('M-22 -40v22M0 -40v22M22 -40v22', CREAM, 8) + R(-40, -42, 80, 26, 'none', 3, 3);
    var wh = C(0, 0, 14, YEL, 3) + L('M-10 0H10M0 -10V10', K.ink(), 2.2) + C(0, 0, 3, RED, 1.5);
    return G(x, y, s, b + G(-22, -13, 1, K.live('spin', wh)) + G(22, -13, 1, K.live('spin', wh)));
  }
  function floss(x, y, s, col) { // one cloud of candy floss on a stick, held at y
    return G(x, y, s, L('M0 0V-26', K.ink(), 6) + L('M0 0V-26', CREAM, 2.5) +
      P('M-10 -24C-28 -22 -30 -44 -16 -46C-22 -62 -2 -72 6 -60C20 -68 32 -50 20 -42C32 -30 18 -18 6 -26C2 -18 -8 -18 -10 -24Z', col, 3) +
      L('M-12 -48q6 -10 16 -9M-6 -34q10 6 18 -4', W, 2.5));
  }
  function flossStall(x, y, s) {
    var b = L('M-44 0V-92M44 0V-92', K.ink(), 7) + floss(-20, -40, 1, PINK) + floss(18, -44, 0.9, '#8FD8F5') +
      R(-50, -44, 100, 44, PINK, 3, 4) + L('M-30 -40v36M-10 -40v36M10 -40v36M30 -40v36', CREAM, 7) + R(-50, -44, 100, 44, 'none', 3, 4) + R(-54, -50, 108, 10, YEL, 3, 3);
    return G(x, y, s, b + tent(0, -92, 120, 32, BLUE));
  }
  // carousel horse looking right, middle of the body at 0,0
  function horse(x, y, s, col) {
    var k = K.ink();
    var b = R(-4, -86, 9, 170, CREAM, 3, 4);
    var t;
    for (t = -80; t < 76; t += 18) b += L('M-3 ' + (t + 8) + 'l7 -7', RED, 4);
    b += K.live('wag', P('M-34 -8C-58 -16 -66 6 -56 26C-52 12 -46 10 -40 14C-44 4 -38 0 -30 4Z', YEL, 3));
    b += L('M-24 12l-10 20l10 14', k, 13) + L('M-24 12l-10 20l10 14', col, 8) + L('M24 10l18 12l-4 18', k, 13) + L('M24 10l18 12l-4 18', col, 8);
    b += E(0, 2, 36, 20, col, 3) + P('M14 -6C18 -30 24 -42 36 -44L52 -30C58 -24 56 -16 48 -16L36 -20C36 -8 32 4 24 8Z', col, 3) +
      P('M34 -42l2 -14l9 12Z', col, 2.5) + P('M34 -44C22 -46 14 -30 12 -8C20 -12 22 -18 22 -18C24 -28 28 -34 36 -36Z', YEL, 3) +
      C(40, -32, 2.8, k) + L('M36 -38q5 -4 9 0', k, 2) + L('M45 -21q4 2 8 -1', k, 2) +
      P('M-18 -17H12Q14 4 -3 8Q-20 4 -18 -17Z', RED, 3) + C(-3, -6, 4, YEL, 2);
    return G(x, y, s, b);
  }
  // big wheel: round cabins look right at any turn
  function wheel(x, y, r, s0) {
    var w = '', k, a, px, py;
    for (k = 0; k < 8; k++) { a = k * Math.PI / 4; w += L('M0 0L' + K.n(Math.cos(a) * r) + ' ' + K.n(Math.sin(a) * r), K.ink(), 5); }
    w += '<circle r="' + r + '" fill="none" stroke="' + K.ink() + '" stroke-width="11"/><circle r="' + r + '" fill="none" stroke="' + CREAM + '" stroke-width="5"/>';
    for (k = 0; k < 8; k++) {
      a = k * Math.PI / 4; px = Math.cos(a) * r; py = Math.sin(a) * r;
      w += C(px, py, r * 0.17, COLS[k % 5], 3) + C(px, py, r * 0.085, CREAM, 2.5);
    }
    w += C(0, 0, r * 0.13, YEL, 3) + C(0, 0, r * 0.05, RED, 2);
    return G(x, y, s0, K.live('spin', w));
  }
  function head(x, y, col) { // a screaming tenant, arms up; neck at y
    var k = K.ink(), arms = 'M-9 4L-18 -22M9 4L18 -22';
    return G(x, y, 1, L(arms, k, 9) + L(arms, col, 4) + C(-18, -23, 5, SKIN, 2.5) + C(18, -23, 5, SKIN, 2.5) + C(0, -8, 14, SKIN, 3) +
      P('M-14 -12C-12 -30 12 -30 14 -12Q4 -19 -14 -12Z', col, 2.5) + C(-3, -11, 3.6, W, 1.6) + C(8, -11, 3.6, W, 1.6) + C(-2, -11, 1.8, k) + C(9, -11, 1.8, k) +
      E(4, -1, 4.5, 6, '#7A1030', 2));
  }
  // the coaster cart, middle at 0,0, 100 wide
  function cart(x, y, s) {
    var k = K.ink();
    var wh = C(0, 0, 11, PLUM, 3) + C(0, 0, 5, CREAM, 1.5) + L('M-9 0H9M0 -9V9', CREAM, 2);
    var b = head(-23, -6, BLUE) + head(14, -7, TEAL) +
      P('M-48 -2H30C44 -2 52 8 50 18C49 26 42 28 34 28H-40C-48 28 -50 22 -50 14Z', RED, 3.5) +
      P('M-48 6H47L49 14H-49Z', YEL, 2) + C(36, 3, 4, CREAM, 2) + L('M-44 2h24', '#FF8598', 3) +
      bulb(-30, 21, 3.4, 1) + bulb(-8, 21, 3.4, 0) + bulb(14, 21, 3.4, 1);
    return G(x, y, s, b + G(-28, 29, 1, K.live('spin', wh)) + G(26, 29, 1, K.live('spin', wh)));
  }
  function track(d) { return L(d, K.ink(), 13) + L(d, TEAL, 7) + L(d, CREAM, 2, ' stroke-dasharray="3 14"'); }
  function goldfish(x, y, s) { // bag stands on y
    return G(x, y, s, P('M-4 -28C-18 -18 -18 0 0 0C18 0 18 -18 4 -28Z', '#BDEBF5', 2.5) + P('M-4 -28L-9 -35L0 -32L9 -35L4 -28Z', CREAM, 2) + L('M-5 -28h10', RED, 3) +
      E(2, -10, 7, 5, FISH, 1.8) + P('M-4 -10l-7 -5v10Z', FISH, 1.8) + C(5, -11, 1.4, K.ink()) + L('M-10 -13q1 -6 6 -9', W, 2));
  }
  function ribbon(x, y, s, col) { // round prize ribbon
    var b = P('M-10 8L-18 36L-9 31L-4 39L4 12Z', col, 2.5) + P('M10 8L18 36L9 31L4 39L-4 12Z', col, 2.5), k, a;
    for (k = 0; k < 10; k++) { a = k * Math.PI / 5; b += C(Math.cos(a) * 14, Math.sin(a) * 14, 6, col, 2.5); }
    return G(x, y, s, b + C(0, 0, 14, CREAM, 2.5) + K.star(0, 0, 8, YEL, 2));
  }

  return {
    id: 'lunapark', name: 'Luna park',
    tokens: { wall: WALL, wallLine: '#F2825E', wallInk: PLUM, ink: PLUM, boardA: '#FFF5EC', boardB: '#FBE7D9',
      ghost: '#8A4A6A', shutterA: RED, shutterB: CREAM, junk: YEL, junkEdge: '#FFE89A', solidA: '#7A3B52',
      solidB: WOOD, fog: '#FFFAF5', button: CREAM, buttonInk: PLUM, chosen: '#A81E4A', chosenInk: '#FFFFFF', dark: false },
    music: { bpm: 176, beats: 3, key: 60, scale: 'major', lead: 'organ', // the merry-go-round will not stop
      chords: '1 1 5 5 5 5 1 1 1 1 4 4 2 5 1 1',
      melody: ['5 6 5 . 3 .', "1' - . . 5 .", '4 5 4 . 2 .', '7 - . . . .', '4 5 4 . 2 .', '6 . 5 . 4 .', '3 4 3 . 5 .', "1' - . . . .",
        '5 6 5 . 3 .', "3' - . . 1' .", "6 1' 6 . 4 .", "1' - . . 6 .", "4 . 6 . 2' .", '7 . 5 . 2 .', '1 . 3 . 5 .', "1' . . 5 . ."],
      bass: 'r . . . . .', comp: '. . x . x .', drums: 'k . h . h .' },
    look: { frame: YEL, inside: '#FFF0D8', stripe: '#FFE0B8', sill: RED, under: '#A81E4A' },
    awningHeight: 50,
    awningTop: function (w, h, ol) { // a row of bulbs on a little rail
      var r = Math.max(1.5, Math.min(h * 0.09, 4.5)), s = R(ol / 2, ol / 2, w - ol, r * 2, PLUM, 0, 2), k, n = Math.max(4, Math.round(w / 24));
      for (k = 0; k < n; k++) s += C(w * (k + 0.5) / n, r + ol / 2, r, k % 2 ? YEL : CREAM, 1);
      return s;
    },
    sillTop: function (x, sy, w) {
      var s = '', k, y, i;
      // tent stripe curtains, tied back
      for (i = 0; i < 2; i++) {
        var c = P('M0 -126H26Q22 -96 6 -82Q14 -60 16 0H0Z', CREAM, 2.5) + P('M7 -126H15Q13 -100 5 -84L2 -84Q9 -104 7 -126Z', RED) +
          P('M0 -80Q6 -60 7 0H2Q2 -50 0 -62Z', RED) + R(-1, -86, 10, 7, YEL, 2, 3);
        s += '<g transform="translate(' + (i ? x + w : x) + ' ' + sy + ')' + (i ? ' scale(-1 1)' : '') + '">' + c + '</g>';
      }
      for (k = 0, y = sy - 112; k < 5; k++, y += 25) s += bulb(x - 4, y, 3.4, k % 2) + bulb(x + w + 4, y, 3.4, (k + 1) % 2);
      if (x > 200 && x < 300) s += goldfish(x + 24, sy + 1, 1.15);
      return s;
    },
    closed: function (x, y, w, h) { // tent flaps tied shut
      var s = R(x, y, w, h, CREAM, 3), k, sw = w / 8;
      for (k = 1; k < 8; k += 2) s += R(x + k * sw, y, sw, h, RED);
      s += R(x, y, w, h, 'none', 3) + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 3) + P('M' + (x + w / 2) + ' ' + (y + h - 44) + 'L' + (x + w / 2 - 20) + ' ' + (y + h) + 'h40Z', PLUM, 3);
      return s + ribbon(x + w / 2, y + h * 0.42, 1, BLUE);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL), x, k;
      for (x = 14; x < 720; x += 42) s += L('M' + x + ' 44V300', '#F2825E', 3);
      s += R(-400, -400, 1520, 422, CREAM, 3);
      for (x = -24; x < 730; x += 48) s += R(x, -4, 24, 26, RED) + P('M' + x + ' 22a12 12 0 0 0 24 0Z', RED, 2.5) + P('M' + (x + 24) + ' 22a12 12 0 0 0 24 0Z', CREAM, 2.5);
      s += L('M-10 22H730', K.ink(), 2.5) + bulbs(12, 10, 708, 24, 3.6);
      for (k = 0; k < 3; k++) {
        x = [192, 360, 528][k];
        s += L('M' + x + ' 140V290', K.ink(), 2) + balloon(x, 120, 0.75, [BLUE, TEAL, YEL][k]);
      }
      s += wheel(14, 150, 72, 1) + L('M14 150L-20 270M14 150L48 270', K.ink(), 6);
      s += balloon(700, 100, 0.9, PINK) + balloon(708, 146, 0.8, BLUE);
      return s;
    },
    front: function () {
      var s = R(-400, 268, 1520, 400, WOOD, 3), x;
      for (x = -20; x < 730; x += 62) s += L('M' + x + ' 270v40', K.ink(), 2);
      s += bulbs(10, 291, 710, 25, 3.2);
      s += track('M-20 276Q60 250 130 272Q190 290 250 274') + cart(86, 244, 0.5);
      s += floss(236, 280, 0.62, PINK) + floss(256, 282, 0.55, '#8FD8F5');
      s += booth(360, 289, 0.42) + popcorn(528, 290, 0.55) + horse(652, 262, 0.55, W);
      return s;
    },
    backdrop: function () {
      var s = '', k, x;
      // evening sky bands and faraway tents
      s += R(-10, -10, 1220, 200, '#FFB48A') + L('M-10 190H1210', '#FFC79E', 8);
      for (k = 0; k < 9; k++) s += P('M' + (k * 150 - 40) + ' 640l75 -90l75 90Z', '#F2825E');
      s += R(-10, 638, 1220, 180, '#F2825E');
      // big wheel on the left
      s += L('M160 330L60 690M160 330L260 690', K.ink(), 20) + L('M160 330L60 690M160 330L260 690', TEAL, 12) + L('M100 545H220', K.ink(), 8);
      s += wheel(160, 330, 150, 1);
      // coaster on the right
      var d = 'M862 420C900 420 920 180 1000 186C1070 192 1060 370 1130 368C1175 366 1180 270 1230 260';
      var legs = [[900, 345], [950, 220], [1000, 190], [1050, 255], [1100, 355], [1150, 355], [1192, 300]];
      for (k = 0; k < legs.length; k++) s += L('M' + legs[k][0] + ' ' + legs[k][1] + 'V690', K.ink(), 7) + L('M' + legs[k][0] + ' ' + legs[k][1] + 'V690', CREAM, 3);
      s += L('M900 480L950 420L1000 480L1050 420L1100 480L1150 420L1192 480', K.ink(), 3);
      s += track(d) + G(985, 158, 1, cart(0, 0, 1), -8);
      // top edge: bulbs and bunting
      s += R(-10, -10, 1220, 34, RED, 3) + bulbs(15, 8, 1185, 30, 7);
      s += bunting(-10, 405, 26, 24, 9) + bunting(405, 795, 26, 24, 9) + bunting(795, 1210, 26, 24, 9);
      s += balloon(300, 170, 1.4, BLUE) + balloon(322, 222, 1.1, YEL) + balloon(894, 140, 1.2, PINK);
      // floor
      s += R(-10, 690, 1220, 130, WOOD, 3);
      for (x = 30; x < 1200; x += 90) s += L('M' + x + ' 692v110', K.ink(), 2);
      s += L('M-10 752H1210', K.ink(), 2);
      s += horse(1060, 580, 1.55, W);
      s += booth(105, 760, 1.15) + flossStall(904, 764, 1) + floss(280, 752, 1.3, PINK) + balloon(268, 610, 1.2, TEAL);
      s += booth(468, 778, 0.9) + popcorn(700, 778, 1.05) + floss(586, 772, 1, PINK) + floss(612, 776, 0.85, '#8FD8F5') + goldfish(790, 776, 1.4) + goldfish(360, 776, 1.3);
      s += bulbs(20, 791, 1180, 32, 5);
      return s;
    },
    picture: function () {
      var s = R(1, 1, 158, 14, RED, 2) + bulbs(10, 8, 150, 20, 3.4);
      s += L('M44 54L26 90M44 54L62 90', K.ink(), 5) + wheel(44, 52, 30, 1);
      s += R(1, 82, 158, 13, WOOD, 2.6);
      s += booth(94, 84, 0.45) + horse(136, 58, 0.45, W) + balloon(8, 40, 0.5, BLUE);
      return s;
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? K.star(x, y, 6, col, 1.8) : k % 3 === 1 ? G(x, y, 1, P('M-5 -4h10l-5 9Z', col, 1.8), rot) : C(x, y, 3.5, col, 1.8);
    },
    winnerBack: function () {
      var s = '', x;
      for (x = 0; x < 160; x += 32) s += R(x + 8, 2, 16, 196, '#F2825E');
      return s + bunting(2, 158, 6, 10, 5) + balloon(14, 76, 0.7, BLUE) + balloon(147, 90, 0.7, YEL);
    },
    winnerFront: function () {
      return R(1.5, 184, 157, 15, WOOD, 3) + bulbs(12, 192, 150, 17, 2.8) + ribbon(28, 162, 0.85, BLUE) + floss(138, 184, 0.75, PINK);
    },
    pet: { move: 'drive',
      draw: function () {
        return L('M-66 -4h10M-68 10h13M-64 24h8', K.ink(), 3) + cart(2, 6, 1.05);
      }
    },
    // prize box with a ribbon in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.12, YEL, 0);
      K.rect(g, x + u(0.4), y + lw, u(0.2), s - 2 * lw, color);
      K.rect(g, x + lw, y + u(0.44), s - 2 * lw, u(0.2), color);
      K.box2(g, x + p, y + p, w, w, s * 0.12, null, lw, k);
      // the bow
      g.lineWidth = thin; g.strokeStyle = k;
      K.poly(g, [x + u(0.5), y + u(0.2), x + u(0.2), y + u(0.07), x + u(0.22), y + u(0.3)], color); g.stroke();
      K.poly(g, [x + u(0.5), y + u(0.2), x + u(0.8), y + u(0.07), x + u(0.78), y + u(0.3)], color); g.stroke();
      if (s >= 20) {
        K.box2(g, x + u(0.24), y + u(0.3), u(0.52), u(0.52), s * 0.26, color, thin, k);
        K.mark(g, symbolPath, color, x + s / 2, y + u(0.56), u(0.4));
      }
    },
    // booth planks with bulbs
    solid: function (g, x, y, s, col, u, lw) {
      var a = (col | 0) % 2, thin = Math.max(1, lw * 0.6);
      K.rect(g, x, y + u(0.14), s, u(0.34), WOOD);
      K.rect(g, x, y + u(0.56), s, u(0.3), WOOD);
      K.rect(g, x + u(a ? 0.7 : 0.2), y + u(0.14), Math.max(1, u(0.05)), u(0.34), K.ink());
      K.rect(g, x + u(a ? 0.25 : 0.65), y + u(0.56), Math.max(1, u(0.05)), u(0.3), K.ink());
      K.dot(g, x + u(0.5), y + u(0.52), s * 0.17, K.ink());
      K.dot(g, x + u(0.5), y + u(0.52), Math.max(1, s * 0.17 - thin), a ? CREAM : YEL);
    }
  };
});
