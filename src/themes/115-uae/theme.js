/* United Arab Emirates: a needle of a tower among tall friends, a wooden dhow, a coffee pot, a bowl of dates,
   a camel sliding down a dune on a board, and a young falcon for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2B2350', W = '#FFFFFF', STEEL = '#DCE8F4', STEEL2 = '#A9C3DE', GLASS = '#8FCBE8', SAND = '#F0BF6E', SAND2 = '#DB9A4C', SEA = '#1FA6C9',
    PINK = '#FF8E9E', WOOD = '#B7743F', GOLD = '#F2B23C', DATE = '#8A4A2A', CAMEL = '#D9A066', CREAM = '#FFE9C4', FALCON = '#9A6A48', PLUM = '#7A4FA0', YEL = '#FFD83D';

  function windows(x, y, n, w) {
    var o = '', i;
    for (i = 0; i < n; i++) o += L('M' + x + ' ' + (y + i * 18) + 'h' + w, GLASS, 6);
    return o;
  }
  function towers(x, y, s) {
    var o = R(-104, -112, 46, 112, STEEL2, 3, 6) + windows(-96, -100, 5, 30) + P('M52 0V-124Q80 -156 100 -118V0Z', STEEL2, 3) + windows(60, -108, 6, 32);
    o += L('M0 -232V-262', K.ink(), 5) + P('M-40 0V-70H-30V-124H-20V-176H-10V-214L0 -238L10 -214V-176H20V-140H30V-90H42V0Z', STEEL, 3);
    o += windows(-30, -58, 3, 62) + windows(-18, -112, 3, 36) + windows(-8, -166, 3, 16) + L('M0 -212V-12', STEEL2, 4);
    return G(x, y, s, o + E(-70, 0, 34, 9, '#5DA45A', 3) + E(70, 0, 34, 9, '#5DA45A', 3));
  }
  function dhow(x, y, s) {
    return G(x, y, s, L('M-2 -28V-90', K.ink(), 4) + P('M-30 -46L26 -96Q38 -62 28 -36Z', CREAM, 3) + L('M-20 -48L26 -88', SAND2, 3) +
      P('M-52 -40Q-20 -26 26 -30L50 -48Q46 -6 18 -4H-18Q-44 -8 -52 -40Z', WOOD, 3) + L('M-40 -22Q0 -12 40 -24', CREAM, 4) + H.eye(22, -18, 5) +
      L('M-46 -2q11 -9 23 0t23 0t23 0t23 0', SEA, 5));
  }
  // a coffee pot with a long curved spout
  function pot(x, y, s) {
    return G(x, y, s, L('M-18 -52Q-44 -50 -34 -22Q-28 -12 -16 -18', K.ink(), 11) + L('M-18 -52Q-44 -50 -34 -22Q-28 -12 -16 -18', GOLD, 5) +
      P('M14 -34Q34 -40 34 -62L48 -68Q42 -26 16 -16Z', GOLD, 3) + P('M-20 0H20L12 -12Q30 -28 14 -46L12 -60H-12L-14 -46Q-30 -28 -12 -12Z', GOLD, 3) +
      P('M-14 -60Q0 -86 14 -60Z', GOLD, 3) + C(0, -80, 5, PLUM, 2.4) + L('M-14 -48H14', PLUM, 4) + H.face(0, -30, 0.8) +
      R(34, -16, 18, 16, W, 3, 5) + L('M38 -24q4 -6 0 -10M46 -22q4 -6 0 -10', STEEL2, 3));
  }
  function dates(x, y, s) {
    function date(cx, cy, turn) { return G(cx, cy, 1, E(0, 0, 9, 14, DATE, 3) + L('M-3 -7q-3 7 0 12', '#C48355', 3), turn); }
    return G(x, y, s, date(-22, -36, -30) + date(-6, -46, -8) + date(12, -44, 16) + date(26, -34, 34) + date(2, -32, 4) +
      P('M-42 -30H42Q36 -4 14 -2H-14Q-36 -4 -42 -30Z', PLUM, 3) + L('M-34 -24H34', GOLD, 4) + H.face(0, -14, 0.75));
  }
  // a camel that found out how much fun a sandy slope is
  function camel(x, y, s) {
    return G(x, y, s, P('M-58 0Q-20 -6 0 -20Q28 -30 56 0Z', SAND, 3) + G(0, -26, 1, R(-38, -4, 74, 10, PLUM, 3, 5) + L('M-28 -4V-20M-8 -4V-20M10 -4V-20M22 -4V-20', K.ink(), 9) +
      L('M-28 -6V-20M-8 -6V-20M10 -6V-20M22 -6V-20', CAMEL, 4) + P('M-34 -26Q-32 -54 -14 -44Q0 -62 12 -34Q22 -26 24 -44L36 -46Q40 -14 20 -14H-24Q-36 -14 -34 -26Z', CAMEL, 3) +
      L('M-34 -28q-10 2 -12 12', K.ink(), 3.5) + E(34, -52, 16, 14, CAMEL, 3) + E(44, -46, 11, 8, CREAM, 2.4) + C(28, -66, 5, CAMEL, 2.6) +
      H.eye(30, -56, 5) + H.eye(42, -58, 5) + L('M40 -43q5 5 10 0', K.ink(), 2.2) + E(26, -46, 4, 3, PINK), -10) + L('M-56 -34h14M-60 -22h12', K.ink(), 3));
  }
  function falcon() {
    var s = P('M-16 30L-22 52L-2 46L14 52L12 30Z', FALCON, 3.5);
    s += K.live('flap', P('M-20 -4C-46 -18 -66 2 -60 22C-48 16 -44 28 -32 26C-28 36 -18 32 -12 22ZM20 -4C46 -18 66 2 60 22C48 16 44 28 32 26C28 36 18 32 12 22Z', FALCON, 3.5));
    s += E(0, 8, 30, 32, FALCON, 3.5) + E(0, 17, 21, 21, CREAM, 3) + L('M-10 14q4 5 8 0M4 14q4 5 8 0M-3 25q4 5 8 0', FALCON, 2.8);
    s += C(0, -26, 27, FALCON, 3.5) + E(0, -20, 21, 17, CREAM, 2.6) + L('M-13 -20q-2 8 -7 11M13 -20q2 8 7 11', '#5E3D2A', 6);
    s += H.eye(-10, -26, 8) + H.eye(10, -26, 8) + P('M-7 -18Q0 -22 7 -18Q6 -7 0 -3Q-6 -8 -7 -18Z', YEL, 3) + E(-20, -13, 5, 3.5, PINK) + E(20, -13, 5, 3.5, PINK);
    s += L('M-10 39v8M10 39v8M-15 47h10M5 47h10', GOLD, 4.5);
    return s;
  }

  return {
    id: 'uae', name: 'United Arab Emirates', sky: '#C9D8FA', line: '#B6C8F4', ground: '#F6D594', ground2: '#E0A95A', house: '#FFF4DE',
    accent: '#6B4FA8', accent2: '#A78FDA', ink: INK, wallInk: INK, boardA: '#FAF8FF', boardB: '#EEEAFA',
    monument: towers, props: [dhow, pot, camel, dates],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(320, 130, 1) + H.cloud(820, 170, 0.8) + H.hill(180, 660, 460, 110, SAND) + H.hill(480, 660, 360, 72, SAND2) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'fly', draw: falcon }
  };
});
