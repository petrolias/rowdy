/* Armenia: the old monastery of Tatev on its cliff, apricots, a pomegranate, a fish of Lake Sevan,
   a little mouse tucked in under a blanket of flat bread, and a stork for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A2036', W = '#FFFFFF', STONE = '#E8B592', STONE2 = '#C98F6E', ROOF = '#9A5D55', ROCK = '#B08A6C', APRI = '#FFA83D', APRI2 = '#FF7F45',
    LEAF = '#5F9B4C', RED = '#D63F4F', BREAD = '#F7DCA6', CRUST = '#CC934E', MOUSE = '#B9B4C4', PINK = '#F5B5B8', FISH = '#8FC3E0', ORANGE = '#F6762E';

  function church(x, w, base, wall) {
    return R(x - w / 2, base - wall, w, wall, STONE, 3) + P('M' + (x - w / 2 - 5) + ' ' + (base - wall) + 'L' + x + ' ' + (base - wall - w * 0.3) + 'L' + (x + w / 2 + 5) + ' ' + (base - wall) + 'Z', ROOF, 3);
  }
  // the round drum with a pointed cone roof
  function dome(x, w, base, h) {
    var o = R(x - w / 2, base - h, w, h, STONE, 3) + P('M' + (x - w / 2 - 6) + ' ' + (base - h) + 'L' + x + ' ' + (base - h - w * 0.82) + 'L' + (x + w / 2 + 6) + ' ' + (base - h) + 'Z', ROOF, 3), i;
    for (i = 0; i < 3; i++) o += R(x - w / 2 + 5 + i * (w - 10) / 3 + 1, base - h + 9, (w - 10) / 3 - 3, h - 16, STONE2, 2, 6);
    return o + L('M' + x + ' ' + (base - h - w * 0.82) + 'v-14M' + (x - 5) + ' ' + (base - h - w * 0.82 - 9) + 'h10', K.ink(), 3);
  }
  function monastery(x, y, s) {
    var o = P('M-136 0L-112 -74L-92 -96H96L106 -72L130 -56L138 0Z', ROCK, 3) + L('M-80 -90l10 40l-8 26M60 -88l-12 46M100 -60l-6 30M-20 -70l6 30', K.ink(), 2.4);
    o += E(-110, -14, 26, 17, LEAF, 3) + E(108, -14, 28, 18, LEAF, 3) + E(20, -8, 30, 13, LEAF, 3);
    o += church(-50, 76, -96, 56) + dome(-50, 44, -152 + 6, 40) + church(46, 92, -96, 66) + dome(46, 52, -166 + 8, 38);
    o += R(-62, -126, 22, 30, ROOF, 3, 11) + R(34, -132, 24, 36, ROOF, 3, 12) + C(46, -146, 6, STONE2, 2) + L('M12 -112h14M66 -112h12M-82 -110h10', STONE2, 4);
    return G(x, y, s, o);
  }
  function apricot(x, y, r) {
    return C(x, y, r, APRI, 3) + E(x + r * 0.45, y + r * 0.3, r * 0.35, r * 0.4, APRI2) + L('M' + x + ' ' + (y - r) + 'q' + (-r * 0.4) + ' ' + r * 0.5 + ' 0 ' + r * 0.8, APRI2, 2.6);
  }
  function apricots(x, y, s) {
    var o = apricot(-22, -44, 17) + apricot(22, -44, 17) + apricot(0, -60, 18) + P('M2 -78Q16 -96 36 -84Q22 -70 2 -78Z', LEAF, 2.6);
    o += P('M-44 -36H44Q40 -2 20 0H-20Q-40 -2 -44 -36Z', '#7C9ED9', 3) + L('M-40 -28H40', W, 4);
    return G(x, y, s, o + H.face(0, -14, 0.8));
  }
  function pomegranate(x, y, s) {
    var o = P('M-10 -66L-16 -84L-5 -76L0 -88L6 -76L17 -83L11 -66Z', RED, 3) + C(0, -36, 36, RED, 3) + E(-18, -52, 8, 6, '#F28A93') + E(-5, -2, 9, 4, LEAF, 2);
    return G(x, y, s, o + H.face(0, -34, 1.2));
  }
  // a mouse asleep under a sheet of flat bread
  function mouse(x, y, s) {
    var o = E(0, -7, 48, 9, '#7C9ED9', 3) + C(10, -56, 13, MOUSE, 3) + C(10, -56, 7, PINK) + C(40, -50, 13, MOUSE, 3) + C(40, -50, 7, PINK) + E(24, -32, 22, 21, MOUSE, 3);
    o += L('M15 -36q5 5 10 0M30 -34q5 5 10 0', K.ink(), 2.6) + C(30, -24, 4, PINK, 2) + E(14, -26, 4, 3, '#FF8E9E') + E(42, -23, 4, 3, '#FF8E9E');
    o += P('M-46 -10Q-48 -36 -22 -38Q0 -40 10 -22Q28 -14 44 -18Q48 -6 36 -4H-36Z', BREAD, 3) + C(-30, -24, 3.5, CRUST) + C(-12, -14, 4.5, CRUST) + C(-10, -30, 3, CRUST) + C(14, -11, 3.5, CRUST);
    o += K.live('wag', L('M40 -66h9l-9 10h9M52 -82h11l-11 12h11', K.ink(), 3));
    return G(x, y, s, o);
  }
  function fish(x, y, s) {
    var o = L('M-46 -4q11 -9 23 0t23 0t23 0t23 0', '#2A8FC9', 5);
    o += K.live('wag', P('M-28 -40L-50 -62Q-44 -40 -50 -20Z', FISH, 3)) + P('M-6 -62Q10 -82 22 -60Z', ORANGE, 2.6) + E(6, -40, 38, 24, FISH, 3) + L('M-12 -56q10 16 0 32', W, 3);
    o += C(-22, -40, 3, ORANGE) + C(-4, -30, 3, ORANGE) + C(-2, -48, 3, ORANGE) + H.eye(18, -46, 6) + H.eye(33, -46, 6) + L('M22 -32q8 7 16 0', K.ink(), 2.6) + E(15, -33, 4, 3, '#FF8E9E');
    return G(x, y, s, o);
  }
  function stork() {
    var s = L('M-10 24L-18 42h12M8 24L6 44h13', ORANGE, 5);
    s += K.live('flap', P('M-12 -2C-40 -40 -68 -30 -66 -8C-56 -14 -54 -4 -46 -6C-46 6 -32 4 -16 14Z', '#3E3656', 3.5));
    s += P('M-30 2L-52 22L-24 20Z', '#3E3656', 3) + E(-4, 10, 33, 21, W, 3.5) + P('M10 6Q10 -26 20 -34L40 -24Q28 -12 30 8Z', W, 3.5);
    s += C(30, -32, 21, W, 3.5) + H.eye(25, -37, 6.5) + H.eye(40, -37, 6.5) + P('M38 -28L68 -16Q50 -16 34 -20Z', ORANGE, 3) + E(20, -26, 5, 3.5, '#FF8E9E');
    s += L('M-18 8q12 12 30 2', '#D9D4E6', 3) + E(52, -6, 9, 9, APRI, 2.6) + P('M54 -16q10 -8 14 0q-8 6 -14 0Z', LEAF, 2);
    return s;
  }

  return {
    id: 'armenia', name: 'Armenia', sky: '#FFE0B8', line: '#F9CD98', ground: '#E9C97E', ground2: '#A9B75C', house: '#FFF3E4',
    accent: '#B0473F', accent2: '#EC9A6B', ink: INK, wallInk: INK, boardA: '#FFF9F2', boardB: '#FBEEDF',
    monument: monastery, props: [apricots, pomegranate, mouse, fish],
    sky2: function () {
      // a little cabin riding the long ropeway over the gorge
      var cab = K.live('wag', L('M700 232v26', K.ink(), 4) + R(672, 256, 58, 40, '#E5594F', 3, 10) + R(680, 263, 18, 15, '#CBEAF8', 2, 4) + R(704, 263, 18, 15, '#CBEAF8', 2, 4));
      return H.sun(1085, 110, 42) + H.cloud(300, 130, 1.1) + H.cloud(870, 210, 0.8) + L('M-20 170L1220 300', K.ink(), 3) + cab +
        H.hill(300, 710, 560, 230, '#C9A184') + H.hill(720, 710, 600, 180, '#BE9478') + H.hill(960, 710, 500, 240, '#C9A184') +
        H.hill(420, 710, 520, 100, '#A9B75C') + H.hill(850, 710, 560, 90, '#9BAE55');
    },
    pet: { move: 'fly', draw: stork }
  };
});
