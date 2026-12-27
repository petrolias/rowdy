/* Carnival party: everybody is somebody else tonight, and the confetti never stops. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#B99AF0', WALL2 = '#A783E6', INK = '#24104A', RED = '#E83E6B', YEL = '#FFD23F', TEAL = '#22B8A6',
    BLUE = '#4A7CF0', PINK = '#FF8FC4', ORANGE = '#FF8F2E', CREAM = '#FFF3DC', WOOD = '#8A4F8F', SKIN = '#F6C39A', GREEN = '#6CC24A';
  var COLS = [RED, YEL, TEAL, BLUE, PINK, ORANGE];

  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.15, y + r * 0.1, r * 0.56, K.ink()) + C(x + r * 0.4, y - r * 0.22, r * 0.22, W); }
  function smile(x, y, w) { return P('M' + (x - w) + ' ' + y + 'Q' + x + ' ' + (y + w * 1.6) + ' ' + (x + w) + ' ' + y + 'Z', '#8A1438', 2.4); }
  function confetti(x1, y1, w, h, n, seed) {
    var s = '', i, x, y;
    for (i = 0; i < n; i++) {
      x = x1 + (i * 97 + seed * 31) % w; y = y1 + (i * 61 + seed * 17) % h;
      s += G(x, y, 1, R(-5, -3, 10, 6, COLS[i % 6], 1.6, 1), (i * 47) % 180);
    }
    return s;
  }
  function streamer(x, y, len, col, dir) {
    var d = 'M' + x + ' ' + y, i;
    for (i = 0; i < len; i++) d += 'q' + 18 * dir + ' 10 0 20t0 20';
    return K.live('wag', L(d, K.ink(), 8) + L(d, col, 4.5));
  }
  function feather(x, y, rot, col) { return G(x, y, 1, P('M0 0C-14 -12 -12 -36 0 -46C12 -36 14 -12 0 0Z', col, 2.6) + L('M0 0V-36', K.ink(), 1.8), rot); }
  // the eye mask of a masquerade, centre at x,y
  function mask(x, y, s, col, trim, rot) {
    var o = feather(30, -12, 28, trim) + feather(20, -17, 6, col === TEAL ? YEL : TEAL);
    o += P('M-40 -14C-24 -26 -10 -16 0 -12C10 -16 24 -26 40 -14C44 8 26 22 14 14C8 10 6 4 0 4C-6 4 -8 10 -14 14C-26 22 -44 8 -40 -14Z', col, 3);
    o += E(-19, -2, 10, 7, K.ink()) + E(19, -2, 10, 7, K.ink()) + L('M-35 -15q14 -7 26 0M9 -15q14 -7 26 0', trim, 4) + C(0, -5, 4, trim, 2);
    return G(x, y, s, o, rot);
  }
  function hat(x, y, s, col, rot) { // party cone, brim at y
    return G(x, y, s, P('M-20 0L0 -44L20 0Z', col, 3) + L('M-12 -14l20 -6M-17 -3l28 -10', YEL, 4) + C(0, -46, 7, PINK, 2.5), rot);
  }
  // a little person in costume, feet at y. kind: 0 clown, 1 pirate, 2 bee, 3 dancer with a paper mask
  function friend(x, y, s, kind) {
    var col = [RED, BLUE, YEL, TEAL][kind], o = L('M-9 -16V0h-7M9 -16V0h7', K.ink(), 6) + L('M-18 -44L-36 -62M18 -44L36 -62', K.ink(), 7) + C(-36, -63, 6, SKIN, 2.4) + C(36, -63, 6, SKIN, 2.4);
    o += P('M-18 -52H18L26 -14H-26Z', col, 3);
    if (kind === 2) o += L('M-22 -38H22M-24 -24H24', K.ink(), 7); else o += C(0, -40, 4, W, 2) + C(0, -27, 4, W, 2);
    o += C(0, -70, 21, SKIN, 3) + eye(-8, -73, 5) + eye(9, -73, 5) + smile(0, -63, 7);
    if (kind === 0) o += C(-22, -78, 10, ORANGE, 2.6) + C(22, -78, 10, ORANGE, 2.6) + C(0, -67, 5, RED, 2) + hat(0, -88, 0.6, GREEN, 8);
    else if (kind === 1) o += P('M-26 -84Q0 -114 26 -84Z', INK, 3) + C(0, -94, 4, W);
    else if (kind === 2) o += L('M-8 -90l-6 -14M8 -90l6 -14', K.ink(), 2.6) + C(-15, -106, 4.5, YEL, 2) + C(15, -106, 4.5, YEL, 2);
    else o += mask(0, -74, 0.52, PINK, YEL);
    return G(x, y, s, o);
  }
  function drum(x, y, s) {
    return G(x, y, s, P('M-30 -44V-8Q0 6 30 -8V-44Z', RED, 3) + L('M-30 -40L-15 -6L0 -36L15 -6L30 -40', YEL, 3) + E(0, -44, 30, 10, CREAM, 3) + L('M-14 -62L2 -46M20 -66L8 -46', K.ink(), 4) + C(-14, -63, 5, YEL, 2) + C(20, -67, 5, YEL, 2));
  }
  function balloon(x, y, s, col) { return G(x, y, s, L('M0 22q-8 14 0 26t-2 26', K.ink(), 1.8) + E(0, 0, 17, 21, col, 3) + P('M-5 25L0 20L5 25Z', col, 2) + L('M-9 -5q2 -9 9 -11', W, 3)); }
  function bunting(x1, x2, y, sag, n) {
    var s = L('M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + sag * 2) + ' ' + x2 + ' ' + y, K.ink(), 2), k, t;
    for (k = 0; k < n; k++) { t = (k + 0.5) / n; s += P('M' + K.n(x1 + (x2 - x1) * t - 11) + ' ' + K.n(y + 4 * sag * t * (1 - t)) + 'h22l-11 20Z', COLS[k % 6], 2.4); }
    return s;
  }
  function floor(y, h) {
    var s = R(-400, y, 1700, h, WOOD, 3), x;
    for (x = -20; x < 1220; x += 60) s += L('M' + x + ' ' + (y + 2) + 'v' + h, K.ink(), 2);
    return s;
  }

  return {
    id: 'carnival', group: 'fun', name: 'Carnival party',
    tokens: { wall: WALL, wallLine: WALL2, wallInk: INK, ink: INK, boardA: '#F9F6FF', boardB: '#EEE6FC',
      ghost: '#6A4A9A', shutterA: RED, shutterB: YEL, junk: YEL, junkEdge: '#FFE89A', solidA: '#5A2F80',
      solidB: RED, fog: '#FCFAFF', button: CREAM, buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: YEL, inside: '#FFF0D8', stripe: '#FFE0B8', sill: RED, under: '#A81E4A' },
    awningHeight: 50,
    awningTop: function (w, h, ol) { // confetti caught on the rail
      var s = '', k, n = Math.max(4, Math.round(w / 26)), r = Math.max(1.5, h * 0.08);
      for (k = 0; k < n; k++) s += C(w * (k + 0.5) / n, r + ol / 2 + (k % 2) * r, r, COLS[k % 6], 1);
      return s;
    },
    sillTop: function (x, sy, w) { return streamer(x + 1, sy - 112, 2, TEAL, 1) + streamer(x + w - 1, sy - 112, 2, YEL, -1) + hat(x + 6, sy + 1, 0.45, BLUE, -14); },
    // a velvet curtain with a mask peeping from it
    closed: function (x, y, w, h) {
      var s = R(x, y, w, h, RED, 3), k;
      for (k = 1; k < 6; k++) s += L('M' + K.n(x + k * w / 6) + ' ' + (y + 3) + 'V' + (y + h - 3), '#B02050', 6);
      return s + L('M' + (x + w / 2) + ' ' + y + 'v' + h, K.ink(), 3) + mask(x + w / 2, y + h * 0.46, 1.1, x % 336 < 168 ? TEAL : BLUE, YEL);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL), x;
      for (x = 14; x < 720; x += 56) s += L('M' + x + ' 0V300', WALL2, 10);
      s += confetti(0, 8, 720, 52, 34, 1) + bunting(-10, 240, 4, 14, 7) + bunting(240, 480, 4, 14, 7) + bunting(480, 730, 4, 14, 7);
      for (x = 192; x < 600; x += 168) s += streamer(x, 40, 5, COLS[(x / 168) % 6 | 0], 1) + confetti(x - 14, 90, 30, 150, 4, x);
      return s + balloon(16, 90, 0.9, TEAL) + balloon(704, 110, 0.9, ORANGE) + mask(24, 180, 0.6, RED, YEL, -10) + mask(696, 200, 0.6, BLUE, PINK, 10);
    },
    front: function () {
      var s = floor(268, 432) + confetti(0, 272, 720, 26, 30, 3);
      return s + friend(60, 294, 0.62, 0) + drum(196, 292, 0.55) + friend(318, 294, 0.6, 2) + friend(462, 294, 0.6, 1) + hat(540, 292, 0.6, TEAL, -18) + friend(652, 294, 0.62, 3);
    },
    backdrop: function () {
      var s = R(-10, -10, 1220, 36, RED, 3) + bunting(-10, 405, 26, 22, 9) + bunting(405, 795, 26, 22, 9) + bunting(795, 1210, 26, 22, 9);
      s += confetti(0, 80, 360, 580, 46, 2) + confetti(840, 80, 360, 580, 46, 5) + confetti(380, 70, 440, 80, 16, 7);
      s += mask(170, 210, 2.3, RED, YEL, -8) + mask(1035, 240, 2.1, TEAL, PINK, 10) + mask(1110, 500, 1.3, BLUE, YEL, -12) + mask(90, 440, 1.4, ORANGE, TEAL, 12);
      s += streamer(330, 20, 8, YEL, 1) + streamer(880, 20, 8, TEAL, -1) + streamer(40, 20, 4, PINK, 1) + streamer(1165, 20, 4, ORANGE, -1);
      s += balloon(290, 300, 1.7, BLUE) + balloon(920, 390, 1.6, YEL);
      s += floor(690, 130);
      s += friend(130, 660, 1.6, 0) + friend(300, 690, 1.5, 3) + friend(930, 670, 1.5, 1) + friend(1090, 690, 1.6, 2);
      s += confetti(0, 696, 1200, 100, 60, 4) + drum(510, 776, 1.3) + hat(640, 772, 1.3, BLUE, 14) + mask(760, 752, 1.1, PINK, YEL, -6);
      return s + hat(230, 778, 1.1, TEAL, -20) + drum(1010, 782, 1);
    },
    picture: function () {
      return bunting(2, 80, 4, 7, 5) + bunting(80, 158, 4, 7, 5) + confetti(6, 22, 148, 58, 16, 6) + R(1, 80, 158, 15, WOOD, 2.6) + friend(30, 90, 0.54, 0) + mask(84, 48, 0.95, RED, YEL, -6) + friend(132, 90, 0.54, 2);
    },
    confetti: function (k, x, y, rot, col) {
      return k % 3 === 0 ? K.star(x, y, 6, col, 1.8) : k % 3 === 1 ? G(x, y, 1, L('M-7 0q4 -7 7 0t7 0', col, 3), rot) : C(x, y, 3.5, col, 1.8);
    },
    winnerBack: function () {
      return bunting(2, 158, 6, 10, 5) + streamer(10, 30, 3, TEAL, 1) + streamer(150, 30, 3, YEL, -1) + confetti(6, 30, 148, 140, 18, 8) + balloon(14, 110, 0.6, BLUE) + balloon(147, 80, 0.6, PINK);
    },
    winnerFront: function () {
      return R(1.5, 184, 157, 15, WOOD, 3) + mask(32, 184, 0.55, RED, YEL, -8) + hat(132, 192, 0.6, TEAL, 10) + confetti(50, 188, 60, 8, 6, 9);
    },
    pet: { move: 'fly',
      draw: function () { // a parrot in a party hat
        var s = P('M-30 16L-64 30L-56 14L-68 8L-28 -2Z', BLUE, 3) + E(-4, 8, 32, 34, GREEN, 3.5) + K.live('flap', P('M-6 0C-38 -34 -52 -10 -40 8C-28 22 -10 18 -6 0Z', TEAL, 3));
        s += C(18, -16, 24, RED, 3.5) + eye(20, -20, 9) + P('M36 -22Q60 -20 50 6Q46 -6 34 -6Z', YEL, 3) + hat(8, -36, 0.55, PINK, -12);
        return s + L('M-10 42v8M10 40v8', K.ink(), 4) + confetti(-66, -48, 40, 36, 5, 11);
      }
    },
    // a wrapped party box with a mask in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var k = K.ink(), p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.14, YEL, 0);
      K.dot(g, x + u(0.22), y + u(0.2), s * 0.06, RED); K.dot(g, x + u(0.74), y + u(0.18), s * 0.06, TEAL);
      K.dot(g, x + u(0.5), y + u(0.84), s * 0.06, BLUE);
      K.box2(g, x + u(0.08), y + u(0.3), u(0.84), u(0.44), s * 0.2, color, thin, k);
      K.box2(g, x + p, y + p, w, w, s * 0.14, null, lw, k);
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.52), u(0.38));
    },
    // carnival diamonds
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      K.rect(g, x, y, s, s, '#5A2F80');
      K.poly(g, [x + u(0.5), y + u(0.1), x + u(0.9), y + u(0.5), x + u(0.5), y + u(0.9), x + u(0.1), y + u(0.5)], a ? RED : TEAL);
      K.dot(g, x + u(0.5), y + u(0.5), s * 0.11, YEL);
    }
  };
});
