/* Rowdy - Rock. A rock concert at night: Joe on guitar with his band (drums, bass, voice), fire, lamps and a crowd. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var RED = '#E8453C', YEL = '#FFD23F', BLUE = '#3FA7E0', PINK = '#F2709C', LIME = '#8FD65A';
    var NIGHT = '#2B2238', FLOOR = '#7A4A32', BOX = '#3E3350', STEEL = '#C5CAD6', SKIN = '#F2B98C', DARK = '#5A2338';
    var COLS = [RED, YEL, BLUE, PINK, LIME];

    function note(x, y, s, col) {
      return G(x, y, s, E(-6, 10, 8, 6, col, 2.6) + R(0, -18, 4, 28, col, 2.4) + P('M4 -18q16 4 10 18q0 -9 -10 -10Z', col, 2.4));
    }
    function guitar(x, y, s, col, rot) { // body around 0,0, the neck goes right and up
      var k = K.ink();
      return G(x, y, s, R(8, -4, 40, 8, '#D9A566', 2.6, 2) + P('M46 -7h12l4 14H46Z', col, 2.6) +
        P('M-24 0C-24 -18 -8 -18 -2 -10C4 -6 10 -14 16 -10C10 -4 12 6 16 10C8 14 4 6 -2 11C-10 19 -24 16 -24 0Z', col, 3) +
        E(-9, 1, 7, 8, W, 2.2) + R(-17, -5, 4, 11, k, 0) + L('M-14 -1.5H50M-14 2H50', STEEL, 1) + L('M-19 -8q4 -5 10 -4', W, 2.4), rot || 0);
    }
    function head(hair, col, shades) { // around 0,-82
      var k = K.ink();
      var s = C(0, -82, 21, SKIN, 3);
      if (hair === 'long') s = P('M-26 -86Q-30 -112 0 -112Q30 -112 26 -86L32 -48Q18 -44 14 -56H-14Q-18 -44 -32 -48Z', col, 3) + s +
        P('M-22 -88Q-16 -108 6 -104Q22 -100 22 -88Q4 -98 -8 -92Q-16 -88 -22 -88Z', col, 3);
      else if (hair === 'curly') s = C(-18, -96, 12, col, 3) + C(0, -104, 14, col, 3) + C(18, -96, 12, col, 3) + C(-23, -80, 10, col, 3) + C(23, -80, 10, col, 3) + s +
        C(-9, -99, 8, col) + C(8, -100, 8, col);
      else if (hair === 'bald') s += L('M-14 -94q6 -8 16 -8', W, 3.5);
      else s += P('M-22 -86Q-26 -104 -10 -102L-8 -114L0 -103L8 -116L12 -102Q28 -102 22 -84Q12 -96 0 -93Q-12 -90 -22 -86Z', col, 3);
      if (shades) s += R(-16, -87, 13, 9, k, 2, 4) + R(3, -87, 13, 9, k, 2, 4) + L('M-3 -84h6', k, 2.5) + L('M-13 -84h4M6 -84h4', W, 2);
      else s += C(-8, -83, 2.8, k) + C(8, -83, 2.8, k);
      return s;
    }
    function body(shirt, pants) {
      return R(-15, -30, 12, 28, pants, 3, 4) + R(3, -30, 12, 28, pants, 3, 4) + E(-11, -2, 12, 6, RED, 3) + E(13, -2, 12, 6, RED, 3) +
        P('M-20 -62Q0 -70 20 -62L18 -26H-18Z', shirt, 3);
    }
    function joe(x, y, s) { // the guitar player, stands on y
      return G(x, y, s, body(NIGHT, '#3D5A99') + P('M-4 -58l10 2l-6 9h8l-13 15l3 -12h-7Z', YEL, 2) + head('bald', null, true) +
        P('M-8 -72q8 11 16 0Z', W, 2.4) + guitar(-2, -40, 0.95, YEL, -18) + C(-17, -40, 6, SKIN, 2.6) + C(27, -52, 6, SKIN, 2.6));
    }
    function bassist(x, y, s) {
      return G(x, y, s, body(RED, NIGHT) + K.star(0, -50, 9, W) + head('curly', '#3B2A22', false) + L('M-7 -73q7 6 14 0', K.ink(), 2.4) +
        guitar(0, -40, 1.1, BLUE, -14) + C(-17, -39, 6, SKIN, 2.6) + C(30, -50, 6, SKIN, 2.6));
    }
    function singer(x, y, s) { // with a microphone on a stand
      var k = K.ink();
      return G(x, y, s, body(PINK, NIGHT) + head('long', '#7A3FB0', false) + E(0, -71, 7, 8, DARK, 2.4) +
        L('M20 -58q18 -2 20 -22', SKIN, 9) + L('M-20 -58Q-34 -56 -22 -44L-4 -50', SKIN, 9) +
        L('M8 0L14 -30L4 -62M14 -30L24 0', STEEL, 3.5) + E(2, -65, 6, 8, STEEL, 2.6) + C(42, -82, 6, SKIN, 2.6) + C(-2, -50, 6, SKIN, 2.6));
    }
    function drummer(x, y, s) { // behind the kit, sticks in the air
      var k = K.ink();
      return G(x, y, s, P('M-20 -62Q0 -70 20 -62L18 -30H-18Z', LIME, 3) + head('spikes', YEL, false) + P('M-8 -74q8 10 16 0Z', W, 2.4) +
        L('M-18 -58L-38 -74M18 -58L38 -74', SKIN, 9) + L('M-38 -74L-52 -100M38 -74L52 -100', '#D9A566', 4.5) +
        C(-38, -74, 6, SKIN, 2.6) + C(38, -74, 6, SKIN, 2.6) + drums(0, 0, 1.1));
    }
    function fans(x0, x1, y, s, step) { // the heads and raised arms of the crowd, their shoulders on y
      var cols = ['#5B3F78', '#3F4F80', '#6E3A5E', '#4A3A66'], out = '', i, x, h;
      for (x = x0, i = 0; x <= x1; x += step, i++) {
        h = (i % 3) * 7;
        out += G(x, y + h, s, (i % 2 ? L('M-14 0L-26 -38', cols[i % 4], 9) + C(-26, -40, 6, cols[i % 4], 2.4) : L('M14 0L26 -40', cols[i % 4], 9) + C(26, -42, 6, cols[i % 4], 2.4)) +
          P('M-24 60Q-24 4 0 4Q24 4 24 60Z', cols[i % 4], 3) + C(0, -8, 15, cols[(i + 1) % 4], 3));
      }
      return out;
    }
    function flame(x, y, s) {
      return G(x, y, s, P('M-14 0Q-24 -26 -8 -34Q-8 -18 0 -16Q-6 -46 14 -54Q8 -32 20 -22Q28 -8 14 0Z', RED, 3) + P('M-6 0q-6 -18 9 -28q0 12 9 16q6 7 -2 12Z', YEL));
    }
    function speaker(x, y, s) { // stands on y
      return G(x, y, s, R(-30, -86, 60, 86, BOX, 3, 6) + C(0, -62, 14, NIGHT, 3) + C(0, -62, 5, STEEL, 2) +
        C(0, -28, 21, NIGHT, 3) + C(0, -28, 9, STEEL, 2.4) + C(-22, -78, 2.5, STEEL) + C(22, -78, 2.5, STEEL));
    }
    function drums(x, y, s) { // stands on y
      return G(x, y, s, L('M-40 0L-34 -54M40 0L34 -54', STEEL, 4) + E(-36, -56, 20, 6, YEL, 2.6) + E(36, -56, 20, 6, YEL, 2.6) +
        C(0, -26, 28, RED, 3) + C(0, -26, 19, W, 2.6) + K.star(0, -26, 11, YEL) + R(-34, -58, 24, 18, RED, 3, 3) + R(10, -58, 24, 18, RED, 3, 3) +
        L('M-34 -54h24M10 -54h24', W, 3));
    }
    function lamp(x, y, s, col) { // hangs from y
      return G(x, y, s, L('M0 0v12', STEEL, 4) + P('M-13 12H13L20 34H-20Z', BOX, 3) + E(0, 35, 19, 7, col, 3));
    }
    function bolt(x, y, s, col) { return G(x, y, s, P('M6 -30L-16 6H-2L-8 30L18 -8H3L14 -30Z', col, 3)); }
    function truss(x, y, w) {
      var s = R(x, y, w, 20, BOX, 3), i;
      for (i = x; i < x + w; i += 24) s += L('M' + i + ' ' + (y + 17) + 'l12 -14l12 14', STEEL, 2.5);
      return s;
    }
    function boards(y, h, x0, w) {
      var s = R(x0, y, w, h, FLOOR, 3), i;
      for (i = y + 14; i < y + h; i += 16) s += L('M' + x0 + ' ' + i + 'h' + w, '#5E3725', 2.5);
      return s;
    }

    return {
      id: 'rock', group: 'fun', name: 'Rock',
      tokens: { wall: NIGHT, wallLine: '#453659', wallInk: '#FFF3E6', ink: '#1C1228', boardA: '#FAF5F2', boardB: '#F0E7E4',
        ghost: '#6E5672', shutterA: RED, shutterB: '#F47A66', junk: '#8A7AA8', junkEdge: '#C6BADB', solidA: '#3E3350',
        solidB: '#6A5A82', fog: '#FFFBF8', button: '#FFF3E6', buttonInk: '#1C1228', chosen: YEL, chosenInk: '#1C1228', dark: true },
      pet: { move: 'hop', draw: function () { return joe(-6, 55, 0.95) + K.live('bob', note(-46, -20, 0.9, BLUE)) + K.live('bob', note(48, -34, 0.8, PINK)); } },
      look: { frame: STEEL, inside: '#FFF1E8', stripe: '#FBE2D6', sill: BOX, under: RED },
      awningHeight: 46,
      awningTop: function (w, h) { // little lamps
        var s = '', i;
        if (h >= 30) for (i = 1; i < 6; i++) s += C(w * i / 6, h * 0.14, h * 0.07, COLS[i % 5], 2);
        return s;
      },
      closed: function (x, y, w, h) { // the front of a road case with a bolt
        return R(x, y, w, h, BOX, 3, 4) + L('M' + x + ' ' + y + 'l' + w + ' ' + h + 'M' + (x + w) + ' ' + y + 'l' + (-w) + ' ' + h, '#524468', 5) +
          R(x + 5, y + 5, w - 10, h - 10, 'none', 3, 4) + bolt(x + w / 2, y + h / 2, w / 50, YEL);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, NIGHT), i;
        for (i = 0; i < 4; i++) s += P('M' + (K.CX[i] - 92) + ' 20L' + (K.CX[i] - 130) + ' 270h90Z', ['#4A2F52', '#2F3A5C'][i % 2]);
        s += truss(-400, 4, 1520);
        for (i = 0; i < 5; i++) s += lamp(24 + i * 168, 20, 0.9, COLS[i]);
        return s + note(16, 120, 0.9, YEL) + note(704, 150, 0.9, BLUE);
      },
      front: function () {
        var s = boards(264, 300, -400, 1520) + R(-400, 258, 1520, 10, STEEL, 3);
        s += speaker(20, 294, 0.9) + speaker(700, 294, 0.9) + drummer(170, 296, 0.62) + singer(290, 296, 0.62) + joe(428, 296, 0.66) + bassist(558, 296, 0.62);
        return s + fans(50, 670, 306, 0.55, 44) + note(108, 282, 0.6, PINK) + note(632, 282, 0.6, LIME);
      },
      backdrop: function () {
        var s = '', i;
        for (i = 0; i < 6; i++) s += P('M' + (100 + i * 200) + ' 40L' + (i * 200 - 20) + ' 660h240Z', ['#3F2B4D', '#2D3558'][i % 2]);
        s += truss(-10, 20, 1220);
        for (i = 0; i < 9; i++) s += lamp(60 + i * 135, 40, 1.3, COLS[i % 5]);
        for (i = 0; i < 22; i++) s += note(40 + (i * 293) % 1130, 140 + (i * i * 71 + i * 37) % 300, 0.6 + (i % 3) * 0.2, COLS[i % 5]);
        s += bolt(300, 260, 2.4, YEL) + bolt(900, 260, 2.4, YEL);
        s += boards(640, 180, -10, 1220);
        for (i = 0; i < 6; i++) s += flame(40 + i * 60, 642, 1.4) + flame(860 + i * 60, 642, 1.4);
        s += speaker(80, 680, 2) + speaker(1120, 680, 2) + speaker(225, 665, 1.5) + speaker(975, 665, 1.5);
        s += drummer(600, 626, 1.35) + bassist(732, 690, 1.35) + joe(466, 694, 1.45) + singer(590, 716, 1.35);
        return s + fans(10, 1190, 752, 1.4, 66);
      },
      picture: function () {
        return truss(1, 2, 158) + lamp(24, 10, 0.6, RED) + lamp(136, 10, 0.6, BLUE) + flame(18, 78, 0.7) + flame(142, 78, 0.7) +
          boards(74, 21, 1, 158) + drummer(80, 70, 0.48) + bassist(126, 82, 0.48) + joe(38, 82, 0.52) + singer(82, 88, 0.48) + fans(14, 150, 92, 0.34, 19);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, NIGHT) + truss(2, 2, 156) + note(12, 60, 0.6, YEL) + note(148, 90, 0.6, PINK) + boards(174, 24, 2, 156);
      },
      winnerFront: function () { return speaker(16, 190, 0.46) + speaker(144, 190, 0.46) + fans(14, 146, 194, 0.42, 22); },
      confetti: function (k, x, y, rot, col) { return k % 2 ? note(x, y, 0.4, col) : K.star(x, y, 7, col); },
      junk: function (g, x, y, s, color, path, u, lw) { // a little amp with a knob plate in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.14, BOX, lw, k);
        K.box2(g, x + u(0.16), y + u(0.18), u(0.68), u(0.64), s * 0.1, color, Math.max(1, lw * 0.6), k);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.44));
      },
      solid: function (g, x, y, s, col, u) { // a steel truss
        K.rect(g, x, y + u(0.16), s, Math.max(1, u(0.12)), STEEL);
        K.rect(g, x, y + u(0.72), s, Math.max(1, u(0.12)), STEEL);
        K.poly(g, [x, y + u(0.72), x + u(0.5), y + u(0.28), x + s, y + u(0.72), x + u(0.5), y + u(0.46)], (col | 0) % 2 ? YEL : STEEL);
      }
    };
  });
})();
