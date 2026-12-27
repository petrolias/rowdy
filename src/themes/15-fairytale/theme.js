/* Fairy tale: a storybook kingdom where everything goes a little wrong and everybody is delighted. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', SKY = '#B9C0FF', SKY2 = '#A9B1F6', INK = '#2A1E5C', PINK = '#FF9CC2', ROSE = '#F2557E', CREAM = '#FFF5E4',
    SKIN = '#FFD2B0', GOLD = '#FFD23F', GREEN = '#4FA860', GREEN2 = '#8FD06A', TEAL = '#3FBFB0', ORANGE = '#F79535',
    PURPLE = '#8B62D6', STONE = '#E6D9F2', STONE2 = '#C9B6E0', WOOD = '#C98A52', DRAGON = '#7ED47A', BELLY = '#FFF0A8';

  function eyes(x, y, d, r) {
    return C(x - d, y, r, W, 2) + C(x + d, y, r, W, 2) + C(x - d + r * 0.2, y + r * 0.1, r * 0.55, INK) + C(x + d + r * 0.2, y + r * 0.1, r * 0.55, INK) +
      C(x - d + r * 0.4, y - r * 0.2, r * 0.2, W) + C(x + d + r * 0.4, y - r * 0.2, r * 0.2, W);
  }
  function cheeks(x, y, d) { return E(x - d, y, 5, 3, ROSE) + E(x + d, y, 5, 3, ROSE); }
  function smile(x, y, w) { return L('M' + (x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', INK, 2.4); }
  function crown(x, y, s) { return G(x, y, s, P('M-14 0L-17 -18L-7 -9L0 -22L7 -9L17 -18L14 0Z', GOLD, 2.6) + C(0, -5, 3, ROSE)); }
  function flower(x, y, r, col) {
    var s = '', i;
    for (i = 0; i < 5; i++) s += C(x + r * Math.cos(i * 1.2566), y + r * Math.sin(i * 1.2566), r * 0.75, col, 1.8);
    return s + C(x, y, r * 0.65, GOLD, 1.8);
  }
  function rose(x, y, s, col) { // a giant rose with a sleepy face, stem down to y+80
    return G(x, y, s, L('M0 20Q-8 50 0 80', INK, 11) + L('M0 20Q-8 50 0 80', GREEN, 6) + P('M-3 54Q-34 36 -38 58Q-22 70 -3 60Z', GREEN2, 2.6) +
      C(0, 0, 32, col, 3) + L('M-24 -10Q-14 -30 8 -25Q28 -18 24 2M-14 -16Q4 -20 12 -8', INK, 2.4) +
      L('M-16 6q5 6 10 0M6 6q5 6 10 0', INK, 2.4) + smile(0, 17, 6) + cheeks(0, 16, 18));
  }
  function cloud(x, y, s) { return G(x, y, s, P('M-40 14C-58 12 -52 -12 -32 -8C-30 -30 6 -32 12 -12C32 -26 56 -4 40 6C56 16 40 24 26 20H-26C-36 24 -48 22 -40 14Z', W, 3)); }
  // tower standing on y, with the princess and her wooden spoon in the window
  function tower(x, y, s) {
    var t = R(-52, -250, 104, 250, CREAM, 3) + R(-52, -96, 104, 14, PINK, 3) + R(-52, -40, 104, 14, PINK, 3);
    t += P('M-70 -250Q-34 -290 0 -360Q34 -290 70 -250Z', PINK, 3) + L('M-30 -276q30 10 60 0M-14 -310q14 6 28 0', ROSE, 4);
    t += K.live('wag', L('M0 -360v-30', INK, 3) + P('M0 -390l34 9l-34 11Z', GOLD, 2.6));
    t += P('M-36 -130V-196a36 36 0 0 1 72 0V-130Z', INK, 3);
    // princess: teal dress, orange bunches
    t += C(-23, -186, 11, ORANGE, 2.4) + C(23, -186, 11, ORANGE, 2.4) + C(0, -180, 22, SKIN, 3) + P('M-22 -184Q-20 -208 0 -206Q20 -208 22 -184Q8 -196 -2 -192Q-10 -198 -22 -184Z', ORANGE, 2.6) +
      eyes(0, -180, 8, 5) + cheeks(0, -170, 14) + P('M-7 -170q7 12 14 0Z', ROSE, 2) + crown(0, -203, 0.6) + P('M-26 -130Q-20 -160 0 -160Q20 -160 26 -130Z', TEAL, 3);
    t += K.live('wag', L('M22 -146L52 -182', INK, 10) + L('M22 -146L52 -182', SKIN, 5) + L('M50 -176L68 -214', INK, 10) + L('M50 -176L68 -214', WOOD, 5) + E(72, -223, 11, 15, WOOD, 3));
    t += R(-44, -132, 88, 14, PINK, 3, 5) + P('M-13 0v-30a13 13 0 0 1 26 0v30Z', WOOD, 3) + C(6, -18, 2.5, INK);
    t += L('M-50 -4C-30 -50 -52 -70 -38 -112', GREEN, 5) + flower(-44, -52, 7, ROSE) + flower(-38, -108, 6, W) + flower(46, -60, 6, ROSE);
    return G(x, y, s, t);
  }
  // prince upside down in a bush: two booted legs kicking, his head peeking out below
  function prince(x, y, s) {
    var legs = K.live('wag', L('M-14 -46Q-24 -72 -36 -86', INK, 17) + L('M-14 -46Q-24 -72 -36 -86', PURPLE, 11) + P('M-44 -80L-52 -96Q-44 -108 -34 -100L-20 -104Q-16 -92 -30 -86Z', WOOD, 2.8)) +
      L('M14 -46Q18 -76 32 -90', INK, 17) + L('M14 -46Q18 -76 32 -90', PURPLE, 11) + P('M26 -92L30 -110Q40 -116 46 -108L60 -106Q58 -94 40 -90L36 -84Z', WOOD, 2.8);
    var bush = P('M-60 0C-78 -10 -70 -38 -48 -36C-52 -62 -18 -70 -6 -50C8 -72 46 -62 42 -40C68 -44 76 -10 56 0Z', GREEN, 3);
    var head = C(0, -18, 20, SKIN, 3) + P('M-18 -10Q-14 14 0 12Q16 14 18 -10Q8 0 0 -4Q-8 2 -18 -10Z', WOOD, 2.6) + eyes(0, -22, 8, 5.5) + cheeks(0, -13, 14) + E(0, -8, 4, 3, INK);
    return G(x, y, s, legs + bush + head + crown(40, 0, 0.9) + flower(-42, -20, 6, PINK) + flower(34, -28, 6, W) + L('M-36 -46l6 8M24 -52l-4 9', GREEN2, 4));
  }
  function teapot(x, y, s) {
    return G(x, y, s, L('M20 -26c20 -4 20 22 0 20', INK, 10) + L('M20 -26c20 -4 20 22 0 20', W, 5) + P('M-20 -24Q-36 -24 -40 -42L-30 -44Q-26 -32 -16 -32Z', W, 2.6) +
      E(0, -18, 24, 19, W, 3) + P('M-14 -34Q0 -46 14 -34Z', PINK, 2.6) + C(0, -44, 4, GOLD, 2) + flower(0, -16, 6, ROSE));
  }
  // the dragon of the pictures, standing on 0,0 looking right
  function dragon() {
    var b = K.live('wag', P('M-22 26Q-50 34 -52 6L-44 10L-46 0L-36 8Q-34 20 -18 14Z', DRAGON, 3));
    b += K.live('flap', P('M-14 -2Q-48 -30 -50 -4Q-40 -8 -38 2Q-28 -4 -24 8Q-18 2 -8 10Z', ORANGE, 3));
    b += E(-12, 37, 11, 7, DRAGON, 3) + E(14, 37, 11, 7, DRAGON, 3) + E(0, 14, 25, 24, DRAGON, 3) + E(5, 14, 15, 17, BELLY, 2);
    // the tutu
    b += P('M-30 18Q0 8 32 18L40 32Q34 38 28 31Q22 40 14 32Q8 41 0 33Q-8 41 -16 32Q-24 39 -28 30Q-36 36 -38 30Z', PINK, 3) + L('M-28 19Q0 10 30 19', ROSE, 5);
    b += L('M14 4q12 8 18 2', INK, 10) + L('M14 4q12 8 18 2', DRAGON, 5);
    b += P('M-18 -34L-22 -48L-8 -40ZM20 -38L30 -50L30 -34Z', GOLD, 2.6) + C(5, -22, 26, DRAGON, 3) + E(24, -12, 17, 12, DRAGON, 3) + C(29, -17, 2, INK) + C(36, -15, 2, INK);
    b += eyes(8, -27, 9, 8) + E(-8, -13, 6, 4, ROSE) + P('M14 -9Q24 4 35 -8Z', ROSE, 2.2) + P('M19 -8l3 5l3 -5Z', W, 1.4);
    b += flower(-16, -40, 5.5, W) + flower(-4, -47, 6, ROSE) + flower(10, -49, 5.5, W) + flower(23, -44, 5, PURPLE);
    return b;
  }
  function server(x, y, s) { // dragon with a tray and the teapot
    return G(x, y, s, G(0, -44, 1, dragon()) + E(48, -40, 26, 5, GOLD, 2.6) + teapot(52, -44, 0.75));
  }
  function frog(x, y, s) {
    return G(x, y, s, E(-22, -5, 14, 8, GREEN, 2.6) + E(22, -5, 14, 8, GREEN, 2.6) + E(0, -20, 26, 20, GREEN2, 3) + E(0, -12, 15, 10, BELLY) +
      C(-13, -38, 11, GREEN2, 3) + C(13, -38, 11, GREEN2, 3) + eyes(0, -39, 13, 7) + L('M-15 -22Q0 -8 15 -22', INK, 2.6) + cheeks(0, -22, 19) + crown(0, -49, 0.8));
  }
  function coach(x, y, s) { // pumpkin on wheels, a mouse waves from the door
    function wheel(wx) { return K.live('spin', C(wx, -18, 18, GOLD, 3) + L('M' + (wx - 16) + ' -18h32M' + wx + ' -34v32M' + (wx - 11) + ' -29l22 22M' + (wx + 11) + ' -29l-22 22', INK, 2) + C(wx, -18, 4, ROSE, 2)); }
    return G(x, y, s, L('M2 -118q-2 -18 14 -20', INK, 12) + L('M2 -118q-2 -18 14 -20', GREEN, 6) + L('M10 -122q24 -14 28 4q-10 8 -12 -2', GREEN, 4) +
      E(0, -70, 62, 50, ORANGE, 3) + L('M-28 -114Q-52 -70 -28 -26M28 -114Q52 -70 28 -26', INK, 2.2) + P('M-22 -40V-84a22 22 0 0 1 44 0V-40Z', CREAM, 3) +
      C(-10, -86, 8, STONE2, 2.4) + C(10, -86, 8, STONE2, 2.4) + C(0, -70, 14, STONE2, 2.6) + eyes(0, -73, 5, 4) + C(0, -64, 3, ROSE, 1.5) + smile(0, -59, 4) +
      R(-26, -42, 52, 8, GOLD, 2.4, 3) + wheel(-44) + wheel(44));
  }
  function well(x, y, s) { // wishing well, a smiling moon sits in the water
    var st = R(-48, -48, 96, 48, STONE, 3, 8) + L('M-48 -32H48M-48 -16H48M-20 -48v16M20 -32v16M-20 -16v16M12 -48v16', INK, 2);
    return G(x, y, s, R(-42, -112, 9, 70, WOOD, 3) + R(33, -112, 9, 70, WOOD, 3) + P('M-58 -106L0 -142L58 -106Z', ROSE, 3) +
      E(0, -50, 48, 15, STONE2, 3) + E(0, -50, 38, 10, '#3D4FA8', 2.4) + C(0, -62, 20, '#FFF1B8', 3) + L('M-12 -66q4 -5 8 0M4 -66q4 -5 8 0', INK, 2.4) + smile(0, -57, 6) + cheeks(0, -57, 13) +
      P('M-38 -50A38 10 0 0 0 38 -50L48 -48A48 15 0 0 1 -48 -48Z', STONE2, 2.4) + st);
  }
  function book(x, y, s) { // open storybook lying on y
    var lines = '';
    [-74, -62, -50].forEach(function (ly) { lines += L('M-92 ' + (ly + 14) + 'q34 -10 72 0', STONE2, 3.5); });
    return G(x, y, s, P('M-118 4L-110 -66Q-56 -86 0 -62Q56 -86 110 -66L118 4Q56 -12 0 10Q-56 -12 -118 4Z', PURPLE, 3) +
      P('M0 -54Q-52 -80 -102 -64L-108 -6Q-54 -22 0 0Z', CREAM, 3) + P('M0 -54Q52 -80 102 -64L108 -6Q54 -22 0 0Z', CREAM, 3) + lines +
      P('M24 -18V-44h12v8h10v-16l11 -12l11 12v16h10v-8h12v24Q62 -28 24 -18Z', PINK, 2.4) + K.star(20, -54, 8, GOLD) + K.star(94, -50, 7, GOLD));
  }
  function crenel(x1, x2, y) {
    var s = R(x1, y, x2 - x1, 60, STONE, 3), x;
    for (x = x1 + 8; x < x2; x += 44) s += R(x, y - 13, 24, 15, STONE, 3, 2);
    return s;
  }

  return {
    id: 'fairytale', group: 'cute', name: 'Fairy tale',
    tokens: { wall: SKY, wallLine: SKY2, wallInk: INK, ink: INK, boardA: '#F7F5FF', boardB: '#ECE9FC',
      ghost: '#6A62A8', shutterA: PURPLE, shutterB: PINK, junk: '#C9A06A', junkEdge: '#E8CD9C', solidA: STONE2,
      solidB: STONE, fog: '#FBFAFF', button: CREAM, buttonInk: INK, chosen: GOLD, chosenInk: INK, dark: false },
    look: { frame: PINK, inside: '#FFF8EC', stripe: '#FCEBDD', sill: STONE, under: STONE2 },
    frame: 'arch',
    awningTop: function (w, h) { return h >= 30 ? flower(w * 0.1, h * 0.3, h * 0.09, W) + flower(w * 0.9, h * 0.3, h * 0.09, W) : ''; },
    sillTop: function (x, sy, w) { return flower(x + 6, sy - 3, 6, ROSE) + flower(x + w - 6, sy - 3, 6, W); },
    closed: function (x, y, w, h) {
      var cx = x + w / 2, s = R(x, y, w, h, PURPLE, 3) + L('M' + cx + ' ' + y + 'v' + h + 'M' + (x + 8) + ' ' + (y + 24) + 'h' + (w - 16) + 'M' + (x + 8) + ' ' + (y + h - 24) + 'h' + (w - 16), INK, 3);
      return s + P('M' + cx + ' ' + (y + 82) + 'c-44 -26 -22 -54 0 -32c22 -22 44 6 0 32Z', PINK, 3) + eyes(cx, y + 58, 9, 5) + smile(cx, y + 67, 6) +
        C(cx - 12, y + 102, 4, GOLD, 2) + C(cx + 12, y + 102, 4, GOLD, 2);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, SKY), x;
      s += cloud(40, 40, 0.6) + cloud(360, 24, 0.5) + cloud(690, 44, 0.6) + K.star(192, 26, 10, GOLD) + K.star(528, 30, 10, GOLD);
      s += crenel(-40, 760, 224);
      for (x = 0; x < 720; x += 72) s += L('M' + x + ' 250h24', STONE2, 4);
      s += G(192, 62, 0.34, G(0, 0, 1, dragon())) + frog(528, 80, 0.55);
      return s;
    },
    front: function () {
      var s = P('M-400 272Q-180 260 0 270Q180 258 360 270Q540 258 720 270Q900 260 1120 272V700H-400Z', GREEN2, 3);
      s += rose(16, 240, 0.7, ROSE) + rose(704, 244, 0.65, PINK) + prince(192, 292, 0.55) + frog(360, 296, 0.7) + well(528, 298, 0.48);
      s += flower(96, 286, 6, W) + flower(276, 288, 7, PINK) + flower(444, 288, 6, ROSE) + flower(628, 286, 6, W);
      return s;
    },
    backdrop: function () {
      var s = cloud(120, 80, 1.3) + cloud(520, 56, 0.9) + cloud(1050, 90, 1.4) + cloud(820, 40, 0.7);
      s += K.star(420, 110, 13, GOLD) + K.star(680, 70, 12, W) + K.star(300, 170, 11, W) + K.star(900, 170, 12, GOLD) + K.star(590, 130, 9, GOLD);
      // far hills
      s += P('M-10 620Q140 500 330 660Q600 700 870 660Q1040 500 1210 600V810H-10Z', '#98D8A0', 3);
      s += tower(150, 660, 1.35) + server(1000, 440, 1.5) + cloud(1035, 446, 2) + coach(1060, 680, 1.25);
      // the floor
      s += P('M-10 690Q150 660 330 706Q470 690 600 708Q760 692 880 704Q1050 660 1210 690V810H-10Z', GREEN2, 3.5);
      s += rose(36, 650, 1.5, ROSE) + rose(1168, 640, 1.5, PINK) + rose(880, 690, 0.9, ROSE);
      s += prince(310, 756, 1.25) + book(600, 786, 1.05) + well(780, 772, 0.95) + frog(440, 774, 1.3) + frog(722, 90, 0.9) + cloud(722, 108, 0.9);
      s += flower(150, 770, 11, W) + flower(210, 736, 9, PINK) + flower(950, 766, 11, W) + flower(1080, 740, 9, ROSE) + flower(520, 700, 8, PINK) + flower(680, 704, 8, W);
      return s;
    },
    pet: { move: 'hop', draw: function () { return G(2, 8, 1.05, dragon()); } },
    picture: function () {
      return cloud(78, 18, 0.35) + K.star(108, 14, 6, GOLD) + P('M1 68Q40 56 80 72Q120 56 159 68V95H1Z', GREEN2, 2.4) +
        tower(30, 90, 0.2) + server(92, 76, 0.5) + frog(138, 90, 0.55) + rose(62, 70, 0.3, ROSE);
    },
    winnerBack: function () {
      return cloud(26, 26, 0.45) + cloud(134, 22, 0.4) + K.star(80, 30, 8, GOLD) + crenel(-4, 164, 150);
    },
    winnerFront: function () {
      return P('M1.5 184Q40 176 80 184Q120 176 158.5 184V199H1.5Z', GREEN2, 2.4) + frog(26, 197, 0.5) + rose(140, 176, 0.35, ROSE) + flower(70, 190, 4, W) + flower(100, 192, 4, PINK);
    },
    // a treasure book, tied with a bow in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6), cx = x + s * 0.55;
      K.box2(g, x + p, y + p, w, w, s * 0.1, '#A8673C', 0);
      K.rect(g, x + u(0.2), y + u(0.82), s - u(0.2) - p, u(0.1), CREAM);
      K.rect(g, x + u(0.18), y + p, Math.max(1, u(0.05)), w, '#6E3F22');
      K.rect(g, cx - u(0.07), y + p, u(0.14), w, color);
      K.rect(g, x + u(0.2), y + u(0.47), s - u(0.2) - p, u(0.14), color);
      [-1, 1].forEach(function (d) {
        K.poly(g, [cx, y + u(0.38), cx + d * u(0.34), y + u(0.14), cx + d * u(0.36), y + u(0.46)], color);
        g.lineWidth = thin; g.strokeStyle = K.ink(); g.stroke();
      });
      K.dot(g, cx, y + u(0.37), u(0.11), color); g.lineWidth = thin; g.stroke();
      K.box2(g, x + p, y + p, w, w, s * 0.1, null, lw, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + u(0.55), y + u(0.68), u(0.34));
    },
    // castle wall with ivy and a rose now and then
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2, j = Math.max(1, u(0.06));
      K.rect(g, x, y + u(0.48), s, j, STONE);
      K.rect(g, x + u(a ? 0.3 : 0.64), y, j, u(0.48), STONE);
      K.rect(g, x + u(a ? 0.66 : 0.34), y + u(0.48), j, u(0.52), STONE);
      K.dot(g, x + u(a ? 0.8 : 0.16), y + u(0.16), u(0.14), GREEN);
      K.dot(g, x + u(a ? 0.64 : 0.34), y + u(0.1), u(0.1), GREEN2);
      if (a) { K.dot(g, x + u(0.24), y + u(0.72), u(0.17), ROSE); K.dot(g, x + u(0.24), y + u(0.72), u(0.07), PINK); }
      else K.dot(g, x + u(0.8), y + u(0.76), u(0.12), GREEN);
    }
  };
});
