/* Silly zombies: they live in the cellar under the house, they are very sleepy and they only want pancakes. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', WALL = '#A9C7A2', WALL2 = '#98BA92', INK = '#2A1236', SKIN = '#8FD46A', SKIN2 = '#B7E89A', PINK = '#FF9BB0',
    PURPLE = '#8E6BC4', BLUE = '#6FB7E8', YEL = '#FFD45C', ORANGE = '#F28C38', RED = '#E5604D', BROWN = '#B57B4A',
    BROWN2 = '#8D5A36', CAKE = '#F4C06A', CREAM = '#FFF3DC', PLASTER = '#F6C9A0', NIGHT = '#43305C';

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.4) + C(x + r * 0.2, y + r * 0.15, r * 0.45, K.ink()) + C(x + r * 0.4, y - r * 0.15, r * 0.16, W); }
  function sleepy(x, y, r) { return C(x, y, r, W, 2.4) + C(x + r * 0.15, y + r * 0.4, r * 0.4, K.ink()) + P('M' + f(x - r) + ' ' + y + 'A' + r + ' ' + r + ' 0 0 1 ' + f(x + r) + ' ' + y + 'Z', SKIN, 2.4); }
  function plaster(x, y, rot) { return G(x, y, 1, R(-10, -4.5, 20, 9, PLASTER, 2, 4) + C(-2, -1, 1, K.ink()) + C(2, 1.5, 1, K.ink()), rot); }
  function zzz(x, y, s) { function z(a, b, q) { return L('M' + a + ' ' + b + 'h' + q + 'l' + -q + ' ' + q + 'h' + q, K.ink(), 2.6); } return G(x, y, s, z(0, 0, 14) + z(18, -16, 10) + z(32, -28, 7)); }
  function pancake(x, y, w) {
    return E(x, y + w * 0.22, w * 0.55, w * 0.18, CAKE, 2.4) + E(x, y + w * 0.04, w * 0.52, w * 0.17, CAKE, 2.4) + E(x, y - w * 0.14, w * 0.5, w * 0.17, CAKE, 2.4) +
      P('M' + f(x - w * 0.3) + ' ' + f(y - w * 0.2) + 'Q' + x + ' ' + f(y - w * 0.34) + ' ' + f(x + w * 0.3) + ' ' + f(y - w * 0.18) + 'q' + f(-w * 0.08) + ' ' + f(w * 0.26) + ' ' + f(-w * 0.14) + ' ' + f(w * 0.06) + 'q' + f(-w * 0.2) + ' ' + f(w * 0.06) + ' ' + f(-w * 0.46) + ' ' + f(-w * 0.06) + 'Z', BROWN2, 2) +
      R(x - w * 0.09, y - w * 0.38, w * 0.18, w * 0.13, YEL, 2, 2);
  }
  // a zombie standing on y, arms out to the right (flip turns it round). o: shirt, hair, hold, face
  function zombie(x, y, s, o) {
    var i, b = '';
    b += R(-24, -40, 18, 32, o.shirt, 3, 7) + R(6, -40, 18, 32, o.shirt, 3, 7);
    b += E(-18, -6, 17, 8, o.shoe || PINK, 3) + E(18, -6, 17, 8, o.shoe || PINK, 3);
    b += R(-30, -84, 60, 52, o.shirt, 3, 18);
    for (i = 0; i < 3; i++) b += L('M' + (-18 + i * 18) + ' -82v46', o.stripe || W, 5);
    b += R(-30, -84, 60, 52, 'none', 3, 18);
    if (o.tie) b += P('M-4 -82h8l5 24l-9 8l-9 -8Z', RED, 2.4);
    // head
    b += P('M-36 -116C-38 -154 38 -156 36 -118C36 -90 22 -78 0 -78C-22 -78 -36 -90 -36 -116Z', SKIN, 3.2);
    b += C(-37, -112, 7, SKIN, 3) + C(37, -112, 7, SKIN, 3);
    b += P('M-30 -136Q-40 -160 -18 -148Q-16 -170 -2 -150Q10 -168 16 -148Q36 -158 30 -134Q14 -146 -30 -136Z', o.hair || NIGHT, 3);
    b += o.awake ? eye(-13, -118, 13) + eye(14, -114, 9) : sleepy(-13, -118, 13) + sleepy(14, -114, 9);
    b += E(-25, -100, 7, 4.5, PINK) + E(25, -100, 7, 4.5, PINK);
    b += P('M-11 -98Q2 -80 15 -98Q2 -94 -11 -98Z', NIGHT, 2.4) + R(-3, -96, 7, 6, W, 1.6, 1) + plaster(19, -134, 30);
    // arms reaching out
    var arm = function (yy) { return L('M14 ' + yy + 'h40', K.ink(), 18) + L('M14 ' + yy + 'h40', o.shirt, 12) + C(58, yy, 9, SKIN, 3); };
    b += arm(-70);
    if (o.hold === 'pancake') b += L('M60 -66v-20', K.ink(), 5) + L('M54 -100v12q6 6 12 0v-12M60 -100v14', K.ink(), 3) + pancake(60, -108, 34);
    else if (o.hold === 'brush') b += L('M56 -52l12 -46', K.ink(), 9) + L('M56 -52l12 -46', BLUE, 5) + R(60, -108, 22, 9, W, 2.4, 3) + C(66, -113, 5, W, 2) + C(75, -114, 4, W, 2);
    else if (o.hold === 'case') b += R(40, -46, 44, 32, BROWN2, 3, 5) + L('M52 -46v-8h20v8', K.ink(), 4) + R(58, -34, 8, 7, YEL, 2, 1) + L('M59 -62l3 14', K.ink(), 4);
    else if (o.hold === 'teddy') b += G(30, -58, 1, C(-11, -18, 7, BROWN, 2.6) + C(11, -18, 7, BROWN, 2.6) + E(0, 12, 15, 17, BROWN, 3) + C(0, -8, 15, BROWN, 3) + C(-5, -10, 2.4, K.ink()) + C(5, -10, 2.4, K.ink()) + E(0, -2, 7, 5, CREAM, 2));
    b += arm(-55);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + b + '</g>';
  }
  function chicken(x, y, s) { // zombie chicken, stands on y
    var b = L('M-6 -10V0h-8M8 -10V0h8', ORANGE, 4) + K.live('flap', P('M-22 -36q-18 -6 -18 -20q14 0 22 10Z', SKIN, 3));
    b += E(0, -30, 26, 22, SKIN, 3) + C(14, -56, 17, SKIN, 3) + P('M6 -70q2 -14 9 -6q6 -10 10 0q10 -2 4 10Z', PURPLE, 2.6);
    b += sleepy(10, -58, 7) + eye(23, -57, 5) + P('M29 -52l14 4l-13 7Z', ORANGE, 2.4) + plaster(-6, -30, -24);
    return G(x, y, s, b);
  }
  function fishbowl(x, y, s) { // stands on y
    var b = E(0, -30, 34, 30, '#CDEFF2', 3) + P('M-33 -36Q-16 -44 0 -36T33 -36C34 -14 18 0 0 0C-18 0 -34 -14 -33 -36Z', BLUE, 2.6);
    b += E(0, -60, 20, 5, W, 3) + P('M-12 -24l-13 -10v20Z', SKIN, 2.6) + E(3, -23, 17, 12, SKIN, 2.8) + sleepy(8, -27, 6) + eye(19, -24, 4) + plaster(-2, -16, 20) + C(20, -46, 3, W, 2);
    return G(x, y, s, b);
  }
  function potHand(x, y, s, flip) { // a hand waving out of a flower pot that stands on y
    var hand = L('M0 -40V-70', K.ink(), 20) + L('M0 -40V-70', SKIN, 14) + P('M-15 -68C-24 -82 -20 -92 -12 -84L-10 -102Q-5 -108 -1 -100V-88V-106Q4 -112 8 -105V-88L11 -101Q17 -105 18 -97L15 -72Q6 -62 -15 -68Z', SKIN, 3);
    var b = K.live('wag', hand) + P('M-28 -40H28L20 0H-20Z', ORANGE, 3) + R(-32, -48, 64, 13, '#F7A55C', 3, 3) + sleepy(-9, -22, 6) + eye(9, -22, 6) + L('M-6 -10q6 5 12 0', K.ink(), 2.4);
    return G(x, y, s, b, flip);
  }
  function sign(x, y, s, dir) { // an arrow to the pancakes
    var b = R(-5, -70, 10, 70, BROWN2, 3, 2) + P('M-40 -92H24L46 -74L24 -56H-40Z', CREAM, 3) + pancake(-6, -74, 36);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + dir * s + ' ' + s + ')">' + b + '</g>';
  }
  function cellarWindow(x, y, s) { // somebody is looking out
    var b = R(-46, -34, 92, 68, BROWN, 3, 14) + R(-36, -25, 72, 50, NIGHT, 3, 8) + E(-13, -2, 13, 14, W, 2.4) + E(15, 2, 10, 11, W, 2.4) + C(-10, 2, 5.5, K.ink()) + C(17, 5, 4.5, K.ink());
    b += L('M0 -25V-14M0 18V25', BROWN, 5) + C(-18, 24, 8, SKIN, 3) + C(18, 24, 8, SKIN, 3);
    return G(x, y, s, b);
  }
  function carrot(x, y, s) { // planted upside down: the point in the air
    var b = P('M-15 0Q-12 -40 0 -62Q12 -40 15 0Z', ORANGE, 3) + L('M-7 -28h8M0 -44h6', K.ink(), 2.2) + eye(-6, -14, 5) + eye(6, -14, 5) + L('M-4 -5q4 3 8 0', K.ink(), 2);
    b += P('M-12 0Q-30 2 -26 14Q-14 10 -6 2Q-6 18 0 18Q8 18 6 2Q14 10 26 14Q30 2 12 0Z', '#4E9A4A', 2.6);
    return G(x, y, s, b);
  }
  function lunchFace(x, y, r) { return sleepy(x - r, y, r * 0.7) + eye(x + r, y, r * 0.55) + L('M' + f(x - r * 0.6) + ' ' + f(y + r * 1.1) + 'q' + f(r * 0.6) + ' ' + f(r * 0.7) + ' ' + f(r * 1.2) + ' 0', K.ink(), 2.4); }

  return {
    id: 'zombies', group: 'fun', name: 'Silly zombies',
    tokens: { wall: WALL, wallLine: WALL2, wallInk: INK, ink: INK, boardA: '#F5F8EE', boardB: '#E7EEDF',
      ghost: '#55705A', shutterA: PURPLE, shutterB: '#B79BE0', junk: '#6FB7E8', junkEdge: '#A9D5F2', solidA: '#B57B4A',
      solidB: '#C9925F', fog: '#F5F8EE', button: '#FFF6E6', buttonInk: INK, chosen: YEL, chosenInk: INK, dark: false },
    look: { frame: BROWN, inside: '#FFF6E4', stripe: '#F8E8CC', sill: PURPLE, under: NIGHT },
    frame: 'square',
    awningHeight: 50,
    // the lower edge is syrup, dripping
    awningEdge: function (o) {
      var s = '', k, x, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'q' + f(-o.sw * 0.25) + ' 0 ' + f(-o.sw * 0.25) + ' ' + f(d * (k % 2 ? 0.5 : 0.9)) + 'a' + f(o.sw * 0.25) + ' ' + f(d * 0.2) + ' 0 0 1 ' + f(-o.sw * 0.5) + ' 0Q' + f(x + o.sw * 0.25) + ' ' + o.bh + ' ' + f(x) + ' ' + o.bh + 'Z', o.col, o.ol);
      }
      return s;
    },
    awningTop: function (w, h) {
      if (h < 30) return '';
      return pancake(w * 0.13, h * 0.34, h * 0.42) + zzz(w * 0.8, h * 0.4, h / 80);
    },
    sillTop: function (x, sy, w) { return carrot(x + 6, sy - 4, 0.28) + pancake(x + w - 8, sy - 7, 24); },
    // boards nailed across, a pair of eyes in the gap
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168);
      var s = R(x, y, w, h, NIGHT, 3);
      s += sleepy(cx - 15, y + h * 0.48, 13) + eye(cx + 16, y + h * 0.5, 9);
      s += G(cx, y + h * 0.2, 1, R(-w / 2 + 2, -11, w - 4, 22, BROWN, 3, 3) + C(-w / 2 + 14, 0, 3, K.ink()) + C(w / 2 - 14, 0, 3, K.ink()), i % 2 ? 6 : -6);
      s += G(cx, y + h * 0.76, 1, R(-w / 2 + 2, -11, w - 4, 22, BROWN, 3, 3) + C(-w / 2 + 14, 0, 3, K.ink()) + C(w / 2 - 14, 0, 3, K.ink()), i % 2 ? -5 : 5);
      s += C(cx - 30, y + h * 0.62, 8, SKIN, 3) + C(cx + 30, y + h * 0.63, 8, SKIN, 3);
      return s + zzz(x + 12, y + h * 0.5, 0.45);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, WALL), i;
      for (i = -2; i < 16; i++) s += R(i * 96 + (i % 2) * 30, 16 + (i % 3) * 14, 46, 18, WALL2, 0, 4);
      s += zzz(186, 44, 1) + zzz(512, 40, 1) + pancake(360, 34, 40) + cellarWindow(30, 56, 0.6) + cellarWindow(690, 56, 0.6);
      return s;
    },
    front: function () {
      var s = P('M-400 274Q0 262 360 272T1120 272V700H-400Z', BROWN, 3) + L('M-400 290H1120', BROWN2, 3);
      s += zombie(36, 290, 0.66, { shirt: BLUE, hold: 'pancake' }) + zombie(690, 290, 0.66, { shirt: PURPLE, hold: 'teddy', hair: ORANGE, flip: true });
      s += potHand(192, 290, 0.6) + chicken(360, 290, 0.7) + fishbowl(528, 290, 0.66) + sign(270, 292, 0.55, 1) + carrot(440, 282, 0.55) + carrot(610, 284, 0.55);
      return s;
    },
    backdrop: function () {
      var s = '', i, j;
      // cellar bricks on both sides
      for (j = 0; j < 8; j++) for (i = 0; i < 3; i++) {
        if ((i + j) % 2) continue;
        s += R(i * 104 + (j % 2) * 20, 30 + j * 82, 74, 28, WALL2, 0, 6) + R(890 + i * 104 + (j % 2) * 20, 70 + j * 82, 74, 28, WALL2, 0, 6);
      }
      // pipe along the ceiling with socks drying
      s += L('M-10 34H1210', K.ink(), 16) + L('M-10 34H1210', '#8FA6B8', 10);
      var socks = [[360, RED], [440, YEL], [760, BLUE], [840, PINK]];
      for (i = 0; i < socks.length; i++) s += G(socks[i][0], 42, 1, P('M-10 0H10V26Q10 34 20 34Q30 36 26 46Q20 54 2 48Q-10 42 -10 30Z', socks[i][1], 3) + L('M-10 9h20', W, 4) + R(-5, -6, 10, 12, BROWN, 2, 2));
      s += cellarWindow(600, 84, 1.1) + zzz(668, 78, 1.1);
      // left
      s += cellarWindow(140, 180, 1.5) + zzz(214, 148, 1.3);
      s += zombie(130, 470, 1.15, { shirt: BLUE, hold: 'brush', hair: ORANGE }) + R(10, 470, 280, 16, BROWN, 3, 6) + sign(280, 696, 1.1, 1);
      s += zombie(105, 708, 1.35, { shirt: PINK, stripe: CREAM, hold: 'teddy', shoe: PURPLE });
      // right
      s += cellarWindow(1062, 160, 1.3) + zombie(1080, 448, 1.2, { shirt: '#8796B0', stripe: '#A9B6CC', tie: true, hold: 'case', awake: true, flip: true, shoe: BROWN2 }) + R(910, 448, 280, 16, BROWN, 3, 6);
      s += L('M940 250h34M932 284h40M946 318h28', K.ink(), 4);
      s += zombie(1110, 708, 1.3, { shirt: PURPLE, hold: 'pancake', flip: true }) + fishbowl(940, 704, 1.35);
      s += pancake(300, 250, 60) + pancake(896, 560, 56);
      // the floor and the garden pots
      s += P('M-10 700Q200 682 420 698T800 694Q1000 680 1210 698V810H-10Z', BROWN, 3.5) + L('M-10 728Q300 712 600 728T1210 724', BROWN2, 4);
      s += potHand(326, 750, 1.05, -6) + chicken(470, 752, 1.3) + zombie(575, 786, 0.9, { shirt: YEL, stripe: ORANGE, hold: 'pancake' }) + potHand(712, 756, 1.1, 8) + sign(815, 750, 0.9, -1);
      s += carrot(40, 756, 0.9) + carrot(210, 752, 0.9) + carrot(400, 776, 0.7) + carrot(770, 778, 0.75) + carrot(880, 756, 0.9) + carrot(1020, 764, 0.85) + carrot(1180, 750, 0.9);
      return s;
    },
    pet: { move: 'hop',
      draw: function () { // a tiny round zombie in striped pyjamas and bunny slippers
        var i, s = '';
        function bunny(x) { return G(x, 36, 1, E(-6, -10, 4, 10, W, 2.4) + E(4, -10, 4, 10, W, 2.4) + E(0, 2, 16, 9, W, 3) + C(3, 0, 1.8, K.ink()) + C(10, 0, 1.8, K.ink()) + E(8, 4, 3, 2, PINK)); }
        s += bunny(-24) + K.live('flap', bunny(10));
        s += E(-6, 15, 30, 25, BLUE, 3.2) + L('M-20 -4q-6 20 2 37M-4 -9v48M12 -5q6 20 -1 38', W, 5) + E(-6, 15, 30, 25, 'none', 3.2);
        s += E(-2, -22, 33, 29, SKIN, 3.2) + C(-36, -20, 6, SKIN, 3);
        s += K.live('wag', P('M-24 -44Q-36 -60 -16 -54Q-12 -62 -4 -52Q6 -62 14 -48Q2 -52 -24 -44Z', PURPLE, 3));
        s += eye(-3, -26, 13) + sleepy(22, -24, 9) + E(-18, -10, 7, 4.5, PINK) + E(27, -10, 6, 4, PINK);
        s += P('M2 -10Q12 6 23 -10Q12 -6 2 -10Z', NIGHT, 2.6) + R(9, -8, 7, 6, W, 1.6, 1) + plaster(-20, -36, -35);
        s += L('M2 14h30', K.ink(), 16) + L('M2 14h30', BLUE, 10) + C(36, 14, 8, SKIN, 3);
        s += L('M39 12l11 -22', K.ink(), 6) + L('M39 12l11 -22', '#C9D2E0', 2.5) + pancake(53, -20, 30);
        s += L('M-8 26h34', K.ink(), 16) + L('M-8 26h34', BLUE, 10) + C(30, 26, 8, SKIN, 3);
        return s + zzz(-54, -30, 0.55);
      }
    },
    picture: function () {
      var s = L('M1 12H159', K.ink(), 6) + cellarWindow(80, 30, 0.42) + zzz(106, 28, 0.55) + pancake(40, 30, 22);
      s += P('M1 80Q40 74 80 80T159 80V95H1Z', BROWN, 2.4);
      s += zombie(30, 87, 0.42, { shirt: BLUE, hold: 'pancake' }) + zombie(136, 87, 0.42, { shirt: PINK, hold: 'teddy', hair: ORANGE, flip: true });
      s += chicken(80, 90, 0.45) + potHand(105, 90, 0.34) + carrot(62, 86, 0.3);
      return s;
    },
    winnerBack: function () {
      return L('M1 10H159', K.ink(), 6) + zzz(20, 34, 0.55) + pancake(80, 16, 28) + zzz(128, 34, 0.55) + pancake(14, 110, 20) + pancake(148, 70, 20);
    },
    winnerFront: function () {
      return P('M1.5 184Q40 178 80 184T158.5 184V199H1.5Z', BROWN, 2.4) + chicken(22, 196, 0.42) + potHand(138, 196, 0.36) + carrot(56, 194, 0.3) + pancake(80, 190, 24) + carrot(104, 194, 0.3);
    },
    // a patched lunch box with a plaster, in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + u(0.28), y + p, u(0.44), u(0.3), u(0.1), null, Math.max(2, u(0.09)), K.ink());
      K.box2(g, x + p, y + u(0.16), w, s - u(0.16) - p, s * 0.16, color, lw, K.ink());
      K.rect(g, x + lw, y + u(0.34), s - 2 * lw, thin, K.ink());
      K.box2(g, x + u(0.4), y + u(0.28), u(0.2), u(0.14), u(0.03), YEL, thin, K.ink());
      K.box2(g, x + u(0.68), y + u(0.74), u(0.26), u(0.13), u(0.06), PLASTER, thin, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + u(0.45), y + u(0.66), u(0.4));
    },
    // earth with roots, now a sock, now a carrot
    solid: function (g, x, y, s, col, u) {
      var k = ((col | 0) % 3 + 3) % 3;
      K.rect(g, x, y, s, u(0.2), '#6F9E55');
      K.poly(g, [x + u(0.1), y + u(0.2), x + u(0.2), y + u(0.48), x + u(0.16), y + u(0.2)], '#E5C79A');
      K.poly(g, [x + u(0.8), y + u(0.2), x + u(0.88), y + u(0.4), x + u(0.9), y + u(0.2)], '#E5C79A');
      if (k === 0) { // sock
        K.poly(g, [x + u(0.36), y + u(0.36), x + u(0.56), y + u(0.36), x + u(0.56), y + u(0.64), x + u(0.74), y + u(0.68), x + u(0.72), y + u(0.84), x + u(0.36), y + u(0.8)], RED);
        K.rect(g, x + u(0.36), y + u(0.44), u(0.2), Math.max(1, u(0.07)), W);
      } else if (k === 1) { // carrot, upside down
        K.poly(g, [x + u(0.5), y + u(0.34), x + u(0.66), y + u(0.72), x + u(0.34), y + u(0.72)], ORANGE);
        K.poly(g, [x + u(0.5), y + u(0.68), x + u(0.32), y + u(0.86), x + u(0.5), y + u(0.82), x + u(0.68), y + u(0.86)], '#4E9A4A');
      } else {
        K.box2(g, x + u(0.24), y + u(0.5), u(0.22), u(0.16), u(0.07), BROWN2, 0);
        K.box2(g, x + u(0.58), y + u(0.68), u(0.24), u(0.17), u(0.08), '#D7AE7F', 0);
      }
    }
  };
});
