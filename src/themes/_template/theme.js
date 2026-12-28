/* Name: one sentence about the place. Copy this folder to themes/<nn>-<id>/. Countries copy 40-greece instead. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, R = K.R, C = K.C, G = K.G;
  var W = '#FFFFFF', INK = '#12343F';
  function nothing() { return ''; }

  return {
    id: 'myid', name: 'Name', group: 'fun', // 'cute', 'fun', 'adventure' or 'countries'
    tokens: { wall: '#BFE6F5', wallLine: '#A8D8EC', wallInk: INK, ink: INK, boardA: '#F3FAFD', boardB: '#E4F2F9',
      ghost: INK, shutterA: '#2F6FD0', shutterB: '#7FB2F0', junk: '#B9824F', junkEdge: '#E2B27C', solidA: '#9AA4AE',
      solidB: '#C9D0D6', fog: '#F8FBFC', button: '#FFF8E8', buttonInk: INK, chosen: '#FFD83D', chosenInk: INK, dark: false },
    look: { frame: '#2F6FD0', inside: '#F3FAFD', stripe: '#E4F2F9', sill: '#7FB2F0', under: '#B9C873' },
    awningHeight: 50,
    pet: { move: 'fly', draw: function () { return C(0, 0, 30, W, 3); } }, // fly, swim, drive, float, hop or fall
    back: function () { return R(-400, -400, 1520, 1100, '#BFE6F5'); }, // behind the windows, 720 x 300
    front: function () { return P('M-400 268H1120V700H-400Z', '#F5E3B5', 3); },
    backdrop: function () { return R(-10, -10, 1220, 820, '#BFE6F5'); }, // 1200 x 800
    picture: function () { return C(80, 48, 30, W, 3); }, // the card, 160 x 96
    closed: function (x, y, w, h) { return R(x, y, w, h, '#2F6FD0', 3, 4); }, // a shut window
    winnerBack: nothing, // 160 x 200
    winnerFront: nothing,
    confetti: function (k, x, y, rot, col) { return G(x, y, 1, R(-5, -3, 10, 6, col, 1.8, 1), rot); },
    junk: function (g, x, y, s, color, symbolPath, u, lw) { K.box2(g, x + lw / 2, y + lw / 2, s - lw, s - lw, s * 0.14, color, lw, K.ink()); },
    solid: function (g, x, y, s, col, u) { K.box2(g, x + u(0.1), y + u(0.1), u(0.8), u(0.8), u(0.1), '#C9D0D6', 0); }
  };
});
