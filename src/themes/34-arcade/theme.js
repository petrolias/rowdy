/* Rowdy - 1983. An old arcade hall at night: neon tubes, a striped sunset, a grid floor, cabinets and coins.
   Neon is flat paint: a dark edge, a bright tube and a pale line in its middle. No blur, no glow. */
(function () {
  'use strict';
  var S = (typeof window !== 'undefined' ? window : globalThis).RowdyScenes;
  if (!S || !S.add) return;
  S.add(function (K) {
    var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, W = '#FFFFFF';
    var PINK = '#FF4FA3', CYAN = '#3FE0F0', YEL = '#FFE04A', LIME = '#8CF06A', VIO = '#A779FF', ORA = '#FF914D';
    var NIGHT = '#1E1440', NIGHT2 = '#2A1C57', FLOOR = '#170F33', BODY = '#4A31A0';
    var COLS = [PINK, CYAN, YEL, LIME, VIO, ORA];

    function tube(d, col, w) {
      return L(d, K.ink(), w + 4) + L(d, col, w) + L(d, W, Math.max(1, w * 0.28));
    }
    // "1983" written with neon tubes, each digit 20 x 36
    var DIGITS = ['M4 8L12 0V36', 'M20 14Q20 20 10 20Q0 20 0 10Q0 0 10 0Q20 0 20 12Q20 36 4 36',
      'M10 17Q2 17 2 9Q2 0 10 0Q18 0 18 9Q18 17 10 17Q0 17 0 26Q0 36 10 36Q20 36 20 26Q20 17 10 17',
      'M2 3Q8 -2 15 2Q22 10 8 17Q22 18 19 29Q14 40 1 33'];
    function year(x, y, s) { // centred on x, top at y
      var out = '', i;
      for (i = 0; i < 4; i++) out += G(-56 + i * 30, 0, 1, tube(DIGITS[i], i % 2 ? CYAN : PINK, 5));
      return G(x, y, s, out);
    }
    function bolt(x, y, r) { return tube('M' + (x + r * 0.3) + ' ' + (y - r) + 'l' + (-r * 0.9) + ' ' + r * 1.15 + 'h' + r * 0.8 + 'l' + (-r * 0.5) + ' ' + r * 0.85, YEL, r * 0.22); }
    function spark(x, y, r) {
      return tube('M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) +
        'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', PINK, r * 0.18);
    }
    function crescent(x, y, r) { return tube('M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + x + ' ' + (y + r) + 'Q' + (x - r * 0.9) + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', CYAN, r * 0.18); }
    function sun(x, y, r) { // a striped sunset, sitting on y
      var s = P('M' + (x - r) + ' ' + y + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' ' + y + 'Z', ORA, 3), i;
      s += P('M' + (x - r * 0.8) + ' ' + (y - r * 0.6) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r * 0.8) + ' ' + (y - r * 0.6) + 'Z', YEL);
      for (i = 0; i < 4; i++) s += R(x - r, y - r * 0.12 - i * r * 0.17, r * 2, Math.max(2, r * (0.07 - i * 0.012)), NIGHT);
      return s;
    }
    function grid(y, h, x0, x1) { // floor lines running away to the middle
      var s = R(x0, y, x1 - x0, h, FLOOR, 3), i, mid = (x0 + x1) / 2, k;
      for (i = -12; i <= 12; i++) {
        k = mid + i * (x1 - x0) / 60;
        s += L('M' + k + ' ' + (y + 2) + 'L' + (mid + i * (x1 - x0) / 20) + ' ' + (y + h), VIO, 2);
      }
      for (i = 0, k = 8; k < h; i++, k += 10 + i * 6) s += L('M' + x0 + ' ' + (y + k) + 'H' + x1, PINK, 2);
      return s;
    }
    function coin(x, y, s) {
      return G(x, y, s, C(0, 0, 12, YEL, 3) + C(0, 0, 7, '#F2B42A', 2) + L('M0 -4v8', W, 2.5) + L('M-8 -5q3 -5 8 -5', W, 2));
    }
    function joystick(x, y, s, col) { // stands on y
      return G(x, y, s, R(-22, -12, 44, 12, BODY, 3, 4) + L('M0 -12L6 -34', K.ink(), 8) + L('M0 -12L6 -34', '#C9CBE6', 4) +
        C(7, -40, 11, col, 3) + C(3, -44, 3, W) + C(-13, -14, 4.5, LIME, 2.4));
    }
    function car(x, y, s) { // a low retro sports car seen from the side, stands on y
      var k = K.ink();
      function wheel(wx) { return C(wx, -9, 10, k, 0) + C(wx, -9, 4.5, '#C9CBE6', 2) + C(wx, -9, 1.5, k); }
      return G(x, y, s, P('M-46 -10V-24Q-44 -28 -34 -29L-20 -42Q-17 -45 -12 -45H9Q14 -45 18 -40L28 -29Q46 -27 49 -19V-10Z', PINK, 3) +
        P('M-27 -29L-16 -40H-3V-29ZM3 -40H10L20 -29H3Z', '#10263D', 2.4) + tube('M-40 -19H36', CYAN, 3) +
        R(43, -23, 6, 6, YEL, 2, 2) + R(-46, -24, 5, 7, ORA, 2, 1) + L('M-30 -31H-8', W, 2.5) + wheel(-26) + wheel(28));
    }
    // a little arcade cabinet, stands on y; with a face it is the mascot
    function cabinet(x, y, s, col, face) {
      var k = K.ink();
      var b = P('M-24 0V-46L-18 -54L-24 -62V-84Q-24 -90 -18 -90H18Q24 -90 24 -84V-62L18 -54L24 -46V0Z', col, 3) +
        R(-19, -86, 38, 10, YEL, 2.4, 3) + tube('M-12 -81h24', PINK, 2) + R(-18, -73, 36, 24, '#10263D', 2.6, 4) +
        P('M-18 -54L-24 -46H24L18 -54Z', BODY, 2.6) + C(-9, -50, 2.8, PINK, 1.6) + C(9, -50, 2.8, LIME, 1.6) +
        L('M-1 -49l2 -5', k, 3) + C(1.5, -55, 2.8, CYAN, 1.6) + R(-9, -30, 18, 16, BODY, 2.4, 2) + L('M0 -27v8', YEL, 2.6) +
        L('M-18 -44v38', W, 2.5);
      if (face) b += C(-8, -65, 4, CYAN) + C(8, -65, 4, CYAN) + C(-8, -65, 1.8, k) + C(8, -65, 1.8, k) +
        L('M-7 -57q7 6 14 0', CYAN, 2.6) + E(-13, -59, 2.6, 1.8, PINK) + E(13, -59, 2.6, 1.8, PINK);
      return G(x, y, s, b);
    }
    function twinkles(x, y, w, h, n) {
      var s = '', i;
      for (i = 0; i < n; i++) s += K.star(x + (i * 293) % w, y + (i * 167) % h, 4 + (i % 3) * 2, COLS[i % 6]);
      return s;
    }

    return {
      id: 'arcade', group: 'fun', name: '1983',
      tokens: { wall: NIGHT, wallLine: '#3B2A72', wallInk: '#F4EEFF', ink: '#140B2E', boardA: '#F3F0FF', boardB: '#E5E0FA',
        ghost: '#5A4A8A', shutterA: BODY, shutterB: '#7457D6', junk: VIO, junkEdge: '#D3BFFF', solidA: '#34246E',
        solidB: '#5B43B0', fog: '#FBF9FF', button: '#F4EEFF', buttonInk: '#140B2E', chosen: CYAN, chosenInk: '#140B2E', dark: true },
      pet: { move: 'hop', draw: function () {
        var k = K.ink();
        return L('M-12 40v10h-8M12 40v10h8', k, 5) + L('M-26 2q-14 -2 -17 -15', k, 5) + L('M26 2q14 6 17 16', k, 5) +
          cabinet(0, 42, 1.05, PINK, true) + K.live('bob', coin(-48, -30, 0.9)) + K.live('bob', coin(48, -36, 0.7));
      } },
      look: { frame: BODY, inside: '#EEE9FF', stripe: '#DFD7FB', sill: '#7457D6', under: PINK },
      awningHeight: 46,
      awningTop: function (w, h) { // a neon tube along the roof
        return h >= 30 ? tube('M8 ' + h * 0.14 + 'H' + (w - 8), CYAN, Math.max(2, h / 14)) : '';
      },
      closed: function (x, y, w, h) { // a shutter with a neon bolt
        var s = R(x, y, w, h, BODY, 3), j;
        for (j = 1; j < 7; j++) s += L('M' + (x + 5) + ' ' + (y + j * h / 7) + 'h' + (w - 10), '#34246E', 3);
        return s + bolt(x + w / 2, y + h * 0.48, w * 0.28);
      },
      back: function () {
        var s = R(-400, -400, 1520, 1100, NIGHT) + twinkles(0, 46, 720, 200, 26), i;
        s += R(-400, -400, 1520, 424, NIGHT2, 3) + tube('M-400 24H1120', PINK, 5);
        for (i = 0; i < 25; i++) s += C(10 + i * 30, 10, 4, COLS[i % 6], 2);
        return s + tube('M16 60V248', CYAN, 5) + tube('M704 60V248', CYAN, 5) + year(360, 32, 0.7);
      },
      front: function () {
        var s = grid(264, 300, -400, 1120) + tube('M-400 264H1120', CYAN, 4), i, xs = [108, 276, 444, 612];
        for (i = 0; i < 4; i++) s += coin(xs[i], 284, 0.7);
        return s + cabinet(20, 292, 0.9, VIO, false) + joystick(192, 292, 0.8, PINK) + car(360, 294, 1.05) +
          joystick(528, 292, 0.8, ORA) + cabinet(700, 292, 0.9, PINK, false);
      },
      backdrop: function () {
        var s = twinkles(20, 20, 1160, 560, 60);
        s += sun(600, 560, 150) + R(-10, 560, 1220, 250, FLOOR) + grid(560, 250, -10, 1210);
        s += tube('M-10 560H1210', CYAN, 6) + year(600, 60, 2.2);
        s += tube('M330 170Q600 210 870 170', YEL, 6);
        s += spark(110, 200, 55) + crescent(1100, 210, 50) + bolt(290, 290, 48) + bolt(920, 285, 48);
        s += cabinet(90, 650, 2, PINK, false) + cabinet(230, 640, 1.6, CYAN, false) + cabinet(1110, 650, 2, VIO, false) + cabinet(970, 640, 1.6, ORA, false);
        return s + cabinet(460, 720, 1.2, LIME, false) + car(600, 742, 1.9) + cabinet(740, 720, 1.2, VIO, false) +
          coin(380, 740, 1.5) + coin(820, 745, 1.5) + coin(530, 636, 1) + coin(676, 632, 1);
      },
      picture: function () {
        return twinkles(6, 6, 148, 50, 9) + sun(80, 68, 34) + grid(68, 27, 1, 159) + tube('M1 68H159', CYAN, 2.5) +
          year(80, 8, 0.7) + cabinet(28, 90, 0.62, PINK, true) + cabinet(134, 90, 0.62, VIO, false) + car(81, 91, 0.7);
      },
      winnerBack: function () {
        return R(0, 0, 160, 200, NIGHT) + twinkles(6, 6, 148, 180, 16) + grid(176, 22, 2, 158) + tube('M6 8H154', PINK, 3);
      },
      winnerFront: function () {
        return cabinet(22, 196, 0.55, VIO, false) + joystick(138, 194, 0.6, ORA)  + coin(62, 188, 0.7) + coin(98, 190, 0.6);
      },
      confetti: function (k, x, y, rot, col) { return k % 3 ? K.star(x, y, 7, col) : coin(x, y, 0.42); },
      junk: function (g, x, y, s, color, path, u, lw) { // a dark screen with a frame of neon in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, s * 0.14, NIGHT2, lw, k);
        K.box2(g, x + u(0.18), y + u(0.18), u(0.64), u(0.64), s * 0.1, color, Math.max(1, lw * 0.7), W);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.44));
      },
      solid: function (g, x, y, s, col, u) { // a neon line and a round button
        K.rect(g, x, y + u(0.18), s, Math.max(1, u(0.12)), PINK);
        K.rect(g, x, y + u(0.72), s, Math.max(1, u(0.12)), CYAN);
        K.dot(g, x + u(0.5), y + u(0.51), s * 0.12, (col | 0) % 2 ? YEL : LIME);
      }
    };
  });
})();
