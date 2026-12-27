/* Playground: the block has moved next to the sandpit, and nobody wants to go home for dinner. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', DIRT = '#FFC977', DIRT2 = '#F5B960', INK = '#14204A', SKY = '#C9ECFF', SAND = '#FFE3A8', SAND2 = '#E5A94F',
    RED = '#EF5A4F', BLUE = '#3F8FE0', GREEN = '#55B85A', LEAF = '#3F9B4B', YEL = '#FFD83D', PINK = '#F78FB8', PURPLE = '#9B6FD0',
    TEAL = '#3CC4B4', WOOD = '#D2904F', WOOD2 = '#9E6533', GREY = '#AFC3D6', CHALK = '#FFF8EA';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.2, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.42, y - r * 0.2, r * 0.2, W); }
  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  function grin(x, y, w) { return P('M' + (x - w) + ' ' + y + 'Q' + x + ' ' + (y + w * 1.8) + ' ' + (x + w) + ' ' + y + 'Z', '#B8324A', 2.4); }
  function cheeks(x, y, d, r) { return E(x - d, y, r, r * 0.65, PINK) + E(x + d, y, r, r * 0.65, PINK); }
  function bar(d, col, w) { return L(d, K.ink(), w + 6) + L(d, col, w); } // a painted metal tube
  function block(x, y, s, col, rot) { // the little toy that laughs
    return G(x, y, s, L('M-18 -8l-14 -20M18 -8l14 -20', K.ink(), 8) + R(-20, -20, 40, 40, col, 3, 8) + L('M-12 -8q4 -7 8 0M4 -8q4 -7 8 0', K.ink(), 3) + grin(0, 1, 10) + cheeks(0, 2, 15, 4.5), rot);
  }
  function slide(x, y, s) { // curly, stands on y
    var chute = 'M-46 -196C40 -206 74 -160 20 -140C-44 -118 -56 -86 8 -76C74 -66 66 -20 100 -14H128';
    var o = bar('M-78 0V-196M-40 0V-196', BLUE, 8), i;
    for (i = 24; i < 190; i += 32) o += bar('M-76 ' + -i + 'H-42', YEL, 5);
    o += bar('M20 0V-132M58 0V-60', GREY, 6) + L(chute, K.ink(), 38) + L(chute, RED, 31) + L(chute, '#FF9C8E', 9);
    o += P('M-92 -234L-58 -270L-24 -234Z', PURPLE, 3) + bar('M-80 -196V-236M-36 -200V-236', BLUE, 5) + R(-92, -200, 62, 14, WOOD, 3, 4);
    return G(x, y, s, o + block(24, -172, 1, TEAL, 14));
  }
  function swings(x, y, s) {
    var o = bar('M-90 0L-66 -170H66L90 0M-66 -170L-48 0M66 -170L48 0', BLUE, 8);
    function seat(sx, col, face) {
      return K.live('wag', L('M' + (sx - 15) + ' -170L' + (sx - 15) + ' -62M' + (sx + 15) + ' -170L' + (sx + 15) + ' -62', K.ink(), 3) + R(sx - 22, -64, 44, 11, col, 3, 4) + (face || ''));
    }
    o += seat(-26, RED, C(-26, -84, 20, YEL, 3) + eye(-33, -89, 5.5) + eye(-19, -89, 5.5) + grin(-26, -80, 8) + cheeks(-26, -80, 13, 4));
    o += seat(30, GREEN);
    return G(x, y, s, o);
  }
  function elephant(x, y) {
    return G(x, y, 1, E(0, -24, 30, 24, GREY, 3) + E(-4, -46, 14, 19, PINK, 3) + C(14, -48, 22, GREY, 3) + bar('M32 -44q18 6 14 26q10 2 12 -8', GREY, 7) + eye(10, -54, 5.5) + eye(25, -55, 5) + smile(18, -40, 6) + cheeks(14, -42, 12, 4) + R(-22, -8, 14, 10, GREY, 3, 3) + R(8, -8, 14, 10, GREY, 3, 3));
  }
  function mouse(x, y) { // shot up into the air, having a wonderful time
    return G(x, y, 1, L('M-10 8q-22 4 -18 24', K.ink(), 3.5) + C(-12, -22, 10, GREY, 3) + C(12, -22, 10, GREY, 3) + C(-12, -22, 5, PINK) + C(12, -22, 5, PINK) + E(0, -2, 17, 16, GREY, 3) +
      L('M-15 0l-12 -14M15 0l12 -14M-7 13l-6 9M7 13l6 9', K.ink(), 4) + eye(-6, -7, 5) + eye(7, -7, 5) + grin(0, 3, 6) + C(0, 1, 2.5, K.ink()));
  }
  function seesaw(x, y, s) {
    var o = P('M-22 0L0 -34L22 0Z', PURPLE, 3) + bar('M-108 -8L108 -66', YEL, 10) + elephant(-82, -22) + K.live('wag', mouse(96, -110));
    return G(x, y, s, o + L('M70 -100v18M122 -104v16M96 -76v14', K.ink(), 2.6));
  }
  function roundabout(x, y, s) {
    var o = E(0, -16, 84, 22, BLUE, 3) + E(0, -24, 84, 22, TEAL, 3) + L('M-60 -24H60M-42 -38L42 -10M42 -38L-42 -10', W, 4);
    o += bar('M-58 -30V-62Q0 -78 58 -62V-30M0 -30V-80', RED, 5) + C(0, -84, 9, YEL, 3);
    o += C(-30, -52, 17, PINK, 3) + eye(-36, -56, 5) + eye(-24, -56, 5) + grin(-30, -48, 7) + R(16, -66, 30, 30, YEL, 3, 7) + eye(25, -56, 5) + eye(38, -56, 5) + smile(31, -46, 5);
    return G(x, y, s, o + L('M-104 -40q-8 14 2 28M104 -40q8 14 -2 28', K.ink(), 3));
  }
  function frame(x, y, s) { // climbing frame with somebody upside down
    var o = bar('M-60 0V-110Q0 -190 60 -110V0', GREEN, 7) + bar('M-60 -44H60M-60 -88H60M-20 0V-146M20 0V-146', GREEN, 5);
    o += L('M-8 -144v24M8 -144v24', K.ink(), 7) + C(0, -104, 22, PURPLE, 3) + eye(-8, -100, 6) + eye(9, -100, 6) + L('M-7 -114q7 -7 14 0', K.ink(), 2.6) + cheeks(0, -108, 15, 4) + L('M-18 -96l-10 18M18 -96l10 18', K.ink(), 5);
    return G(x, y, s, o);
  }
  function snail(x, y, s) { // spring rider, stands on y
    var o = R(-28, -8, 56, 8, GREY, 3, 3) + bar('M-12 -10L14 -16L-14 -24L14 -32L-12 -40L6 -46', GREY, 4);
    o += K.live('wag', P('M-42 -46C-40 -62 -10 -56 24 -58Q24 -92 40 -90Q56 -86 50 -60Q54 -44 36 -44Z', GREEN, 3) + C(-14, -76, 30, PINK, 3) + L('M-14 -76a7 7 0 0 1 11 6a14 14 0 0 1 -22 7a21 21 0 0 1 8 -32', K.ink(), 3) +
      L('M34 -88l-6 -18M44 -88l10 -16', K.ink(), 4) + eye(27, -108, 8) + eye(55, -106, 8) + smile(40, -68, 7) + E(34, -60, 6, 4, RED) + bar('M14 -62v-16', YEL, 4));
    return G(x, y, s, o);
  }
  function castle(x, y, s) {
    return G(x, y, s, P('M-46 0L-40 -30H-30V-58h10v8h8v-8h10v8h-2V-30H2V-50h10v8h8v-8h10v8h-0V-30H40L46 0Z', SAND2, 3) + P('M-8 0v-12a8 8 0 0 1 16 0V0Z', WOOD2, 2.4) + K.live('wag', L('M-16 -58v-20', K.ink(), 3) + P('M-16 -78l20 6l-20 8Z', RED, 2.4)) + eye(-22, -18, 5.5) + eye(22, -18, 5.5) + smile(0, -22, 6));
  }
  function bucket(x, y, s) {
    return G(x, y, s, L('M-18 -30Q0 -58 18 -30', K.ink(), 4) + P('M-20 -30H20L14 0H-14Z', BLUE, 3) + R(-23, -34, 46, 8, YEL, 2.6, 3) + eye(-6, -17, 5) + eye(8, -17, 5) + smile(1, -8, 5) +
      bar('M36 -2L48 -36', RED, 5) + P('M26 -4q2 16 16 12q8 -6 2 -16Z', RED, 2.8));
  }
  function pit(x, y, w) { return E(x, y, w, w * 0.16, SAND, 0) + L('M' + (x - w) + ' ' + y + 'a' + w + ' ' + f(w * 0.16) + ' 0 0 0 ' + 2 * w + ' 0', K.ink(), 14) + L('M' + (x - w) + ' ' + y + 'a' + w + ' ' + f(w * 0.16) + ' 0 0 0 ' + 2 * w + ' 0', WOOD, 9); }
  function ball(x, y, r) {
    return C(x, y, r, RED, 3) + P('M' + f(x - r * 0.9) + ' ' + f(y - r * 0.42) + 'Q' + x + ' ' + f(y - r * 0.1) + ' ' + f(x + r * 0.9) + ' ' + f(y - r * 0.42) + 'L' + (x + r) + ' ' + y + 'Q' + x + ' ' + f(y + r * 0.4) + ' ' + (x - r) + ' ' + y + 'Z', W) + C(x, y, r, 'none', 3) +
      eye(f(x - r * 0.32), f(y - r * 0.48), r * 0.24) + eye(f(x + r * 0.32), f(y - r * 0.48), r * 0.24) + smile(x, f(y + r * 0.42), r * 0.25);
  }
  function treehouse(x, y, s) { // y is the ground
    var o = P('M-18 0L-12 -130H14L22 0Z', WOOD2, 3) + C(-62, -176, 50, LEAF, 3) + C(64, -180, 50, LEAF, 3) + C(0, -228, 56, GREEN, 3) + C(-48, -214, 34, GREEN) + C(48, -218, 34, GREEN);
    o += R(-50, -182, 100, 66, WOOD, 3, 4) + P('M-64 -178L0 -224L64 -178Z', RED, 3) + L('M-50 -160H50M-50 -138H50', WOOD2, 3) + C(-18, -150, 18, '#FFF3D6', 3) + eye(-24, -152, 5) + eye(-12, -152, 5) + grin(-18, -144, 6) + R(14, -162, 24, 46, INK, 3, 11);
    o += R(-62, -118, 124, 10, WOOD, 3, 3) + bar('M34 -108V-6M58 -108V-6', YEL, 4) + bar('M34 -84H58M34 -56H58M34 -28H58', YEL, 3);
    return G(x, y, s, o);
  }
  function chalk(x, y, s, k) {
    var d = [
      'M-22 0a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M0 -32v-10M0 32v10M-32 0h-10M32 0h10M-23 -23l-7 -7M23 -23l7 -7M-23 23l-7 7M23 23l7 7M-8 -5v2M8 -5v2M-9 7q9 9 18 0',
      'M0 22C-40 -2 -22 -30 0 -10C22 -30 40 -2 0 22Z',
      'M-30 24V-8L0 -32L30 -8V24ZM-8 24V4H8V24',
      'M-20 -20h24v24h-24ZM4 -20h24v24h-24ZM-8 4h24v24h-24Z'][k];
    return G(x, y, s, L(d, CHALK, 5));
  }
  function cloud(x, y, s) { return G(x, y, s, P('M-40 12c-18 0 -18 -26 2 -24c0 -22 34 -28 42 -8c14 -12 36 0 30 14c18 0 16 20 0 18Z', W, 3)); }

  return {
    id: 'playground', group: 'fun', name: 'Playground',
    tokens: { wall: DIRT, wallLine: DIRT2, wallInk: INK, ink: INK, boardA: '#FFF8EC', boardB: '#FDEFD8',
      ghost: '#8A6A3A', shutterA: BLUE, shutterB: TEAL, junk: RED, junkEdge: '#FFA297', solidA: BLUE,
      solidB: GREEN, fog: '#FFFBF3', button: '#FFFDF5', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: BLUE, inside: '#FFF6E4', stripe: '#FDEBCB', sill: WOOD, under: WOOD2 },
    frame: 'round',
    awningHeight: 50,
    // a row of round bunting
    awningEdge: function (o) {
      var s = '', k, x, cols = [o.col, YEL, o.col, TEAL];
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'L' + f(x + o.sw / 2) + ' ' + f(o.bh + o.sd - o.m) + 'Z', cols[k % 4], o.ol);
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.12) + 'H' + (w - ol), W, Math.max(1.5, h * 0.07));
      if (h >= 30) s += C(f(w * 0.89), f(h * 0.32), f(h * 0.12), YEL, 2) + P('M' + f(w * 0.08) + ' ' + f(h * 0.42) + 'l' + f(h * 0.13) + ' ' + f(-h * 0.24) + 'l' + f(h * 0.13) + ' ' + f(h * 0.24) + 'Z', TEAL, 2);
      return s;
    },
    sillTop: function (x, sy, w) { return C(x + 6, sy - 6, 7, RED, 2.4) + R(x + w - 12, sy - 12, 13, 12, TEAL, 2.4, 2) + P('M' + (x + w + 2) + ' ' + sy + 'l7 -12l7 12Z', YEL, 2.4); },
    // a playhouse shutter; somebody hides behind it, not very well
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168), cols = [BLUE, GREEN, PURPLE, TEAL], s = R(x, y, w, h, cols[i & 3], 3, 16), k;
      for (k = 1; k < 4; k++) s += L('M' + f(x + k * w / 4) + ' ' + (y + 4) + 'V' + (y + h - 4), K.ink(), 2);
      s += C(cx, y + h * 0.42, 30, W, 3) + C(cx, y + h * 0.42, 22, INK) + eye(cx - 9, f(y + h * 0.42), 8) + eye(cx + 9, f(y + h * 0.42), 8);
      return s + chalk(cx, y + h - 30, 0.6, (i + 1) & 3) + (i % 2 ? ball(x + w - 24, y + h - 22, 16) : block(x + 26, y + h - 24, 0.7, YEL, -12));
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, DIRT), x;
      s += P('M-400 -400H1120V50Q900 30 720 50Q540 28 360 50Q180 28 0 50Q-200 30 -400 50Z', SKY, 3);
      s += cloud(192, 24, 0.5) + cloud(528, 22, 0.5) + ball(360, 34, 20);
      for (x = 24; x < 720; x += 168) s += chalk(x + 168, 100 + (x % 3) * 20, 0.5, (x / 168 | 0) % 4) + E(x + 150, 190, 8, 5, SAND2);
      s += block(192, 130, 0.6, RED, -10) + block(528, 150, 0.6, GREEN, 12) + treehouse(14, 250, 0.75) + frame(706, 250, 0.8);
      return s;
    },
    front: function () {
      var s = P('M-400 268Q-200 256 0 266Q180 256 360 266Q540 256 720 266Q900 256 1120 268V700H-400Z', DIRT2, 3);
      s += chalk(276, 286, 0.35, 1) + chalk(444, 284, 0.35, 3);
      s += slide(62, 292, 0.42) + seesaw(202, 294, 0.52) + pit(360, 284, 66) + castle(338, 286, 0.55) + bucket(392, 290, 0.6) + roundabout(518, 294, 0.6) + snail(650, 294, 0.6) + ball(704, 284, 13);
      return s;
    },
    backdrop: function () {
      var s = P('M-10 -10H1210V92Q1050 56 880 90Q760 60 600 92Q440 56 310 94Q150 60 -10 96Z', SKY, 3.5);
      s += cloud(230, 38, 1) + cloud(940, 34, 1) + cloud(450, 26, 0.55);
      s += C(760, 40, 26, YEL, 3) + eye(751, 37, 6) + eye(769, 37, 6) + smile(760, 48, 7) + cheeks(760, 48, 16, 4);
      s += ball(590, 52, 30) + L('M548 62q-10 10 -28 14M556 80q-8 8 -22 12', K.ink(), 3);
      // chalk on the ground
      s += chalk(290, 150, 0.9, 0) + chalk(912, 130, 0.9, 1) + chalk(300, 500, 0.9, 2) + chalk(892, 420, 0.9, 3) + chalk(40, 600, 1, 1) + chalk(1166, 450, 0.9, 0);
      // left third
      s += slide(125, 418, 1.3) + swings(175, 640, 1.2);
      // right third
      s += treehouse(1080, 320, 1.15) + frame(930, 500, 1.1) + seesaw(1050, 638, 1.2);
      // the floor
      s += P('M-10 694Q150 668 330 704Q470 690 600 708Q760 690 880 704Q1050 668 1210 692V810H-10Z', DIRT2, 3.5);
      s += roundabout(150, 776, 1.2) + ball(314, 748, 30) + pit(540, 754, 150) + castle(490, 752, 1.15) + bucket(610, 762, 1.1) + snail(758, 776, 1.1) + block(892, 750, 1.3, PURPLE, -12) + block(948, 766, 1, YEL, 10) + chalk(1060, 744, 1, 2) + chalk(1150, 752, 0.8, 3);
      return s;
    },
    // a spring pony that got away
    pet: { move: 'hop',
      draw: function () {
        var s = R(-22, 46, 40, 8, GREY, 3, 3) + bar('M-10 44L12 39L-12 32L12 25L-8 18', GREY, 5);
        s += K.live('wag', P('M-26 -6C-44 -18 -60 -6 -58 24C-48 14 -44 18 -42 26C-36 14 -30 16 -24 12Z', PINK, 3.5));
        s += E(-4, 4, 32, 21, TEAL, 3.5) + E(-20, 20, 9, 7, TEAL, 3) + L('M12 18q16 4 20 14', K.ink(), 15) + L('M12 18q16 4 20 14', TEAL, 9) + C(33, 33, 7, YEL, 3);
        s += R(-22, -15, 22, 16, RED, 3, 6);
        s += P('M2 -4C-2 -30 8 -46 24 -46C48 -46 62 -20 56 -6C50 6 30 2 24 0L20 8Z', TEAL, 3.5);
        s += P('M14 -40L16 -58L29 -45Z', TEAL, 3) + P('M18 -43L19 -51L24 -45Z', PINK);
        s += P('M14 -44C-2 -50 -10 -38 -4 -32C-14 -28 -12 -16 -2 -18C-8 -8 0 -2 6 -8C8 -22 10 -34 22 -40Z', PINK, 3);
        s += E(46, -6, 15, 11, '#CFF4EC', 3) + C(51, -10, 2.2, INK) + P('M36 -3Q44 9 55 -1Z', '#B8324A', 2.6);
        s += C(23, -26, 10, W, 2.8) + C(26, -25, 6.5, INK) + C(29, -28, 2.6, W) + C(23.5, -22, 1.3, W) + C(42, -28, 8, W, 2.8) + C(44, -27, 5.2, INK) + C(46.5, -30, 2.1, W);
        s += E(21, -10, 6.5, 4.5, PINK) + bar('M4 -14h-14', YEL, 5) + L('M-46 46l-12 8M-34 52l-4 8M38 48l14 6', K.ink(), 3) + K.star(-44, -36, 9, YEL);
        return s;
      }
    },
    picture: function () {
      var s = P('M1 1H159V20Q120 10 80 20Q40 10 1 22Z', SKY, 2.4) + cloud(90, 12, 0.28) + chalk(76, 36, 0.3, 0);
      s += P('M1 76Q40 68 80 76Q120 68 159 76V95H1Z', DIRT2, 2.4) + slide(34, 84, 0.27) + treehouse(130, 82, 0.29) + seesaw(96, 66, 0.3) + snail(92, 92, 0.38) + ball(146, 85, 8) + castle(56, 93, 0.3);
      return s;
    },
    winnerBack: function () {
      return P('M1 1H159V30Q120 18 80 30Q40 18 1 32Z', SKY, 2.4) + cloud(28, 18, 0.32) + ball(138, 24, 11) + chalk(10, 100, 0.3, 1) + chalk(150, 124, 0.3, 3) + chalk(10, 150, 0.3, 0);
    },
    winnerFront: function () {
      return P('M1.5 182Q40 176 80 182Q120 176 158.5 182V199H1.5Z', DIRT2, 2.4) + pit(80, 190, 30) + castle(72, 192, 0.3) + bucket(96, 193, 0.3) + snail(26, 197, 0.4) + block(134, 188, 0.5, TEAL, -10);
    },
    // a toy box with a lid in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.12, WOOD, 0);
      K.rect(g, x + u(0.2), y + u(0.36), Math.max(1, u(0.05)), u(0.6), WOOD2);
      K.rect(g, x + u(0.76), y + u(0.36), Math.max(1, u(0.05)), u(0.6), WOOD2);
      // the lid
      K.box2(g, x + p, y + p, w, u(0.34), s * 0.1, color, thin, K.ink());
      K.box2(g, x + u(0.39), y + u(0.28), u(0.22), u(0.16), u(0.05), YEL, thin, K.ink());
      K.box2(g, x + p, y + p, w, w, s * 0.12, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.67), u(0.38));
    },
    // soft rubber tiles and toy bricks with a triangle or a circle on the side
    solid: function (g, x, y, s, col, u) {
      var k = (col | 0) % 4, c = [BLUE, GREEN, RED, PURPLE][k], light = ['#7DB6F2', '#8AD68E', '#FF9186', '#BE9BE6'][k];
      K.rect(g, x, y, s, s, c);
      K.rect(g, x, y, s, u(0.14), light);
      K.rect(g, x, y, Math.max(1, u(0.05)), s, INK);
      if (k % 2) K.dot(g, x + u(0.52), y + u(0.57), s * 0.24, YEL);
      else K.poly(g, [x + u(0.52), y + u(0.3), x + u(0.79), y + u(0.79), x + u(0.25), y + u(0.79)], YEL);
    }
  };
});
