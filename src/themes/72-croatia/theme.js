/* Croatia: an old walled town by a blue sea, a lighthouse, lavender, a fig tree, an octopus trying on neckties, and a Dalmatian for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#14324A', W = '#FFFFFF', STONE = '#F3DFB6', STONE2 = '#D6BC8A', ROOF = '#E2663F', SEA = '#2E9BC9',
    GREEN = '#5C9A4E', LAV = '#9A6FD0', RED = '#D9404F', OCT = '#F58A6A', PINK = '#FF8E9E';

  function house(x, base, w, h) {
    return R(x - w / 2, base - h, w, h, '#FFF4DA', 3) + P('M' + (x - w / 2 - 6) + ' ' + (base - h) + 'L' + x + ' ' + (base - h - w * 0.45) + 'L' + (x + w / 2 + 6) + ' ' + (base - h) + 'Z', ROOF, 3) +
      R(x - 6, base - h + 10, 12, 14, '#7FB8D8', 2.4);
  }
  function town(x, y, s) {
    var o = house(-70, -66, 44, 40) + house(-22, -70, 40, 66) + house(70, -66, 44, 36) + R(10, -190, 34, 130, STONE, 3) + P('M6 -190Q27 -246 48 -190Z', ROOF, 3) + C(27, -224, 4, '#FFD83D', 2) +
      C(27, -164, 10, W, 2.6) + L('M27 -170v6h5', K.ink(), 2.4) + P('M20 -124v-14a7 7 0 0 1 14 0v14Z', '#7FB8D8', 2.4) + house(46, -62, 40, 30), i;
    o += R(-118, -64, 236, 64, STONE, 3);
    for (i = 0; i < 10; i++) o += R(-118 + i * 25, -76, 14, 14, STONE, 2.6);
    o += R(-136, -100, 44, 100, STONE, 3) + R(-140, -110, 52, 12, STONE2, 3, 3) + R(92, -100, 44, 100, STONE, 3) + R(88, -110, 52, 12, STONE2, 3, 3);
    o += L('M-80 -44h22M-40 -24h22M30 -46h22M56 -22h22M-124 -60h18M106 -40h18', STONE2, 4) + P('M-18 0v-24a18 18 0 0 1 36 0v24Z', '#9B643C', 3) + H.face(-114, -66, 0.85) + H.face(114, -66, 0.85);
    return G(x, y, s, o + L('M-140 -2q12 -9 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0', SEA, 6));
  }
  function lighthouse(x, y, s) {
    return G(x, y, s, E(0, -5, 34, 9, '#B9B3AA', 3) + P('M-18 -8L-12 -72H12L18 -8Z', W, 3) + P('M-15 -38H15L16.5 -23H-16.5ZM-13 -66H13L14 -54H-14Z', RED, 2.6) +
      R(-16, -76, 32, 6, INK, 2) + R(-10, -90, 20, 14, '#FFD83D', 3) + P('M-15 -90Q0 -112 15 -90Z', RED, 3) + L('M-18 -84l-14 -4M18 -84l14 -4', '#F6A823', 4));
  }
  function lavender(x, y, s) {
    var o = '', i, j, dx, h;
    for (i = 0; i < 5; i++) {
      dx = (i - 2) * 15; h = 66 - Math.abs(i - 2) * 10;
      o += L('M' + (dx / 3) + ' -16L' + dx + ' ' + (-h), GREEN, 4);
      for (j = 0; j < 3; j++) o += E(dx, -h - j * 9 + 4, 8 - j * 1.6, 6.5, LAV, 2.4);
    }
    return G(x, y, s, o + P('M-30 -26H30L22 0H-22Z', '#E07A45', 3) + H.face(0, -15, 0.75));
  }
  function fig(x, y, s) {
    function f(dx, dy) { return P('M' + dx + ' ' + (dy - 9) + 'C' + (dx + 3) + ' ' + (dy - 2) + ' ' + (dx + 11) + ' ' + dy + ' ' + (dx + 8) + ' ' + (dy + 8) + 'C' + (dx + 4) + ' ' + (dy + 14) + ' ' + (dx - 4) + ' ' + (dy + 14) + ' ' + (dx - 8) + ' ' + (dy + 8) + 'C' + (dx - 11) + ' ' + dy + ' ' + (dx - 3) + ' ' + (dy - 2) + ' ' + dx + ' ' + (dy - 9) + 'Z', '#7A4A86', 2.6); }
    return G(x, y, s, P('M-7 0Q-2 -20 -18 -40L-10 -44L0 -30L12 -46L18 -40Q4 -22 8 0Z', '#B9885A', 3) + C(-22, -52, 22, GREEN, 3) + C(22, -52, 22, GREEN, 3) + C(0, -68, 25, GREEN, 3) + f(-24, -52) + f(20, -62) + f(16, -36) + H.face(-2, -66, 0.8));
  }
  // an octopus trying on neckties
  function octopus(x, y, s) {
    function tie(dx, dy, col, rot) { return G(dx, dy, 1, P('M-5 0H5L3 7L8 24L0 32L-8 24L-3 7Z', col, 2.6), rot); }
    var arms = 'M-16 -30C-30 -10 -34 4 -48 -6M-8 -26C-14 -6 -10 2 -22 -2M8 -26C14 -6 10 2 22 -2M16 -30C30 -10 36 0 46 -12C52 -22 50 -30 48 -34';
    var o = L(arms, K.ink(), 14) + L(arms, OCT, 8) + E(0, -48, 29, 28, OCT, 3) + H.eye(-10, -54, 8) + H.eye(11, -54, 8) + L('M-6 -40q6 7 12 0', INK, 2.8) + E(-19, -43, 5, 3.5, PINK) + E(20, -43, 5, 3.5, PINK);
    o += tie(0, -30, RED, 0) + tie(48, -36, '#3F6FB5', -14) + P('M-18 -74L-2 -80L-4 -92Q-14 -96 -22 -90Z', '#3F6FB5', 2.8) + L('M-28 -72L2 -81', K.ink(), 4);
    return G(x - 12 * s, y, s, o);
  }
  function dalmatian() {
    var s = K.live('wag', L('M-34 0Q-58 -6 -56 -36', K.ink(), 13) + L('M-34 0Q-58 -6 -56 -36', W, 7));
    s += L('M-24 16V40M-8 20V40M10 20V40M22 16V40', K.ink(), 12) + L('M-24 16V39M-8 20V39M10 20V39M22 16V39', W, 6);
    s += E(-6, 10, 34, 22, W, 3.5) + C(-24, 4, 5, INK) + C(-10, 18, 6, INK) + C(-2, 0, 4, INK) + C(-28, 18, 3.5, INK);
    s += C(20, -22, 28, W, 3.5) + C(33, -41, 6, INK) + C(3, -15, 4, INK);
    s += P('M-2 -40C-24 -40 -26 -8 -12 -4C-2 -6 2 -24 6 -40Z', INK, 3) + P('M36 -46C58 -54 66 -22 54 -14C44 -16 42 -30 36 -46Z', INK, 3);
    s += H.eye(13, -27, 7.5) + H.eye(31, -27, 7.5) + E(24, -11, 14, 10, W, 2.8) + E(24, -15, 6, 4.5, INK) + P('M19 -5Q24 14 31 -5Z', PINK, 2.6);
    s += E(5, -10, 5, 3.5, PINK) + E(44, -11, 4, 3.5, PINK) + L('M2 3Q18 12 38 2', RED, 6) + P('M15 8H23L27 22L20 28L12 22Z', RED, 2.6);
    return s;
  }

  return {
    id: 'croatia', name: 'Croatia', sky: '#A8E0EE', line: '#92D2E4', ground: '#F1E6C4', ground2: '#B5C77A', house: '#FFFAEC',
    accent: '#1F7FA8', accent2: '#E2663F', ink: INK, wallInk: INK, boardA: '#F1FAFB', boardB: '#DFF1F4',
    monument: town, props: [lighthouse, lavender, fig, octopus],
    sky2: function () {
      var o = H.sun(110, 110, 42) + H.cloud(400, 120, 1) + H.cloud(880, 160, 1.1) + H.hill(190, 650, 480, 200, '#7FAE6A'), i;
      // waterfalls down the green hill
      for (i = 0; i < 3; i++) o += L('M' + (120 + i * 60) + ' ' + (520 + i % 2 * 16) + 'V646', W, 16) + L('M' + (120 + i * 60) + ' ' + (540 + i % 2 * 16) + 'v50', '#8FD3E8', 4);
      return o + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: dalmatian }
  };
});
