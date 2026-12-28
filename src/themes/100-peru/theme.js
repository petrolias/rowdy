/* Peru: the old stone town high in the mountains, a purple maize cob, a sack of potatoes, a reed boat, a bear tangled in wool, and a llama for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2E2344', W = '#FFFFFF', PEAK = '#4F8E62', PEAK2 = '#74AD6E', STONE = '#DCD3C0', STONE2 = '#B4A995', PURPLE = '#7A4A9E',
    LEAF = '#7FB84E', SACK = '#D9AE72', SPUD = '#E9C27E', REED = '#E3B341', REED2 = '#B9852C', RED = '#DE4A52', TEAL = '#1FA3A8', YEL = '#FFD83D',
    BEAR = '#4A3A4E', MUZ = '#F0D9B0', WOOL = '#FFF1DC';

  // green terraces and little stone houses under a tall pointed peak
  function town(x, y, s) {
    var o = P('M-70 -60C-30 -100 -10 -250 26 -256C62 -250 62 -130 112 -40L40 -20Z', PEAK, 3) + L('M16 -210q12 14 24 6M-6 -150q18 14 40 4', PEAK2, 6), i, w;
    o += P('M-134 0C-126 -70 -104 -138 -82 -146C-62 -138 -46 -80 -26 -40L0 0Z', PEAK2, 3) + P('M70 0C84 -50 96 -96 112 -100C124 -90 130 -40 134 0Z', PEAK2, 3);
    for (i = 0; i < 4; i++) {
      w = 124 - i * 18;
      o += R(-w, -24 - i * 22, w * 2, 24, STONE2, 3) + R(-w, -28 - i * 22, w * 2, 9, LEAF, 2.4, 3);
    }
    function house(hx, hy) {
      return R(hx - 18, hy - 24, 36, 24, STONE, 3) + P('M' + (hx - 22) + ' ' + (hy - 24) + 'L' + hx + ' ' + (hy - 46) + 'L' + (hx + 22) + ' ' + (hy - 24) + 'Z', STONE, 3) + P('M' + (hx - 7) + ' ' + hy + 'l2 -14h10l2 14Z', INK, 1.6);
    }
    return G(x, y, s, o + house(-42, -94) + house(2, -94) + house(46, -94) + L('M-12 -2l8 -88M8 -2l4 -88', K.ink(), 2));
  }
  function maize(x, y, s) {
    var o = P('M-17 -20C-22 -100 22 -100 17 -20Z', PURPLE, 3), i, j;
    for (j = 0; j < 4; j++) for (i = 0; i < 3; i++) if (j !== 2 && j !== 1) o += C(-9 + i * 9, -72 + j * 14, 3.5, j === 0 && i === 1 ? YEL : '#A877CC');
    o += H.face(0, -52, 0.7);
    return G(x, y, s, o + P('M0 0C-30 -6 -36 -34 -34 -62C-18 -48 -8 -30 0 -18C8 -30 18 -48 34 -62C36 -34 30 -6 0 0Z', LEAF, 3) + L('M-8 -8Q-22 -22 -27 -42M8 -8Q22 -22 27 -42', '#5E9438', 2.6));
  }
  // many kinds of potato in one sack
  function potatoes(x, y, s) {
    return G(x, y, s, E(-18, -52, 17, 13, SPUD, 3) + E(20, -52, 17, 13, '#C9574F', 3) + E(2, -64, 18, 15, PURPLE, 3) + H.face(2, -65, 0.55) + H.face(-22, -54, 0.45) +
      P('M-36 -48H36C50 -20 44 0 26 0H-26C-44 0 -50 -20 -36 -48Z', SACK, 3) + R(-40, -52, 80, 11, SACK, 3, 5) + L('M-34 -28q9 7 17 0t17 0t17 0t17 0', RED, 4) + L('M-30 -16q8 6 15 0t15 0t15 0t15 0', TEAL, 4) +
      E(46, -8, 12, 9, SPUD, 2.6));
  }
  function reedboat(x, y, s) {
    return G(x, y, s, L('M2 -28V-84', K.ink(), 4) + P('M5 -82Q42 -64 34 -36H5Z', REED, 3) + L('M8 -68q14 4 24 2M8 -52h26', REED2, 3) +
      P('M-58 -52Q-42 -28 0 -28Q42 -28 58 -52Q56 -10 26 -4H-26Q-56 -10 -58 -52Z', REED, 3) + L('M-48 -30Q0 -10 48 -30M-38 -14Q0 -2 38 -14', REED2, 3) + L('M-30 -28v22M30 -28v22', RED, 4) + H.eye(16, -20, 5) +
      L('M-50 -1q12 -9 25 0t25 0t25 0t25 0', '#2AA7C9', 5));
  }
  // a spectacled bear who tried to knit
  function bear(x, y, s) {
    return G(x - 6 * s, y, s * 0.76, E(-18, -5, 13, 8, BEAR, 3) + E(18, -5, 13, 8, BEAR, 3) + E(0, -28, 29, 26, BEAR, 3) + C(-20, -76, 10, BEAR, 3) + C(20, -76, 10, BEAR, 3) + C(0, -58, 27, BEAR, 3) +
      C(-10, -63, 10, MUZ, 2) + C(11, -63, 10, MUZ, 2) + H.eye(-10, -63, 6) + H.eye(11, -63, 6) + E(0, -47, 13, 9, MUZ, 2.4) + E(0, -51, 5, 3.5, INK) + L('M-5 -44q5 4 10 0', K.ink(), 2.4) +
      L('M-30 -38Q0 -18 30 -36M-28 -22Q2 -34 28 -16M-22 -12Q4 -4 26 -28M14 -78Q34 -70 26 -52M30 -14Q42 2 46 -8', RED, 4) + C(46, -18, 13, RED, 3) + L('M38 -24q10 2 14 12M36 -15q8 1 11 7', '#A82E3C', 2.4) +
      L('M-34 -54L-12 -26M-44 -40L-6 -36', '#8A5A33', 4));
  }
  function llama() {
    var s = K.live('wag', E(-42, 0, 10, 13, WOOL, 3.5));
    s += L('M-28 22v24M-12 24v22M8 24v22M20 22v24', K.ink(), 13) + L('M-28 22v22M-12 24v20M8 24v20M20 22v22', WOOL, 7);
    s += P('M-40 8C-44 -14 -20 -18 -4 -14C0 -30 4 -40 6 -46H34C36 -24 34 -10 30 8C34 38 -36 38 -40 8Z', WOOL, 3.5);
    s += P('M6 -54L2 -78Q16 -74 18 -56ZM28 -56L38 -78Q46 -66 38 -50Z', WOOL, 3) + L('M7 -70l5 12M37 -70l-4 12', '#F6A8B8', 4);
    s += E(22, -42, 23, 20, WOOL, 3.5) + H.eye(13, -48, 6.5) + H.eye(32, -48, 6.5) + E(24, -32, 13, 10, '#F5D3B8', 2.6) + L('M24 -35v5M19 -28q5 4 10 0', K.ink(), 2.4) + E(5, -36, 5, 3.5, '#FF8E9E') + E(42, -36, 5, 3.5, '#FF8E9E');
    // a woven blanket and two tassels
    s += P('M-30 -12H0L2 20H-32Z', RED, 3) + L('M-29 -2H0', YEL, 4) + L('M-30 9H1', TEAL, 4) + C(3, -68, 4.5, RED, 2) + C(40, -66, 4.5, TEAL, 2);
    return s;
  }

  return {
    id: 'peru', name: 'Peru', sky: '#B5E0F2', line: '#A0D2E8', ground: '#EAD9A8', ground2: '#96B864', house: '#FFF8EA',
    accent: RED, accent2: TEAL, ink: INK, wallInk: INK, boardA: '#FCF8F2', boardB: '#F4ECDF',
    monument: town, props: [maize, potatoes, reedboat, bear],
    sky2: function () {
      var s = H.sun(1090, 112, 40) + H.cloud(300, 150, 1.1) + H.cloud(860, 190, 0.8);
      s += P('M160 700L330 470L430 610L540 500L720 700Z', '#A7BBD8', 3) + P('M296 516L330 470L362 514L344 506L332 524L316 506Z', W, 2.6);
      return s + H.hill(420, 716, 520, 140, '#A9CB7C') + H.cloud(600, 560, 0.7);
    },
    pet: { move: 'hop', draw: function () { return G(1, 10, 0.86, llama()); } }
  };
});
