/* Bosnia and Herzegovina: the old stone bridge over a green river, a copper coffee pot, a coiled pie, waterfalls, a duck in a swim ring ready to dive, and a kingfisher for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#14343C', W = '#FFFFFF', STONE = '#F1E3C2', STONE2 = '#CFB98C', ROOF = '#8C7B6E', RIVER = '#23A58E', GREEN = '#5E9E52',
    COPPER = '#D98046', PIE = '#EBAE58', PINK = '#FF8E9E', BLUE = '#1E8FD0', ORANGE = '#F6913A', YEL = '#FFD83D';

  function tower(x) {
    return R(x - 24, -138, 48, 138, STONE, 3) + P('M' + (x - 31) + ' -138L' + x + ' -176L' + (x + 31) + ' -138Z', ROOF, 3) + R(x - 7, -122, 14, 20, '#7FB8D8', 2.6) + L('M' + (x - 16) + ' -84h16M' + x + ' -40h16', STONE2, 4);
  }
  function bridge(x, y, s) {
    var o = tower(-106) + tower(106), i;
    // one high arch, with a road that climbs to the middle
    o += P('M-92 0V-70L0 -150L92 -70V0H74Q68 -108 0 -112Q-68 -108 -74 0Z', STONE, 3) + L('M-92 -82L0 -162L92 -82', K.ink(), 3);
    for (i = -3; i <= 3; i++) o += L('M' + (i * 26) + ' ' + (-150 + Math.abs(i) * 22.6) + 'v-13', K.ink(), 3);
    o += L('M-60 -76l8 7M60 -76l-8 7M-36 -100l5 9M36 -100l-5 9', STONE2, 4) + H.face(0, -131, 0.8) + C(-84, -10, 18, GREEN, 3) + C(86, -8, 16, GREEN, 3);
    return G(x, y, s, o + L('M-130 -3q13 -10 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0', RIVER, 8));
  }
  // a copper coffee pot and a little cup on a tray
  function pot(x, y, s) {
    var o = E(0, -5, 40, 7, '#C9D0D6', 3) + L('M-20 -44L-42 -66', K.ink(), 10) + L('M-20 -44L-42 -66', COPPER, 5);
    o += P('M-24 -8Q-28 -26 -14 -40V-58L-20 -66H14L8 -58V-40Q22 -26 18 -8Z', COPPER, 3) + L('M-20 -20h36', '#FFD9A8', 3) + H.face(-3, -30, 0.7);
    o += P('M20 -26H38Q36 -8 29 -8Q22 -8 20 -26Z', W, 2.6) + L('M22 -20h14', BLUE, 3) + L('M29 -34q-6 -7 0 -13t0 -13', W, 4);
    return G(x, y, s, o);
  }
  // a round pie, rolled into a coil
  function pie(x, y, s) {
    var o = E(0, -12, 42, 13, '#C9D0D6', 3) + P('M-38 -16Q-40 -64 0 -64Q40 -64 38 -16Q0 2 -38 -16Z', PIE, 3);
    o += L('M-30 -24Q-32 -56 2 -56Q32 -54 28 -30Q24 -14 -2 -16Q-22 -20 -18 -38Q-12 -48 4 -46Q18 -42 14 -32', '#B9772F', 3.5);
    return G(x, y, s, o + H.face(-1, -30, 0.65));
  }
  function falls(x, y, s) {
    var o = P('M-40 0V-58Q-20 -74 0 -62Q22 -76 40 -58V0Z', '#8C97A6', 3) + P('M-24 -64Q0 -70 24 -64L30 -6H-30Z', '#8FD8E8', 3) + L('M-12 -58v42M2 -60v48M16 -56v38', W, 4);
    o += C(-32, -64, 14, GREEN, 3) + C(33, -64, 14, GREEN, 3) + E(-16, -4, 14, 8, W, 2.6) + E(16, -4, 14, 8, W, 2.6) + E(0, -6, 14, 9, W, 2.6);
    return G(x, y, s, o + H.face(0, -36, 0.75));
  }
  // a duck with goggles and a swim ring, very sure about this dive
  function diver(x, y, s) {
    var o = L('M-10 -18V-4M10 -18V-4M-16 -3h10M6 -3h10', ORANGE, 5) + E(0, -34, 24, 22, W, 3) + C(2, -64, 20, W, 3);
    o += L('M-18 -68Q2 -78 22 -68', INK, 4) + C(-6, -68, 8, '#9FE0F5', 3) + C(12, -68, 8, '#9FE0F5', 3) + C(-6, -68, 2.5, INK) + C(12, -68, 2.5, INK);
    o += P('M-6 -56Q4 -62 16 -56Q12 -46 4 -48Q-4 -48 -6 -56Z', ORANGE, 2.6) + E(-13, -55, 4, 3, PINK) + E(19, -55, 4, 3, PINK);
    o += E(0, -28, 32, 11, '#E5484D', 3) + L('M-18 -35l-3 14M2 -37v18M20 -35l3 14', W, 5);
    return G(x, y, s, o);
  }
  function kingfisher() {
    var s = P('M-30 14L-58 30L-52 12L-60 6L-30 0Z', BLUE, 3) + E(-6, 8, 32, 26, BLUE, 3.5) + E(4, 18, 22, 17, ORANGE, 3);
    s += C(14, -20, 27, BLUE, 3.5) + L('M-2 -40l-8 -10M8 -45l-2 -11M20 -47l4 -10', BLUE, 6) + C(2, -28, 3, '#9FE0F5') + C(14, -37, 3, '#9FE0F5') + C(28, -35, 3, '#9FE0F5');
    s += P('M32 -20L64 -10L32 -4Z', '#3B4A57', 3) + H.eye(10, -23, 8) + H.eye(28, -23, 8) + E(4, -10, 6, 4, W) + E(27, -7, 5, 3.5, PINK);
    s += K.live('flap', P('M-12 -2C-34 -30 -52 -18 -50 2C-40 -2 -38 8 -28 6C-22 18 -8 14 -4 4Z', '#37B8E8', 3.5));
    s += L('M-10 33v8M8 34v8', ORANGE, 5) + C(-18, 24, 2.5, YEL);
    return s;
  }

  return {
    id: 'bosnia', name: 'Bosnia and Herzegovina', sky: '#AEE3E6', line: '#97D6DB', ground: '#EFE4C4', ground2: '#9DC07A', house: '#FFFAEC',
    accent: '#178C7A', accent2: '#D9713F', ink: INK, wallInk: INK, boardA: '#F1FAF8', boardB: '#DEF2EE',
    monument: bridge, props: [pot, pie, falls, diver],
    sky2: function () {
      var o = H.sun(110, 110, 42) + H.cloud(380, 140, 1) + H.cloud(860, 130, 1.1) + H.hill(150, 660, 500, 230, '#7FB06A') + H.hill(520, 660, 460, 150, '#9CC47E'), i;
      for (i = 0; i < 3; i++) o += L('M' + (90 + i * 52) + ' ' + (540 + (i % 2) * 18) + 'V646', W, 16) + L('M' + (90 + i * 52) + ' ' + (560 + (i % 2) * 18) + 'v46', '#8FD8E8', 4);
      return o + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', RIVER, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'fly', draw: kingfisher }
  };
});
