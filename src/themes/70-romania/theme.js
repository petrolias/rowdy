/* Romania: a fairytale castle in the Carpathians, painted eggs, a carved wooden gate, a haystack, a bear with honey, and a pelican for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2E2A3C', W = '#FFFFFF', WALL = '#FFF2D8', WOOD = '#9B643C', WOOD2 = '#C98F5A', ROOF = '#5C7590',
    RED = '#D94F45', YEL = '#FFD83D', GREEN = '#4E9A5C', HAY = '#EBC45A', BEAR = '#B07A4A', PINK = '#FFB7A8';

  function spire(x, base, w, h) {
    return P('M' + (x - w / 2) + ' ' + base + 'Q' + (x - 5) + ' ' + (base - h * 0.4) + ' ' + x + ' ' + (base - h) + 'Q' + (x + 5) + ' ' + (base - h * 0.4) + ' ' + (x + w / 2) + ' ' + base + 'Z', ROOF, 3) + C(x, base - h - 3, 4, YEL, 2);
  }
  function win(x, y) { return P('M' + (x - 7) + ' ' + y + 'v-13a7 7 0 0 1 14 0v13Z', '#8FB8D8', 2.4); }
  function pine(x, y, s) {
    return G(x, y, s, R(-5, -12, 10, 12, WOOD, 2.4) + P('M0 -92L22 -58H10L28 -34H14L32 -10H-32L-14 -34H-28L-10 -58H-22Z', GREEN, 3));
  }
  function castle(x, y, s) {
    var o = pine(-112, -6, 1.3) + pine(114, -6, 1.2);
    o += R(-96, -122, 44, 122, WALL, 3) + spire(-74, -122, 58, 78) + R(56, -144, 40, 144, WALL, 3) + spire(76, -144, 54, 96);
    o += R(-52, -100, 108, 100, WALL, 3) + P('M-60 -100L-26 -160L8 -100Z', WALL, 3) + L('M-60 -100L-26 -160L8 -100', WOOD, 7) + L('M-26 -150v50M-44 -118l36 0M-40 -100l14 -18l14 18', WOOD, 3.5);
    o += P('M2 -100L14 -138H48L60 -100Z', ROOF, 3) + R(18, -180, 24, 44, WALL, 3) + spire(30, -180, 38, 56);
    o += win(-74, -84) + win(-74, -44) + win(76, -104) + win(76, -62) + win(30, -150) + win(-32, -62) + win(0, -62) + win(34, -62);
    o += L('M-52 -50H56M-52 -50l16 -48M8 -50l24 -48M56 -50l-10 -48', WOOD, 3.5) + P('M-12 0v-20a14 14 0 0 1 28 0v20Z', WOOD, 3) + R(-126, -8, 252, 10, '#B9B3AA', 3, 3);
    return G(x, y, s, o);
  }
  function eggs(x, y, s) {
    function egg(dx, dy, col, rot) {
      return G(dx, dy, 1, P('M0 -26C14 -26 20 -6 18 6C16 26 -16 26 -18 6C-20 -6 -14 -26 0 -26Z', col, 3) + L('M-17 -2l6 -7l6 7l5 -7l6 7l6 -7l6 7', W, 3) + L('M-15 9H15', YEL, 3.5), rot);
    }
    return G(x, y, s, L('M-38 -34C-36 -92 36 -92 38 -34', K.ink(), 10) + L('M-38 -34C-36 -92 36 -92 38 -34', WOOD2, 5) + egg(-24, -42, RED, -14) + egg(24, -42, GREEN, 14) + egg(0, -46, '#4E78C4', 0) +
      P('M-42 -34H42L32 0H-32Z', WOOD2, 3) + L('M-38 -22H38M-35 -11H35M-20 -32v30M0 -32v30M20 -32v30', WOOD, 2.6));
  }
  function gate(x, y, s) {
    var o = R(-40, -64, 16, 64, WOOD2, 3) + R(24, -64, 16, 64, WOOD2, 3) + R(-46, -76, 92, 15, WOOD2, 3) + P('M-54 -75L-36 -94H36L54 -75Z', RED, 3), i;
    for (i = 0; i < 3; i++) o += C(-32, -50 + i * 18, 4.5, WOOD, 2) + C(32, -50 + i * 18, 4.5, WOOD, 2);
    o += C(0, -68, 5, YEL, 2) + L('M-20 -68l8 -4l-8 -4M20 -68l-8 -4l8 -4', WOOD, 2.4) + L('M-30 -84H30', PINK, 3);
    return G(x, y, s, o);
  }
  // a bear asleep against a haystack, hugging a honey pot
  function bear(x, y, s) {
    var o = L('M-14 -92V0', WOOD, 6) + P('M-60 0C-58 -40 -38 -80 -14 -84C10 -80 30 -40 32 0Z', HAY, 3) + L('M-42 -20l8 -14M-24 -48l5 -16M2 -46l6 14M-4 -16l4 -12', '#B98F2E', 3);
    o += C(2, -54, 8, BEAR, 3) + C(34, -54, 8, BEAR, 3) + E(20, -16, 26, 17, BEAR, 3) + C(18, -40, 19, BEAR, 3) + E(18, -33, 10, 7, '#F1D3A8', 2.4) + E(18, -36, 4.5, 3, INK) +
      L('M7 -44q4 4 8 0M22 -44q4 4 8 0', INK, 2.6) + E(6, -35, 4, 3, PINK) + E(31, -35, 4, 3, PINK) +
      P('M26 -24H48Q56 -10 47 0H27Q18 -10 26 -24Z', '#E07A45', 3) + R(24, -29, 26, 7, YEL, 2.6, 3) + E(20, -12, 8, 6, BEAR, 2.6) + E(10, 0, 10, 5, BEAR, 2.6);
    return G(x - 12 * s, y, s, o);
  }
  function pelican() {
    var s = L('M-12 28v12h-8M8 28v12h-8', '#F6962E', 5);
    s += P('M-30 -2L-60 -14L-50 4L-60 14L-28 18Z', W, 3);
    s += E(-8, 8, 36, 26, W, 3.5);
    s += P('M2 -2Q2 -30 14 -40L36 -26Q22 -12 28 6Z', W, 3);
    s += C(22, -34, 19, W, 3.5) + L('M14 -52q-6 -10 -16 -8M19 -53q0 -10 -9 -13', K.ink(), 3);
    s += P('M34 -36L66 -20Q62 -12 54 -14Q46 4 30 -10Q28 -22 34 -36Z', '#F9B93E', 3) + L('M35 -29L63 -18', K.ink(), 2.4);
    s += H.eye(24, -39, 7) + E(20, -26, 5, 3.5, '#FF8E9E');
    s += K.live('flap', P('M-18 -4C-46 -36 -62 -16 -48 6C-40 2 -36 18 -22 12C-18 24 2 20 4 6C2 -4 -6 -8 -18 -4Z', '#E3E9F2', 3.5));
    return s;
  }

  return {
    id: 'romania', name: 'Romania', sky: '#B9DDF5', line: '#A2CEEB', ground: '#CFE3A0', ground2: '#94B863', house: '#FFF6E4',
    accent: '#3F6FB5', accent2: '#E7A93B', ink: INK, wallInk: INK, boardA: '#F4F8FC', boardB: '#E5EEF7',
    monument: castle, props: [eggs, gate, pine, bear],
    sky2: function () {
      function peak(x, w, h) {
        var top = 720 - h;
        return P('M' + (x - w / 2) + ' 720L' + x + ' ' + top + 'L' + (x + w / 2) + ' 720Z', '#8FA6C4', 3) +
          P('M' + (x - w * 0.11) + ' ' + (top + h * 0.22) + 'L' + x + ' ' + top + 'L' + (x + w * 0.11) + ' ' + (top + h * 0.22) + 'l-' + w * 0.06 + ' -10l-' + w * 0.05 + ' 12l-' + w * 0.06 + ' -12Z', W, 2.6);
      }
      return H.sun(1090, 110, 40) + H.cloud(330, 130, 1.1) + H.cloud(800, 100, 0.8) + peak(200, 520, 330) + peak(560, 460, 250) + peak(930, 560, 360) +
        H.hill(330, 720, 500, 130, '#6FA36A') + H.hill(820, 720, 560, 110, '#7FB071');
    },
    pet: { move: 'fly', draw: function () { return G(-3, 7, 0.88, pelican()); } }
  };
});
