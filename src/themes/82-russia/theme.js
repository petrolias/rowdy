/* Russia: the painted onion domes of the great cathedral in Moscow, a birch, a samovar, pancakes, a hare in big felt boots, and a Baikal seal for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F2A4A', W = '#FFFFFF', BRICK = '#C8604A', CREAM = '#FFF0D2', GREEN = '#3E9C72', BLUE = '#3E7FC9', RED = '#E0473F',
    GOLD = '#FFD03A', BRASS = '#E8A93C', LEAF = '#7BB94A', BUTTER = '#FFE27A', PAN = '#F2B858', FUR = '#E9E4EC', FELT = '#8E7A70', SEAL = '#AEB9C6', SEAL2 = '#E3E8EE';

  // one tower with its onion dome; kind picks the painting
  function tower(x, w, h, col, col2, kind) {
    var top = -h, r = w * 0.66, o = R(x - w / 2, top, w, h, BRICK, 3), i;
    o += R(x - w / 2 - 4, top - 6, w + 8, 10, CREAM, 3) + P('M' + (x - 7) + ' ' + (top + 46) + 'V' + (top + 28) + 'q7 -10 14 0v18Z', CREAM, 2.4);
    var d = 'M' + (x - r * 0.7) + ' ' + (top - 6) + 'C' + (x - r * 1.5) + ' ' + (top - r * 1.1) + ' ' + (x - 4) + ' ' + (top - r * 1.2) + ' ' + x + ' ' + (top - r * 2) +
      'C' + (x + 4) + ' ' + (top - r * 1.2) + ' ' + (x + r * 1.5) + ' ' + (top - r * 1.1) + ' ' + (x + r * 0.7) + ' ' + (top - 6) + 'Z';
    o += P(d, col, 3);
    if (kind) for (i = -1; i < 2; i++) o += L('M' + (x + i * r * 0.55) + ' ' + (top - 10) + 'Q' + (x + i * r * 0.9) + ' ' + (top - r * 0.9) + ' ' + x + ' ' + (top - r * 1.75), col2, 5);
    else o += L('M' + (x - r * 0.8) + ' ' + (top - r * 0.45) + 'l' + (r * 0.4) + ' -10l' + (r * 0.4) + ' 10l' + (r * 0.4) + ' -10l' + (r * 0.4) + ' 10', col2, 5);
    return o + L('M' + x + ' ' + (top - r * 2) + 'v-14', K.ink(), 3) + C(x, top - r * 2 - 16, 4.5, GOLD, 2);
  }
  function cathedral(x, y, s) {
    var o = tower(-90, 40, 112, GREEN, GOLD, 1) + tower(90, 40, 112, BLUE, W, 0) + tower(0, 58, 160, GOLD, BRASS, 1) +
      tower(-48, 42, 90, BLUE, W, 1) + tower(48, 42, 90, RED, GREEN, 0), i;
    o += R(-122, -56, 244, 56, BRICK, 3) + R(-126, -64, 252, 10, CREAM, 3);
    for (i = 0; i < 6; i++) o += P('M' + (-108 + i * 39) + ' 0V-28q11 -18 22 0V0Z', CREAM, 2.6);
    return G(x, y, s, o);
  }
  function birch(x, y, s) {
    var o = P('M-9 0L-6 -74H6L9 0Z', W, 3) + L('M-6 -16h7M0 -30h6M-5 -46h7M-1 -60h6', K.ink(), 3);
    o += K.live('wag', C(-18, -76, 17, LEAF, 2.8) + C(18, -76, 17, LEAF, 2.8) + C(0, -90, 21, LEAF, 2.8) + H.face(0, -86, 0.8));
    return G(x, y, s, o + E(22, -6, 12, 8, RED, 2.6) + L('M17 -9h2M25 -5h2', W, 3) + R(19, -5, 6, 6, CREAM, 2));
  }
  function samovar(x, y, s) {
    var o = R(-20, -10, 40, 10, BRASS, 3, 3) + L('M-26 -52q-16 2 -8 18M26 -52q16 2 8 18', K.ink(), 5) + P('M-22 -62H22C34 -48 30 -18 14 -10H-14C-30 -18 -34 -48 -22 -62Z', GOLD, 3);
    o += R(-25, -68, 50, 8, BRASS, 3, 3) + R(-9, -78, 18, 10, BRASS, 3, 3) + R(-14, -94, 28, 17, W, 3, 7) + L('M14 -88l12 -5M-14 -90q-10 2 0 10', K.ink(), 3.5);
    return G(x, y, s, o + H.face(0, -40, 1) + L('M0 -20v6h10', K.ink(), 4) + L('M-30 -76q-6 -8 2 -14', K.ink(), 2.6));
  }
  function pancakes(x, y, s) {
    var o = E(0, -7, 44, 10, BLUE, 3), i;
    for (i = 0; i < 4; i++) o += E(0, -15 - i * 11, 34, 9, PAN, 2.8);
    o += P('M-24 -51Q0 -64 24 -51Q22 -40 16 -46Q10 -36 2 -46Q-8 -38 -14 -46Q-22 -42 -24 -51Z', RED, 2.6) + C(0, -62, 8, RED, 2.6) + E(9, -70, 8, 4, LEAF, 2);
    return G(x, y, s, o + H.face(0, -26, 0.8));
  }
  // a hare lost inside two very big felt boots
  function hare(x, y, s) {
    function boot(dx, f) { return G(dx, 0, 1, P('M' + (-11 * f) + ' -34H' + (11 * f) + 'V-14Q' + (32 * f) + ' -14 ' + (30 * f) + ' 0H' + (-11 * f) + 'Z', FELT, 3) + L('M-10 -27H10', RED, 4)); }
    var o = K.live('wag', P('M-12 -76Q-32 -108 -18 -116Q-4 -108 -2 -80ZM6 -80Q8 -112 26 -112Q34 -100 16 -76Z', FUR, 3));
    o += E(0, -44, 20, 17, FUR, 3) + boot(-14, -1) + boot(14, 1) + C(0, -64, 21, FUR, 3) + H.eye(-8, -68, 6) + H.eye(8, -68, 6) + E(0, -57, 4, 3, '#F2899B', 2) +
      L('M-6 -52q6 5 12 0', K.ink(), 2.4) + E(-15, -58, 4, 3, '#FF8E9E') + E(15, -58, 4, 3, '#FF8E9E');
    return G(x, y, s, o);
  }
  function seal() {
    var s = K.live('wag', P('M-38 16Q-52 8 -68 -6Q-68 12 -58 20Q-70 30 -62 44Q-48 32 -34 34Z', SEAL, 3.5));
    s += P('M-46 28C-30 4 -16 6 -8 -6C-6 -52 60 -52 58 -2C58 36 30 42 0 40C-20 40 -38 38 -46 28Z', SEAL, 3.5);
    s += E(22, 24, 24, 14, SEAL2) + K.live('flap', P('M0 22Q-12 46 -28 48Q-18 34 -16 20Z', SEAL, 3.5));
    s += C(14, -16, 11, W, 2.6) + C(42, -16, 11, W, 2.6) + C(16, -15, 7, INK) + C(42, -15, 7, INK) + C(19, -18, 2.5, W) + C(45, -18, 2.5, W);
    s += E(30, 3, 16, 10, SEAL2, 2.6) + E(30, -3, 6, 4, INK) + L('M24 6q6 7 12 0M18 1l-20 -4M18 6l-19 4M42 1l20 -4M42 6l19 4', INK, 2.2) + E(5, -1, 5, 3.5, '#FF8E9E') + E(54, -1, 4, 3.5, '#FF8E9E');
    return s;
  }

  return {
    id: 'russia', name: 'Russia', sky: '#BBDDF6', line: '#A6CFEE', ground: '#EEF2D8', ground2: '#8FBE6A', house: '#FFF6E2',
    accent: '#3E6FC0', accent2: '#8FB3E8', ink: INK, wallInk: INK, boardA: '#F4F8FE', boardB: '#E6EEF9',
    monument: cathedral, props: [birch, samovar, pancakes, hare],
    sky2: function () {
      var o = H.sun(1090, 112, 40) + H.cloud(300, 130, 1.1) + H.cloud(800, 120, 0.9) +
        H.hill(200, 690, 640, 150, '#B7D48E') + H.hill(760, 690, 720, 110, '#CFE0A2') + H.hill(1140, 690, 440, 190, '#A4C97E'), x;
      for (x = 320; x < 900; x += 82) o += L('M' + x + ' 690v-54', W, 10) + L('M' + (x - 3) + ' 672h5M' + (x - 1) + ' 652h5', INK, 3) + E(x, 624, 20, 26, LEAF, 3);
      return o;
    },
    pet: { move: 'swim', draw: seal }
  };
});
