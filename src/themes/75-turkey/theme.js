/* Turkey: tall fairy chimneys and balloons, tulips, a gull after a simit, a glass of tea, a very stretchy ice cream, and a swimming Van cat for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#4A2340', W = '#FFFFFF', TUFF = '#F2C28B', TUFF2 = '#D99A66', CAP = '#A8714F', RED = '#E5484D', TURQ = '#17A2B0',
    YEL = '#FFD83D', LEAF = '#4FA253', BREAD = '#D9913F', TEA = '#C64A26', GINGER = '#E8923F';

  function chimney(x, w, h) {
    return P('M' + (x - w) + ' 0C' + (x - w * 0.6) + ' ' + (-h * 0.35) + ' ' + (x - w * 0.55) + ' ' + (-h * 0.7) + ' ' + (x - w * 0.36) + ' ' + (-h) + 'H' + (x + w * 0.36) +
      'C' + (x + w * 0.55) + ' ' + (-h * 0.7) + ' ' + (x + w * 0.6) + ' ' + (-h * 0.35) + ' ' + (x + w) + ' 0Z', TUFF, 3) +
      P('M' + (x - w * 0.66) + ' ' + (-h + 6) + 'Q' + (x - w * 0.2) + ' ' + (-h - w * 1.3) + ' ' + x + ' ' + (-h - w * 1.1) + 'Q' + (x + w * 0.4) + ' ' + (-h - w) + ' ' + (x + w * 0.66) + ' ' + (-h + 6) + 'Z', CAP, 3);
  }
  function chimneys(x, y, s) {
    var o = chimney(-82, 46, 140) + chimney(78, 50, 165) + chimney(-6, 56, 200);
    o += R(-18, -140, 22, 28, INK, 3, 11) + R(-12, -88, 24, 30, INK, 3, 12) + R(68, -112, 18, 24, INK, 3, 9) + R(-92, -86, 18, 24, INK, 3, 9) + R(-14, -38, 28, 38, CAP, 3, 14);
    o += L('M-30 -170q10 8 4 22M40 -40q-8 10 -2 24M100 -60l-10 16M-112 -40l12 14', TUFF2, 4) + H.face(-4, -174, 1);
    return G(x, y, s, o);
  }
  function balloon(x, y, s, a, b) {
    return G(x, y, s, P('M0 40C-20 24 -40 6 -40 -16C-40 -44 -20 -54 0 -54C20 -54 40 -44 40 -16C40 6 20 24 0 40Z', a, 3) +
      P('M0 40C-12 10 -20 -20 -14 -52Q0 -56 14 -52C20 -20 12 10 0 40Z', b, 3) + L('M-6 40l1 12M6 40l-1 12', K.ink(), 2) + R(-9, 50, 18, 13, CAP, 3, 3));
  }
  function tulips(x, y, s) {
    function one(dx, h, col) {
      return L('M0 -28Q' + dx * 0.4 + ' ' + (-h + 20) + ' ' + dx + ' ' + (-h), LEAF, 6) +
        G(dx, -h, 1, P('M-13 -18L-6 -8L0 -20L6 -8L13 -18C17 4 8 10 0 10C-8 10 -17 4 -13 -18Z', col, 3));
    }
    return G(x, y, s, one(-24, 66, YEL) + one(24, 62, '#F78FC4') + one(0, 80, RED) + P('M-28 -34H28L20 0H-20Z', TURQ, 3) + R(-31, -40, 62, 10, TURQ, 3, 4) + H.face(0, -18, 0.8));
  }
  function gull(x, y, s) {
    var ring = function (rx, ry) { return C(rx, ry, 17, BREAD, 3) + C(rx, ry, 7, W, 2.6) + L('M' + (rx - 12) + ' ' + (ry - 4) + 'h3M' + (rx + 8) + ' ' + (ry - 8) + 'h3M' + (rx - 3) + ' ' + (ry + 12) + 'h3M' + (rx + 10) + ' ' + (ry + 5) + 'h2', '#FFF1D6', 3); };
    return G(x, y, s, R(-30, -6, 60, 6, TEA, 2.6, 2) + ring(-18, -20) + ring(14, -20) + ring(-2, -34) +
      L('M-2 -52v8M12 -52v8', '#F6962E', 4.5) + E(4, -62, 24, 14, W, 3) + P('M-16 -64L-36 -74L-24 -58Z', '#AEB9C6', 3) + C(22, -76, 15, W, 3) +
      H.eye(19, -80, 5) + H.eye(31, -80, 5) + P('M32 -73L52 -68L34 -64Z', '#F6962E', 2.6) + ring(45, -60) +
      K.live('flap', P('M0 -68Q-22 -92 -36 -86Q-28 -62 8 -58Z', '#AEB9C6', 3)));
  }
  function tea(x, y, s) {
    return G(x, y, s, E(0, -5, 36, 8, RED, 3) + P('M-22 -72C-20 -56 -10 -50 -10 -40C-10 -30 -24 -28 -20 -10Q0 -2 20 -10C24 -28 10 -30 10 -40C10 -50 20 -56 22 -72Z', W, 3) +
      P('M-18 -62C-14 -52 -7 -48 -7 -40C-7 -30 -20 -26 -17 -13Q0 -6 17 -13C20 -26 7 -30 7 -40C7 -48 14 -52 18 -62Z', TEA) + E(0, -72, 22, 5, '#FFF8E8', 3) +
      H.face(0, -21, 0.75) + L('M-6 -82q-7 -8 1 -16M10 -82q-7 -8 1 -16', K.ink(), 2.6));
  }
  function iceCream(x, y, s) {
    var stretch = 'M14 -40C50 -44 -2 -66 30 -72C48 -76 22 -92 40 -96';
    return G(x, y, s, P('M-36 -30H36L28 0H-28Z', TURQ, 3) + R(-40, -38, 80, 10, RED, 3, 4) + H.face(0, -15, 0.8) +
      L(stretch, K.ink(), 15) + L(stretch, '#FFF1D6', 9) + L('M-14 -40L-24 -92', K.ink(), 6) + L('M-14 -40L-24 -92', '#AEB9C6', 2) +
      E(14, -42, 14, 7, '#FFF1D6', 3) + P('M28 -100L52 -102L42 -76Z', BREAD, 3) + C(40, -108, 15, '#FFF1D6', 3) + H.face(40, -107, 0.65) + C(36, -124, 5, RED, 2));
  }
  function cat() {
    var s = K.live('wag', P('M-34 6C-58 8 -68 -20 -52 -40C-36 -42 -36 -28 -44 -20C-50 -8 -38 -2 -24 -4Z', GINGER, 3.5));
    s += E(-10, 16, 34, 22, W, 3.5) + K.live('flap', E(-14, 26, 14, 8, W, 3));
    s += P('M2 -30L2 -56L22 -40ZM36 -42L56 -54L52 -26Z', GINGER, 3.5) + C(28, -14, 27, W, 3.5) +
      P('M4 -24C8 -40 20 -44 27 -40L24 -27Q14 -30 4 -24ZM52 -24C48 -38 40 -42 31 -40L34 -27Q44 -30 52 -24Z', GINGER);
    s += C(18, -15, 7.5, W, 2.4) + C(38, -15, 7.5, W, 2.4) + C(19, -14, 4.5, '#2F8FE0') + C(39, -14, 4.5, '#E0A020') + C(19, -14, 2, K.ink()) + C(39, -14, 2, K.ink()) +
      P('M25 -5h7l-3.5 4Z', '#FF8E9E', 2) + L('M22 3q6 5 6 -2q0 7 7 2M8 -4l-12 -3M8 1l-11 3M50 -4l11 -3M50 1l11 3', K.ink(), 2.4);
    s += L('M-62 34q11 -9 23 0t23 0t23 0t23 0t23 0', TURQ, 7) + C(-48, 20, 4, W, 2) + C(50, 22, 5, W, 2);
    return s;
  }

  return {
    id: 'turkey', name: 'Turkey', sky: '#FFD9B8', line: '#F9C79E', ground: '#F6DCA6', ground2: '#D9A86B', house: '#FFF6E6',
    accent: TURQ, accent2: '#79D3D8', ink: INK, wallInk: INK, boardA: '#F2FBFB', boardB: '#DFF2F2',
    monument: chimneys, props: [tulips, gull, tea, iceCream],
    sky2: function () {
      return H.sun(1095, 112, 40) + H.cloud(520, 110, 0.8) + balloon(230, 190, 1.4, RED, YEL) + balloon(420, 330, 0.8, TURQ, W) +
        balloon(770, 250, 1.1, '#8E5BC4', '#F78FC4') + balloon(930, 380, 0.7, YEL, RED) +
        H.hill(120, 700, 520, 190, '#EBB27E') + H.hill(620, 700, 600, 130, '#F0C08D') + H.hill(1080, 700, 420, 220, '#EBB27E');
    },
    pet: { move: 'swim', draw: cat }
  };
});
