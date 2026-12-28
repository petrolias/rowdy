/* Norway: a wooden stave church over the fjord, a red cabin, a salmon, a moose who has skis in a muddle, a cinnamon bun, and a lemming on a sledge. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#232F45', W = '#FFFFFF', WOOD = '#A8673F', WOOD2 = '#7C472C', ROOF = '#55657F', RED = '#C9453C', ROCK = '#7D8CA6', PINE = '#3F7F62', FJORD = '#3D93B8',
    FISH = '#F49A85', MOOSE = '#9A6440', HORN = '#E8C990', BUN = '#D9944A', FUR = '#E0A04C', YEL = '#FFD83D';

  function church(x, y, s) {
    var o = P('M-132 0L-112 -30H112L132 0Z', ROCK, 3), i;
    o += R(-84, -86, 168, 56, WOOD, 3) + L('M-66 -82v48M-44 -82v48M44 -82v48M66 -82v48', WOOD2, 4) + P('M-104 -80L-66 -124H66L104 -80Z', ROOF, 3);
    o += R(-48, -150, 96, 30, WOOD, 3) + P('M-68 -146L-32 -184H32L68 -146Z', ROOF, 3) + R(-22, -208, 44, 26, WOOD, 3) + P('M-36 -204L0 -260L36 -204Z', ROOF, 3);
    // carved heads on the roof ends
    for (i = -1; i <= 1; i += 2) o += L('M' + i * 66 + ' -124q' + i * 4 + ' -18 ' + i * 20 + ' -14M' + i * 32 + ' -184q' + i * 4 + ' -18 ' + i * 20 + ' -14', WOOD2, 6);
    o += P('M-18 -30v-34q18 -24 36 0v34Z', WOOD2, 3) + C(0, -135, 9, YEL, 2.6) + H.face(0, -103, 0.8) + C(-6, -46, 2.5, YEL);
    return G(x, y, s, o);
  }
  function cabin(x, y, s) {
    return G(x, y, s * 0.85, R(-34, -50, 68, 50, RED, 3) + L('M-22 -46v42M22 -46v42', '#9E2F2A', 3) + P('M-46 -46L0 -90L46 -46Z', ROOF, 3) + P('M-30 -61L0 -90L30 -61Q20 -56 12 -64Q4 -54 -8 -62Q-18 -54 -30 -61Z', W, 2.6) +
      R(-9, -28, 18, 28, W, 2.6, 3) + R(-29, -34, 14, 14, '#FFE27A', 2.4, 2) + R(15, -34, 14, 14, '#FFE27A', 2.4, 2) + H.face(0, -42, 0.45));
  }
  function salmon(x, y, s) {
    return G(x, y, s, L('M-44 -4q11 -9 22 0t22 0t22 0t22 0', FJORD, 6) + P('M-28 -26L-44 -10L-22 -8L-14 -22Z', FISH, 3) + P('M-24 -24C-26 -64 10 -86 38 -70C42 -48 14 -18 -24 -24Z', FISH, 3) +
      L('M-10 -34Q2 -54 22 -62', '#FFD2C4', 4) + C(-2, -34, 2.5, ROOF) + C(8, -44, 2.5, ROOF) + H.eye(22, -64, 6) + H.eye(34, -62, 5) + L('M28 -51q5 3 9 -2', K.ink(), 2.4) + C(-34, -42, 4, '#BFE6F6', 2) + C(42, -30, 3, '#BFE6F6', 2));
  }
  // the joke: a moose whose skis have crossed, with a mitten left on an antler
  function moose(x, y, s) {
    return G(x, y, s * 0.85, L('M-40 -4L34 -14Q42 -15 42 -22M-34 -16L40 0Q48 1 50 -6', K.ink(), 9) + L('M-40 -4L34 -14Q42 -15 42 -22M-34 -16L40 0Q48 1 50 -6', YEL, 4) +
      L('M-14 -28V-12M12 -28V-10', K.ink(), 11) + L('M-14 -28V-12M12 -28V-10', MOOSE, 5) + E(-2, -36, 27, 18, MOOSE, 3) +
      P('M4 -70Q-28 -68 -32 -94Q-22 -86 -18 -92Q-14 -82 -8 -88Q-6 -76 6 -76ZM26 -70Q54 -68 58 -94Q48 -86 44 -92Q40 -82 36 -88Q34 -76 24 -76Z', HORN, 3) +
      E(15, -60, 17, 18, MOOSE, 3) + E(17, -46, 16, 11, HORN, 3) + H.eye(9, -64, 5.5) + H.eye(23, -64, 5.5) + C(12, -47, 2, K.ink()) + C(23, -47, 2, K.ink()) + L('M11 -40q6 4 12 0', K.ink(), 2.2) +
      P('M-30 -96q-10 2 -8 14q2 10 12 8q10 -2 7 -12q-2 -4 -5 -2q-1 -8 -6 -8Z', RED, 2.4));
  }
  function bun(x, y, s) {
    var d = 'M2 -30c6 0 8 -10 0 -11c-12 -1 -16 14 -6 20c14 9 30 -4 26 -20c-5 -20 -36 -20 -44 -2';
    return G(x, y, s, P('M-40 0C-52 -30 -30 -62 0 -62C30 -62 52 -30 40 0Z', BUN, 3) + L(d, WOOD2, 5) + C(-26, -30, 2.4, W) + C(20, -50, 2.4, W) + C(28, -22, 2.4, W) + C(-10, -52, 2.4, W) + H.face(0, -12, 0.75));
  }
  function lemming() {
    var s = L('M-52 36H42Q58 36 56 22', K.ink(), 9) + L('M-52 36H42Q58 36 56 22', YEL, 4) + L('M-30 26v10M24 26v10', K.ink(), 6) + R(-44, 18, 82, 10, RED, 3, 4);
    s += E(-6, 0, 33, 24, FUR, 3.5) + E(18, -14, 26, 24, FUR, 3.5) + E(28, -4, 17, 12, '#FFF0D2', 2.6) + E(30, -10, 5, 4, '#FF8E9E', 2.2);
    s += H.eye(14, -20, 8) + H.eye(34, -20, 8) + L('M24 -1q6 5 12 0', K.ink(), 2.4) + E(8, -6, 5, 3.5, '#FF8E9E');
    s += P('M-8 -28Q0 -54 24 -48Q42 -44 44 -30Q18 -40 -8 -28Z', FJORD, 3) + L('M-8 -29Q18 -42 44 -31', W, 5) + C(14, -52, 7, W, 2.6);
    s += K.live('wag', P('M-2 2C-22 -8 -46 -8 -62 4L-58 16C-42 4 -22 8 -6 14Z', RED, 3) + L('M-48 0l3 10M-34 -2l1 10', W, 3.5)) + E(8, 16, 9, 6, '#FFF0D2', 2.6);
    return s;
  }

  return {
    id: 'norway', name: 'Norway', sky: '#C3E4F7', line: '#AFD8F1', ground: '#F4F8FA', ground2: '#9CC3B0', house: '#FFF4E4',
    accent: RED, accent2: FJORD, ink: INK, wallInk: INK, boardA: '#F5F9FD', boardB: '#E7F0F9',
    monument: church, props: [cabin, salmon, moose, bun],
    sky2: function () {
      var s = H.sun(1088, 112, 40) + H.cloud(310, 140, 1.1) + H.cloud(850, 190, 0.85), i, x, y;
      // steep mountains on both sides of the fjord
      s += P('M200 660L330 390L390 450L430 420L580 660Z', ROCK, 3) + P('M298 456L330 390L390 450L430 420L462 472L430 464L405 486L370 462L335 478Z', W, 3);
      s += P('M620 660L790 360L1000 660Z', ROCK, 3) + P('M746 437L790 360L842 434L812 428L792 456L770 430Z', W, 3);
      for (i = 0; i < 8; i++) { x = 330 + i * 26 + (i > 3 ? 370 : 0); y = 642 - (i % 2) * 14; s += P('M' + (x - 18) + ' ' + y + 'L' + x + ' ' + (y - 58) + 'L' + (x + 18) + ' ' + y + 'Z', PINE, 2.6); }
      return s + P('M-20 640q40 -12 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', FJORD, 3) + L('M420 668h50M700 660h60M560 682h40', W, 4);
    },
    pet: { move: 'drive', draw: lemming }
  };
});
