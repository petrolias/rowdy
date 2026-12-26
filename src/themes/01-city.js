/* City block: the street where it all began. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (kit) {
  'use strict';
  var P = kit.P, L = kit.L, R = kit.R, C = kit.C, E = kit.E, G = kit.G, CX = kit.CX, box2 = kit.box2, rect = kit.rect,
    mark = kit.mark, charOf = kit.charOf, WY = kit.WY, WH = kit.WH, cat = kit.cat;
  var T = { wall: '#F4A9B8', wallLine: '#E3899C', wallInk: '#0E3B32', ink: '#0E3B32', boardA: '#E4F3EC', boardB: '#CFE6DB',
    ghost: '#2F6B5A', shutterA: '#2F8F74', shutterB: '#48A78B', junk: '#BF8F5E', junkEdge: '#D9B182', solidA: '#0E3B32',
    solidB: '#2A5B4F', fog: '#F7FBF9', button: '#FFFFFF', buttonInk: '#0E3B32', chosen: '#0E3B32', chosenInk: '#FFFFFF', dark: false };
  var K = T.ink, W = '#FFFFFF';

  function pot(x, y, s, bloom) {
    var p = '';
    if (bloom) p += L('M0 -14V-26M0 -14Q-6 -18 -9 -25M0 -14Q7 -16 10 -22', '#2F8F74', 3) + C(0, -28, 5.5, bloom, 2.5) + C(-10, -26, 4.5, bloom, 2.5) + C(11, -23, 4.5, bloom, 2.5) + C(0, -28, 1.8, '#FFDD55');
    else p += P('M0 -13C-12 -14 -17 -26 -12 -30C-6 -28 -2 -22 0 -16C0 -28 4 -36 9 -35C14 -28 8 -18 1 -14C6 -20 14 -23 17 -19C15 -13 8 -11 0 -13Z', '#2F8F74', 2.5);
    p += P('M-10 -12H10L7 2H-7Z', '#D9713F', 3) + R(-12, -16, 24, 6, '#EE9460', 3, 2);
    return G(x, y, s, p);
  }
  function parcel(x, y, size, tape, rot) {
    var h = size / 2;
    return G(x, y, 1, R(-h, -h, size, size, '#BF8F5E', 2.6, 2) + R(-h, -size * 0.17, size, size * 0.34, tape, 2), rot);
  }

  return {
    id: 'city', name: 'City block', tokens: T, awningHeight: 50,
    pet: { move: 'fly', draw: function () {
      // a plump pigeon with somebody else's post
      var s = kit.live('wag', P('M-30 4L-58 -4L-54 10L-60 20L-28 18Z', '#6F86A6', 3)) + E(0, 8, 34, 27, '#9DB3CC', 3) + E(6, 18, 20, 14, '#E4ECF5');
      s += C(26, -20, 20, '#7FA0C4', 3) + P('M12 -8Q26 6 42 -8L40 2Q26 12 12 2Z', '#7FE0C0', 2.4) + P('M43 -22L60 -15L43 -9Z', '#FFB52E', 2.8);
      s += C(31, -24, 6.5, W, 2.4) + C(33, -23, 2.8, K) + E(20, -12, 4, 2.8, '#F78FC4') + L('M12 -34q6 -8 14 -7', '#C9DAEC', 3);
      s += kit.live('flap', P('M10 0C-4 -40 -40 -44 -48 -30C-36 -26 -34 -20 -36 -14C-28 -12 -26 -6 -28 0C-14 6 0 8 10 0Z', '#C9DAEC', 3));
      s += L('M-4 34v9M8 34v9', '#FFB52E', 4) + G(52, 4, 1, R(-13, -9, 28, 19, W, 2.6, 2) + L('M-12 -8L1 3L14 -8', K, 2) + C(1, 3, 3.5, '#D93A2B'), 8);
      return s;
    } },
    music: { bpm: 112, key: 60, scale: 'major', lead: 'pluck', swing: 0.16, // a cheerful street, everybody whistles
      chords: '1 6 4 5 1 6 2 5 4 5 3 6 4 5 1 1',
      melody: ['5 . 3 5 . 6 5 .', '3 . 1 3 . 5 3 .', '4 . 6 4 . 2 4 .', '5 - - . 2 3 4 .', "5 . 3 5 . 6 1' .", '7 . 6 5 . 3 1 .', '2 . 4 3 . 2 7, .', '5 - - . . . . .',
        '6 6 . 6 5 . 4 .', '7 7 . 7 6 . 5 .', '5 . 3 . 5 . 7 .', '6 - - . . 3 5 .', "6 . 1' . 6 . 4 .", '5 . 7 . 5 . 2 .', '3 . 1 . 2 . 7, .', '1 - . . . 5, 7, .'],
      bass: 'r . . f r . f .', comp: '. . x . . . x .', drums: 'k h s h k h s h' },
    look: { frame: W, inside: '#E4F3EC', stripe: '#CFE6DB', sill: W, under: '#E3C3CB' },

    back: function (ids) {
      var s = R(-400, -400, 1520, 1100, '#F4A9B8'), k, x;
      var bricks = [[8, 60], [26, 74], [182, 132], [192, 146], [174, 262], [300, 44], [322, 58], [528, 262], [694, 120], [684, 136], [700, 262], [352, 268]];
      for (k = 0; k < bricks.length; k++) s += R(bricks[k][0], bricks[k][1], 20, 8, '#E3899C', 0, 2);
      s += R(-400, -400, 1520, 414, '#2F8F74') + R(-400, 14, 1520, 14, W, 3);
      for (x = -392; x < 1120; x += 24) s += R(x, 28, 12, 9, W, 2.5);
      s += R(353, 36, 14, 236, '#2F8F74', 3) + R(356, 40, 3.5, 228, '#6BC0A5') + R(345, 28, 30, 14, '#2F8F74', 3, 3);
      for (x = 92; x < 260; x += 76) s += R(349, x, 22, 7, K, 0, 2);
      s += P('M353 270V282Q353 290 363 290H383V278H371Q367 278 367 272V270Z', '#2F8F74', 3);
      return s;
    },
    front: function (ids) {
      var s = '', k;
      if (ids.length > 1) s += L('M146 126C164 62 232 58 262 118', K, 3.5, ' stroke-dasharray="2 10"') + parcel(205, 77, 28, charOf(ids[0]).color, 16);
      s += pot(CX[2] - 52, WY + WH - 2, 0.8) + pot(CX[1] + 54, WY + WH - 2, 0.75, '#D93A2B');
      s += cat(CX[3] + 46, WY + WH + 1, 0.82);
      // laundry
      s += L('M386 256Q520 276 694 254', K, 2.5);
      s += P('M414 259L424 262L430 258L440 267L435 273L431 270L430 287L413 285L414 267L409 270L405 263Z', '#7FE0C0', 3);
      s += P('M462 265H474L473 278Q482 280 480 286Q476 290 462 285Z', W, 3) + R(462, 268, 11, 4, '#D93A2B');
      s += P('M486 266H498L497 279Q506 281 504 287Q500 291 486 286Z', W, 3) + R(486, 269, 11, 4, '#D93A2B');
      s += P('M528 266H566L570 292L553 293L547 276L541 293L524 292Z', '#1D4FB8', 3) + R(596, 264, 28, 24, '#FFDD55', 3, 2) + L('M596 272H624M596 280H624', '#E3B62B', 3);
      var pegs = [[416, 258], [432, 259], [466, 264], [491, 265], [532, 265], [561, 265], [600, 263], [620, 262]];
      for (k = 0; k < pegs.length; k++) s += R(pegs[k][0], pegs[k][1] - 4, 5, 10, '#BF8F5E', 1.8, 1);
      s += R(-400, 290, 1520, 400, '#2F8F74', 3);
      s += pot(38, 289, 1.1) + pot(84, 289, 0.85, W) + pot(312, 288, 1.15, '#1D4FB8');
      return s;
    },
    backdrop: function () {
      var s = '', t = T, k, x, y, list;
      var b = [[80, 140], [104, 160], [1060, 240], [1088, 260], [150, 560], [1010, 600], [420, 120], [448, 138], [740, 700], [300, 300], [880, 380], [280, 690]];
      for (k = 0; k < b.length; k++) s += R(b[k][0], b[k][1], 36, 13, t.wallLine, 0, 3);
      s += R(-10, -10, 1220, 56, '#2F8F74') + R(-10, 46, 1220, 24, W, 3);
      for (x = 0; x < 1200; x += 40) s += R(x, 70, 20, 14, W, 2.5);
      // side windows
      var win = [[24, 210, '#1D4FB8', 0], [24, 440, '#FFC928', 1], [1072, 190, '#7FE0C0', 1], [1072, 440, '#D93A2B', 0]];
      for (k = 0; k < 4; k++) {
        x = win[k][0]; y = win[k][1];
        s += R(x, y, 104, 128, W, 3, 3);
        if (win[k][3]) s += R(x + 9, y + 9, 86, 110, '#2F8F74', 3) + L('M' + (x + 52) + ' ' + (y + 9) + 'v110', K, 3) + L('M' + (x + 18) + ' ' + (y + 54) + 'h24M' + (x + 62) + ' ' + (y + 54) + 'h24M' + (x + 18) + ' ' + (y + 76) + 'h24M' + (x + 62) + ' ' + (y + 76) + 'h24M' + (x + 18) + ' ' + (y + 98) + 'h24M' + (x + 62) + ' ' + (y + 98) + 'h24', '#1F6B57', 6);
        else s += R(x + 9, y + 9, 86, 110, '#E4F3EC', 3) + R(x + 52, y + 11, 20, 106, '#CFE6DB');
        s += P('M' + (x - 8) + ' ' + (y - 16) + 'h120v30q-15 16 -30 0q-15 16 -30 0q-15 16 -30 0q-15 16 -30 0Z', win[k][2], 3) + R(x - 8, y + 128, 120, 13, W, 3, 3);
      }
      s += cat(76, 566, 1.1) + pot(1108, 318, 1.1, '#D93A2B') + pot(46, 336, 1);
      s += R(168, 70, 16, 690, '#2F8F74', 3) + R(1016, 70, 16, 690, '#2F8F74', 3);
      for (y = 180; y < 760; y += 190) s += R(162, y, 28, 9, K) + R(1010, y + 60, 28, 9, K);
      // washing line at the top of the middle
      s += L('M392 92Q600 138 808 92', K, 2.5) + P('M452 110l14 5l8 -5l14 12l-7 8l-6 -4l-1 23l-22 -3l1 -24l-7 4l-6 -9Z', '#7FE0C0', 3) +
        R(580, 118, 38, 32, '#FFDD55', 3, 2) + P('M702 112h15l-1 18q12 2 9 11q-5 6 -23 -2Z', W, 3);
      s += R(-10, 730, 1220, 90, '#2F8F74', 3) + pot(70, 729, 1.6) + pot(400, 729, 1.3, W) + pot(792, 729, 1.3, '#1D4FB8') + pot(1140, 729, 1.6, '#D93A2B');
      return s;
    },
    picture: function () {
      var s = '';
      s += R(1, 1, 158, 12, '#2F8F74') + R(1, 12, 158, 6, W, 2) + R(8, 84, 144, 11, '#2F8F74', 2.6);
      var k, x, cols = ['#1D4FB8', '#FFC928'];
      for (k = 0; k < 2; k++) {
        x = 20 + k * 76;
        s += R(x, 38, 44, 44, W, 2.6) + R(x + 4, 42, 36, 36, '#E4F3EC', 2) + P('M' + (x - 5) + ' 30H' + (x + 49) + 'V40q-9 9 -18 0q-9 9 -18 0q-9 9 -18 0Z', cols[k], 2.6) + R(x - 3, 80, 50, 6, W, 2.4);
      }
      s += R(25, 58, 34, 14, '#FFDD55', 2.6, 2) + R(34, 48, 15, 12, '#FFDD55', 2.6, 2) + C(38, 57, 3.4, W, 1.6) + C(46, 57, 3.4, W, 1.6) + C(38.5, 57.5, 1.4, K) + C(46.5, 57.5, 1.4, K);
      s += cat(118, 80, 0.6) + R(73, 18, 8, 66, '#2F8F74', 2.4) + parcel(77, 32, 13, '#1D4FB8', 15);
      return s;
    },
    closed: function (x, y, w, h) {
      var s = '', k, j, sx, half = w / 2;
      for (k = 0; k < 2; k++) {
        sx = x + k * half;
        s += R(sx, y, half, h, T.shutterA, 3) + R(sx + 3, y + 3, 5, h - 6, T.shutterB);
        for (j = 0; j < 7; j++) s += R(sx + 11, y + 30 + j * 14, half - 20, 5.5, '#1F6B57', 0, 2);
      }
      return s + C(x + half - 7, y + h * 0.6, 3.5, '#FFDD55', 2.5) + C(x + half + 7, y + h * 0.6, 3.5, '#FFDD55', 2.5);
    },
    winnerBack: function () {
      return '';
    },
    winnerFront: function () {
      return pot(24, 172, 0.9, '#D93A2B') + pot(136, 172, 0.9, W);
    },
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var t = T, p = lw / 2, w = s - lw, big = s >= 20;
      // cardboard box with a wide tape
      box2(g, x + p, y + p, w, w, s * 0.1, t.junk, 0);
      rect(g, x + lw, y + lw, s - 2 * lw, Math.max(1, u(0.1)), t.junkEdge);
      rect(g, x + lw, y + u(0.23), s - 2 * lw, u(0.56), color);
      box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K);
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.51), u(0.52));
    },
    solid: function (g, x, y, s, c, u, lw) {
      var t = T;
      var h = u(0.5), m = Math.max(1, u(0.09));
      rect(g, x, y + m, u(0.5) - m, h - m, t.solidB);
      rect(g, x + u(0.5), y + m, s - u(0.5), h - m, t.solidB);
      rect(g, x, y + h + m, u(0.25), h - 2 * m, t.solidB);
      rect(g, x + u(0.25) + m, y + h + m, u(0.5) - m, h - 2 * m, t.solidB);
      rect(g, x + u(0.75) + m, y + h + m, s - u(0.75) - m, h - 2 * m, t.solidB);
    }
  };
});
