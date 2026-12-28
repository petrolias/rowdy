/* Luxembourg: a castle with tall slate roofs on a wooded hill, roses, a plum tart, a stone arch over the valley, a mermaid having a bubble bath, and a fox for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#232B55', W = '#FFFFFF', WALL = '#FBEBCB', STONE = '#D9BF92', SLATE = '#566488', GREEN = '#4F9A5B', RED = '#D9485F',
    PLUM = '#7E4E9C', CRUST = '#E9AE5C', PINK = '#FF8E9E', FOX = '#EF7D32', HAIR = '#F4B63C', TAIL = '#35B5A0';

  function win(x, y) { return P('M' + (x - 6) + ' ' + y + 'v-10a6 6 0 0 1 12 0v10Z', '#7FB8D8', 2.4); }
  function tower(x, w, h, roof) {
    return R(x - w / 2, -h - 50, w, h, WALL, 3) + P('M' + (x - w / 2 - 6) + ' ' + (-h - 50) + 'L' + x + ' ' + (-h - 50 - roof) + 'L' + (x + w / 2 + 6) + ' ' + (-h - 50) + 'Z', SLATE, 3) +
      C(x, -h - 50 - roof, 4, '#FFD83D', 2) + win(x, -h - 24);
  }
  function castle(x, y, s) {
    var o = P('M-134 0Q-110 -66 -40 -60H60Q118 -66 134 0Z', GREEN, 3), i;
    o += tower(-88, 36, 92, 52) + tower(90, 40, 80, 46) + R(-70, -126, 142, 76, WALL, 3) + P('M-76 -126L-54 -164H56L78 -126Z', SLATE, 3);
    o += tower(-30, 34, 122, 62) + tower(42, 26, 106, 48);
    for (i = 0; i < 4; i++) o += win(-52 + i * 34, -92);
    o += P('M-12 -50v-18a14 14 0 0 1 28 0v18Z', '#9B643C', 3) + H.face(12, -108, 0.8) + C(-108, -18, 18, '#3F8550', 3) + C(-84, -10, 16, '#66AE62', 3) + C(100, -14, 19, '#3F8550', 3) + C(74, -8, 14, '#66AE62', 3);
    return G(x, y, s, o);
  }
  function rose(x, y, col) { return C(x, y, 14, col, 3) + L('M' + (x - 6) + ' ' + (y - 2) + 'q4 -9 11 -3q4 8 -6 9q-7 -2 -2 -7', W, 2.6); }
  function roses(x, y, s) {
    return G(x, y, s, L('M-14 -28L-20 -58M0 -28V-68M14 -28L21 -54', GREEN, 4) + E(-8, -40, 9, 5, GREEN, 2.4) + E(10, -46, 9, 5, GREEN, 2.4) + rose(-21, -62, RED) + rose(1, -75, '#FFD83D') + rose(22, -57, PINK) +
      P('M-24 -30H24L17 0H-17Z', '#5C79C4', 3) + H.face(0, -16, 0.7));
  }
  // a tart full of plums
  function tart(x, y, s) {
    var o = P('M-42 -30H42Q38 -2 24 -2H-24Q-38 -2 -42 -30Z', CRUST, 3) + L('M-24 -20v12M-8 -20v12M8 -20v12M24 -20v12', '#B9772F', 3) + E(0, -32, 44, 14, CRUST, 3), i;
    for (i = 0; i < 5; i++) o += E(-30 + i * 15, -33 - (i % 2) * 4, 10, 8, PLUM, 2.6) + C(-33 + i * 15, -36 - (i % 2) * 4, 2, W);
    return G(x, y, s, o + H.face(0, -16, 0.65) + E(2, -54, 8, 11, PLUM, 2.6) + E(10, -68, 8, 4.5, GREEN, 2.4));
  }
  function arch(x, y, s) {
    var o = P('M-46 0V-56H46V0H30Q28 -42 0 -42Q-28 -42 -30 0Z', STONE, 3) + R(-50, -66, 100, 11, WALL, 3) + L('M-38 -66v-10M-19 -66v-10M0 -66v-10M19 -66v-10M38 -66v-10M-42 -76H42', K.ink(), 3);
    return G(x, y, s, o + C(-44, -6, 12, GREEN, 3) + C(44, -6, 12, GREEN, 3) + H.face(0, -52, 0.55) + L('M-28 -3q9 -7 19 0t19 0t19 0', '#3C9FD0', 5));
  }
  // a mermaid in a bubble bath
  function mermaid(x, y, s) {
    var o = P('M30 -34Q58 -40 46 -66Q36 -74 32 -82Q50 -76 52 -90Q62 -70 52 -66Q64 -44 40 -26Z', TAIL, 3);
    o += P('M-26 -64C-28 -92 18 -92 16 -62L22 -34Q6 -28 4 -44H-14Q-18 -28 -34 -34Z', HAIR, 3) + C(-5, -59, 16, '#F6C9A0', 3) + P('M-21 -63Q-16 -80 0 -77Q10 -73 11 -63Q-2 -64 -6 -72Q-10 -64 -21 -63Z', HAIR, 2.6) + H.face(-5, -55, 0.55);
    o += R(-44, -36, 86, 26, W, 3, 12) + R(-48, -40, 94, 9, '#DDE7F2', 3, 4) + L('M-30 -10l-5 10M28 -10l5 10', K.ink(), 6);
    o += C(-32, -40, 9, W, 2.4) + C(-18, -42, 7, W, 2.4) + C(14, -41, 8, W, 2.4) + C(26, -39, 6, W, 2.4) + C(-40, -70, 5, '#D8F3FF', 2) + C(20, -90, 4, '#D8F3FF', 2);
    return G(x - 8 * s, y, s * 0.84, o);
  }
  function fox() {
    var s = K.live('wag', P('M-20 26C-60 40 -70 -4 -48 -30C-44 -6 -28 -2 -16 6Z', FOX, 3.5) + P('M-48 -30C-62 -14 -62 2 -55 10L-50 2L-45 8C-44 -6 -44 -18 -48 -30Z', W, 2.6));
    s += L('M-18 24V39M-4 28V39M12 28V39M24 24V39', K.ink(), 12) + L('M-18 24V38M-4 28V38M12 28V38M24 24V38', '#7A4326', 6);
    s += E(0, 15, 28, 21, FOX, 3.5) + E(12, 20, 13, 13, W, 2.6);
    s += P('M-10 -28L-12 -56L10 -40ZM28 -40L48 -56L46 -28Z', FOX, 3.5) + P('M-6 -36L-7 -47L3 -40ZM34 -40L43 -47L42 -35Z', '#7A4326', 2);
    s += C(18, -18, 27, FOX, 3.5) + P('M-7 -12Q6 -14 18 -4Q30 -14 43 -12Q36 9 18 9Q0 9 -7 -12Z', W, 3);
    s += H.eye(8, -22, 7.5) + H.eye(28, -22, 7.5) + E(18, -5, 6, 4.5, INK) + L('M12 2q6 6 12 0', INK, 2.6) + E(-1, -6, 5, 3.5, PINK) + E(37, -6, 5, 3.5, PINK);
    s += L('M-2 8Q16 20 36 6', '#3C8FD0', 7) + P('M-2 9L-14 24L2 22Z', '#3C8FD0', 2.6);
    return s;
  }

  return {
    id: 'luxembourg', name: 'Luxembourg', sky: '#C3D9F7', line: '#AECAF0', ground: '#EDE6C3', ground2: '#97BF72', house: '#FFF9EC',
    accent: '#4763A8', accent2: '#C9506A', ink: INK, wallInk: INK, boardA: '#F5F7FE', boardB: '#E5EAFA',
    monument: castle, props: [roses, tart, arch, mermaid],
    sky2: function () {
      var o = H.sun(110, 110, 42) + H.cloud(390, 130, 1) + H.cloud(860, 160, 1.1) + H.hill(170, 660, 520, 220, '#6DA862') + H.hill(560, 660, 480, 150, '#8CBF72'), i;
      for (i = 0; i < 8; i++) o += C(60 + i * 62, 620 - (i % 3) * 22, 22, i % 2 ? '#3F8550' : '#5E9E55', 3);
      return o + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#3C9FD0', 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: fox }
  };
});
