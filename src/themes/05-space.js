/* Space station: lunch floats past the window. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (kit) {
  'use strict';
  var P = kit.P, L = kit.L, R = kit.R, C = kit.C, G = kit.G, n = kit.n, star = kit.star, CX = kit.CX, box2 = kit.box2,
    rect = kit.rect, dot = kit.dot, poly = kit.poly, mark = kit.mark;
  var T = { wall: '#222B45', wallLine: '#37446A', wallInk: '#EAF2FF', ink: '#111A33', boardA: '#EDF1F3', boardB: '#DBE3E8',
    ghost: '#4A6079', shutterA: '#66758F', shutterB: '#8696B0', junk: '#9AA8BC', junkEdge: '#C9D3E2', solidA: '#46526B',
    solidB: '#8C99B0', fog: '#F8FBFD', button: '#EDF3FB', buttonInk: '#111A33', chosen: '#7FE3F0', chosenInk: '#111A33', dark: true };
  var K = T.ink, W = '#FFFFFF';

  function planet(x, y, r, col, band, ring) {
    var back = ring ? '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n(r * 1.75) + '" ry="' + n(r * 0.45) + '" fill="none" stroke="' + K + '" stroke-width="' + n(r * 0.3) + '" transform="rotate(-16 ' + x + ' ' + y + ')"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n(r * 1.75) + '" ry="' + n(r * 0.45) + '" fill="none" stroke="' + ring + '" stroke-width="' + n(r * 0.14) + '" transform="rotate(-16 ' + x + ' ' + y + ')"/>' : '';
    var front = ring ? G(x, y, 1, L('M' + n(-r * 1.75) + ' 0A' + n(r * 1.75) + ' ' + n(r * 0.45) + ' 0 0 0 ' + n(r * 1.75) + ' 0', K, n(r * 0.3)) +
      L('M' + n(-r * 1.75) + ' 0A' + n(r * 1.75) + ' ' + n(r * 0.45) + ' 0 0 0 ' + n(r * 1.75) + ' 0', ring, n(r * 0.14)), -16) : '';
    return back + C(x, y, r, col, 3) + L('M' + n(x - r * 0.85) + ' ' + n(y - r * 0.2) + 'Q' + x + ' ' + n(y + r * 0.1) + ' ' + n(x + r * 0.9) + ' ' + n(y - r * 0.25), band, r * 0.2) +
      L('M' + n(x - r * 0.7) + ' ' + n(y + r * 0.45) + 'Q' + x + ' ' + n(y + r * 0.7) + ' ' + n(x + r * 0.6) + ' ' + n(y + r * 0.45), band, r * 0.16) + front;
  }
  function sandwich(x, y, s, rot) {
    var p = P('M-34 6Q-34 18 -22 18H26Q36 16 34 6Z', '#E8A94F', 3);
    p += P('M-36 6L-28 0H32L37 6L28 10L18 5L8 11L-4 5L-16 11L-26 5Z', '#57B05C', 2.6);
    p += R(-31, -5, 62, 7, '#D93A2B', 2.6, 3) + P('M-30 -5H32L18 2L12 -3Z', '#FFDD55', 2.2);
    p += P('M-34 -5C-36 -30 36 -30 34 -5Z', '#F2C069', 3) + L('M-24 -15q8 -9 20 -9', '#FFE0A0', 3.5) + C(6, -17, 1.6, W) + C(16, -13, 1.6, W) + C(-2, -12, 1.6, W);
    p += L('M-50 -6H-42M-48 6H-40M-46 -16l6 2', '#8FA3CE', 2.6);
    return G(x, y, s, p, rot);
  }
  function rocket(x, y, s, rot) {
    var p = P('M-10 24Q0 52 10 24Z', '#FFDD55', 2.6) + P('M-14 6L-28 30L-10 22ZM14 6L28 30L10 22Z', '#D93A2B', 3);
    p += P('M0 -40C18 -24 18 4 12 24H-12C-18 4 -18 -24 0 -40Z', '#EDF3FB', 3) + P('M-10 -28Q0 -40 10 -28Z', '#D93A2B', 2.6) + C(0, -10, 8, '#7FE3F0', 3);
    return G(x, y, s, p, rot);
  }
  function porthole(x, y, r, inside) {
    var s = C(x, y, r, '#AEB9CE', 3) + C(x, y, r * 0.74, '#10172E', 3) + (inside || ''), k;
    for (k = 0; k < 8; k++) s += C(x + Math.cos(k * Math.PI / 4) * r * 0.87, y + Math.sin(k * Math.PI / 4) * r * 0.87, r * 0.055, K);
    return s + L('M' + n(x - r * 0.52) + ' ' + n(y - r * 0.2) + 'a' + n(r * 0.55) + ' ' + n(r * 0.55) + ' 0 0 1 ' + n(r * 0.34) + ' ' + n(-r * 0.34), '#7F93BE', r * 0.08);
  }
  function rivets(list) {
    var s = '', k;
    for (k = 0; k < list.length; k++) s += C(list[k][0], list[k][1], 3, '#5B6B93');
    return s;
  }

  return {
    id: 'space', name: 'Space station', tokens: T, awningHeight: 46, frame: 'round',
    pet: { move: 'fly', draw: function () {
      return G(4, 0, 1, kit.live('flap', P('M-38 -9Q-74 0 -38 9Z', '#FF8A3C', 2.8)) + G(0, 0, 1.35, rocket(0, 0, 1, 90))) + C(16, 0, 7.5, '#B6E03A', 2.4) + C(14, -1.5, 1.7, K) + C(19, -1.5, 1.7, K) + L('M13 3q3.500 3 7 0', K, 1.8) + star(-50, -34, 6) + star(36, 40, 5);
    } },
    music: { bpm: 100, key: 62, scale: 'lydian', lead: 'glow', arp: true, // weightless
      chords: '1 2 1 6 6 2 1 1',
      melody: ['5 - - 3 - - 7 -', '6 - - 4 - - 2 -', "3 - - 5 - - 1' -", '7 - 5 - 3 - . .', "6 - - 1' - - 3' -", "2' - - 6 - - 4 -", '5 - - 3 - 2 1 -', '1 - - - . . . .'],
      bass: 'r . . . . . f .', drums: 'k . h . s . h h' },
    look: { frame: '#AEB9CE', inside: '#DCEFF5', stripe: '#C6E2EC', sill: '#C9D3E2', under: '#8593AD' },

    back: function (ids) {
      var s = R(-400, -400, 1520, 1100, '#10172E'), k, x;
      s += star(24, 24, 7) + star(120, 14, 4) + star(214, 30, 5) + star(330, 10, 4) + star(470, 28, 6) + star(596, 12, 4) + star(704, 48, 5) + star(8, 120, 4);
      s += planet(652, 30, 22, '#F2882E', '#C56412', '#FFDD55') + planet(74, 30, 12, '#7FE0C0', '#3FAE92');
      // hull
      s += P('M14 80L40 52H680L706 80V300H14Z', '#8593AD', 3.5) + R(20, 58, 680, 238, '#8593AD') + P('M14 80L40 52H680L706 80H14Z', '#AEB9CE', 3);
      s += L('M28 72L44 58H420', '#D9E2F2', 4);
      for (k = 1; k < 4; k++) s += L('M' + ((CX[k - 1] + CX[k]) / 2) + ' 80V292', '#5B6B93', 3);
      var list = [];
      for (x = 40; x < 700; x += 34) list.push([x, 66], [x + 6, 268]);
      s += rivets(list);
      s += R(14, 250, 692, 12, '#46526B', 3) + R(330, 36, 8, 18, '#AEB9CE', 3) + P('M306 22Q334 46 362 22Z', '#EDF3FB', 3) + L('M334 33V8', K, 3) + C(334, 7, 4, '#FF5A4E', 2);
      return s;
    },
    front: function (ids) {
      var s = '';
      s += sandwich(196, 28, 0.82, -14);
      s += rocket(522, 30, 0.6, 62);
      s += R(-400, 284, 1520, 400, '#46526B', 3);
      var x;
      for (x = 8; x < 720; x += 48) s += P('M' + x + ' 300l10 -16h16l-10 16Z', '#FFCF3F');
      s += L('M0 284H720', K, 3);
      s += porthole(360, 268, 17, C(360, 272, 8, '#B6E03A', 2) + C(360, 270, 3.5, W) + C(361, 270, 1.6, K));
      // a loose sock
      s += G(30, 250, 0.9, P('M-6 -18H8L7 2Q18 6 14 14Q8 19 -6 10Z', W, 3) + R(-6, -15, 14, 5, '#D93A2B'), 34);
      return s;
    },
    backdrop: function () {
      var s = '', t = T, k, x, y, list;
      // hull panel lines, kept faint
      s += L('M-10 270H330M870 270H1210M-10 540H330M870 540H1210M230 -10V810M970 -10V810M377 130H823M377 690H823', t.wallLine, 4);
      list = [];
      for (y = 160; y < 680; y += 64) list.push([214, y], [246, y], [954, y], [986, y]);
      s += rivets(list);
      // windows into space
      s += porthole(98, 300, 82, planet(98, 300, 26, '#F2882E', '#C56412', '#FFDD55') + star(70, 268, 5) + star(128, 338, 4));
      s += porthole(100, 530, 66, star(80, 510, 6) + star(122, 548, 4) + star(112, 500, 3) + rocket(96, 532, 0.62, 40));
      s += porthole(1102, 290, 66, star(1080, 270, 6) + star(1122, 312, 4) + planet(1104, 292, 24, '#7FE0C0', '#3FAE92'));
      s += porthole(1100, 516, 82, C(1100, 540, 34, '#B6E03A', 3) + C(1100, 530, 15, W, 2.5) + C(1103, 531, 7, K) + L('M1088 556q12 8 24 0', K, 3));
      s += R(-10, -10, 1220, 150, '#10172E', 3) + star(420, 90, 8) + star(520, 114, 4) + star(660, 80, 5) + star(790, 118, 6) + star(150, 90, 6) + star(1050, 100, 7) + star(300, 116, 4) + star(930, 74, 4);
      s += planet(722, 98, 24, '#F78FC4', '#D7639F', '#FFDD55') + planet(230, 92, 18, '#3E7BF0', '#2A5AC0');
      s += R(-10, 134, 1220, 18, '#8593AD', 3) + R(-10, 692, 1220, 120, '#46526B', 3);
      for (x = 0; x < 1200; x += 70) s += P('M' + x + ' 712l14 -20h22l-14 20Z', '#FFCF3F');
      s += sandwich(496, 188, 1.05, -14) + rocket(1040, 170, 0.8, 55) +
        porthole(600, 736, 26, C(600, 742, 12, '#B6E03A', 2) + C(600, 738, 5.5, W) + C(601, 738, 2.4, K));
      s += G(752, 666, 1.3, P('M-6 -18H8L7 2Q18 6 14 14Q8 19 -6 10Z', W, 3) + R(-6, -15, 14, 5, '#D93A2B'), 34);
      s += R(430, 716, 56, 44, '#9AA8BC', 3, 6) + R(440, 726, 36, 10, '#FFCF3F', 2);
      return s;
    },
    picture: function () {
      var s = '';
      s += R(0, 0, 160, 96, '#10172E', 0, 4) + star(14, 14, 5) + star(48, 30, 3) + star(100, 12, 4) + star(150, 56, 4) + star(16, 62, 3);
      s += planet(128, 28, 15, '#F2882E', '#C56412', '#FFDD55') + P('M20 96V66L34 52H112L126 66V96Z', '#8593AD', 2.8) + L('M28 66L38 57H80', '#D9E2F2', 3);
      s += porthole(50, 76, 13) + porthole(96, 76, 13, C(96, 79, 6, '#B6E03A', 1.6) + C(96, 77, 2.6, W) + C(96.6, 77, 1.2, K)) + sandwich(66, 24, 0.55, -12) + rocket(140, 72, 0.45, 25);
      return s;
    },
    closed: function (x, y, w, h) {
      var s = '', k, half = w / 2;
      s += R(x, y, w, h, '#66758F', 3) + R(x + 6, y + 6, w - 12, h - 12, '#8696B0', 3, 12) + L('M' + n(x + half) + ' ' + (y + 6) + 'v' + (h - 12), K, 3);
      for (k = 0; k < 5; k++) s += P('M' + n(x + 10 + k * (w - 34) / 4) + ' ' + (y + h - 16) + 'l8 -16h9l-8 16Z', '#FFCF3F', 2);
      s += C(x + half, y + 70, 15, '#C9D3E2', 3) + L('M' + n(x + half - 9) + ' ' + (y + 70) + 'h18', K, 4) + C(x + half - 22, y + 46, 4, '#FF5A4E', 2) + C(x + half + 22, y + 46, 4, '#7FE0C0', 2);
      return s;
    },
    awningEdge: function (a) {
      var s = '';
      for (var k = 0; k < a.count; k++) s += R(a.m + k * a.sw, a.bh, a.sw, a.sd * 0.6, k % 2 === 0 ? '#FFCF3F' : K, a.ol > 2 ? 2 : 1);
      return s;
    },
    winnerBack: function () {
      return star(12, 18, 5) + star(146, 30, 4) + star(150, 140, 5) + star(10, 120, 4) + R(8, 44, 144, 140, '#8593AD', 3, 14);
    },
    winnerFront: function () {
      return sandwich(36, 188, 0.5, -10) + rocket(138, 178, 0.45, -30);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 2 ? star(x, y, 7, col) : C(x, y, 3.5, col, 1.8);
    },
    awningTop: function (w, h, ol, m, top, bh) {
      var s = '', k, x, a, b;
      var rim = Math.max(3, Math.min(h * 0.14, 8));
      s += R(m, m, w - ol, rim, '#AEB9CE', ol > 2 ? 2 : 1) + R(m, m, rim, bh - m, '#C9D3E2', ol > 2 ? 2 : 1) + R(w - m - rim, m, rim, bh - m, '#8593AD', ol > 2 ? 2 : 1);
      if (rim >= 5) {
        for (k = 0; k < 2; k++) {
          x = k ? w - m - rim / 2 : m + rim / 2;
          s += C(x, m + rim / 2, rim * 0.26, K) + C(x, bh - rim, rim * 0.26, K);
        }
      }
      return s;
    },
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var t = T, p = lw / 2, w = s - lw, big = s >= 20;
      // metal pod with a wide coloured window
      box2(g, x + p, y + p, w, w, s * 0.3, t.junk, 0);
      rect(g, x + u(0.2), y + lw, u(0.6), Math.max(1, u(0.09)), t.junkEdge);
      box2(g, x + u(0.12), y + u(0.18), u(0.76), u(0.66), s * 0.22, color, Math.max(1, lw * 0.6), K);
      box2(g, x + p, y + p, w, w, s * 0.3, null, lw, K);
      if (big) mark(g, symbolPath, color, x + s / 2, y + u(0.51), u(0.5));
    },
    solid: function (g, x, y, s, c, u, lw) {
      var t = T;
      // hull plate, hazard stripe along the middle
      rect(g, x, y + u(0.08), s, u(0.2), t.solidB);
      var yy = y + u(0.44), hh = u(0.3);
      rect(g, x, yy, s, hh, '#FFCF3F');
      poly(g, [x + u(0.5), yy, x + s, yy, x + u(0.7), yy + hh, x + u(0.2), yy + hh], K);
      if (s >= 15) { dot(g, x + u(0.16), y + u(0.87), s * 0.06, K); dot(g, x + u(0.84), y + u(0.87), s * 0.06, K); }
    }
  };
});
