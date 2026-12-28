/* Philippines: the chocolate hills, a jeepney, a tall glass of halo-halo, a house on stilts, a carabao in a mud bath, and a tarsier for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2E2352', W = '#FFFFFF', HILL = '#B77B45', HILL2 = '#96602F', GRASS = '#5DAE55', SEA = '#1FA6C9', YEL = '#FFD83D',
    PINK = '#FF8E9E', RED = '#EF6A4C', PURPLE = '#8E5BC0', WOOD = '#C9904F', STRAW = '#E8C266', BULL = '#7F8694', MUD = '#8A5A3B', FUR = '#C8925C', CREAM = '#FFE6BF';

  function hills(x, y, s) {
    var o = H.hill(-78, 0, 96, 92, HILL) + H.hill(80, 0, 100, 104, HILL2) + H.hill(4, 0, 128, 156, HILL);
    o += H.hill(-44, 4, 80, 56, GRASS) + H.hill(52, 4, 90, 66, GRASS) + H.hill(-108, 4, 46, 36, GRASS) + H.hill(114, 4, 42, 32, GRASS);
    o += L('M-12 -98q10 -12 22 -10M-96 -52q6 -10 14 -10M70 -68q10 -10 20 -6', '#D9A066', 5);
    return G(x, y, s, o);
  }
  function jeepney(x, y, s) {
    return G(x, y, s, R(-44, -62, 76, 16, YEL, 3, 6) + P('M-48 -50H30V-38L48 -32V-10H-48Z', RED, 3) +
      R(-40, -46, 16, 14, '#CDEFFB', 2.4, 3) + R(-18, -46, 16, 14, '#CDEFFB', 2.4, 3) + R(4, -46, 20, 14, '#CDEFFB', 2.4, 3) +
      L('M-44 -24H44', W, 4) + K.star(-28, -17, 7, YEL) + K.star(-6, -17, 7, SEA) +
      C(-28, -8, 11, INK, 3) + C(-28, -8, 4, W) + C(26, -8, 11, INK, 3) + C(26, -8, 4, W) + H.eye(36, -26, 5) + L('M36 -18q5 4 10 -1', K.ink(), 2.4) +
      L('M-20 -62v-10', K.ink(), 3) + K.live('wag', P('M-20 -74l18 5l-18 6Z', SEA, 2.4)));
  }
  function halohalo(x, y, s) {
    return G(x, y, s, P('M-26 -62H26L16 -6H-16Z', '#E9F7FC', 3) + P('M-23 -46H23L20 -32H-20Z', PURPLE, 2) + P('M-20 -32H20L18 -20H-18Z', STRAW, 2) + P('M-18 -20H18L16 -8H-16Z', RED, 2) +
      E(0, 0, 22, 6, '#CDEFFB', 3) + E(0, -62, 28, 9, W, 3) + P('M-22 -64Q-20 -90 0 -86Q22 -90 22 -64Q0 -56 -22 -64Z', W, 3) +
      C(-4, -88, 13, PURPLE, 3) + L('M14 -74L30 -102', K.ink(), 8) + L('M14 -74L30 -102', PINK, 4) + H.face(0, -72, 0.75));
  }
  function hut(x, y, s) {
    return G(x, y, s, L('M-28 0V-26M28 0V-26M0 0V-26', K.ink(), 8) + L('M-28 -2V-24M28 -2V-24M0 -2V-24', WOOD, 4) +
      R(-36, -58, 72, 34, WOOD, 3) + L('M-24 -54v26M24 -54v26', K.ink(), 2) + R(-12, -52, 24, 20, '#4A3566', 3, 4) + H.face(0, -41, 0.55) +
      P('M-50 -54L0 -94L50 -54Q26 -62 0 -56Q-26 -62 -50 -54Z', STRAW, 3) + L('M-26 -64L0 -88L26 -64', '#B98F34', 3) + R(-40, -28, 80, 7, STRAW, 3, 2));
  }
  // a carabao enjoying a mud bath, with a little bird on its horn
  function carabao(x, y, s) {
    return G(x, y, s, P('M-18 -46Q-56 -52 -54 -82Q-40 -60 -12 -62ZM22 -46Q60 -52 58 -82Q44 -60 16 -62Z', CREAM, 3) +
      E(2, -28, 34, 30, BULL, 3) + E(-32, -40, 11, 7, BULL, 3) + E(36, -40, 11, 7, BULL, 3) +
      L('M-16 -40q7 -7 14 0M8 -40q7 -7 14 0', K.ink(), 2.8) + E(3, -21, 22, 13, '#C9CDD6', 3) + C(-6, -23, 3, K.ink()) + C(12, -23, 3, K.ink()) + L('M-4 -14q7 5 14 0', K.ink(), 2.4) +
      E(-22, -28, 5, 3.5, PINK) + E(28, -28, 5, 3.5, PINK) + P('M-50 0Q-52 -16 -26 -10Q0 -20 26 -10Q52 -16 50 0Q0 8 -50 0Z', MUD, 3) + C(-40, -20, 4, MUD, 2) + C(44, -22, 3, MUD, 2) +
      K.live('wag', E(50, -88, 10, 8, YEL, 2.6) + C(56, -96, 6, YEL, 2.4) + C(58, -97, 1.6, K.ink()) + P('M61 -96l8 2l-8 3Z', RED, 2)));
  }
  function tarsier() {
    var s = K.live('wag', L('M8 34Q44 52 52 20Q56 2 44 -2', K.ink(), 10) + L('M8 34Q44 52 52 20Q56 2 44 -2', FUR, 4));
    s += E(0, 22, 24, 22, FUR, 3.5) + E(0, 27, 15, 14, CREAM, 2.6);
    s += E(-36, -30, 14, 17, FUR, 3.5) + E(36, -30, 14, 17, FUR, 3.5) + E(-36, -30, 7, 10, PINK) + E(36, -30, 7, 10, PINK);
    s += E(0, -16, 38, 30, FUR, 3.5);
    s += C(-16, -20, 17, '#F6A823', 3) + C(16, -20, 17, '#F6A823', 3) + C(-15, -19, 11, K.ink()) + C(15, -19, 11, K.ink()) + C(-11, -24, 4, W) + C(19, -24, 4, W);
    s += E(0, -1, 5, 3.5, K.ink()) + L('M-7 5q7 6 14 0', K.ink(), 2.6) + E(-27, -2, 6, 4, PINK) + E(27, -2, 6, 4, PINK);
    s += L('M-18 36q-10 4 -12 10M-18 38q-2 6 -2 10M18 36q10 4 12 10M18 38q2 6 2 10', K.ink(), 5) + L('M-18 18q4 10 14 8M18 18q-4 10 -14 8', K.ink(), 4);
    return s;
  }

  return {
    id: 'philippines', name: 'Philippines', sky: '#A9E3E0', line: '#94D6D3', ground: '#F6DFA8', ground2: '#7FBE62', house: '#FFF6E2',
    accent: '#C24A8E', accent2: '#F39AC4', ink: INK, wallInk: INK, boardA: '#F6FBF6', boardB: '#E6F4EA',
    monument: hills, props: [jeepney, halohalo, carabao, hut],
    sky2: function () {
      return H.sun(1090, 110, 44) + H.cloud(330, 140, 1.1) + H.cloud(830, 110, 0.8) + H.palm(380, 650, 1.5) + H.palm(880, 648, 1.2) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: tarsier }
  };
});
