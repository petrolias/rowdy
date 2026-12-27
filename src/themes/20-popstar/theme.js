/* Pop concert: a cat with star glasses sings, an octopus drums, and even the loudspeakers have faces. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SKY = '#4B4BE0', SKY2 = '#4242C9', INK = '#17103A', PINK = '#FF6FB5', PINK2 = '#FFB3D9', YEL = '#FFD83D',
    CYAN = '#4FE0E8', LIME = '#9BE64B', ORANGE = '#FF9A3D', PURPLE = '#9B5DE5', BEAM = '#6E6EF0', STAGE = '#C98A52',
    BOX = '#35306B', SILVER = '#D7DCF5', CAT = '#F6A04D', CAT2 = '#C96A25';
  var COLS = [PINK, YEL, CYAN, LIME, ORANGE];

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.2, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.45, y - r * 0.2, r * 0.2, W); }
  function cheek(x, y) { return E(x, y, 6, 4, '#FF8E9E'); }
  function starShape(x, y, r, col, sw) {
    var d = 'M', i, a, q;
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; q = i % 2 ? r * 0.55 : r; d += f(x + q * Math.cos(a)) + ' ' + f(y + q * Math.sin(a)) + (i < 9 ? 'L' : 'Z'); }
    return P(d, col, sw === undefined ? 2.5 : sw);
  }
  function glasses(x, y, r, col) { // star shaped, two of them
    return starShape(x - r, y, r, col) + starShape(x + r, y, r, col) + L('M' + f(x - r * 0.35) + ' ' + f(y - 1) + 'h' + f(r * 0.7), K.ink(), 2.5) +
      C(x - r, y + 1, r * 0.42, K.ink()) + C(x + r, y + 1, r * 0.42, K.ink()) + C(x - r + 2, y - 1, r * 0.13, W) + C(x + r + 2, y - 1, r * 0.13, W);
  }
  function note(x, y, s, col) { return G(x, y, s, P('M-3 8V-22L20 -28V2H15V-19L2 -15.5V8Z', col, 2.4) + E(-4, 9, 8, 6, col, 2.4) + E(13, 4, 8, 6, col, 2.4)); }
  function confetti(x1, x2, y1, y2, count, s) {
    var o = '', i, x, y;
    for (i = 0; i < count; i++) {
      x = x1 + ((i * 97) % 101) / 101 * (x2 - x1); y = y1 + ((i * 53) % 89) / 89 * (y2 - y1);
      o += G(x, y, s, R(-6, -3, 12, 6, COLS[i % 5], 2, 1), (i * 47) % 180);
    }
    return o;
  }
  function beam(x, y, x1, x2, y2) { return P('M' + x + ' ' + y + 'L' + x1 + ' ' + y2 + 'H' + x2 + 'Z', BEAM); }
  function lamp(x, y, s, col, rot) { return G(x, y, s, R(-8, -24, 16, 12, BOX, 3, 3) + P('M-14 -14H14L22 16H-22Z', BOX, 3) + E(0, 16, 22, 8, col, 3), rot); }
  function disco(x, y, r) { // hangs from the ceiling; the glints turn
    var s = L('M' + x + ' -20V' + (y - r), K.ink(), 4) + C(x, y, r, SILVER, 3), k, h, t;
    for (k = -2; k <= 2; k++) {
      h = y + k * r * 0.34; t = Math.sqrt(Math.max(0, r * r - (k * r * 0.34) * (k * r * 0.34)));
      s += L('M' + f(x - t) + ' ' + f(h) + 'H' + f(x + t), K.ink(), 1.6);
    }
    s += L('M' + x + ' ' + (y - r) + 'V' + (y + r), K.ink(), 1.6) + E(x, y, r * 0.55, r, 'none', 1.6) + E(x, y, r * 0.86, r, 'none', 1.6);
    var tiles = [[-0.45, -0.5, PINK], [0.25, -0.18, CYAN], [-0.2, 0.18, YEL], [0.45, 0.5, PINK], [-0.62, 0.16, W], [0.1, -0.68, W]];
    for (k = 0; k < tiles.length; k++) s += R(x + tiles[k][0] * r - r * 0.11, y + tiles[k][1] * r - r * 0.11, r * 0.22, r * 0.22, tiles[k][2], 0, 2);
    s += K.live('spin', K.star(x - r * 1.25, y - r * 0.2, r * 0.3, W) + K.star(x + r * 1.25, y + r * 0.2, r * 0.3, W));
    return s;
  }
  function speaker(x, y, s, col, mood) { // stands on y
    var b = R(-48, -132, 96, 132, BOX, 3.5, 12) + C(0, -100, 17, SILVER, 3) + C(0, -44, 34, col, 3.5) + C(0, -44, 22, SILVER, 3);
    b += eye(-10, -104, 7) + eye(10, -104, 7);
    b += mood ? E(0, -44, 9, 12, K.ink()) : P('M-13 -50Q0 -26 13 -50Z', K.ink(), 2);
    b += cheek(-28, -76) + cheek(28, -76);
    b += L('M-58 -84q-10 14 0 28M58 -84q10 14 0 28', YEL, 4);
    return G(x, y, s, b);
  }
  function octoDrums(x, y, s) { // stands on y
    var arm = function (d) { return L(d, K.ink(), 15) + L(d, PURPLE, 9); };
    var b = arm('M-28 -74C-62 -76 -70 -108 -82 -96') + arm('M28 -74C62 -76 70 -108 82 -96') + arm('M-30 -62C-66 -52 -70 -66 -82 -58') + arm('M30 -62C66 -52 70 -66 82 -58');
    b += L('M-82 -96l-20 -20M82 -96l20 -20', K.ink(), 9) + L('M-82 -96l-20 -20M82 -96l20 -20', '#FFE7B8', 4);
    b += P('M-36 -52C-48 -140 48 -140 36 -52Z', PURPLE, 3.5) + eye(-14, -92, 10) + eye(14, -92, 10) + cheek(-28, -76) + cheek(28, -76) + P('M-10 -76q10 16 20 0Z', K.ink(), 2);
    b += L('M-82 -46V0M-98 0H-66M82 -46V0M66 0H98', K.ink(), 5) + E(-82, -52, 30, 8, YEL, 3) + E(82, -52, 30, 8, YEL, 3);
    b += R(-44, -56, 88, 54, PINK, 3.5, 14) + C(0, -29, 22, W, 3) + starShape(0, -29, 15, YEL) + L('M-30 -3l-8 8M30 -3l8 8', K.ink(), 5);
    return G(x, y, s, b);
  }
  function keyboard(x, y, s) { // walks about on its own two legs
    var b = K.live('wag', L('M-22 -30Q-30 -12 -22 0h-14M22 -30Q34 -16 24 0h16', K.ink(), 7)), i;
    b += R(-66, -78, 132, 50, CYAN, 3.5, 10) + R(-56, -52, 112, 18, W, 2.5);
    for (i = 1; i < 8; i++) b += L('M' + (-56 + i * 14) + ' -52v18', K.ink(), 1.8);
    for (i = 0; i < 6; i++) if (i !== 2) b += R(-47 + i * 14, -52, 8, 10, K.ink());
    b += eye(-14, -66, 8) + eye(14, -66, 8) + L('M-5 -62q5 6 10 0', K.ink(), 2.5) + cheek(-34, -62) + cheek(34, -62);
    return G(x, y, s, b);
  }
  function guitar(x, y, s, rot) {
    var b = R(-6, -96, 12, 66, STAGE, 3) + P('M-12 -96L-10 -120Q0 -126 10 -120L12 -96Z', PINK, 3) + C(-14, -112, 4, SILVER, 2) + C(14, -112, 4, SILVER, 2) + C(-14, -101, 4, SILVER, 2) + C(14, -101, 4, SILVER, 2);
    b += P('M-8 -38C-40 -52 -52 -16 -28 -6C-52 14 -36 44 0 40C36 44 52 14 28 -6C52 -16 40 -52 8 -38Q0 -30 -8 -38Z', PINK, 3.5);
    b += L('M-3 -94V22M3 -94V22', K.ink(), 1.4) + R(-14, 20, 28, 7, SILVER, 2.5, 2) + eye(-11, -8, 7) + eye(11, -8, 7) + L('M-8 4q8 9 16 0', K.ink(), 2.6) + cheek(-24, 6) + cheek(24, 6) + starShape(-22, 28, 7, YEL, 2);
    return G(x, y, s, b, rot);
  }
  function mic(x, y, h) { return L('M' + x + ' ' + y + 'v' + h + 'M' + (x - 14) + ' ' + (y + h) + 'h28', K.ink(), 5) + E(x, y - 6, 9, 11, SILVER, 3) + L('M' + (x - 8) + ' ' + (y - 6) + 'h16', K.ink(), 1.6); }
  function singer(x, y, s) { // the cat at the microphone, standing on y
    var b = K.live('wag', L('M-30 -24C-70 -20 -70 -74 -52 -82', K.ink(), 17) + L('M-30 -24C-70 -20 -70 -74 -52 -82', CAT, 11));
    b += P('M-30 0C-36 -46 -20 -72 0 -72C20 -72 36 -46 30 0Z', CAT, 3.5) + E(0, -26, 17, 22, '#FFE3B8') + E(-16, -2, 14, 8, CAT, 3) + E(16, -2, 14, 8, CAT, 3);
    b += P('M-42 -102L-46 -154L-14 -134Q0 -138 14 -134L46 -154L42 -102C42 -60 -42 -60 -42 -102Z', CAT, 3.5) + P('M-38 -142L-36 -124L-23 -134ZM38 -142L36 -124L23 -134Z', PINK, 2);
    b += L('M-6 -134v10M4 -135v12', CAT2, 4) + glasses(0, -106, 17, PINK) + P('M-4 -89H4L0 -84Z', PINK, 2) + E(0, -74, 9, 8, '#8E2F4A', 2.6) + E(0, -71, 5, 3, PINK2);
    b += cheek(-28, -86) + cheek(28, -86) + L('M-38 -84l-22 -3M-37 -78l-20 6M38 -84l22 -3M37 -78l20 6', K.ink(), 2);
    b += mic(30, -56, 60) + E(24, -42, 10, 9, CAT, 3);
    return G(x, y, s, b);
  }
  function paw(x, y, s, col, rot) { // a fan's paw reaching up from the crowd
    return G(x, y, s, P('M-14 40V-4C-30 -8 -28 -32 -12 -30Q-6 -44 4 -34Q20 -38 20 -22Q30 -12 14 -4V40Z', col, 3) + E(0, -13, 9, 8, PINK2, 2) + C(-13, -22, 3.5, PINK2) + C(0, -28, 3.5, PINK2) + C(13, -22, 3.5, PINK2), rot);
  }
  function glowstick(x, y, s, col, rot) { return G(x, y, s, L('M0 0V-46', K.ink(), 12) + L('M0 0V-46', col, 7) + R(-5, -4, 10, 14, SILVER, 2.5, 2), rot); }
  function stageBlock(x, y, w, h, n) {
    var s = R(x, y, w, h, STAGE, 3) + R(x - 3, y - 7, w + 6, 10, YEL, 3, 3), i, step = w / n;
    for (i = 0; i < n; i++) s += C(x + step * (i + 0.5), y + h * 0.55, Math.min(8, h * 0.24), COLS[i % 5], 2.5);
    return s;
  }

  return {
    id: 'popstar', group: 'fun', name: 'Pop concert',
    tokens: { wall: SKY, wallLine: SKY2, wallInk: W, ink: INK, boardA: '#F5F3FF', boardB: '#E8E5FB',
      ghost: '#54508F', shutterA: PINK, shutterB: PINK2, junk: BOX, junkEdge: '#6A64A8', solidA: '#C98A52',
      solidB: '#E5A96B', fog: '#F6F4FF', button: '#FFF7FC', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: true },
    look: { frame: PINK, inside: '#FFF4FA', stripe: '#FFE3F1', sill: YEL, under: ORANGE },
    frame: 'round',
    awningHeight: 50,
    // the lower edge is a row of stage lamps
    awningEdge: function (o) {
      var s = '', k, x, r = o.sw / 2, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'L' + f(x + r) + ' ' + f(o.bh + d) + 'Z', o.col, o.ol) + C(x + r, o.bh + d * 0.3, Math.max(1.5, d * 0.22), COLS[k % 5], 1.4);
      }
      return s;
    },
    awningTop: function (w, h) {
      if (h < 30) return '';
      return starShape(w * 0.11, h * 0.32, h * 0.17, YEL, 2) + note(w * 0.87, h * 0.4, h / 90, W);
    },
    sillTop: function (x, sy, w) { return note(x + 6, sy - 8, 0.55, CYAN) + starShape(x + w - 6, sy - 7, 9, YEL, 2); },
    // a small loudspeaker door with a face
    closed: function (x, y, w, h) {
      var cx = x + w / 2, cy = y + h * 0.6, r = Math.min(w, h) * 0.32, i = Math.round(x / 168);
      var s = R(x, y, w, h, BOX, 3, 16) + C(cx, cy, r, COLS[i & 3], 3) + C(cx, cy, r * 0.62, SILVER, 3);
      s += eye(cx - r * 0.3, cy - r * 0.15, r * 0.19) + eye(cx + r * 0.3, cy - r * 0.15, r * 0.19) + (i % 2 ? E(cx, cy + r * 0.25, r * 0.1, r * 0.14, K.ink()) : L('M' + f(cx - r * 0.2) + ' ' + f(cy + r * 0.18) + 'q' + f(r * 0.2) + ' ' + f(r * 0.22) + ' ' + f(r * 0.4) + ' 0', K.ink(), 2.6));
      return s + note(x + 22, y + h * 0.2, 0.6, YEL) + note(x + w - 26, y + h * 0.24, 0.5, PINK);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SKY);
      s += beam(30, -20, 40, 200, 300) + beam(690, -20, 520, 690, 300) + L('M-400 14H1120', K.ink(), 6);
      s += disco(360, 40, 24) + lamp(30, 20, 0.8, PINK, -20) + lamp(690, 20, 0.8, CYAN, 20) + lamp(192, 20, 0.7, YEL, 8) + lamp(528, 20, 0.7, LIME, -8);
      s += note(110, 64, 0.8, YEL) + note(270, 60, 0.7, PINK) + note(450, 62, 0.7, CYAN) + note(610, 66, 0.8, LIME);
      s += confetti(0, 720, 30, 250, 26, 0.8);
      return s;
    },
    front: function () {
      var s = stageBlock(-400, 272, 1520, 36, 36);
      s += speaker(30, 274, 0.6, PINK) + speaker(690, 274, 0.6, CYAN, 1) + singer(360, 276, 0.56) + guitar(192, 252, 0.55, -14) + keyboard(528, 274, 0.62);
      s += glowstick(100, 292, 0.6, LIME, -20) + glowstick(620, 294, 0.6, YEL, 22) + paw(276, 298, 0.5, CAT, -10) + paw(444, 298, 0.5, W, 10);
      return s;
    },
    backdrop: function () {
      var s = beam(120, 0, 20, 360, 700) + beam(1080, 0, 840, 1180, 700) + L('M-10 30H1210', K.ink(), 10);
      s += lamp(60, 46, 1.5, PINK, -24) + lamp(236, 46, 1.3, YEL, -8) + lamp(964, 46, 1.3, LIME, 8) + lamp(1140, 46, 1.5, CYAN, 24) + lamp(440, 40, 0.9, CYAN, 10) + lamp(760, 40, 0.9, PINK, -10);
      s += disco(600, 82, 52);
      s += note(120, 190, 1.8, YEL) + note(276, 300, 1.3, PINK) + note(64, 340, 1.2, CYAN) + note(930, 250, 1.6, LIME) + note(1100, 160, 1.3, PINK) + note(1140, 330, 1.2, YEL) + note(410, 100, 0.9, LIME) + note(792, 98, 0.9, YEL);
      s += confetti(10, 320, 100, 600, 34, 1.2) + confetti(880, 1190, 100, 600, 34, 1.2) + confetti(330, 870, 40, 100, 12, 1);
      // the stage
      s += stageBlock(-10, 692, 1220, 70, 20) + R(-10, 762, 1220, 50, BOX, 3);
      // left: big speakers, the guitar and the walking keyboard
      s += speaker(70, 690, 1.35, PINK) + speaker(70, 512, 0.9, YEL, 1) + guitar(200, 610, 1.35, -16) + keyboard(272, 688, 1.15);
      // right: the drums
      s += speaker(1140, 690, 1.35, CYAN, 1) + speaker(1140, 512, 0.9, LIME) + octoDrums(964, 690, 1.45);
      s += singer(600, 752, 1.05) + starShape(486, 726, 16, PINK) + starShape(718, 726, 16, CYAN);
      // the crowd
      var fur = [CAT, W, '#B9855A', PINK2, '#A9B4C8'], xs = [30, 130, 230, 330, 440, 510, 690, 760, 870, 970, 1070, 1170], i;
      for (i = 0; i < xs.length; i++) s += paw(xs[i], 786 + (i % 3) * 6, 1.15, fur[i % 5], (i % 2 ? 12 : -12));
      s += glowstick(80, 780, 1.2, LIME, -24) + glowstick(384, 778, 1, YEL, 16) + glowstick(816, 778, 1, PINK, -16) + glowstick(1122, 780, 1.2, CYAN, 24) + glowstick(280, 786, 1, PINK, 8) + glowstick(918, 786, 1, LIME, -8);
      return s;
    },
    pet: { move: 'hop',
      draw: function () { // a sparkling pink guinea pig, mid dance
        var s = K.live('wag', K.star(-56, -26, 11, YEL) + K.star(54, -44, 9, W));
        s += E(-24, 40, 13, 8, PINK2, 3) + K.live('flap', E(18, 42, 13, 8, PINK2, 3));
        s += P('M-50 14C-54 -22 -26 -36 -2 -34C28 -38 52 -16 50 10C50 36 28 42 -2 40C-32 42 -48 36 -50 14Z', PINK, 3.5);
        s += P('M-44 -4C-36 -26 -18 -30 -8 -28Q-20 -14 -24 4Q-36 10 -44 -4Z', W) + E(12, 22, 26, 15, PINK2);
        s += E(-6, -34, 13, 11, PINK, 3) + E(-6, -33, 7, 5, PINK2) + E(40, -30, 11, 10, PINK, 3) + E(40, -29, 6, 5, PINK2);
        s += L('M6 -34q2 -14 14 -12q-6 4 -2 12', K.ink(), 3) + glasses(21, -13, 15, YEL);
        s += E(44, 6, 9, 7, PINK2, 2.5) + C(43, 3, 1.8, K.ink()) + C(49, 4, 1.8, K.ink()) + P('M24 10Q34 30 44 14Q34 16 24 10Z', '#8E2F4A', 2.5) + E(9, 10, 7, 4.5, '#FF5C8A');
        s += G(34, 26, 1, R(-4, -2, 8, 22, BOX, 2.5, 3) + C(0, -5, 8.5, SILVER, 3) + L('M-7 -5h14M0 -12v14', K.ink(), 1.4), 34) + E(30, 30, 9, 8, PINK2, 3);
        s += L('M-42 20q-12 -4 -14 -16', K.ink(), 11) + L('M-42 20q-12 -4 -14 -16', PINK2, 6);
        s += K.star(-24, 14, 6, W) + K.star(-4, 26, 4, W) + note(-48, -34, 0.55, CYAN);
        return s;
      }
    },
    picture: function () {
      var s = beam(30, 1, 1, 70, 80) + beam(130, 1, 90, 159, 80) + disco(80, 20, 13) + lamp(22, 14, 0.45, PINK, -22) + lamp(138, 14, 0.45, CYAN, 22);
      s += confetti(8, 152, 12, 70, 16, 0.5) + note(52, 30, 0.5, YEL) + note(112, 32, 0.5, LIME) + stageBlock(1, 82, 158, 13, 9);
      s += speaker(22, 82, 0.34, PINK) + singer(58, 84, 0.4) + octoDrums(114, 82, 0.34) + guitar(147, 66, 0.3, 12);
      return s;
    },
    winnerBack: function () {
      return beam(14, 1, 1, 70, 190) + beam(146, 1, 90, 159, 190) + disco(80, 14, 11) + note(24, 32, 0.45, YEL) + note(138, 36, 0.45, PINK) + lamp(22, 12, 0.4, CYAN, -20) + lamp(138, 12, 0.4, LIME, 20);
    },
    winnerFront: function () {
      return stageBlock(1, 184, 158, 15, 8) + speaker(20, 196, 0.34, PINK) + speaker(140, 196, 0.34, CYAN, 1) + paw(58, 199, 0.4, CAT, -10) + paw(102, 199, 0.4, W, 10) + glowstick(80, 198, 0.4, LIME, 6);
    },
    // a loudspeaker box, its cone in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.14, BOX, lw, K.ink());
      K.dot(g, x + s / 2, y + u(0.52), u(0.36), K.ink());
      K.dot(g, x + s / 2, y + u(0.52), u(0.36) - thin, color);
      K.dot(g, x + u(0.16), y + u(0.16), Math.max(1, u(0.06)), YEL);
      K.dot(g, x + u(0.84), y + u(0.16), Math.max(1, u(0.06)), CYAN);
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.52), u(0.44));
    },
    // stage blocks with coloured lamps
    solid: function (g, x, y, s, col, u) {
      var i = (col | 0) % 5;
      K.rect(g, x, y, s, u(0.28), '#E5A96B');
      K.rect(g, x, y + u(0.28), s, Math.max(1, u(0.06)), K.ink());
      K.dot(g, x + u(0.5), y + u(0.64), u(0.22), K.ink());
      K.dot(g, x + u(0.5), y + u(0.64), u(0.17), COLS[i < 0 ? 0 : i]);
      K.dot(g, x + u(0.44), y + u(0.58), u(0.05), W);
    }
  };
});
