/* Germany: the Brandenburg gate, a timber house, a pretzel, a cuckoo clock, and a sausage dog puppy. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F3A34', W = '#FFFFFF', STONE = '#F2DFB6', STONE2 = '#D6BC85', COPPER = '#6FB7A0', TIMBER = '#7A4B2E', RED = '#D9544A', BREAD = '#C97F34', DOG = '#B86B3B', DOG2 = '#8A4A28', YEL = '#FFD83D', GREEN = '#4E9A55';

  function gate(x, y, s) {
    var o = R(-124, -14, 248, 14, STONE2, 3), i;
    for (i = 0; i < 6; i++) o += R(-113 + i * 43, -136, 19, 122, STONE, 3) + L('M' + (-104 + i * 43) + ' -128v106', STONE2, 4);
    o += R(-122, -160, 244, 24, STONE, 3) + R(-112, -174, 224, 14, STONE2, 3) + R(-52, -196, 104, 22, STONE, 3);
    // the chariot on top
    o += C(-22, -206, 11, COPPER, 3) + C(22, -206, 11, COPPER, 3) + E(0, -218, 24, 14, COPPER, 3) + C(0, -240, 11, COPPER, 3) + L('M12 -236V-250', K.ink(), 4) + C(12, -253, 7, YEL, 3) + H.face(0, -240, 0.5);
    return G(x, y, s, o);
  }
  function house(x, y, s) {
    return G(x, y, s, R(-30, -52, 60, 52, '#FFF3DC', 3) + L('M-30 -28h60M-12 -52v52M12 -52v52M-30 -52l18 24M30 -52l-18 24', TIMBER, 4) + P('M-42 -48L0 -94L42 -48Z', RED, 3) + C(0, -66, 7, W, 2.6) + R(-28, -24, 14, 14, '#8FD0F4', 2.4, 2) + R(14, -24, 14, 14, '#8FD0F4', 2.4, 2) + H.face(0, -15, 0.5));
  }
  function pretzel(x, y, s) {
    var d = 'M-18 -12C-48 -30 -40 -74 -16 -68C4 -62 2 -36 18 -12M18 -12C48 -30 40 -74 16 -68C-4 -62 -2 -36 -18 -12';
    return G(x, y, s, L(d, K.ink(), 19) + L(d, BREAD, 13) + C(-31, -48, 2.4, W) + C(31, -48, 2.4, W) + C(-18, -65, 2.4, W) + C(18, -65, 2.4, W) + H.eye(-7, -34, 6) + H.eye(9, -34, 6) + L('M-5 -23q6 6 12 0', K.ink(), 2.6));
  }
  // the joke: the cuckoo has overslept and comes out in a nightcap
  function clock(x, y, s) {
    return G(x, y, s, L('M-10 -30v22M12 -30v26', K.ink(), 2.4) + E(-10, -8, 6, 9, GREEN, 2.4) + E(12, -4, 6, 9, GREEN, 2.4) + R(-28, -74, 56, 46, TIMBER, 3, 4) + P('M-38 -68L0 -98L38 -68L30 -64L0 -86L-30 -64Z', GREEN, 3) + C(0, -46, 15, W, 3) + L('M0 -46v-9M0 -46h7', K.ink(), 2.6) +
      K.live('wag', C(24, -70, 12, YEL, 3) + L('M20 -72q4 4 8 0', K.ink(), 2.4) + P('M34 -70l11 3l-10 5Z', '#F6962E', 2.4) + P('M13 -77Q22 -94 40 -84L46 -68Q34 -84 13 -77Z', '#4668C9', 2.6) + C(46, -68, 4, W, 2)));
  }
  function mushroom(x, y, s) {
    return G(x, y, s, R(-13, -34, 26, 34, '#FFF3DC', 3, 8) + P('M-36 -30Q-34 -70 0 -70Q34 -70 36 -30Z', RED, 3) + C(-16, -48, 6, W) + C(8, -58, 5, W) + C(20, -40, 6, W) + H.face(0, -16, 0.55));
  }
  function puppy() {
    var s = L('M-40 20V38M-24 22V40M16 22V40M32 20V38', K.ink(), 14) + L('M-40 20V37M-24 22V39M16 22V39M32 20V37', DOG, 8);
    s += K.live('wag', L('M-48 8Q-62 0 -60 -16', K.ink(), 11) + L('M-48 8Q-62 0 -60 -16', DOG, 5)) + R(-52, -2, 94, 30, DOG, 3.5, 15);
    s += E(24, -20, 27, 25, DOG, 3.5) + E(45, -10, 17, 12, DOG, 3.5) + E(58, -14, 7, 5, K.ink()) + H.eye(20, -28, 8) + H.eye(39, -28, 8) + L('M38 -3q8 5 16 0', K.ink(), 2.4);
    s += P('M8 -40Q-20 -42 -12 -6Q4 6 10 -14Z', DOG2, 3.5) + E(29, -9, 5, 3.5, '#FF8E9E');
    var d = 'M-28 -6C-48 -16 -42 -40 -28 -36C-18 -32 -20 -20 -12 -8C4 -16 10 -40 -6 -38C-20 -36 -16 -16 -28 -6Z';
    return s + L(d, K.ink(), 11) + L(d, BREAD, 6);
  }
  return {
    id: 'germany', name: 'Germany', sky: '#B9E3D6', line: '#A5D6C7', ground: '#D9E79A', ground2: '#8FBC63', house: '#FFF5E0',
    accent: GREEN, accent2: RED, ink: INK, wallInk: INK, boardA: '#F5FBF8', boardB: '#E6F4EE',
    monument: gate, props: [house, pretzel, clock, mushroom],
    sky2: function () {
      var s = H.sun(1085, 116, 42) + H.cloud(320, 140, 1.2) + H.cloud(850, 200, 0.9) + H.hill(470, 710, 500, 110, '#9CC766') + H.hill(850, 710, 440, 80, '#8FBC63'), i, x, y;
      for (i = 0; i < 9; i++) { x = 340 + i * 68; y = 668 + (i % 3) * 12; s += R(x - 4, y, 8, 18, TIMBER, 2.4) + P('M' + (x - 24) + ' ' + y + 'L' + x + ' ' + (y - 56) + 'L' + (x + 24) + ' ' + y + 'Z', GREEN, 3); }
      return s;
    },
    pet: { move: 'hop', draw: puppy }
  };
});
