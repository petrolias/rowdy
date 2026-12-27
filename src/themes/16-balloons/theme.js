/* Balloon party: somebody's birthday has taken over the whole street. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SKY = '#FFB3E6', SKY2 = '#FCA3DF', INK = '#4A1550', RED = '#F2505D', ORANGE = '#FF9A3C', YEL = '#FFD83D',
    GREEN = '#5CC46A', BLUE = '#46A8F5', PURPLE = '#9A66E0', ROSE = '#FF6FB0', CREAM = '#FFF4E0', CHOC = '#A9663C', TEAL = '#35C7B5';
  var COLS = [RED, YEL, BLUE, GREEN, PURPLE, ORANGE, TEAL];

  function eyes(x, y, d, r) {
    return C(x - d, y, r, W, 2) + C(x + d, y, r, W, 2) + C(x - d + r * 0.2, y + r * 0.1, r * 0.55, INK) + C(x + d + r * 0.2, y + r * 0.1, r * 0.55, INK) +
      C(x - d + r * 0.4, y - r * 0.2, r * 0.2, W) + C(x + d + r * 0.4, y - r * 0.2, r * 0.2, W);
  }
  function cheeks(x, y, d) { return E(x - d, y, 5, 3, '#FF8FA8') + E(x + d, y, 5, 3, '#FF8FA8'); }
  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', INK, 2.6); }
  function shine(x, y) { return L('M' + (x - 13) + ' ' + (y - 6) + 'q2 -13 12 -17', W, 4); }
  // a balloon centred on x,y; kind 0 round, 1 heart, 2 star. face: 1 happy, 2 wink
  function balloon(x, y, s, col, kind, face) {
    var b;
    if (kind === 1) b = P('M0 32C-52 2 -40 -40 -16 -34Q-4 -30 0 -20Q4 -30 16 -34C40 -40 52 2 0 32Z', col, 3);
    else if (kind === 2) b = P('M0 -38L11 -14L37 -11L18 7L23 33L0 20L-23 33L-18 7L-37 -11L-11 -14Z', col, 3);
    else b = E(0, -3, 28, 33, col, 3);
    b += P('M0 ' + (kind === 2 ? 20 : 30) + 'l-7 10h14Z', col, 2.4) + (kind === 2 ? '' : shine(0, -4));
    if (face === 2) b += L('M-13 -6q5 -6 10 0', INK, 2.6) + eyes(8, -6, 0, 5) + smile(0, 5, 7) + cheeks(0, 4, 15);
    else if (face) b += eyes(0, -6, 9, 5) + smile(0, 5, 7) + cheeks(0, 4, 16);
    return G(x, y, s, b);
  }
  function string(x1, y1, x2, y2) { return L('M' + x1 + ' ' + y1 + 'Q' + (x1 + 16) + ' ' + (y1 + y2) / 2 + ' ' + x2 + ' ' + y2, INK, 2); }
  function bunch(x, y, s, at) { // tied together at x,y
    var o = '', t = '';
    at.forEach(function (b) { t += string(b[0], b[1] + 34 * b[2], 0, 0); o += balloon(b[0], b[1], b[2], b[3], b[4], b[5]); });
    return G(x, y, s, K.live('wag', t + o) + P('M0 0l-14 -9v18ZM0 0l14 -9v18Z', ROSE, 2.4) + C(0, 0, 4, ROSE, 2));
  }
  function hat(x, y, s, col, rot) {
    return G(x, y, s, P('M-18 0L0 -44L18 0Q0 8 -18 0Z', col, 2.8) + L('M-10 -18q10 5 20 0M-14 -7q14 7 28 0', W, 4) + C(0, -46, 7, YEL, 2.4), rot);
  }
  // the sausage-dog balloon animal of the pictures, centred on 0,0, looking right
  function dog() {
    var c = BLUE, c2 = '#7CC4FA';
    function puff(x, y, rx, ry, rot, col) { return '<g transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')">' + E(x, y, rx, ry, col || c, 3) + L('M' + (x - rx * 0.6) + ' ' + (y - ry * 0.25) + 'q' + rx * 0.3 + ' ' + -ry * 0.55 + ' ' + rx * 0.9 + ' ' + -ry * 0.45, W, 3) + '</g>'; }
    var s = K.live('wag', puff(-44, -4, 7, 17, -30) + C(-52, -20, 5, c, 2.6));
    s += puff(-30, 34, 8, 16, 18) + puff(8, 34, 8, 16, -12) + puff(-38, 24, 8, 16, 34) + puff(20, 32, 8, 16, -30);
    s += puff(-13, 14, 30, 15, 0) + C(-42, 13, 4, c2, 2) + puff(16, 1, 11, 18, 40);
    s += puff(10, -37, 10, 21, -38, c2) + puff(46, -37, 10, 21, 38, c2);
    s += C(28, -18, 23, c, 3) + E(45, -8, 17, 13, c, 3) + E(58, -13, 7, 6, ROSE, 2.6) + shine(28, -20);
    s += eyes(27, -24, 9, 8) + E(17, -9, 6, 4, ROSE) + P('M36 -3Q46 12 57 -3Z', INK, 2.4) + P('M42 3Q47 11 52 3Q47 0 42 3Z', ROSE);
    s += hat(27, -38, 0.55, YEL, -6);
    return s;
  }
  function cake(x, y, s) { // stands on y
    var o = E(0, -4, 92, 13, W, 3) + R(-74, -66, 148, 62, CREAM, 3, 8) + R(-52, -112, 104, 48, CREAM, 3, 8);
    o += P('M-74 -58Q-74 -66 -66 -66H66Q74 -66 74 -58V-50Q62 -34 50 -50Q38 -38 25 -50Q12 -30 0 -50Q-12 -38 -25 -50Q-38 -34 -50 -50Q-62 -38 -74 -50Z', ROSE, 2.8);
    o += P('M-52 -104Q-52 -112 -44 -112H44Q52 -112 52 -104V-98Q40 -84 26 -98Q13 -86 0 -98Q-13 -82 -26 -98Q-40 -86 -52 -98Z', CHOC, 2.8);
    [-32, 0, 32].forEach(function (cx, i) { o += R(cx - 5, -140, 10, 28, COLS[i + 1], 2.4, 2) + K.live('wag', P('M' + cx + ' -160q11 12 0 18q-11 -6 0 -18Z', ORANGE, 2.2)); });
    o += eyes(0, -82, 15, 8) + smile(0, -68, 8) + cheeks(0, -72, 30);
    [-56, -28, 0, 28, 56].forEach(function (cx, i) { o += C(cx, -18, 7, COLS[i], 2.2); });
    return G(x, y, s, o);
  }
  function present(x, y, s, col, rib, face) {
    var o = R(-30, -46, 60, 46, col, 3) + R(-36, -58, 72, 15, col, 3, 3) + R(-7, -57, 14, 57, rib, 2.4) +
      P('M0 -58C-34 -54 -30 -90 0 -60C30 -90 34 -54 0 -58Z', rib, 2.8);
    if (face) o += eyes(0, -28, 17, 6) + smile(0, -14, 6);
    return G(x, y, s, o);
  }
  function pinata(x, y, s) { // striped donkey hanging from x, y-70
    var o = L('M0 -70V-30', INK, 3);
    var legs = [-34, -16, 12, 30].map(function (lx) { return R(lx - 6, 14, 12, 30, PURPLE, 2.6, 4) + R(lx - 6, 34, 12, 10, YEL, 2.4, 2); }).join('');
    var body = legs + K.live('wag', L('M-40 -8q-20 4 -16 30', INK, 9) + L('M-40 -8q-20 4 -16 30', ORANGE, 5));
    body += R(-44, -30, 88, 50, ROSE, 3, 14) + R(-28, -28.5, 14, 47, YEL) + R(0, -28.5, 14, 47, TEAL) + R(-44, -30, 88, 50, 'none', 3, 14);
    body += P('M26 -54L18 -92Q36 -90 38 -58ZM48 -56L62 -88Q74 -76 58 -48Z', PURPLE, 2.8) + P('M22 -20Q16 -60 44 -60Q64 -60 66 -36L80 -28Q84 -8 62 -10H36Q24 -10 22 -20Z', ORANGE, 3) +
      eyes(44, -40, 9, 7) + C(73, -24, 2.5, INK) + smile(62, -20, 8) + E(34, -26, 5, 3, RED);
    return G(x, y, s, o + body);
  }
  function jelly(x, y, s) {
    return G(x, y, s, E(0, -3, 46, 9, W, 3) + K.live('wag', P('M-34 -6C-34 -66 34 -66 34 -6Q17 2 0 -4Q-17 2 -34 -6Z', RED, 3) + shine(-6, -34) + eyes(0, -30, 11, 7) + smile(0, -18, 7) + cheeks(0, -18, 22) + C(0, -54, 7, GREEN, 2.4)));
  }
  function juice(x, y, s) { // table with a jug and cups, stands on y
    var o = L('M-50 -34L-56 0M50 -34L56 0', INK, 10) + L('M-50 -34L-56 0M50 -34L56 0', CHOC, 5) + P('M-66 -48H66V-30q-11 12 -22 0q-11 12 -22 0q-11 12 -22 0q-11 12 -22 0q-11 12 -22 0q-11 12 -22 0Z', TEAL, 3);
    o += L('M-12 -86c-24 0 -22 28 0 26', INK, 9) + L('M-12 -86c-24 0 -22 28 0 26', W, 4) + P('M-12 -94H24L20 -50H-8Z', W, 3) + P('M-9 -78H21L19 -52H-6Z', ORANGE) + eyes(6, -68, 7, 5) + smile(6, -59, 5);
    [-44, 44].forEach(function (cx, i) { o += L('M' + cx + ' -66l8 -20', i ? BLUE : GREEN, 5) + P('M' + (cx - 11) + ' -70H' + (cx + 11) + 'L' + (cx + 8) + ' -48H' + (cx - 8) + 'Z', i ? YEL : ROSE, 2.6); });
    return G(x, y, s, o);
  }
  function streamer(x, y, len, col) {
    var d = 'M' + x + ' ' + y, i;
    for (i = 0; i < len; i++) d += 'q' + (i % 2 ? -22 : 22) + ' 16 0 32';
    return L(d, INK, 11) + L(d, col, 6);
  }
  function bunting(x1, x2, y, step) {
    var s = '', x, i = 0;
    for (x = x1; x < x2; x += step, i++) s += L('M' + x + ' ' + y + 'q' + step / 2 + ' ' + step * 0.35 + ' ' + step + ' 0', INK, 2.5) + P('M' + (x + step * 0.28) + ' ' + (y + step * 0.13) + 'h' + step * 0.44 + 'l' + -step * 0.22 + ' ' + step * 0.4 + 'Z', COLS[i % 7], 2.4);
    return s;
  }
  function confetti(n, x0, x1, y0, y1) {
    var s = '', i;
    for (i = 0; i < n; i++) s += G(x0 + (i * 137) % (x1 - x0), y0 + (i * 89) % (y1 - y0), 1, R(-6, -3, 12, 6, i % 2 ? W : COLS[i % 7], 2, 2), i * 47);
    return s;
  }

  return {
    id: 'balloons', group: 'cute', name: 'Balloon party',
    tokens: { wall: SKY, wallLine: SKY2, wallInk: INK, ink: INK, boardA: '#FFF6FC', boardB: '#FBEAF5',
      ghost: '#9A4C87', shutterA: PURPLE, shutterB: YEL, junk: ROSE, junkEdge: '#FFB0D2', solidA: CHOC,
      solidB: CREAM, fog: '#FFFAFD', button: CREAM, buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: TEAL, inside: '#FFF9EC', stripe: '#FFEFD2', sill: CREAM, under: CHOC },
    frame: 'round',
    awningTop: function (w, h) { return h >= 30 ? C(w * 0.09, h * 0.3, h * 0.11, YEL, 2) + C(w * 0.91, h * 0.3, h * 0.11, TEAL, 2) : ''; },
    // a balloon tied to the sill
    sillTop: function (x, sy, w) { var i = Math.round(x / 168); return L('M' + (x + 3) + ' ' + sy + 'q-8 -14 -4 -26', INK, 2) + balloon(x - 1, sy - 40, 0.42, COLS[(i + 2) % 7], i % 3, 0); },
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168), s = R(x, y, w, h, PURPLE, 3, 16), k;
      for (k = 0; k < 2; k++) { // paper chains
        var j, cy = y + 16 + k * (h - 34);
        for (j = 0; j < 7; j++) s += E(x + 14 + j * (w - 28) / 6, cy + Math.sin(j * 0.52) * 10, 12, 7, 'none', 7) + E(x + 14 + j * (w - 28) / 6, cy + Math.sin(j * 0.52) * 10, 12, 7, 'none', 0).replace('fill="none"', 'fill="none" stroke="' + COLS[(j + k) % 4] + '" stroke-width="3.5"');
      }
      return s + balloon(cx, y + h * 0.52, 1, COLS[i % 4], i % 3, 1 + i % 2) + string(cx, y + h * 0.52 + 40, cx, y + h - 26);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SKY);
      s += bunting(-24, 744, 6, 64) + confetti(30, 0, 720, 40, 250);
      s += balloon(192, 66, 0.56, RED, 1, 1) + balloon(360, 70, 0.6, YEL, 2, 1) + balloon(528, 66, 0.56, BLUE, 0, 2);
      s += streamer(20, 40, 5, TEAL) + streamer(700, 36, 5, YEL);
      return s;
    },
    front: function () {
      var s = P('M-400 274H1120V700H-400Z', PURPLE, 3), x;
      for (x = 0; x < 740; x += 56) s += C(x, 288, 6, x % 112 ? YEL : W);
      s += present(20, 296, 0.75, BLUE, YEL, 1) + present(192, 296, 0.6, GREEN, RED, 1) + jelly(276, 297, 0.65) + cake(360, 299, 0.45) + present(444, 297, 0.55, ORANGE, BLUE, 1) + juice(528, 297, 0.52) + present(696, 296, 0.75, YEL, ROSE, 1);
      return s;
    },
    backdrop: function () {
      var s = bunting(-10, 1210, 12, 122) + confetti(26, 0, 320, 90, 660) + confetti(26, 880, 1200, 90, 660);
      s += streamer(322, 14, 4, BLUE) + streamer(876, 14, 4, YEL);
      s += bunch(150, 440, 1.25, [[-66, -210, 1.3, RED, 1, 1], [34, -262, 1.4, YEL, 0, 2], [92, -150, 1.1, BLUE, 2, 1], [-26, -124, 1.15, GREEN, 0, 1]]);
      s += bunch(1064, 430, 1.2, [[-70, -190, 1.3, PURPLE, 0, 1], [32, -250, 1.35, ORANGE, 2, 1], [66, -130, 1.2, TEAL, 1, 2], [-34, -100, 0.95, YEL, 0, 0]]);
      s += balloon(470, 100, 0.95, BLUE, 1, 1) + balloon(726, 104, 0.95, GREEN, 0, 2) + G(600, 98, 0.8, dog());
      s += pinata(1064, 525, 1.35);
      // the floor
      s += P('M-10 700H1210V810H-10Z', PURPLE, 3.5);
      var x;
      for (x = 30; x < 1220; x += 92) s += C(x, 726 + (x % 184 ? 40 : 0), 10, x % 184 ? YEL : W);
      s += juice(176, 752, 1.4) + present(318, 760, 1.2, BLUE, YEL, 1) + jelly(446, 772, 1.15) + cake(600, 776, 1.15) + present(752, 762, 1.1, GREEN, RED, 1) + present(890, 772, 1.35, YEL, ROSE, 1) + present(1110, 758, 1.6, RED, TEAL, 1) + present(1028, 784, 1, ORANGE, BLUE, 0);
      s += hat(60, 776, 1.7, YEL, -14) + hat(520, 700, 0.9, TEAL, -10) + hat(690, 702, 0.9, BLUE, 12);
      return s;
    },
    pet: { move: 'fly', draw: function () {
      return K.live('wag', L('M-18 30q-22 8 -16 18t-14 8', INK, 2.4)) + G(-1, 9, 0.98, dog());
    } },
    picture: function () {
      return bunting(0, 160, 3, 32) + bunch(28, 66, 0.3, [[-40, -120, 1.3, RED, 1, 1], [30, -140, 1.3, YEL, 0, 1], [6, -70, 1.2, BLUE, 2, 1]]) +
        R(1, 80, 158, 15, PURPLE, 2.4) + cake(84, 90, 0.42) + G(134, 56, 0.45, dog()) + present(30, 93, 0.4, GREEN, RED, 1);
    },
    winnerBack: function () {
      return bunting(0, 160, 4, 40) + balloon(18, 44, 0.45, BLUE, 0, 1) + balloon(142, 42, 0.45, YEL, 2, 1) + balloon(80, 36, 0.4, RED, 1, 0);
    },
    winnerFront: function () {
      return R(1.5, 182, 157, 17, PURPLE, 2.4) + cake(30, 196, 0.26) + present(134, 196, 0.45, GREEN, RED, 1) + jelly(80, 198, 0.42);
    },
    confetti: function (k, x, y, rot, col) { return k % 3 ? G(x, y, 1, R(-5, -2.8, 10, 5.6, col, 1.8, 1), rot) : balloon(x, y, 0.16, col, k % 2, 0); },
    // a present with a ribbon in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6), cx = x + s / 2;
      K.box2(g, x + p, y + p, w, w, s * 0.1, CREAM, 0);
      K.rect(g, cx - u(0.09), y + p, u(0.18), w, color);
      K.rect(g, x + p, y + u(0.3), w, u(0.13), color);
      [-1, 1].forEach(function (d) {
        g.beginPath();
        g.moveTo(cx, y + u(0.3));
        g.quadraticCurveTo(cx + d * u(0.42), y - u(0.02), cx + d * u(0.3), y + u(0.3));
        g.closePath();
        g.fillStyle = color; g.fill(); g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      });
      K.box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K.ink());
      if (s >= 20) { K.dot(g, cx, y + u(0.66), u(0.22), W); K.mark(g, symbolPath, color, cx, y + u(0.66), u(0.34)); }
    },
    // layers of cake with icing
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2, i;
      K.rect(g, x, y, s, u(0.3), a ? ROSE : '#FFF8F0');
      for (i = 0; i < 3; i++) K.dot(g, x + u(0.17 + i * 0.33), y + u(0.3), u(i % 2 === a ? 0.15 : 0.09), a ? ROSE : '#FFF8F0');
      K.rect(g, x, y + u(0.62), s, u(0.16), CREAM);
      K.dot(g, x + u(a ? 0.3 : 0.7), y + u(0.16), u(0.07), a ? YEL : RED);
    }
  };
});
