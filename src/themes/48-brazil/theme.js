/* Brazil: Sugarloaf mountain with its cable car, a coconut, a drum, a football, a palm and a toucan. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#12344D', W = '#FFFFFF', ROCK = '#B98763', ROCK2 = '#9C6B4C', GREEN = '#3FA85A', GREEN2 = '#7CC94E', YEL = '#FFD83D', RED = '#F0574A', BLUE = '#3C78D8', SEA = '#35B6D6', BLACK = '#2B2B3A';
  function monument(x, y, s) {
    var o = P('M-4 0C4 -90 24 -232 62 -236C104 -236 108 -90 130 0Z', ROCK, 3.5) + L('M56 -210q-14 60 -18 150M86 -190q8 60 16 130', ROCK2, 7);
    o += P('M-130 0C-112 -70 -90 -112 -60 -110C-22 -108 -6 -50 24 0Z', ROCK2, 3.5) + P('M-130 0Q-112 -52 -84 -40Q-62 -68 -40 -38Q-6 -56 6 -22Q34 -46 56 -20Q84 -50 102 -22Q122 -34 130 0Z', GREEN, 3.5) + P('M28 -214Q40 -244 66 -236Q92 -246 98 -212Q78 -226 62 -214Q46 -228 28 -214Z', GREEN, 3);
    // the cable car
    o += L('M-62 -110L56 -234', K.ink(), 3.5) + G(-10, -164, 1, L('M0 0v12', K.ink(), 4) + R(-25, 12, 50, 36, YEL, 3, 11) + R(-19, 18, 38, 15, '#D9F4FB', 2.4, 4) + H.face(0, 27, 0.55) + L('M-23 40h46', RED, 4));
    return G(x, y, s, o);
  }
  function coconut(x, y, s) {
    return G(x, y, s, L('M10 -58L28 -92h14', K.ink(), 10) + L('M10 -58L28 -92h14', RED, 5) + C(0, -34, 34, '#8FC652', 3) + E(2, -62, 18, 7, W, 3) + H.face(0, -32, 1.1) + L('M-26 -52l-8 -14', K.ink(), 2.5) + P('M-54 -68Q-34 -90 -16 -68Z', YEL, 2.8));
  }
  function drum(x, y, s) {
    return G(x, y, s, P('M-34 -58H34V-12Q0 4 -34 -12Z', RED, 3) + L('M-34 -52L-20 -12L-6 -50L8 -10L22 -50L34 -14', W, 3.5) + E(0, -58, 34, 11, '#FFF0D2', 3) + C(0, -30, 19, YEL, 3) + H.face(0, -30, 0.8) + L('M-40 -88L-14 -62M40 -88L14 -62', K.ink(), 5) + C(-40, -88, 6, '#C98A52', 2.6) + C(40, -88, 6, '#C98A52', 2.6));
  }
  function ball(x, y, s) {
    return G(x, y, s, C(0, -34, 33, W, 3) + P('M-9 -66L9 -66L4 -55H-4ZM-32 -40L-22 -45L-18 -33L-27 -25ZM32 -40L22 -45L18 -33L27 -25ZM-12 -3L-9 -13H9L12 -3Z', BLACK, 2.4) + H.face(0, -37, 1) + L('M-42 -12h-12M-42 -26h-16M-40 -40h-10', K.ink(), 3));
  }
  function palm(x, y, s) { return H.palm(x, y, s * 0.85); }
  function maraca(x, y, a, col) { return G(x, y, 1, K.live('wag', L('M0 0V20', K.ink(), 8) + L('M0 0V19', '#C98A52', 4) + E(0, -8, 11, 13, col, 3) + L('M-10 -9h20', W, 3.5)), a); }
  function toucan() {
    var s = maraca(-40, -6, -30, RED);
    s += K.live('flap', P('M-18 -2C-50 -14 -58 4 -52 20C-36 10 -30 22 -12 18Z', BLACK, 3.5));
    s += P('M-22 26L-40 48L-14 40Z', BLACK, 3.5) + E(-6, 4, 27, 34, BLACK, 3.5) + P('M-8 -24Q22 -28 20 4Q18 24 -2 22Q-18 4 -8 -24Z', W, 3) + E(4, 26, 14, 7, RED);
    s += P('M8 -28Q40 -46 62 -20Q66 -8 58 -6Q54 -14 44 -14Q26 -2 8 -8Z', '#FFA51F', 3.5) + P('M22 -35Q46 -40 58 -24Q40 -26 22 -22Z', YEL) + P('M50 -30Q66 -18 58 -6Q54 -14 46 -14Z', RED, 2.6) + L('M10 -15Q30 -12 46 -15', K.ink(), 2.4);
    s += C(2, -23, 12, '#5FD0E8', 3) + H.eye(3, -23, 8) + E(-6, -8, 5, 3.5, '#FF8E9E') + L('M-10 -38q2 -12 12 -14M-4 -37q6 -9 14 -8', K.ink(), 4);
    s += maraca(32, 14, 35, GREEN2) + E(32, 17, 8, 6, BLACK, 2.4) + L('M-10 38v9M4 38v9', '#6D8398', 5);
    return s;
  }
  return {
    id: 'brazil', name: 'Brazil', sky: '#72DDB4', line: '#62CFA6', ground: '#FBE29A', ground2: '#E7C266', house: '#FFF6DE',
    accent: GREEN, accent2: BLUE, ink: INK, wallInk: INK, boardA: '#F2FCF7', boardB: '#E0F6EC',
    monument: monument, props: [coconut, drum, ball, palm],
    sky2: function () { return H.sun(1090, 115, 44) + H.cloud(330, 140, 1.1) + H.cloud(850, 210, 0.8) + P('M-20 648q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M430 670h50M690 664h60', W, 4); },
    pet: { move: 'fly', draw: toucan }
  };
});
