/* Haunted house: the ghosts are the quiet neighbours. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (kit) {
  'use strict';
  var P = kit.P, L = kit.L, R = kit.R, C = kit.C, E = kit.E, G = kit.G, n = kit.n, star = kit.star, box2 = kit.box2,
    rect = kit.rect, dot = kit.dot, poly = kit.poly, mark = kit.mark, moon = kit.moon;
  var T = { wall: '#3B2D5C', wallLine: '#4E3D76', wallInk: '#F3ECFF', ink: '#1E1433', boardA: '#EEEAE0', boardB: '#DFD9CD',
    ghost: '#645384', shutterA: '#7A5A48', shutterB: '#96735C', junk: '#8A7663', junkEdge: '#AE9A84', solidA: '#2E2547',
    solidB: '#8E88A0', fog: '#F8F6F0', button: '#F4EEDD', buttonInk: '#1E1433', chosen: '#F28C28', chosenInk: '#1E1433', dark: true };
  var K = T.ink, W = '#FFFFFF';

  function bat(x, y, s, rot) {
    return G(x, y, s, P('M0 -6L4 -12L6 -5C14 -14 26 -14 34 -6C28 -6 26 -1 26 4C22 -1 17 0 15 5C12 1 8 2 6 6Q0 11 -6 6C-8 2 -12 1 -15 5C-17 0 -22 -1 -26 4C-26 -1 -28 -6 -34 -6C-26 -14 -14 -14 -6 -5L-4 -12Z', '#1E1433', 2) +
      C(-3, -2, 1.8, '#FFDD55') + C(3, -2, 1.8, '#FFDD55'), rot);
  }
  // sits on y = 0
  function pumpkin(x, y, s, mood) {
    var p = P('M-4 -38Q-6 -50 5 -52L8 -45Q2 -44 4 -37Z', '#3F8F3A', 3);
    p += E(-13, -20, 17, 20, '#F2882E', 3) + E(13, -20, 17, 20, '#D9731C', 3) + E(0, -20, 15, 22, '#F2882E', 3) + L('M-22 -28q2 -7 8 -9', '#FFB26B', 3);
    if (mood === 'yawn') p += L('M-14 -25q5 4 10 0M5 -25q5 4 10 0', K, 3) + E(1, -10, 7, 9, K) + E(1, -6, 4, 3, '#F78FC4');
    else p += P('M-14 -28l9 0l-5 8ZM14 -28l-9 0l5 8Z', '#FFDD55', 2) + P('M-15 -13Q0 2 15 -13L9 -10L5 -13L0 -8L-5 -13L-10 -10Z', '#FFDD55', 2);
    return G(x, y, s, p);
  }
  function ghost(x, y, s, rot) {
    var p = P('M-24 30V-6C-24 -40 24 -40 24 -6V30L16 23L8 31L0 23L-8 31L-16 23Z', '#F7F3FF', 3);
    p += E(-7, -10, 4.5, 6, K) + E(8, -10, 4.5, 6, K) + C(-8, -12, 1.5, W) + C(7, -12, 1.5, W);
    p += E(-15, 1, 4.5, 3, '#F78FC4') + E(16, 1, 4.5, 3, '#F78FC4') + L('M-4 3q2 -3 4 0t4 0', K, 2);
    p += E(-19, 8, 6, 8, '#F7F3FF', 2.6) + E(19, 8, 6, 8, '#F7F3FF', 2.6);
    return G(x, y, s, p, rot);
  }
  // corner at x,y; dx,dy are +-1
  function web(x, y, r, dx, dy, color) {
    var a = [[1, 0.08], [0.88, 0.5], [0.5, 0.88], [0.08, 1]], d = '', k, j;
    for (k = 0; k < a.length; k++) d += 'M' + x + ' ' + y + 'L' + n(x + dx * r * a[k][0]) + ' ' + n(y + dy * r * a[k][1]);
    for (j = 0.4; j < 1; j += 0.27) {
      d += 'M' + n(x + dx * r * j * a[0][0]) + ' ' + n(y + dy * r * j * a[0][1]);
      for (k = 1; k < a.length; k++) {
        d += 'Q' + n(x + dx * r * j * 0.78 * (a[k][0] + a[k - 1][0]) / 2) + ' ' + n(y + dy * r * j * 0.78 * (a[k][1] + a[k - 1][1]) / 2) + ' ' +
          n(x + dx * r * j * a[k][0]) + ' ' + n(y + dy * r * j * a[k][1]);
      }
    }
    return L(d, color || '#CFC3EC', 1.8);
  }
  function tombstone(x, y, s, rot) {
    return G(x, y, s, P('M-18 0V-30C-18 -54 18 -54 18 -30V0Z', '#A7A1B8', 3) + L('M0 -40V-18M-8 -33H8', K, 4) + L('M-13 -30q1 -11 9 -13', '#C9C4D8', 3), rot);
  }

  return {
    id: 'haunted', name: 'Haunted house', tokens: T, awningHeight: 36, frame: 'arch', tilt: [-2.2, 1.6, -1.2, 2.4],
    pet: { move: 'fly', draw: function () {
      // a little ghost out for a trick or treat
      return kit.live('bob', ghost(-6, 0, 1.45, 8)) + G(40, 22, 0.52, pumpkin(0, 20, 1, 'grin')) + L('M24 14Q40 -14 56 14', K, 3) + bat(-52, -36, 0.36, -12);
    } },
    music: { bpm: 96, key: 57, scale: 'spooky', lead: 'organ', // on tiptoe, giggling
      chords: '1 1 4 5 1 6 5 1',
      melody: ['1 . 3 . 5 . 3 .', '1 . 3 . 6 5 . .', "4 . 6 . 1' . 6 .", '5 - . 7, . 2 . .', "1 . 3 . 5 . 1' .", '6 . 4 . 3 . 1 .', '2 . 7, . 2 . 5 .', '1 - . . 1 . 1 .'],
      bass: 'r . . . f . . .', comp: '. . x . . . x .', drums: 'k . w . . w s .' },
    look: { frame: '#6E5A96', inside: '#DCEBC4', stripe: '#CBDFAE', sill: '#8E7BB5', under: '#5A477F' },

    back: function (ids) {
      var s = R(-400, -400, 1520, 1100, '#2B1F4A') + moon(64, 40, 32);
      s += star(180, 20, 6) + star(300, 36, 4) + star(548, 16, 5) + star(700, 120, 4) + star(16, 150, 4) + star(420, 14, 4);
      s += E(96, 56, 40, 8, '#4E3D76') + E(636, 30, 46, 9, '#4E3D76');
      // crooked mansion
      s += P('M28 278L34 92L18 98L96 30L150 70L172 52L196 56L214 34L252 74L300 60L380 16L392 44L448 66L500 44L520 14L546 46L560 34L640 62L704 96L688 94L694 278Z', '#53417C', 3.5);
      s += P('M18 98L96 30L190 108L172 108L96 50L34 98ZM196 90L214 34L280 92L262 92L218 56ZM306 88L380 16L466 92L446 92L380 38L324 90ZM470 90L520 14L580 92L562 92L522 40L486 92ZM566 74L640 62L712 102L694 112L636 82L576 94Z', '#2E2250', 3);
      var k;
      for (k = 0; k < 7; k++) s += L('M36 ' + (110 + k * 26) + 'q180 ' + (k % 2 ? 6 : -5) + ' 330 1t326 ' + (k % 2 ? -4 : 3), '#44346A', 3);
      s += C(380, 56, 9, '#FFDD55', 3) + L('M380 47v18M371 56h18', K, 2);
      return s;
    },
    front: function (ids) {
      var s = '';
      s += web(20, 56, 54, 1, 1) + web(700, 62, 46, -1, 1);
      s += bat(186, 30, 0.8, -8) + bat(560, 58, 0.62, 12) + bat(478, 26, 0.5, -4);
      s += ghost(692, 196, 0.85, -18) + R(702, 150, 30, 130, '#53417C') + L('M702 150v130', K, 3.5);
      s += P('M-400 282Q-100 268 100 282Q250 272 400 284Q560 270 720 280Q900 272 1120 282V700H-400Z', '#261B40', 3);
      s += pumpkin(36, 292, 1, 'grin') + pumpkin(188, 296, 0.95, 'yawn') + L('M214 258q6 -4 3 -10M222 262q9 -3 8 -13', '#F3ECFF', 2.4);
      s += tombstone(362, 298, 0.8, -8) + pumpkin(528, 294, 0.66, 'grin') + tombstone(676, 300, 0.7, 10);
      return s;
    },
    backdrop: function () {
      var s = '', t = T, k, x, y, list;
      s += moon(752, 122, 44) + moon(96, 222, 36);
      for (k = 0; k < 26; k++) s += star((k * 211 + 60) % 1200, (k * 97 + 30) % 420, k % 3 ? 4 : 7, '#8F7FC0');
      s += E(712, 120, 70, 11, t.wallLine) + E(130, 252, 66, 10, t.wallLine) + E(980, 190, 90, 13, t.wallLine);
      s += web(377, -2, 110, 1, 1, '#8272AE') + web(1202, -2, 190, -1, 1, '#8272AE') + web(-2, -2, 190, 1, 1, '#8272AE');
      s += bat(520, 100, 1, -10) + bat(470, 150, 0.6, 8) + bat(1050, 250, 0.9, 10) + bat(176, 190, 0.7, -12);
      s += P('M-10 640Q180 590 360 668Q600 710 850 666Q1040 590 1210 630V810H-10Z', '#2E2250', 3);
      // crooked houses at both sides
      s += P('M-10 660V430L-4 436L52 356L86 410L104 396L124 310L162 398L150 402L156 660Z', '#261B40', 3) + R(30, 462, 28, 40, '#FFDD55', 3, 12) + R(100, 440, 24, 36, '#FFDD55', 3, 10) + L('M44 462v40M112 440v36', K, 2.5);
      s += P('M1210 660V400L1196 406L1152 320L1118 396L1098 380L1064 452L1076 450L1060 660Z', '#261B40', 3) + R(1096, 470, 28, 40, '#FFDD55', 3, 12) + R(1152, 440, 24, 36, '#FFDD55', 3, 10) + L('M1110 470v40M1164 440v36', K, 2.5);
      s += ghost(196, 520, 1.1, 12) + tombstone(212, 676, 1.1, -10) + tombstone(1000, 668, 0.9, 12);
      s += P('M-10 716Q220 690 430 730Q640 748 800 724Q1000 694 1210 712V810H-10Z', '#261B40', 3);
      s += pumpkin(440, 738, 1.25, 'yawn') + pumpkin(768, 734, 1, 'grin') + pumpkin(718, 742, 0.62, 'grin') + pumpkin(80, 726, 1.3, 'grin') + pumpkin(1128, 728, 1.2, 'yawn') + ghost(1014, 560, 0.9, -12);
      return s;
    },
    picture: function () {
      var s = '';
      s += R(0, 0, 160, 96, '#2B1F4A', 0, 4) + moon(122, 26, 18) + web(2, 2, 34, 1, 1);
      s += P('M48 82L52 38L42 42L66 14L86 34L94 30L108 46L118 44L112 82Z', '#53417C', 2.8) + P('M42 42L66 14L90 40L82 40L66 22L52 40Z', '#2E2250', 2.2);
      s += R(61, 44, 12, 16, '#FFDD55', 2.4, 5) + L('M67 44v16', K, 1.8) + R(88, 52, 11, 14, '#DCEBC4', 2.4, 4) + P('M70 82v-14q7 -9 14 0v14Z', K);
      s += bat(104, 14, 0.42, -8) + bat(138, 50, 0.34, 10);
      s += P('M-2 82Q50 74 90 84Q130 76 162 82V98H-2Z', '#261B40', 2.4) + pumpkin(26, 90, 0.62, 'yawn') + ghost(138, 74, 0.55, -10) + tombstone(52, 90, 0.36, -10);
      return s;
    },
    closed: function (x, y, w, h) {
      var s = '', k, j, sx, half = w / 2;
      for (k = 0; k < 2; k++) {
        sx = x + k * half;
        s += R(sx, y, half, h, '#4A3A6E', 3) + R(sx + 3, y + 3, 5, h - 6, '#63508E');
        for (j = 0; j < 7; j++) s += R(sx + 11, y + 30 + j * 14, half - 20, 5.5, '#2E2250', 0, 2);
      }
      // planks nailed across, and somebody looking out between them
      s += E(x + half - 13, y + 100, 6, 4.5, '#FFDD55', 2) + E(x + half + 13, y + 100, 6, 4.5, '#FFDD55', 2) + C(x + half - 12, y + 100, 2, K) + C(x + half + 14, y + 100, 2, K);
      s += G(x + half, y + 58, 1, R(-half - 6, -10, w + 12, 20, '#96735C', 3, 2) + C(-half + 6, 0, 3, K) + C(half - 6, 0, 3, K) + L('M-30 -2h24M8 4h22', '#6E5040', 2), 8);
      s += G(x + half, y + 120, 1, R(-half - 6, -9, w + 12, 18, '#7A5A48', 3, 2) + C(-half + 6, 0, 3, K) + C(half - 6, 0, 3, K), -10);
      return s;
    },
    awningEdge: function (a) {
      var tear = [1, 0.5, 0.85, 0.35, 0.95, 0.6, 0.75], d = 'M' + a.m + ' ' + (a.bh - 1), k, x;
      for (k = 0; k < a.count; k++) {
        x = a.m + k * a.sw;
        d += 'L' + n(x + a.sw * 0.45) + ' ' + n(a.bh + (a.sd - a.m) * tear[k % 7]) + 'L' + n(x + a.sw) + ' ' + n(a.bh + (a.sd - a.m) * 0.1);
      }
      return P(d + 'V' + (a.bh - 1) + 'Z', a.col, a.ol);
    },
    winnerBack: function () {
      return moon(136, 24, 16) + web(3, 3, 40, 1, 1);
    },
    winnerFront: function () {
      return pumpkin(22, 198, 0.62, 'grin') + ghost(142, 176, 0.48, 14);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? bat(x, y, 0.3, rot) : G(x, y, 1, E(0, 0, 4.5, 6, k % 2 ? '#F2882E' : '#B6E03A', 1.8) + L('M0 6q3 4 0 8', W, 1), rot);
    },
    awningTop: function (w, h, ol, m, top, bh) {
      var s = '', k, x, a, b;
      a = Math.min(h * 0.75, w * 0.24);
      b = L('M' + m + ' ' + m + 'L' + n(a) + ' ' + n(a * 0.75) + 'M' + m + ' ' + m + 'L' + n(a * 1.1) + ' ' + n(a * 0.2) + 'M' + m + ' ' + m + 'L' + n(a * 0.3) + ' ' + n(a) +
        'M' + n(a * 0.45) + ' ' + n(a * 0.08) + 'Q' + n(a * 0.35) + ' ' + n(a * 0.3) + ' ' + n(a * 0.14) + ' ' + n(a * 0.45) +
        'M' + n(a * 0.85) + ' ' + n(a * 0.16) + 'Q' + n(a * 0.62) + ' ' + n(a * 0.6) + ' ' + n(a * 0.24) + ' ' + n(a * 0.8), W, Math.max(1, ol - 1.4));
      s += b;
      if (w >= 80) s += L('M' + n(w * 0.86) + ' ' + m + 'V' + n(h * 0.62), W, 1.2) + C(w * 0.86, h * 0.64, Math.max(3, h * 0.09), K) +
        C(w * 0.86 - 1.6, h * 0.63, 1.2, W) + C(w * 0.86 + 1.6, h * 0.63, 1.2, W);
      return s;
    },
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var t = T, p = lw / 2, w = s - lw, big = s >= 20;
      // old crate, painted by its sender, nails in the corners
      box2(g, x + p, y + p, w, w, s * 0.06, t.junk, 0);
      poly(g, [x + lw, y + u(0.2), x + s - lw, y + u(0.14), x + s - lw, y + u(0.8), x + lw, y + u(0.87)], color);
      g.strokeStyle = K; g.lineWidth = Math.max(1, lw * 0.6);
      g.beginPath(); g.moveTo(x + lw, y + u(0.2)); g.lineTo(x + s - lw, y + u(0.14)); g.moveTo(x + lw, y + u(0.87)); g.lineTo(x + s - lw, y + u(0.8)); g.stroke();
      var nr = Math.max(0.8, s * 0.05);
      dot(g, x + u(0.16), y + u(0.1), nr, K); dot(g, x + u(0.84), y + u(0.08), nr, K); dot(g, x + u(0.16), y + u(0.93), nr, K); dot(g, x + u(0.84), y + u(0.9), nr, K);
      box2(g, x + p, y + p, w, w, s * 0.06, null, lw, K);
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.5), u(0.54));
    },
    solid: function (g, x, y, s, c, u, lw) {
      var t = T;
      // a row of gravestones
      g.beginPath();
      g.moveTo(x + u(0.1), y + s);
      g.lineTo(x + u(0.1), y + u(0.45));
      g.arc(x + s / 2, y + u(0.45), s / 2 - u(0.1), Math.PI, 0);
      g.lineTo(x + s - u(0.1), y + s);
      g.closePath();
      g.fillStyle = t.solidB; g.fill(); g.lineWidth = lw; g.strokeStyle = K; g.stroke();
      rect(g, x + u(0.43), y + u(0.3), Math.max(1, u(0.14)), u(0.45), t.solidA);
      rect(g, x + u(0.3), y + u(0.42), u(0.4), Math.max(1, u(0.13)), t.solidA);
    }
  };
});
