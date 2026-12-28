/* Denmark: tall painted houses by the harbour, a lighthouse, a rye sandwich, a pastry, a swan on a bicycle, and a seal pup for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A1F47', W = '#FFFFFF', RED = '#D9534F', YEL = '#FFCB47', BLUE = '#4A8FD0', GREEN = '#5FAF8B', ORANGE = '#F08A3C',
    PINK = '#F59BB0', BREAD = '#8A5A3A', DOUGH = '#F2BD6B', SEAL = '#A9B7C6', SEA = '#2E9FC4';

  function house(x, w, h, col, roof, stepped) {
    var o = R(x, -h, w, h, col, 3), m = x + w / 2, r, i;
    if (stepped) o += P('M' + x + ' ' + -h + 'v-12h8v-12h8v-12h' + (w - 32) + 'v12h8v12h8v12Z', col, 3);
    else o += P('M' + (x - 3) + ' ' + -h + 'L' + m + ' ' + (-h - 40) + 'L' + (x + w + 3) + ' ' + -h + 'Z', roof, 3);
    o += C(m, -h - (stepped ? 18 : 14), 7, W, 2.4);
    for (r = -h + 14; r < -56; r += 36) for (i = 0; i < 2; i++) o += R(x + 8 + i * (w - 30), r, 14, 22, W, 2.4) + L('M' + (x + 15 + i * (w - 30)) + ' ' + r + 'v22', K.ink(), 1.8);
    return o + R(m - 10, -34, 20, 34, roof, 3, 8);
  }
  function harbour(x, y, s) {
    return G(x, y, s, house(-130, 52, 150, RED, '#8E3B3B', false) + house(-78, 50, 186, YEL, '#B5622F', true) + house(-28, 54, 140, BLUE, '#35598A', false) +
      house(26, 50, 196, ORANGE, '#9A4A24', false) + house(76, 54, 162, GREEN, '#386F58', true) + R(-136, -4, 272, 10, '#C99A66', 3, 3));
  }
  function lighthouse(x, y, s) {
    return G(x, y, s, P('M-22 0L-15 -66H15L22 0Z', W, 3) + P('M-20 -18H20L18 -34H-18ZM-17 -48H17L16 -60H-16Z', RED, 2.4) + R(-19, -72, 38, 8, K.ink(), 3) +
      R(-13, -90, 26, 18, YEL, 3) + P('M-19 -90L0 -106L19 -90Z', RED, 3) + L('M-20 -84l-14 -5M20 -84l14 -5M-20 -78l-14 3M20 -78l14 3', YEL, 4) + H.face(0, -28, 0.55));
  }
  function sandwich(x, y, s) {
    return G(x, y, s, R(-40, -18, 80, 18, BREAD, 3, 5) + P('M-38 -18q10 -14 20 -2q10 -16 22 -2q12 -14 34 4Z', '#7CBB4F', 3) +
      E(-16, -28, 16, 10, W, 3) + C(-16, -28, 6, YEL, 2) + E(14, -30, 17, 11, RED, 3) + C(8, -32, 1.8, W) + C(19, -28, 1.8, W) +
      L('M2 -38q4 -16 14 -14M6 -44l-8 -6M12 -50l0 -10', '#4E8A34', 3.5) + P('M-48 0H48L40 9H-40Z', BLUE, 3) + H.face(0, -9, 0.6));
  }
  function pastry(x, y, s) {
    return G(x, y, s, C(0, -36, 36, DOUGH, 3) + L('M-22 -52Q0 -70 22 -52M28 -40Q36 -12 10 -8M-10 -8Q-36 -12 -28 -40', '#C9822F', 5) +
      C(0, -36, 18, YEL, 3) + H.face(0, -37, 0.65) + L('M-24 -58l10 8M-4 -68l6 10M18 -62l-4 10M26 -22l-10 -2M-28 -24l12 -4', W, 4));
  }
  // a swan pedalling a bicycle
  function swanbike(x, y, s) {
    function wheel(cx) { return C(cx, -15, 15, W, 4) + L('M' + (cx - 12) + ' -15h24M' + cx + ' -27v24', K.ink(), 1.8) + C(cx, -15, 3, K.ink()); }
    return G(x, y, s, wheel(-26) + wheel(28) + L('M-26 -15L-10 -36H16L28 -15M-10 -36L4 -15H-26M4 -15L16 -36L20 -50H30', RED, 4) +
      P('M-30 -46Q-34 -70 -6 -62Q4 -66 10 -56Q14 -40 -10 -38Q-26 -38 -30 -46Z', W, 3) + L('M2 -56Q20 -62 12 -76Q6 -88 20 -90', K.ink(), 13) + L('M2 -56Q20 -62 12 -76Q6 -88 20 -90', W, 8) +
      C(22, -90, 10, W, 3) + P('M30 -92L46 -86L30 -83Z', ORANGE, 2.4) + H.eye(23, -93, 4) + R(12, -105, 18, 6, BLUE, 2.4, 3) +
      K.live('flap', P('M-22 -54Q-6 -60 2 -50Q-8 -44 -18 -46Z', '#E8EEF5', 2.4)) + L('M-8 -40L4 -18h8', ORANGE, 4));
  }
  function seal() {
    var s = K.live('wag', P('M-36 22Q-52 18 -66 2Q-58 20 -68 36Q-52 34 -36 34Z', SEAL, 3.5));
    s += P('M-42 30C-36 4 -16 6 -8 -8C-8 -48 48 -46 46 -6C46 20 36 40 4 42C-18 44 -38 42 -42 30Z', SEAL, 3.5);
    s += E(10, 24, 20, 14, '#E4ECF3', 2.6) + E(24, -2, 18, 12, '#E4ECF3', 2.6) + H.eye(12, -19, 7) + H.eye(33, -19, 7);
    s += E(24, -7, 6, 4, K.ink()) + L('M17 1q7 6 14 0', K.ink(), 2.6) + L('M10 -3l-14 -3M11 2l-13 3M38 -3l14 -3M37 2l13 3', K.ink(), 1.8);
    s += E(2, -6, 5, 3.5, '#FF8E9E') + E(42, -7, 4, 3.5, '#FF8E9E') + P('M6 22Q-12 46 10 44Q16 36 18 28Z', SEAL, 3);
    s += C(-16, -38, 11, RED, 3) + L('M-24 -44q8 8 16 12', W, 3);
    return s;
  }

  return {
    id: 'denmark', name: 'Denmark', sky: '#C6E8F2', line: '#B0DCEA', ground: '#F1DDB0', ground2: '#9CC27A', house: '#FFF5E4',
    accent: '#C43D4B', accent2: '#F59A86', ink: INK, wallInk: INK, boardA: '#FFF9F5', boardB: '#FAEAE6',
    monument: harbour, props: [lighthouse, sandwich, pastry, swanbike],
    sky2: function () {
      return H.sun(1085, 110, 40) + H.cloud(300, 140, 1.1) + H.cloud(760, 110, 0.9) + H.cloud(930, 260, 0.6) +
        P('M-20 636q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 656h60M900 678h40', W, 4) +
        P('M440 632h70l-10 18h-48Z', RED, 3) + L('M474 632v-52', K.ink(), 4) + P('M478 582l32 40h-32Z', W, 3);
    },
    pet: { move: 'swim', draw: function () { return G(6, 0, 1, seal()); } }
  };
});
