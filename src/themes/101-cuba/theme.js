/* Cuba: the old lighthouse of Havana, royal palms, a round old car, drums, a crab with maracas and a little tody for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A2440', W = '#FFFFFF', STONE = '#F2DDB0', STONE2 = '#D6B87C', ROCK = '#A98B6A', TEAL = '#1F9E9A',
    CORAL = '#F0705A', WOOD = '#B9743E', GREEN = '#4FA94D', RED = '#E5484D', YEL = '#FFD83D';

  function lighthouse(x, y, s) {
    var o = P('M-130 0L-116 -30L-84 -38H96L122 -24L132 0Z', ROCK, 3) + R(-106, -86, 190, 50, STONE, 3), i;
    for (i = 0; i < 7; i++) o += R(-106 + i * 28, -100, 17, 16, STONE, 3);
    o += P('M-22 -36V-56Q-6 -76 10 -56V-36Z', WOOD, 3);
    o += R(-84, -68, 22, 18, STONE2, 2.4, 6) + R(42, -68, 22, 18, STONE2, 2.4, 6);
    o += P('M28 -86L40 -210H80L92 -86Z', W, 3) + R(52, -176, 16, 20, TEAL, 2.4, 6) + R(52, -128, 16, 20, TEAL, 2.4, 6);
    o += R(30, -220, 60, 11, STONE2, 3) + R(42, -246, 36, 26, YEL, 3) + L('M54 -246v26M66 -246v26', K.ink(), 2.4) + P('M36 -246Q60 -282 84 -246Z', CORAL, 3) + C(60, -268, 4, YEL, 2);
    o += L('M36 -236L-4 -250M36 -228L-2 -224', YEL, 6) + H.face(-52, -62, 0.75);
    return G(x, y, s, o);
  }
  function palm(x, y, s) {
    var leaf = 'M0 -78Q-22 -102 -44 -72Q-20 -84 0 -74Q-30 -74 -34 -54Q-12 -72 0 -74Q22 -102 44 -72Q20 -84 0 -74Q30 -74 34 -54Q12 -72 0 -78Q10 -92 0 -104Q-10 -92 0 -78Z';
    return G(x, y, s, P('M-6 0Q-14 -26 -6 -50L-4 -66H4L6 -50Q14 -26 6 0Z', '#D9D2C4', 3) + R(-5, -74, 10, 14, GREEN, 2.4) + K.live('wag', P(leaf, GREEN, 3)) + H.face(0, -28, 0.45));
  }
  function car(x, y, s) {
    return G(x, y, s, P('M-30 -40Q-22 -66 6 -66Q30 -66 36 -40Z', TEAL, 3) + P('M-20 -42Q-14 -59 0 -59V-42ZM7 -59Q22 -58 27 -42H7Z', '#DDF4F6', 2.4) +
      P('M-48 -12Q-52 -42 -24 -42H30Q52 -40 50 -12Z', TEAL, 3) + L('M-46 -28H47', W, 4) + H.eye(36, -34, 5) + L('M36 -18q5 4 10 -1', K.ink(), 2.4) +
      C(-27, -11, 11, INK, 3) + C(-27, -11, 4, W) + C(27, -11, 11, INK, 3) + C(27, -11, 4, W));
  }
  function drums(x, y, s) {
    function drum(dx, h, col) {
      return P('M' + (dx - 17) + ' ' + -h + 'Q' + (dx - 24) + ' ' + -h / 2 + ' ' + (dx - 11) + ' 0H' + (dx + 11) + 'Q' + (dx + 24) + ' ' + -h / 2 + ' ' + (dx + 17) + ' ' + -h + 'Z', col, 3) +
        E(dx, -h, 17, 6, STONE, 3) + L('M' + (dx - 19) + ' ' + (-h + 12) + 'q19 7 38 0', K.ink(), 2.4);
    }
    return G(x, y, s, drum(-20, 60, WOOD) + drum(18, 72, CORAL) + H.face(18, -38, 0.6) + L('M36 -86q8 -4 6 -14M46 -78q8 -2 12 -8', K.ink(), 3));
  }
  function crab(x, y, s) {
    function maraca(dx, turn) { return G(dx, -52, 1, L('M0 0v18', WOOD, 5) + E(0, -8, 10, 13, YEL, 3) + L('M-9 -8h18', RED, 4), turn); }
    return G(x, y, s, L('M-20 -12L-34 0M-10 -8L-18 0M20 -12L34 0M10 -8L18 0', K.ink(), 5) + L('M-24 -28L-38 -40M24 -28L38 -40', CORAL, 8) +
      K.live('wag', maraca(-40, -22) + maraca(40, 22)) + C(-40, -40, 8, CORAL, 3) + C(40, -40, 8, CORAL, 3) +
      E(0, -23, 29, 18, CORAL, 3) + H.face(0, -25, 0.8) +
      E(0, -41, 27, 6, '#F5D58A', 3) + P('M-14 -43Q-14 -60 0 -60Q14 -60 14 -43Z', '#F5D58A', 3) + L('M-13 -46H13', TEAL, 4));
  }
  function tody() {
    var G1 = '#45B649', s = P('M-30 4L-66 -10L-60 10L-66 22L-28 22Z', '#2F8F45', 3.5);
    s += E(0, 8, 36, 30, G1, 3.5) + C(14, -18, 28, G1, 3.5);
    s += E(10, 22, 22, 15, '#F4F4EC', 3) + E(22, 2, 16, 9, RED, 3) + E(-10, 24, 8, 5, '#FF9EB0');
    s += K.live('flap', P('M-6 -2Q-40 -30 -52 -6Q-42 0 -38 10Q-24 14 -6 8Z', '#2F8F45', 3.5));
    s += H.eye(20, -26, 9) + P('M38 -22L68 -15L39 -8Z', '#F6962E', 3) + E(14, -10, 5, 3.5, '#FF8E9E') + E(-18, -2, 1, 1, G1);
    s += L('M-4 38v9M12 38v9', K.ink(), 4);
    return s;
  }

  return {
    id: 'cuba', name: 'Cuba', sky: '#9DDCF2', line: '#86CDE8', ground: '#F7E2AE', ground2: '#9CC66A', house: '#FFF4E4',
    accent: TEAL, accent2: CORAL, ink: INK, wallInk: INK, boardA: '#F5FBFA', boardB: '#E4F3F1',
    monument: lighthouse, props: [palm, car, drums, crab],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(300, 120, 1.1) + H.cloud(820, 180, 0.85) +
        H.hill(330, 700, 190, 170, '#7FB86A') + H.hill(520, 700, 150, 120, '#93C878') + H.hill(850, 700, 170, 150, '#7FB86A') +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#2FB5C6', 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'fly', draw: tody }
  };
});
