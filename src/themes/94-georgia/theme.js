/* Georgia (Caucasus): the stone towers of Svaneti under a snowy peak, a boat of cheese bread with a duckling aboard,
   a juicy dumpling, grapes on a vine, sweet candle strings, and a young mountain goat for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2C2140', W = '#FFFFFF', STONE = '#E9D6B4', STONE2 = '#C4A87E', SLATE = '#6C6A85', BREAD = '#E8A552', CHEESE = '#FFE58A',
    DOUGH = '#FFF3DC', GRAPE = '#7E55AD', LEAF = '#5F9B4C', WOOD = '#8A5530', CANDY = '#B4533F', CANDY2 = '#D98A3D', FUR = '#B98A5C', HORN = '#7A6250';

  function tower(x, top, w) {
    var h = -top, o = P('M' + (x - w / 2 - 4) + ' 0L' + (x - w / 2 + 2) + ' ' + (-h + 22) + 'H' + (x + w / 2 - 2) + 'L' + (x + w / 2 + 4) + ' 0Z', STONE, 3), i;
    o += R(x - w / 2 - 3, -h + 6, w + 6, 20, STONE2, 3) + P('M' + (x - w / 2 - 8) + ' ' + (-h + 6) + 'L' + x + ' ' + (-h - 20) + 'L' + (x + w / 2 + 8) + ' ' + (-h + 6) + 'Z', SLATE, 3);
    for (i = 0; i < 3; i++) o += R(x - w / 2 + 3 + i * (w - 6) / 3 + 2, -h + 10, (w - 6) / 3 - 4, 13, '#4A3D55', 1.6, 4);
    o += R(x - 5, -h * 0.6, 10, 14, '#4A3D55', 2, 4) + R(x - 5, -h * 0.33, 10, 14, '#4A3D55', 2, 4) + L('M' + (x - w / 4) + ' ' + (-h * 0.48) + 'h12M' + (x + 2) + ' ' + (-h * 0.2) + 'h12', STONE2, 4);
    return o;
  }
  function towers(x, y, s) {
    var o = tower(-80, -178, 40) + tower(16, -232, 46) + tower(94, -156, 38);
    o += R(-62, -66, 58, 66, STONE, 3) + P('M-70 -64L-33 -94L4 -64Z', SLATE, 3) + R(-42, -34, 18, 34, WOOD, 3, 8) + R(36, -52, 44, 52, STONE, 3) + P('M30 -50L58 -76L86 -50Z', SLATE, 3) + R(50, -34, 16, 16, CHEESE, 2.4);
    o += E(-118, -10, 24, 14, LEAF, 3) + E(124, -10, 20, 13, LEAF, 3) + E(6, -6, 20, 10, LEAF, 3);
    return G(x, y, s, o);
  }
  // cheese bread shaped like a boat, with a duckling sailing in it
  function breadboat(x, y, s) {
    var o = P('M-48 -26Q-30 -48 0 -46Q30 -48 48 -26Q30 2 0 0Q-30 2 -48 -26Z', BREAD, 3) + E(0, -27, 33, 13, CHEESE, 2.6) + E(12, -26, 10, 6, '#FFAE2B', 2);
    o += K.live('wag', E(-10, -38, 17, 12, '#FFD83D', 2.6) + C(-6, -58, 13, '#FFD83D', 2.6) + H.eye(-9, -61, 4) + H.eye(1, -61, 4) + P('M3 -57L17 -53L3 -49Z', '#F6962E', 2) + L('M-20 -40q6 8 13 0', K.ink(), 2));
    return G(x, y, s, o + H.face(0, -11, 0.75));
  }
  function dumpling(x, y, s) {
    var o = P('M-42 -12C-46 -40 -20 -46 -8 -62L-10 -76Q0 -82 10 -76L8 -62C20 -46 46 -40 42 -12Q36 2 0 0Q-36 2 -42 -12Z', DOUGH, 3);
    o += L('M-6 -60Q-18 -48 -28 -36M0 -60V-44M6 -60Q18 -48 28 -36', STONE2, 3) + L('M-8 -62H8', K.ink(), 3);
    return G(x, y, s, o + H.face(0, -22, 1.15));
  }
  function bunch(x, y) {
    var o = '', pts = [[-10, 0], [2, 1], [13, -1], [-4, 11], [8, 11], [2, 22]], i;
    for (i = 0; i < pts.length; i++) o += C(x + pts[i][0], y + pts[i][1], 8, GRAPE, 2.4) + C(x + pts[i][0] - 2, y + pts[i][1] - 2, 2, '#C7AEE6');
    return o;
  }
  function vine(x, y, s) {
    var o = L('M-36 0V-80M36 0V-80', K.ink(), 9) + L('M-36 -2V-78M36 -2V-78', WOOD, 4) + L('M-46 -74q22 -10 46 0t46 0', LEAF, 6);
    o += bunch(-18, -60) + bunch(18, -52) + E(-32, -80, 14, 9, LEAF, 2.6) + E(2, -78, 15, 10, LEAF, 2.6) + E(34, -80, 14, 9, LEAF, 2.6) + H.face(0, -20, 0.8);
    return G(x, y, s, o);
  }
  // nuts dipped in grape juice, hung up like candles
  function candles(x, y, s) {
    var o = L('M-40 0V-84M40 0V-84M-46 -84H46', K.ink(), 8) + L('M-40 -2V-82M40 -2V-82M-44 -84H44', WOOD, 3), i, j, cx;
    for (i = 0; i < 3; i++) {
      cx = -22 + i * 22;
      o += L('M' + cx + ' -82v12', K.ink(), 2);
      for (j = 0; j < 5; j++) o += E(cx, -68 + j * 11, 8 - (j === 4 ? 1.5 : 0), 7, i === 1 ? CANDY2 : CANDY, 2.4);
    }
    return G(x, y, s, o + E(-40, -2, 8, 4, LEAF, 2) + E(40, -2, 8, 4, LEAF, 2));
  }
  function tur() {
    var s = L('M-30 22V42M-16 26V44M6 26V44M20 22V42', K.ink(), 11) + L('M-30 22V40M-16 26V42M6 26V42M20 22V40', FUR, 5);
    s += K.live('wag', P('M-34 8L-52 -8L-30 -4Z', W, 3)) + E(-6, 14, 36, 24, FUR, 3.5) + E(-8, 25, 20, 9, DOUGH);
    s += P('M8 -38C-6 -66 -34 -60 -40 -40C-26 -52 -8 -48 2 -28ZM32 -40C40 -64 62 -60 66 -44C52 -52 44 -46 40 -30Z', HORN, 3);
    s += P('M4 -28Q-22 -34 -20 -18Q-6 -14 6 -18ZM38 -28Q62 -36 62 -20Q50 -14 36 -18Z', FUR, 3) + E(20, -16, 27, 26, FUR, 3.5);
    s += H.eye(10, -23, 7.5) + H.eye(31, -23, 7.5) + E(22, -3, 16, 11, DOUGH, 2.6) + E(22, -8, 5, 3.5, K.ink()) + L('M15 1q7 6 14 0', K.ink(), 2.4) + E(0, -9, 5, 3.5, '#FF8E9E') + E(42, -9, 5, 3.5, '#FF8E9E');
    return s;
  }

  return {
    id: 'georgia', name: 'Georgia', sky: '#B5DCF7', line: '#9DCDF0', ground: '#C3D97F', ground2: '#86B05A', house: '#FFF4E0',
    accent: '#8E3F6E', accent2: '#D38AB4', ink: INK, wallInk: INK, boardA: '#FBF8FD', boardB: '#EFE8F5',
    monument: towers, props: [breadboat, dumpling, vine, candles],
    sky2: function () {
      function mount(x, w, h) {
        var t = 700 - h;
        return P('M' + (x - w / 2) + ' 700L' + (x - w * 0.06) + ' ' + t + 'L' + (x + w * 0.04) + ' ' + (t + 30) + 'L' + (x + w * 0.12) + ' ' + (t + 8) + 'L' + (x + w / 2) + ' 700Z', '#9CA6C6', 3) +
          P('M' + (x - w * 0.17) + ' ' + (t + h * 0.26) + 'L' + (x - w * 0.06) + ' ' + t + 'L' + (x + w * 0.04) + ' ' + (t + 30) + 'L' + (x + w * 0.12) + ' ' + (t + 8) + 'L' + (x + w * 0.22) + ' ' + (t + h * 0.26) + 'l' + -w * 0.09 + ' -10l' + -w * 0.1 + ' 14l' + -w * 0.1 + ' -12Z', W, 3);
      }
      return H.sun(1085, 110, 40) + H.cloud(300, 120, 1.1) + H.cloud(850, 190, 0.8) + mount(520, 640, 350) + mount(880, 420, 260) +
        H.hill(330, 710, 640, 120, '#93C068') + H.hill(800, 710, 620, 100, '#87B660');
    },
    pet: { move: 'hop', draw: tur }
  };
});
