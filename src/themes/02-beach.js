/* Summer beach: gone swimming, back never. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (kit) {
  'use strict';
  var P = kit.P, L = kit.L, R = kit.R, C = kit.C, E = kit.E, G = kit.G, n = kit.n, wave = kit.wave, CX = kit.CX,
    box2 = kit.box2, rect = kit.rect, dot = kit.dot, mark = kit.mark;
  var T = { wall: '#9ADCEB', wallLine: '#6FC6DC', wallInk: '#123A4C', ink: '#173B4A', boardA: '#FFF6DF', boardB: '#F8E9C4',
    ghost: '#7A5A2E', shutterA: '#C98F52', shutterB: '#E0AC6E', junk: '#E9C27C', junkEdge: '#F8DDA6', solidA: '#8C6A44',
    solidB: '#6E5133', fog: '#FFFDF6', button: '#FFFDF4', buttonInk: '#173B4A', chosen: '#B5341F', chosenInk: '#FFFFFF', dark: false };
  var K = T.ink, W = '#FFFFFF';

  // sits on y = 0
  function crab(x, y, s) {
    var c = L('M-14 -6L-24 -2L-26 3M-12 -3L-19 3M14 -6L24 -2L26 3M12 -3L19 3', K, 6) + L('M-14 -6L-24 -2L-26 3M-12 -3L-19 3M14 -6L24 -2L26 3M12 -3L19 3', '#EF5B3C', 2.6);
    c += P('M-12 -16C-22 -16 -30 -22 -28 -31L-23 -25L-19 -33C-12 -30 -10 -22 -12 -16Z', '#EF5B3C', 3);
    c += P('M12 -15C22 -14 31 -18 31 -27L25 -23L23 -31C16 -29 11 -22 12 -15Z', '#EF5B3C', 3);
    c += L('M-6 -16V-25M6 -16V-25', K, 3) + C(-6, -27, 5, W, 2.4) + C(6, -27, 5, W, 2.4) + C(-5, -26, 2, K) + C(5, -26, 2, K);
    c += E(0, -9, 17, 11, '#EF5B3C', 3) + L('M-9 -13Q-4 -17 2 -16', '#FF9A7E', 3) + L('M-5 -7q5 5 10 0', K, 2.4);
    return G(x, y, s, c);
  }
  function iceCream(x, y, s) {
    var c = E(2, 0, 24, 5, '#F78FC4', 2.6);
    c += P('M-20 -6L14 -18L4 -1Z', '#E8A94F', 2.8) + L('M-10 -10L2 -5M-1 -13L8 -9M-12 -6L6 -15', '#B87A2C', 1.6);
    c += P('M2 -20C12 -34 34 -26 30 -10C36 -6 30 1 24 -3C22 2 14 3 13 -3C6 -2 0 -10 2 -20Z', '#F78FC4', 2.8);
    c += C(14, -18, 2.6, W) + C(22, -14, 2, W) + C(25, -26, 5, '#D93A2B', 2.4) + L('M10 -23q5 -5 11 -3', '#FFC4E0', 2.6);
    return G(x, y, s, c);
  }
  function sun(x, y, r) {
    var s = '', k, a;
    for (k = 0; k < 10; k++) {
      a = k * Math.PI / 5 + 0.2;
      s += L('M' + n(x + Math.cos(a) * r * 1.3) + ' ' + n(y + Math.sin(a) * r * 1.3) + 'L' + n(x + Math.cos(a) * r * 1.7) + ' ' + n(y + Math.sin(a) * r * 1.7), '#FFC928', r * 0.2);
    }
    return s + C(x, y, r, '#FFDD55', 3) + L('M' + n(x - r * 0.6) + ' ' + n(y - r * 0.2) + 'a' + n(r * 0.65) + ' ' + n(r * 0.65) + ' 0 0 1 ' + n(r * 0.5) + ' ' + n(-r * 0.45), '#FFF4B0', r * 0.16);
  }
  // stick foot at 0,0
  function parasol(x, y, s, col, rot) {
    var p = L('M0 0V-92', K, 8) + L('M0 0V-92', '#E8D2A6', 3.5);
    p += P('M-52 -76C-44 -116 44 -116 52 -76Q39 -86 26 -76Q13 -86 0 -76Q-13 -86 -26 -76Q-39 -86 -52 -76Z', col, 3);
    p += P('M0 -106C-14 -100 -24 -90 -26 -76Q-13 -86 0 -76Z', W, 2.6) + P('M0 -106C24 -102 46 -92 52 -76Q39 -86 26 -76C22 -90 12 -100 0 -106Z', W, 2.6);
    p += C(0, -108, 4, '#FFDD55', 2.4);
    return G(x, y, s, p, rot);
  }
  function starfish(x, y, s) {
    return G(x, y, s, P('M0 -16L5 -5L17 -4L8 4L11 16L0 9L-11 16L-8 4L-17 -4L-5 -5Z', '#F2882E', 3) + C(-3, 0, 1.6, K) + C(4, 0, 1.6, K) + L('M-2 4q2.5 2 5 0', K, 1.6), -10);
  }
  function gull(x, y, s) { return G(x, y, s, L('M-20 2Q-10 -12 0 0Q10 -12 20 2', K, 7) + L('M-20 2Q-10 -12 0 0Q10 -12 20 2', W, 2.6)); }
  function sailboat(x, y, s) {
    return G(x, y, s, P('M2 -46L26 -8H2Z', W, 3) + P('M-4 -40L-22 -8H-4Z', '#D93A2B', 3) + P('M-28 -4H30L20 8H-18Z', '#FFC928', 3));
  }

  return {
    id: 'beach', name: 'Summer beach', tokens: T, awningHeight: 50,
    pet: { move: 'drive', draw: function () {
      return kit.live('bob', crab(0, 36, 1.75)) + G(30, -30, 1, P('M-20 2Q0 -26 24 -2Z', '#FFDD55', 2.8) + L('M2 -13L8 22', K, 3) + P('M-4 1Q2 -20 6 -14Q12 -10 12 -1Z', '#F78FC4', 2));
    } },
    music: { bpm: 92, key: 65, scale: 'major', lead: 'marimba', // nobody hurries in the sun
      chords: '1 4 1 5 1 4 5 1',
      melody: ['3 . 5 . 6 5 . 3', "4 . 6 . 1' 6 . .", '5 . 3 . 5 6 . 5', '2 - - . . . . .', "3 . 5 . 6 5 . 1'", '6 . 4 . 6 4 . .', '5 . 4 . 2 . 7, .', '1 - - . . . 1 2'],
      bass: 'r . . r . f . .', comp: '. x . x . x . x', drums: 'k w h . s . h w' },
    look: { frame: W, inside: '#FFF6DF', stripe: '#F8E9C4', sill: '#E0AC6E', under: '#B97F45' },

    back: function (ids) {
      var s = R(-400, -400, 1520, 700, '#9ADCEB') + sun(30, 34, 20);
      s += E(200, 34, 34, 11, W) + E(222, 26, 22, 14, W) + E(520, 26, 30, 10, W) + gull(358, 24, 0.8) + gull(398, 40, 0.55) + gull(700, 32, 0.7);
      s += R(-400, 150, 1520, 120, '#2397AE', 3) + R(-400, 196, 1520, 74, '#35B2C2') + wave(-12, 172, 744, '#8FE0E4', 3);
      s += R(-400, 242, 1520, 400, '#F6D78F', 3);
      // one striped hut per window
      var cols = ['#E64A3B', '#2F8F74', '#F2A32B', '#3E7BF0'], k, j, cx;
      for (k = 0; k < 4; k++) {
        cx = CX[k];
        s += R(cx - 78, 66, 156, 202, W, 3);
        for (j = 0; j < 4; j++) s += R(cx - 78 + 39 * j + 1.5, 68, 19.5, 198, cols[k]);
        s += R(cx + 66, 68, 10, 198, 'rgba(23,59,74,.18)');
        s += P('M' + (cx - 84) + ' 70L' + cx + ' 8L' + (cx + 84) + ' 70Z', cols[k], 3.5) + L('M' + (cx - 70) + ' 62L' + cx + ' 11', W, 5) + C(cx, 38, 7, W, 3);
        s += R(cx - 82, 264, 164, 9, '#C98F52', 3, 2);
      }
      return s;
    },
    front: function (ids) {
      var s = '';
      s += parasol(14, 296, 0.95, '#E64A3B', 10);
      s += crab(194, 296, 0.95) + L('M160 296h10M218 296h9', '#C9A25C', 3);
      s += iceCream(360, 290, 1);
      // sand castle with a flag
      s += P('M500 294V270H508V276H514V270H522V276H528V270H536V294Z', '#E9B45C', 3) + P('M488 296V282H500V296ZM536 296V282H548V296Z', '#E9B45C', 3) +
        P('M512 294v-9q6 -8 12 0v9Z', '#8C6A44', 2.4) + L('M522 270v-20', K, 2.6) + P('M522 250l18 6l-18 7Z', '#D93A2B', 2.4);
      s += starfish(668, 280, 0.95) + E(84, 284, 6, 4, W, 2) + E(430, 288, 7, 5, '#F78FC4', 2) + E(612, 292, 5, 3.5, W, 2);
      return s;
    },
    backdrop: function () {
      var s = '', t = T, k, x, y, list;
      s += sun(446, 112, 30);
      s += E(700, 110, 54, 17, W) + E(734, 96, 34, 22, W) + E(240, 130, 50, 15, W) + E(980, 190, 56, 16, W) + E(1010, 176, 30, 20, W);
      s += gull(560, 140, 1) + gull(604, 166, 0.7) + gull(1090, 240, 1) + gull(160, 320, 0.7);
      s += R(-10, 520, 1220, 140, '#7FD0DE') + L('M-10 520H1210', K, 3) + wave(40, 556, 250, '#C8EEF2', 3) + wave(520, 590, 170, '#C8EEF2', 3) + wave(900, 548, 260, '#C8EEF2', 3) + sailboat(300, 524, 0.9) + sailboat(1040, 522, 0.7);
      s += P('M-10 640Q200 615 420 648Q640 678 860 646Q1040 620 1210 642V810H-10Z', '#F6D78F', 3);
      // huts and parasols at the sides
      var hut = [[18, '#E64A3B'], [1086, '#2F8F74']];
      for (k = 0; k < 2; k++) {
        x = hut[k][0];
        s += R(x, 420, 96, 190, W, 3);
        for (y = 0; y < 3; y++) s += R(x + 8 + y * 32, 422, 16, 186, hut[k][1]);
        s += P('M' + (x - 12) + ' 424L' + (x + 48) + ' 370L' + (x + 108) + ' 424Z', hut[k][1], 3.5) + R(x + 26, 500, 44, 110, '#C98F52', 3, 18) + C(x + 60, 560, 4, K);
      }
      s += parasol(186, 668, 1.15, '#F2A32B', 12) + parasol(1012, 660, 1.05, '#E64A3B', -14);
      s += crab(470, 728, 1.3) + iceCream(744, 728, 1.3) + starfish(590, 716, 1) + starfish(90, 690, 1.2) + crab(1120, 700, 1) + E(400, 700, 9, 6, W, 2.5) + E(810, 696, 8, 5, '#F78FC4', 2.5);
      return s;
    },
    picture: function () {
      var s = '';
      s += R(0, 48, 160, 20, '#2397AE', 2.6) + wave(4, 57, 72, '#8FE0E4', 2) + R(0, 66, 160, 30, '#F6D78F', 2.6, 0) + sun(24, 22, 11) + sailboat(62, 52, 0.55);
      var j;
      s += R(104, 34, 44, 46, W, 2.6);
      for (j = 0; j < 3; j++) s += R(108 + j * 15, 36, 7, 42, '#E64A3B');
      s += P('M99 36L126 12L153 36Z', '#E64A3B', 2.8) + R(116, 52, 20, 28, '#C98F52', 2.4, 8);
      s += parasol(62, 88, 0.55, '#F2A32B', -10) + crab(24, 90, 0.6) + iceCream(96, 90, 0.55);
      return s;
    },
    closed: function (x, y, w, h) {
      var s = '', k, half = w / 2;
      s += R(x, y, w, h, '#C98F52', 3);
      for (k = 1; k < 6; k++) s += L('M' + n(x + k * w / 6) + ' ' + y + 'v' + h, K, 2.4);
      s += R(x + 5, y + 58, w - 10, 14, '#E0AC6E', 3, 2) + R(x + 5, y + h - 30, w - 10, 14, '#E0AC6E', 3, 2);
      // "gone swimming": a swim ring on a nail
      s += C(x + half, y + 72, 4, K) + '<circle cx="' + n(x + half) + '" cy="' + (y + 96) + '" r="20" fill="none" stroke="' + K + '" stroke-width="17"/>' +
        '<circle cx="' + n(x + half) + '" cy="' + (y + 96) + '" r="20" fill="none" stroke="#FFFFFF" stroke-width="11"/>' +
        '<circle cx="' + n(x + half) + '" cy="' + (y + 96) + '" r="20" fill="none" stroke="#E64A3B" stroke-width="11" stroke-dasharray="15.7 15.7"/>';
      return s;
    },
    awningEdge: function (a) {
      var s = '';
      for (var k = 0; k < a.count; k++) {
        s += P('M' + n(a.m + k * a.sw) + ' ' + a.bh + 'h' + n(a.sw) + 'l' + n(-a.sw / 2) + ' ' + n(a.sd - a.m) + 'Z', k % 2 ? W : a.col, a.ol);
      }
      return s + R(a.m, a.bh - Math.max(2, a.h * 0.08), a.w - a.ol, Math.max(3, a.h * 0.11), W, a.ol > 2 ? 2 : 1);
    },
    winnerBack: function () {
      return R(1, 120, 158, 40, '#2397AE') + R(1, 150, 158, 49, '#F6D78F') + sun(22, 20, 9);
    },
    winnerFront: function () {
      return crab(28, 196, 0.7) + iceCream(128, 195, 0.7);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? starfish(x, y, 0.45) : G(x, y, 1, C(0, 0, 4, col, 1.8), rot);
    },
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var t = T, p = lw / 2, w = s - lw, big = s >= 20;
      // bucket full of sand
      box2(g, x + p, y + p, w, w, s * 0.1, t.junk, lw, K);
      g.beginPath();
      g.moveTo(x + lw, y + u(0.28)); g.lineTo(x + s - lw, y + u(0.28)); g.lineTo(x + s - u(0.13), y + s - lw); g.lineTo(x + u(0.13), y + s - lw); g.closePath();
      g.fillStyle = color; g.fill(); g.lineWidth = lw; g.strokeStyle = K; g.stroke();
      rect(g, x + p, y + u(0.25), w, Math.max(1, u(0.11)), '#FFFFFF');
      if (s >= 15) { dot(g, x + u(0.3), y + u(0.15), Math.max(1, s * 0.05), '#A97D40'); dot(g, x + u(0.68), y + u(0.13), Math.max(1, s * 0.05), '#A97D40'); }
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.66), u(0.46));
    },
    solid: function (g, x, y, s, c, u, lw) {
      var t = T;
      // wet sand with stones
      rect(g, x, y, s, u(0.2), '#A8855A');
      var a = c % 2;
      dot(g, x + u(a ? 0.32 : 0.62), y + u(0.55), s * 0.2, t.solidB);
      dot(g, x + u(a ? 0.27 : 0.57), y + u(0.5), s * 0.09, '#B5A391');
      dot(g, x + u(a ? 0.76 : 0.2), y + u(0.77), s * 0.11, t.solidB);
      dot(g, x + u(a ? 0.72 : 0.18), y + u(0.34), s * 0.05, '#F0DCB0');
    }
  };
});
