/* Jamaica: the steps of Dunn's River Falls, an ackee tree, a bamboo raft, a smiling pineapple, a turtle in a bobsled and a long tailed hummingbird. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F3348', W = '#FFFFFF', ROCK = '#C2A079', WATER = '#7ED3E8', POOL = '#2FB5C6', GREEN = '#3FA05A', GREEN2 = '#2D7C49',
    RED = '#E5533F', ORANGE = '#F6962E', YEL = '#FFD83D', BAMBOO = '#D9B65C', PURPLE = '#7A56B3';

  function falls(x, y, s) {
    var o = E(-86, -150, 46, 70, GREEN2, 3) + E(86, -154, 50, 74, GREEN2, 3) + E(-46, -204, 42, 46, GREEN, 3) + E(48, -208, 44, 44, GREEN, 3), i, w, yy;
    for (i = 0; i < 4; i++) {
      w = 52 + i * 22; yy = -200 + i * 50;
      o += R(-w - 14, yy, 2 * w + 28, 50, ROCK, 3, 16) + P('M' + (-w + 14) + ' ' + yy + 'H' + (w - 14) + 'L' + w + ' ' + (yy + 46) + 'q' + -w / 4 + ' 10 ' + -w / 2 + ' 0t' + -w / 2 + ' 0t' + -w / 2 + ' 0t' + -w / 2 + ' 0Z', WATER, 3) +
        L('M' + (-w / 2) + ' ' + (yy + 8) + 'v24M0 ' + (yy + 14) + 'v26M' + (w / 2) + ' ' + (yy + 6) + 'v22', W, 4);
    }
    o += E(0, -5, 126, 14, POOL, 3) + L('M-80 -6h30M40 -4h36', W, 3) + E(-118, -16, 20, 24, GREEN, 3) + E(118, -16, 20, 24, GREEN, 3);
    return G(x, y, s, o);
  }
  function ackee(x, y, s) {
    function fruit(dx, dy) { return C(dx, dy, 9, RED, 2.4) + P('M' + (dx - 4) + ' ' + (dy + 6) + 'L' + dx + ' ' + (dy - 2) + 'L' + (dx + 4) + ' ' + (dy + 6) + 'Z', YEL, 1.8) + C(dx, dy + 5, 2.4, INK); }
    return G(x, y, s, P('M-8 0L-4 -40H4L8 0Z', '#9B6B3F', 3) + E(-20, -48, 22, 20, GREEN, 3) + E(20, -48, 22, 20, GREEN, 3) + E(0, -66, 28, 24, GREEN, 3) +
      fruit(-22, -44) + fruit(20, -52) + fruit(2, -30) + H.face(0, -66, 0.7));
  }
  function raft(x, y, s) {
    var o = L('M22 -16L40 -84', K.ink(), 7) + L('M22 -16L40 -84', BAMBOO, 3) + R(-30, -48, 26, 7, RED, 2.4, 3) + L('M-26 -42v24M-8 -42v24', K.ink(), 4), i;
    for (i = 0; i < 2; i++) o += R(-48, -20 + i * 8, 96, 9, BAMBOO, 3, 4);
    o += L('M-24 -19v17M2 -19v17M28 -19v17', '#8A6A2E', 3) + C(10, -28, 9, ORANGE, 2.4) + C(-18, -27, 8, YEL, 2.4);
    return G(x, y, s, K.live('bob', o) + L('M-50 -2q12 -8 25 0t25 0t25 0t25 0', POOL, 5));
  }
  function pineapple(x, y, s) {
    return G(x, y, s, P('M0 -52L-22 -82L-8 -70L-6 -92L2 -74L14 -90L11 -68L24 -78L12 -52Z', GREEN, 3) + E(0, -29, 23, 28, YEL, 3) +
      L('M-18 -44l30 36M-22 -28l20 25M-4 -55l25 30M18 -44l-30 36M22 -28l-20 25M4 -55l-25 30', ORANGE, 2) + H.face(0, -30, 0.95));
  }
  // a turtle that tries the bobsled on the warm sand
  function turtle(x, y, s) {
    return G(x, y, s, L('M-42 -2H34q14 0 14 -12', K.ink(), 5) + C(28, -42, 14, '#8BC76A', 3) + P('M-26 -28Q-24 -62 0 -60Q22 -58 20 -28Z', GREEN2, 3) + L('M-14 -52l8 10h12l6 -10M-6 -42l-6 14M6 -42l6 14', K.ink(), 2) +
      P('M14 -50Q16 -68 32 -66Q46 -63 44 -48Z', RED, 3) + L('M16 -52H43', W, 4) + H.eye(33, -43, 5.5) + L('M32 -34q5 3 9 -1', K.ink(), 2.2) +
      P('M-42 -32H24Q48 -30 48 -18Q46 -8 34 -8H-34Q-44 -12 -42 -32Z', PURPLE, 3) + L('M-38 -22H42', YEL, 5) + L('M-64 -30h14M-60 -18h10', K.ink(), 3));
  }
  function doctorBird() {
    var G1 = '#2FAE7A', s = K.live('wag', P('M-22 12Q-48 22 -66 48Q-44 38 -18 24Z', INK, 3.5) + P('M-14 20Q-30 40 -34 56Q-16 42 -4 26Z', INK, 3.5));
    s += E(-4, 6, 28, 22, G1, 3.5) + C(20, -16, 20, G1, 3.5) + P('M2 -28Q10 -44 34 -32Q20 -34 8 -20Z', INK, 3);
    s += E(10, 12, 14, 10, '#A8E6C4');
    s += K.live('flap', P('M-6 -2Q-22 -46 -50 -48Q-42 -36 -46 -28Q-32 -24 -34 -12Q-22 -4 -4 10Z', '#1E7F6A', 3.5));
    s += H.eye(24, -20, 8) + P('M37 -17L68 -6L37 -8Z', RED, 3) + E(16, -6, 5, 3.5, '#FF8E9E');
    return s;
  }

  return {
    id: 'jamaica', name: 'Jamaica', sky: '#93D8EE', line: '#7DCAE4', ground: '#F8E1A6', ground2: '#8FC46E', house: '#FFF6E6',
    accent: GREEN2, accent2: ORANGE, ink: INK, wallInk: INK, boardA: '#F4FBF8', boardB: '#E2F4EC',
    monument: falls, props: [ackee, raft, pineapple, turtle],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(330, 130, 1.1) + H.cloud(850, 190, 0.8) +
        H.hill(180, 690, 560, 260, '#7FB0B8') + H.hill(620, 690, 480, 190, '#94C3BE') + H.hill(900, 690, 420, 240, '#7FB0B8') +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', POOL, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4) +
        H.palm(330, 700, 1.3);
    },
    pet: { move: 'fly', draw: doctorBird }
  };
});
