/* Colombia: the great rock of Guatape with its stairs, a tall wax palm, a painted country bus, coffee, a sleepy sloth and a toucan for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2E2440', W = '#FFFFFF', ROCK = '#A9A29C', ROCK2 = '#8B837E', GREEN = '#4C9F55', GREEN2 = '#2F7D4A',
    RED = '#E0524A', ORANGE = '#F6962E', YEL = '#FFD83D', BLUE = '#3A78C9', WOOD = '#A9713F', SACK = '#D9B47C', PINK = '#E8679E';

  function rock(x, y, s) {
    var o = P('M-112 0Q-118 -90 -84 -168Q-62 -228 -6 -236Q58 -244 84 -186Q114 -110 112 0Z', ROCK, 3);
    o += L('M-70 -150q-14 60 -10 120M58 -170q20 50 22 110M-34 -200q-6 30 -4 56', ROCK2, 6);
    // the stairs zigzag up a crack
    o += P('M-6 -232L14 -232L26 -6L-18 -6Z', ROCK2, 2.4) + L('M-10 -10L20 -36L-6 -62L18 -90L-4 -116L17 -142L-2 -168L14 -194L0 -214L8 -232', W, 5);
    o += R(-20, -258, 36, 24, W, 3) + P('M-26 -258L-2 -278L22 -258Z', RED, 3) + R(-9, -250, 14, 14, BLUE, 2.4);
    o += E(-96, -8, 34, 20, GREEN, 3) + E(-56, -2, 30, 15, GREEN2, 3) + E(94, -8, 36, 22, GREEN, 3) + E(56, -1, 28, 14, GREEN2, 3) + H.face(-52, -102, 1);
    return G(x, y, s, o);
  }
  function waxPalm(x, y, s) {
    var leaf = 'M0 -80Q-20 -100 -36 -70Q-16 -84 0 -78Q-26 -76 -24 -58Q-8 -74 0 -76Q20 -100 36 -70Q16 -84 0 -78Q26 -76 24 -58Q8 -74 0 -80Q8 -90 0 -100Q-8 -90 0 -80Z';
    return G(x, y, s, P('M-5 0L-3 -78H3L5 0Z', '#E8E4D8', 3) + L('M-4 -16h8M-4 -32h8M-3 -48h6M-3 -64h6', K.ink(), 2) + K.live('wag', P(leaf, GREEN, 3)) +
      E(-22, -3, 17, 9, GREEN2, 2.4) + E(22, -3, 17, 9, GREEN2, 2.4));
  }
  function bus(x, y, s) {
    var o = R(-48, -62, 96, 48, YEL, 3, 6) + R(-48, -34, 96, 12, RED, 2.4) + R(-48, -22, 96, 9, BLUE, 2.4), i;
    for (i = 0; i < 3; i++) o += R(-40 + i * 23, -54, 17, 17, '#DDF4F6', 2.4, 3);
    o += H.eye(34, -48, 6) + L('M30 -38q6 5 12 0', K.ink(), 2.4) + R(-40, -74, 24, 12, PINK, 2.4, 4) + C(-2, -70, 9, ORANGE, 2.4) + R(10, -76, 22, 14, GREEN, 2.4, 3);
    return G(x, y, s, o + C(-28, -12, 12, INK, 3) + C(-28, -12, 4, W) + C(28, -12, 12, INK, 3) + C(28, -12, 4, W));
  }
  function coffee(x, y, s) {
    return G(x, y, s, P('M-32 0Q-42 -34 -22 -52L-28 -62H16L10 -52Q30 -34 20 0Z', SACK, 3) + L('M-24 -52H12', WOOD, 5) + H.face(-6, -28, 0.9) +
      E(26, -5, 20, 6, W, 2.6) + P('M14 -28H40Q40 -6 27 -6Q14 -6 14 -28Z', RED, 3) + L('M40 -24q10 2 0 12', K.ink(), 3.5) + K.live('wag', L('M22 -34q-6 -8 0 -14M32 -34q-6 -8 0 -14', ROCK2, 3)));
  }
  function sloth(x, y, s) {
    var F = '#B49A78', F2 = '#F1E2C4';
    return G(x, y, s, P('M28 0L34 -86H46L48 0Z', WOOD, 3) + L('M44 -84H-42', WOOD, 8) + E(-44, -84, 12, 7, GREEN, 2.4) + E(52, -88, 13, 9, GREEN, 2.4) +
      L('M-20 -82Q-26 -58 -12 -48M14 -82Q20 -58 8 -48', K.ink(), 13) + L('M-20 -82Q-26 -58 -12 -48M14 -82Q20 -58 8 -48', F, 8) +
      E(-3, -34, 22, 24, F, 3) + C(-3, -52, 18, F, 3) + E(-3, -51, 14, 11, F2) + E(-10, -54, 6, 4, WOOD) + E(4, -54, 6, 4, WOOD) +
      L('M-13 -54h6M1 -54h6', K.ink(), 2.4) + L('M-8 -45q5 4 10 0', K.ink(), 2.4) +
      // it dozes over its arepa
      E(-3, -27, 14, 9, '#FFE29A', 3) + L('M-8 -29h4M0 -24h5', WOOD, 2.4) + L('M-36 -62h10l-10 12h10', BLUE, 3));
  }
  function toucan() {
    var B = '#2B2B3A', s = P('M-22 20L-52 46L-30 46L-12 30Z', B, 3.5);
    s += E(-8, 8, 30, 32, B, 3.5) + C(0, -20, 24, B, 3.5) + E(4, -2, 19, 20, YEL, 3);
    s += K.live('flap', P('M-18 -4Q-58 -22 -66 8Q-52 8 -50 20Q-34 24 -16 16Z', '#3D3D55', 3.5));
    s += P('M14 -34Q62 -42 66 -4Q48 -16 16 -10Z', ORANGE, 3.5) + P('M17 -22Q42 -26 62 -12Q46 -18 17 -15Z', YEL) + P('M54 -30Q66 -22 66 -4Q58 -14 50 -17Z', RED, 2.4);
    s += C(6, -24, 11, '#7FD6C2', 2.4) + H.eye(6, -24, 8) + E(-4, -10, 5, 3.5, '#FF8E9E');
    s += L('M-14 39v8M4 39v8', ORANGE, 5);
    return s;
  }

  return {
    id: 'colombia', name: 'Colombia', sky: '#AEE0EE', line: '#97D2E3', ground: '#EFD9A2', ground2: '#86BD62', house: '#FFF7EA',
    accent: GREEN2, accent2: ORANGE, ink: INK, wallInk: INK, boardA: '#F6FBF4', boardB: '#E7F4E3',
    monument: rock, props: [waxPalm, bus, coffee, sloth],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(320, 130, 1.1) + H.cloud(830, 180, 0.85) +
        H.hill(160, 710, 520, 250, '#8CC47A') + H.hill(520, 710, 460, 180, '#A5D28A') + H.hill(880, 710, 540, 270, '#8CC47A') +
        P('M-20 660Q300 620 600 660T1220 650V720H-20Z', '#4FB7CE', 3) + L('M360 674h50M720 668h60', W, 4);
    },
    pet: { move: 'fly', draw: toucan }
  };
});
