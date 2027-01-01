/* Rowdy - 1983. An old arcade hall at night, in pixel art: neon tubes, a striped sunset, a grid floor, cabinets and coins.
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
    // pixel art: each letter of a map is one square of its colour, '.' is empty; a dark edge goes round the shape
    function px(x, y, c, map, cols, edge) {
      var e = edge === undefined ? c * 0.45 : edge, under = '', runs = {}, r, i, j, ch, s = '';
      function box(bx, by, w, h) { return 'M' + K.n(bx) + ' ' + K.n(by) + 'h' + K.n(w) + 'v' + K.n(h) + 'h' + K.n(-w) + 'Z'; }
      for (r = 0; r < map.length; r++) {
        for (i = 0; i < map[r].length; i = j) {
          ch = map[r].charAt(i);
          for (j = i + 1; j < map[r].length && map[r].charAt(j) === ch; j++);
          if (ch === '.') continue;
          if (e) under += box(x + i * c - e, y + r * c - e, (j - i) * c + e * 2, c + e * 2);
          runs[ch] = (runs[ch] || '') + box(x + i * c, y + r * c, (j - i) * c + 0.3, c + 0.3);
        }
      }
      if (under) s += P(under, K.ink());
      for (ch in runs) s += P(runs[ch], cols[ch]);
      return s;
    }
    var DIGITS = [['..XX.', '.XXX.', '..XX.', '..XX.', '..XX.', '..XX.', 'XXXXX'], ['.XXX.', 'XX.XX', 'XX.XX', '.XXXX', '...XX', '..XX.', 'XXX..'],
      ['.XXX.', 'XX.XX', 'XX.XX', '.XXX.', 'XX.XX', 'XX.XX', '.XXX.'], ['XXXX.', '...XX', '...XX', '.XXX.', '...XX', '...XX', 'XXXX.']];
    function year(x, y, s) { // "1983" centred on x, top at y
      var out = '', i;
      for (i = 0; i < 4; i++) {
        out += px(-57 + i * 30, 0, 5, DIGITS[i], { X: i % 2 ? CYAN : PINK }) + R(-57 + i * 30 + (i ? 5 : 10), i === 3 ? 0 : 5, 2, 2, W);
      }
      return G(x, y, s, out);
    }
    function sun(x, y, r) { // a sunset in steps, sitting on y
      var s = '', n = 12, h = r / n, i, w;
      for (i = 0; i < n; i++) {
        w = Math.round(Math.sqrt(1 - (i / n) * (i / n)) * n) * h;
        s += R(x - w - 3, y - (i + 1) * h - 3, w * 2 + 6, h + 6, K.ink());
      }
      for (i = 0; i < n; i++) {
        w = Math.round(Math.sqrt(1 - (i / n) * (i / n)) * n) * h;
        s += R(x - w, y - (i + 1) * h, w * 2, h + 0.3, i < 6 ? ORA : YEL);
        if (i % 2 && i < 8) s += R(x - w, y - (i + 1) * h, w * 2, h * (0.55 - i * 0.05), NIGHT);
      }
      return s;
    }
    var BOLT = ['...XXX', '..XXX.', '.XXX..', 'XXXXXX', '...XX.', '..XX..', '.XX...', 'X.....'];
    var SPARK = ['...X...', '...X...', '..XXX..', 'XXXWXXX', '..XXX..', '...X...', '...X...'];
    var MOON = ['..XXX..', '.XXX...', 'XXX....', 'XXX....', 'XXX....', '.XXX...', '..XXX..'];
    function bolt(x, y, r) { var c = r / 4; return px(x - c * 3, y - c * 4, c, BOLT, { X: YEL }); }
    function spark(x, y, r) { var c = r / 3.5; return px(x - c * 3.5, y - c * 3.5, c, SPARK, { X: PINK, W: W }); }
    function crescent(x, y, r) { var c = r / 3.5; return px(x - c * 3.5, y - c * 3.5, c, MOON, { X: CYAN }); }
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
      return G(x, y, s, px(-10.5, -12, 3, ['..YYY..', '.YWOOY.', 'YWOYOOY', 'YWOYOOY', 'YOOYOOY', 'YOOYOOY', '.YOOOY.', '..YYY..'], { Y: YEL, W: W, O: '#F2A82A' }));
    }
    function joystick(x, y, s, col) { // stands on y
      return G(x, y, s, px(-20, -45, 4, ['....XXX...', '....XWXX..', '....XXXX..', '.....XX...', '.....SS...', '.....SS...', '....SS....',
        '..G.SS....', 'BBBBBBBBBB', 'BBBBBBBBBB', 'BBBBBBBBBB'], { X: col, W: W, S: '#C9CBE6', G: LIME, B: BODY }));
    }
    var CAR = ['....PPPPPPPPPP....', '...PPDDDDDDDDPP...', '...PDDWDDDDDDDP...', '..PPDWDDDDDDDDPP..', '.MPPPPPPPPPPPPPPM.',
      'PPPPPPPPPPPPPPPPPP', 'PRRRRPPPPPPPPRRRRP', 'PRROOPPYYYYPPOORRP', 'PPPPPPPYYYYPPPPPPP', 'CCCCCCCCCCCCCCCCCC',
      '.KKKK.SS..SS.KKKK.', '.KKKK........KKKK.'];
    function car(x, y, s) { // a low retro sports car seen from behind, stands on y
      return G(x, y, s, px(-36, -48, 4, CAR, { P: PINK, D: '#10263D', W: W, M: VIO, R: '#FF3B4E', O: ORA, Y: YEL, C: CYAN, K: '#7457D6', S: '#F4EEFF' }));
    }
    // a little arcade cabinet, stands on y; with a face it is the mascot
    function cabinet(x, y, s, col, face) {
      var screen = face ? ['X.DDDDDDDD.X', 'X.DCCDDCCD.X', 'X.DCKDDCKD.X', 'X.QDDDDDDQ.X', 'X.DDCDDCDD.X', 'X.DDDCCDDD.X'] :
        ['X.DDDDDDDD.X', 'X.DDDDDDDD.X', 'X.DDDDDDDD.X', 'X.DDDCDDDD.X', 'X.DDDDDDDD.X', 'X.DDDDDDDD.X'];
      return G(x, y, s, px(-24, -88, 4, ['.XXXXXXXXXX.', 'XXYYYYYYYYXX', 'XXYPPPPPPYXX', 'XXXXXXXXXXXX'].concat(screen,
        ['XXXXXXXXXXXX', '.BBBBBBBBBB.', 'BBPBBCBBGBBB', 'BBBBBBBBBBBB', '.XXXXXXXXXX.', '.XXXBBBBXXX.', '.XXXBYYBXXX.', '.XXXBYYBXXX.',
          '.XXXBBBBXXX.', '.XXXXXXXXXX.', '.XXXXXXXXXX.', '.XXXXXXXXXX.']),
        { X: col, Y: YEL, P: PINK, D: '#10263D', C: CYAN, K: K.ink(), Q: PINK, B: BODY, G: LIME }));
    }
    function twinkles(x, y, w, h, n) {
      var s = '', i, d, bx, by;
      for (i = 0; i < n; i++) {
        d = 2 + (i % 3); bx = x + (i * 293) % w; by = y + (i * 167) % h;
        s += R(bx - d / 2, by - d * 1.5, d, d * 3, COLS[i % 6]) + R(bx - d * 1.5, by - d / 2, d * 3, d, COLS[i % 6]);
      }
      return s;
    }

    return {
      id: 'arcade', group: 'fun', name: '1983',
      tokens: { wall: NIGHT, wallLine: '#3B2A72', wallInk: '#F4EEFF', ink: '#140B2E', boardA: '#F3F0FF', boardB: '#E5E0FA',
        ghost: '#5A4A8A', shutterA: BODY, shutterB: '#7457D6', junk: VIO, junkEdge: '#D3BFFF', solidA: '#34246E',
        solidB: '#5B43B0', fog: '#FBF9FF', button: '#F4EEFF', buttonInk: '#140B2E', chosen: CYAN, chosenInk: '#140B2E', dark: true },
      pet: { move: 'hop', draw: function () { // Retro, with 1983 on the chest
        var k = K.ink();
        return L('M-12 40v10h-8M12 40v10h8', k, 5) + L('M-26 2q-14 -2 -17 -15', k, 5) + L('M26 2q14 6 17 16', k, 5) +
          cabinet(0, 42, 1.1, PINK, true) + R(-26, 7, 52, 22, '#10263D', 2.5) + year(0, 11, 0.4) + K.live('bob', coin(-48, -30, 0.9)) + K.live('bob', coin(48, -36, 0.7));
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
      confetti: function (k, x, y, rot, col) { return k % 3 ? R(x - 4, y - 4, 8, 8, col, 1.8) : coin(x, y, 0.42); },
      junk: function (g, x, y, s, color, path, u, lw) { // a square dark screen with a frame of neon in the sender's colour
        var k = K.ink(), p = lw / 2;
        K.box2(g, x + p, y + p, s - lw, s - lw, 0, NIGHT2, lw, k);
        K.box2(g, x + u(0.18), y + u(0.18), u(0.64), u(0.64), 0, color, Math.max(1, lw * 0.7), W);
        if (s >= 20) K.mark(g, path, color, x + s / 2, y + s / 2, u(0.44));
      },
      solid: function (g, x, y, s, col, u) { // two neon lines and a square button
        K.rect(g, x, y + u(0.18), s, Math.max(1, u(0.12)), PINK);
        K.rect(g, x, y + u(0.72), s, Math.max(1, u(0.12)), CYAN);
        K.rect(g, x + u(0.38), y + u(0.39), u(0.24), u(0.24), (col | 0) % 2 ? YEL : LIME);
      }
    };
  });
})();
