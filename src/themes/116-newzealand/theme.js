/* New Zealand: a steep snowy peak over still water, a sheep knitting with its own wool, a kiwi fruit, a young fern,
   a duck riding a geyser, and a kiwi bird for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#173A4A', W = '#FFFFFF', ROCK = '#6F8FA8', ROCK2 = '#55738C', BUSH = '#3F8F5B', BUSH2 = '#5FAE6A', SEA = '#2AA0C4',
    PINK = '#FF8E9E', WOOL = '#FFF9EC', SKIN = '#5A4A5E', RED = '#E5604D', KIWI = '#9BCB4F', PEEL = '#A0713F', BIRD = '#8E633F', BEAK = '#E9C48E', YEL = '#FFD83D';

  function peak(x, y, s) {
    return G(x, y, s, P('M-132 -12Q-90 -70 -72 -116Q-58 -100 -44 -140L-14 -90V-12Z', ROCK2, 3) + P('M-50 -12L-4 -170L14 -218L28 -232L40 -196Q56 -130 122 -12Z', ROCK, 3) +
      P('M-2 -176L14 -218L28 -232L40 -196L48 -168L34 -180L24 -160L12 -182Z', W, 3) + P('M-55 -110L-44 -140L-30 -116L-42 -122Z', W, 2.4) +
      P('M-132 -12Q-104 -64 -74 -40Q-48 -74 -22 -30Q0 -46 22 -12ZM60 -12Q90 -68 132 -12Z', BUSH, 3) + E(0, -6, 132, 12, SEA, 3) + L('M-80 -6h30M20 -4h44', W, 3.5));
  }
  function sheep(x, y, s) {
    var o = L('M-22 -16V-2M-6 -14V-2M10 -14V-2', K.ink(), 9) + L('M-22 -16V-3M-6 -14V-3M10 -14V-3', SKIN, 4), i;
    var puffs = [[-32, -34], [-22, -52], [-2, -58], [18, -50], [22, -30], [4, -20], [-20, -20]];
    for (i = 0; i < puffs.length; i++) o += C(puffs[i][0], puffs[i][1], 15, WOOL, 3);
    o += E(-6, -36, 26, 20, WOOL) + E(22, -54, 18, 19, SKIN, 3) + C(20, -74, 10, WOOL, 3) + H.eye(16, -57, 5.5) + H.eye(30, -57, 5.5) + L('M18 -45q6 5 11 0', W, 2.4) + E(11, -48, 4, 3, PINK);
    // the scarf it is knitting, out of its own wool
    o += L('M-30 -22Q-10 8 30 -18', WOOL, 3) + L('M22 -10L52 -32M28 -30L48 -8', K.ink(), 3.5) + R(30, -20, 20, 20, RED, 3, 3) + L('M32 -13h16M32 -6h16', YEL, 3);
    return G(x, y, s, o);
  }
  function kiwifruit(x, y, s) {
    var o = E(16, -30, 30, 30, PEEL, 3) + C(-6, -32, 33, KIWI, 3) + C(-6, -32, 27, '#C6E474') + E(-6, -32, 9, 11, WOOL), i, a;
    for (i = 0; i < 10; i++) { a = i * Math.PI / 5; o += E(-6 + Math.cos(a) * 19, -32 + Math.sin(a) * 19, 2.2, 2.2, K.ink()); }
    return G(x, y, s, o + H.face(-6, -32, 0.8));
  }
  // a geyser lifts a very surprised and very happy duck
  function geyser(x, y, s) {
    return G(x, y, s, P('M-40 0Q-28 -20 -10 -14H10Q28 -20 40 0Z', ROCK, 3) + P('M-10 -14Q-6 -44 -24 -58Q-20 -74 -6 -66Q0 -78 8 -66Q24 -74 24 -58Q6 -44 10 -14Z', '#D8F4FC', 3) +
      L('M-2 -22V-54', SEA, 3.5) + C(-32, -44, 4, SEA, 2) + C(32, -40, 4, SEA, 2) +
      K.live('wag', E(-2, -82, 22, 15, YEL, 3) + C(14, -98, 13, YEL, 3) + P('M24 -98l14 3l-13 6Z', '#F6962E', 2.6) + H.eye(15, -101, 5) + P('M-14 -86q10 14 24 0', '#F2B92E', 2.6) + E(10, -92, 4, 3, PINK)));
  }
  function fern(x, y, s) {
    var o = L('M4 0Q-2 -50 8 -72Q18 -92 34 -82Q42 -70 30 -64Q20 -62 20 -72', K.ink(), 12) + L('M4 0Q-2 -50 8 -72Q18 -92 34 -82Q42 -70 30 -64Q20 -62 20 -72', BUSH2, 6), i;
    for (i = 0; i < 4; i++) o += E(-13, -16 - i * 14, 13 - i, 6, BUSH, 2.4) + E(17, -10 - i * 14, 13 - i, 6, BUSH, 2.4);
    return G(x, y, s, o + E(2, 0, 30, 7, BUSH2, 3));
  }
  function kiwi() {
    var s = L('M-16 32v14M8 32v14M-16 46h12M8 46h12', K.ink(), 8) + L('M-16 32v14M8 32v14M-16 46h12M8 46h12', BEAK, 3.5);
    s += E(-10, 6, 37, 33, BIRD, 3.5) + L('M-38 2l-6 6M-32 18l-6 7M-18 28l-4 7M-30 -12l-7 4M0 30l-2 7', K.ink(), 2.6);
    s += K.live('flap', E(-18, 8, 14, 10, '#75502F', 3));
    s += C(16, -16, 23, BIRD, 3.5) + L('M32 -10Q52 0 60 34', K.ink(), 11) + L('M32 -10Q52 0 60 34', BEAK, 5);
    s += H.eye(10, -22, 7.5) + H.eye(27, -22, 7.5) + E(5, -8, 5, 3.5, PINK) + E(26, -6, 4.5, 3, PINK) + L('M11 -37q2 -10 10 -11M17 -38q6 -8 13 -5', K.ink(), 3);
    return s;
  }

  return {
    id: 'newzealand', name: 'New Zealand', sky: '#B5E2F2', line: '#A0D6EB', ground: '#BFE08A', ground2: '#6FB25A', house: '#F6FBEF',
    accent: '#2E7D63', accent2: '#72BFA0', ink: INK, wallInk: INK, boardA: '#F5FBF7', boardB: '#E4F3E9',
    monument: peak, props: [sheep, kiwifruit, fern, geyser],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(330, 140, 1.1) + H.cloud(820, 120, 0.9) + H.hill(150, 660, 460, 150, BUSH2) + H.hill(450, 660, 340, 90, BUSH) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: kiwi }
  };
});
