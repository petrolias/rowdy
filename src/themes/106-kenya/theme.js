/* Kenya: the snowy peaks of Mount Kenya over green tea fields, balloons, mangoes, a flamingo in one rain boot, and a baby rhino for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#12343B', W = '#FFFFFF', ROCK = '#7D8CA8', ROCK2 = '#5F6C8C', FOREST = '#2F7D5B', TEA = '#5DB35F', TEA2 = '#8ED16F',
    ROSE = '#FF85A8', RHINO = '#AEB4C6', PINK = '#F6B9C4', YEL = '#FFD83D', ORANGE = '#F59B35', RED = '#E5484D', WOOD = '#A9713F', CHEEK = '#FF8E9E';

  function mount(x, y, s) {
    return G(x, y, s, P('M-134 0L-78 -96L-56 -104L-30 -196L-16 -184L-2 -250L14 -204L26 -228L48 -150L66 -138L86 -92L134 0Z', ROCK, 3) +
      P('M-2 -250L14 -204L26 -228L40 -176L22 -184L10 -164L-2 -188L-14 -170L-24 -180L-16 -184Z', W, 3) + P('M-30 -196L-16 -184L-24 -150L-34 -168L-44 -146Z', W, 2.4) +
      L('M-2 -188L-14 -100M40 -176L52 -112', ROCK2, 4) +
      P('M-134 0L-88 -78Q-66 -98 -48 -76Q-30 -104 -6 -78Q14 -108 36 -80Q58 -100 74 -76Q90 -90 96 -68L134 0Z', FOREST, 3) +
      P('M-134 0Q-70 -66 0 -44Q70 -68 134 0Z', TEA, 3) + L('M-100 -10Q-60 -38 -8 -30M10 -30Q60 -40 100 -10M-60 -6Q0 -24 60 -6', TEA2, 7));
  }
  // one flamingo, one rain boot
  function flamingo(x, y, s) {
    return G(x, y, s, L('M-8 -34L-10 -2M6 -34L18 -22L6 -14', K.ink(), 6) + L('M-8 -34L-10 -2M6 -34L18 -22L6 -14', ROSE, 2.5) +
      P('M-20 -16h14v10q14 0 14 6h-28Z', YEL, 2.6) + K.live('wag', P('M-24 -46L-44 -52L-30 -36Z', ROSE, 2.6)) + E(-4, -44, 26, 16, ROSE, 3) +
      P('M-14 -50Q4 -38 16 -50Q8 -30 -14 -50Z', PINK, 2.4) + L('M14 -48C40 -58 0 -76 22 -88', K.ink(), 12) + L('M14 -48C40 -58 0 -76 22 -88', ROSE, 7) +
      E(25, -90, 13, 12, ROSE, 3) + H.eye(24, -93, 5) + P('M35 -93Q48 -90 44 -76Q40 -84 33 -83Z', W, 2.4) + P('M45 -84Q45 -76 44 -76Q41 -80 40 -83Z', K.ink()) + E(20, -84, 3.5, 2.5, CHEEK));
  }
  function basket(x, y, s) {
    var o = '', i;
    for (i = 0; i < 9; i++) o += E(-32 + i * 8, -46 - (i % 3) * 7 - (i > 2 && i < 6 ? 8 : 0), 9, 6, i % 2 ? TEA : TEA2, 2);
    return G(x, y, s, L('M-30 -40Q0 -92 30 -40', K.ink(), 7) + o + P('M-40 -42H40L28 0H-28Z', WOOD, 3) + L('M-35 -30H35M-31 -10H31M-18 -40l6 38M18 -40l-6 38', '#E3B678', 3) + H.face(0, -22, 0.9));
  }
  function mangoes(x, y, s) {
    function mango(cx, cy, sc, col) { return G(cx, cy, sc, P('M0 -24C24 -28 32 0 14 14C-4 26 -30 12 -24 -6C-20 -18 -10 -22 0 -24Z', col, 3) + L('M0 -24q0 -8 6 -10', K.ink(), 3) + E(13, -32, 10, 5, TEA, 2.4)); }
    return G(x, y, s, mango(-28, -18, 0.95, ORANGE) + mango(28, -16, 0.9, TEA2) + mango(2, -34, 1.15, YEL) + H.face(0, -32, 0.95));
  }
  function balloon(x, y, s) {
    return G(x, y, s, K.live('wag', L('M-14 -34L-9 -14M14 -34L9 -14', K.ink(), 2.5) + P('M0 -106C36 -106 42 -66 18 -40L12 -32H-12L-18 -40C-42 -66 -36 -106 0 -106Z', RED, 3) +
      P('M0 -106C18 -92 18 -56 6 -32H-6C-18 -56 -18 -92 0 -106Z', YEL, 2.6) + H.face(0, -70, 0.9) + R(-11, -16, 22, 16, WOOD, 3, 3)));
  }
  function rhino() {
    var s = K.live('wag', L('M-42 10q-14 0 -14 16', K.ink(), 5));
    s += L('M-30 24V44M-12 28V46M14 28V46', K.ink(), 18) + L('M-30 24V41M-12 28V43M14 28V43', RHINO, 12) + E(-10, 12, 36, 28, RHINO, 3.5);
    s += K.live('flap', P('M-6 -26Q-20 -54 -2 -52Q10 -46 10 -30Z', RHINO, 3) + P('M-4 -32Q-10 -46 -1 -45Q4 -40 4 -34Z', PINK, 2));
    s += P('M22 -34Q26 -56 40 -54Q42 -42 38 -30Z', RHINO, 3) + E(22, -8, 30, 26, RHINO, 3.5) + E(42, 6, 22, 17, RHINO, 3.5) +
      P('M48 -10Q58 -18 62 -34Q70 -16 62 -2Z', '#FFF0D0', 3) + P('M36 -12q4 -6 6 -13q5 8 4 13Z', '#FFF0D0', 2.4);
    s += H.eye(12, -14, 8) + H.eye(32, -18, 8) + C(52, 6, 2.5, K.ink()) + L('M34 15q10 7 20 0', K.ink(), 2.6) + E(10, 2, 6, 4, CHEEK);
    return s;
  }

  return {
    id: 'kenya', name: 'Kenya', sky: '#A8E6D9', line: '#93DACB', ground: '#9DCF6A', ground2: '#5FA454', house: '#FFF6DC',
    accent: '#1F7A6B', accent2: '#F2715F', ink: INK, wallInk: INK, boardA: '#F1FBF6', boardB: '#DFF3EA',
    monument: mount, props: [flamingo, basket, mangoes, balloon],
    sky2: function () {
      return H.sun(130, 120, 42) + H.cloud(400, 150, 1) + H.cloud(760, 100, 0.9) + balloon(900, 330, 1.3) + balloon(1060, 230, 0.8) +
        H.hill(170, 712, 620, 190, '#7CBF66') + H.hill(640, 712, 700, 130, '#69AE5E') +
        E(830, 694, 230, 20, '#5CC3DF', 3) + flamingo(740, 696, 0.7) + flamingo(800, 700, 0.55) + flamingo(895, 694, 0.65) +
        L('M220 660q70 -34 150 -20M240 690q90 -40 190 -20', TEA2, 9);
    },
    pet: { move: 'hop', draw: function () { return G(-4, 4, 0.9, rhino()); } }
  };
});
