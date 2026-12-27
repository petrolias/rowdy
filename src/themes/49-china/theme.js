/* China: the Great Wall over green hills, a lantern, noodles, a kite, bamboo and a panda on a tricycle. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#173A2E', W = '#FFFFFF', HILL = '#77BD5E', HILL2 = '#549C55', WALL = '#D9C3A0', WALL2 = '#B59A74', RED = '#E4483F', GOLD = '#FFD34D', BLUE = '#3C78D8', PANDA = '#2B2B3A';
  function wall(d) {
    return L(d, K.ink(), 30, ' stroke-linecap="butt"') + L(d, WALL, 24) + L(d, K.ink(), 2, ' stroke-dasharray="2 14"') +
      G(0, -16, 1, L(d, K.ink(), 12, ' stroke-dasharray="11 7"') + L(d, WALL, 6, ' stroke-dasharray="8 10" stroke-dashoffset="-1"'));
  }
  function tower(x, y, s) {
    return G(x, y, s, R(-28, -52, 56, 52, WALL, 3) + R(-34, -62, 68, 12, WALL2, 3) + L('M-26 -68v8M-9 -68v8M9 -68v8M26 -68v8', K.ink(), 9) + P('M-38 -70Q0 -74 0 -98Q0 -74 38 -70Q20 -66 0 -68Q-20 -66 -38 -70Z', RED, 3) +
      R(-16, -38, 11, 18, WALL2, 2.4, 5) + R(5, -38, 11, 18, WALL2, 2.4, 5) + L('M-28 -12h56', WALL2, 3));
  }
  function monument(x, y, s) {
    return G(x, y, s, H.hill(52, 0, 156, 190, HILL2) + H.hill(-56, 0, 148, 130, HILL) + H.hill(90, 0, 80, 70, HILL) +
      wall('M-128 -30C-100 -30 -86 -94 -56 -94C-26 -94 -22 -54 0 -66C26 -80 28 -138 56 -140C84 -142 92 -96 124 -84') + tower(-56, -88, 0.95) + tower(56, -134, 1.1));
  }
  function lantern(x, y, s) {
    return G(x, y, s, R(-16, -84, 32, 10, GOLD, 3, 3) + R(-16, -22, 32, 10, GOLD, 3, 3) + E(0, -48, 36, 28, RED, 3) + E(0, -48, 17, 28, 'none', 2.4) + H.face(0, -48, 1) + L('M0 -12V0M-8 -12v9M8 -12v9', GOLD, 4) + L('M0 -84v-9', K.ink(), 3));
  }
  function noodles(x, y, s) {
    return G(x, y, s, L('M10 -54L46 -92M22 -52L56 -84', '#C98A52', 5) + L('M-32 -50q4 -20 14 -4q6 -22 16 -2q8 -20 16 0q8 -18 18 4', K.ink(), 9) + L('M-32 -50q4 -20 14 -4q6 -22 16 -2q8 -20 16 0q8 -18 18 4', '#FFE38A', 5) +
      P('M-42 -50H42C40 -20 22 -6 14 -6H-14C-22 -6 -40 -20 -42 -50Z', BLUE, 3) + R(-18, -8, 36, 8, BLUE, 3) + L('M-38 -42h76', W, 4) + H.face(0, -24, 0.95));
  }
  function kite(x, y, s) {
    return G(x, y, s, L('M0 -44Q-20 -20 0 0', K.ink(), 2) + K.live('wag', P('M10 -96L42 -68L10 -36L-22 -68Z', GOLD, 3) + P('M10 -96L42 -68H10ZM10 -68V-36L-22 -68Z', RED, 2.4) + H.face(10, -68, 0.85) +
      L('M10 -36q-4 14 12 16t12 16', K.ink(), 2.4) + P('M16 -22l10 5v-10ZM30 -8l11 3l-4 -10Z', BLUE, 2)));
  }
  function stalk(x, h) {
    var o = R(x - 6, -h, 12, h, '#8CCB4E', 3, 3), y;
    for (y = 22; y < h; y += 22) o += L('M' + (x - 8) + ' ' + -y + 'h16', K.ink(), 3.5);
    return o + P('M' + x + ' ' + -h + 'q20 -14 34 0q-18 12 -34 0Z', '#4E9F52', 2.6) + P('M' + x + ' ' + (-h + 24) + 'q-20 -14 -32 2q18 10 32 -2Z', '#4E9F52', 2.6);
  }
  function bamboo(x, y, s) { return G(x, y, s, stalk(-20, 70) + stalk(4, 88) + stalk(26, 56) + H.face(4, -52, 0.45)); }
  function wheel(x, y, r) { return K.live('spin', C(x, y, r, PANDA) + C(x, y, r * 0.55, W, 2) + L('M' + (x - r * 0.55) + ' ' + y + 'h' + r * 1.1, K.ink(), 2)); }
  function panda() {
    var s = R(-52, 8, 30, 20, GOLD, 3, 4) + L('M-46 8V28M-36 8V28', K.ink(), 2);
    s += E(-4, 8, 20, 20, W, 3.5) + P('M-20 -4Q-6 6 14 -6L16 6Q-4 18 -22 8Z', PANDA) + L('M0 20Q18 30 24 22', K.ink(), 14);
    s += C(-8, -46, 11, PANDA, 3) + C(34, -46, 11, PANDA, 3) + E(13, -24, 30, 26, W, 3.5);
    s += E(1, -25, 9, 11, PANDA) + E(27, -25, 9, 11, PANDA) + H.eye(2, -26, 6.5) + H.eye(26, -26, 6.5) + E(15, -13, 5, 3.5, PANDA) + L('M9 -7q6 6 12 0', K.ink(), 2.4) + E(-9, -11, 5, 3.5, '#FF8E9E') + E(37, -11, 5, 3.5, '#FF8E9E');
    s += L('M-46 28H20L38 -2M20 28L38 34', K.ink(), 9) + L('M-46 28H20L38 -2M20 28L38 34', RED, 4) + L('M34 -4h14', K.ink(), 6) + L('M6 2Q22 8 36 -2', K.ink(), 12);
    s += wheel(-44, 36, 13) + wheel(-18, 38, 11) + wheel(40, 34, 15);
    return s;
  }
  return {
    id: 'china', name: 'China', sky: '#D6F0C9', line: '#C5E7B6', ground: '#F2D7A0', ground2: '#D9B56E', house: '#FFF4E4',
    accent: RED, accent2: '#D99A2B', ink: INK, wallInk: INK, boardA: '#F7FCF4', boardB: '#E9F5E3',
    monument: monument, props: [lantern, noodles, kite, bamboo],
    sky2: function () { return H.sun(1090, 115, 42) + H.cloud(330, 150, 1.1) + H.cloud(860, 220, 0.9) + H.hill(470, 720, 520, 110, '#A8D688') + H.hill(820, 720, 440, 80, '#BCE09E'); },
    pet: { move: 'drive', draw: panda }
  };
});
