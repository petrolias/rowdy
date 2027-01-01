/* The face of a block: two eyes and the mouth that blocks/blocks.json gives it. */
(function () {
  'use strict';

  var Gfx = globalThis.RowdyGfx;

  // face states: 0 none, 1 asleep, 2 awake looking down, 3 left, 4 right, 5 wide open (clearing)
  // part: 'eyes' or 'mouth' draws that alone, for the choices of the editor
  function drawFace(g, type, S, dpr, state, part) {
    var kit = Gfx.kit, INK = kit.INK, WHITE = kit.WHITE, look = Gfx.looks[type];
    var css = S / dpr;
    var cx = S / 2;
    var lx = state === 3 ? -1 : state === 4 ? 1 : 0;
    var ly = state === 3 || state === 4 ? 0.3 : state === 5 ? 0 : 1;
    var line = Gfx.colors.eye[type];
    var side;

    if (css < 17) {
      if (state === 1) return;
      var u = Math.max(1, Math.round(dpr));
      var ew = 2 * u, eh = 3 * u, ring = u;
      var y = Math.round(S * 0.46 - eh / 2);
      var mid = Math.round(cx);
      for (side = 0; side < 2; side++) {
        var x = side ? mid + u : mid - u - ew;
        g.fillStyle = INK;
        g.fillRect(x - ring, y - ring, ew + 2 * ring, eh + 2 * ring);
        g.fillStyle = WHITE;
        g.fillRect(x, y, ew, eh);
        g.fillStyle = INK;
        g.fillRect(x + (lx < 0 ? 0 : lx > 0 ? u : (side ? 0 : u)), y + (ly > 0.5 ? eh - u : u), u, u);
      }
      return;
    }

    var k = S / 32;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    if (part === 'mouth') {
      // no eyes
    } else if (state === 1) {
      g.strokeStyle = line;
      g.lineWidth = Math.max(dpr * 1.2, 2.3 * k);
      for (side = -1; side <= 1; side += 2) {
        var ex0 = cx + side * 6 * k;
        g.beginPath();
        g.moveTo(ex0 - 3.8 * k, 13.5 * k);
        g.quadraticCurveTo(ex0, 17.5 * k, ex0 + 3.8 * k, 13.5 * k);
        g.stroke();
      }
    } else {
      var big = state === 5 ? 1.15 : 1;
      for (side = -1; side <= 1; side += 2) {
        var ex = cx + side * 5.4 * k, ey = 14 * k;
        g.beginPath();
        g.ellipse(ex, ey, 4.7 * k * big, 5.8 * k * big, 0, 0, 6.2832);
        g.fillStyle = WHITE;
        g.fill();
        g.lineWidth = Math.max(dpr * 0.8, 1.4 * k);
        g.strokeStyle = INK;
        g.stroke();
        g.beginPath();
        g.arc(ex + lx * 1.9 * k, ey + ly * 2.1 * k, (state === 5 ? 1.9 : 2.5) * k, 0, 6.2832);
        g.fillStyle = INK;
        g.fill();
      }
    }

    if (part !== 'mouth' && look.look === 'glasses') {
      // square frames, so they are not lost around the round eyes
      g.strokeStyle = INK;
      g.lineWidth = Math.max(dpr, 2.4 * k);
      for (side = -1; side <= 1; side += 2) { kit.roundPath(g, cx + side * 6.9 * k - 5.9 * k, 8 * k, 11.8 * k, 12 * k, 3 * k, 3 * k, 3 * k, 3 * k); g.stroke(); }
      g.beginPath();
      g.moveTo(cx - 1.2 * k, 12 * k); g.lineTo(cx + 1.2 * k, 12 * k);
      g.moveTo(cx - 12.6 * k, 12 * k); g.lineTo(0, 10.5 * k);
      g.moveTo(cx + 12.6 * k, 12 * k); g.lineTo(S, 10.5 * k);
      g.stroke();
    } else if (part !== 'mouth' && look.look === 'lashes' && state !== 1) {
      g.strokeStyle = line;
      g.lineWidth = Math.max(dpr, 1.5 * k);
      g.beginPath();
      for (side = -1; side <= 1; side += 2) {
        g.moveTo(cx + side * 7.4 * k, 8.8 * k); g.lineTo(cx + side * 9.4 * k, 6 * k);
        g.moveTo(cx + side * 9.2 * k, 11 * k); g.lineTo(cx + side * 12.4 * k, 9.4 * k);
      }
      g.stroke();
    }

    if (css < 20 || part === 'eyes') return;
    var my = 24 * k;
    // wide open: a big round mouth; asleep: the block's `sleep`; else its `mouth`
    var shape = state === 5 ? 'o' : state === 1 ? look.sleep : look.mouth;
    // a block of the player's own has a dark mouth on every colour, with a thin light edge
    var own = !!look.look, w = Math.max(dpr, 1.9 * k);
    function edged() {
      if (own) { g.strokeStyle = WHITE; g.lineWidth = w + Math.max(dpr, 1.5 * k); g.stroke(); g.strokeStyle = INK; }
      g.lineWidth = w;
      g.stroke();
    }
    g.strokeStyle = own ? INK : line;
    g.fillStyle = own ? INK : line;
    g.lineWidth = w;
    g.beginPath();
    if (shape === 'o') {
      g.ellipse(cx, my + 0.4 * k, (state === 5 ? 2.8 : 1.9) * k, (state === 5 ? 3.2 : 2.1) * k, 0, 0, 6.2832);
      if (own) edged();
      g.fill();
    } else if (shape === 'moustache') {
      // dark on every block, with a thin light edge so a dark block does not swallow it
      for (side = -1; side <= 1; side += 2) {
        g.beginPath();
        g.moveTo(cx, my - 2.6 * k);
        g.quadraticCurveTo(cx + side * 4 * k, my - 4.4 * k, cx + side * 6.4 * k, my - 0.6 * k);
        g.quadraticCurveTo(cx + side * 8.4 * k, my - 0.4 * k, cx + side * 8.2 * k, my - 2.6 * k);
        g.quadraticCurveTo(cx + side * 9 * k, my + 1.8 * k, cx + side * 5.4 * k, my + 1.6 * k);
        g.quadraticCurveTo(cx + side * 2.4 * k, my + 1.4 * k, cx, my - 0.4 * k);
        g.strokeStyle = WHITE; g.lineWidth = Math.max(dpr, 1.6 * k); g.stroke();
        g.fillStyle = INK; g.fill();
      }
      g.strokeStyle = own ? INK : line;
      g.beginPath();
      g.moveTo(cx - 2.2 * k, my + 2.8 * k); g.quadraticCurveTo(cx, my + 4.4 * k, cx + 2.2 * k, my + 2.8 * k);
      edged();
    } else if (shape === 'tongue') {
      g.ellipse(cx + 0.8 * k, my + 2.3 * k, 2.1 * k, 2.4 * k, 0, 0, 6.2832);
      g.fillStyle = '#F2607D'; g.fill();
      g.beginPath();
      g.moveTo(cx - 3.8 * k, my - 0.8 * k); g.quadraticCurveTo(cx, my + 3.2 * k, cx + 3.8 * k, my - 0.8 * k);
      edged();
    } else if (shape === 'frown') {
      g.moveTo(cx - 4 * k, my + 1.5 * k); g.quadraticCurveTo(cx, my - 2 * k, cx + 4 * k, my + 1.5 * k);
      edged();
    } else if (shape === 'flat') {
      g.moveTo(cx - 2.6 * k, my); g.lineTo(cx + 2.6 * k, my);
      edged();
    } else if (shape === 'wave') {
      g.moveTo(cx - 4 * k, my); g.quadraticCurveTo(cx - 2 * k, my - 2 * k, cx, my); g.quadraticCurveTo(cx + 2 * k, my + 2 * k, cx + 4 * k, my);
      edged();
    } else {
      g.moveTo(cx - 3.8 * k, my - 0.8 * k); g.quadraticCurveTo(cx, my + 3.2 * k, cx + 3.8 * k, my - 0.8 * k);
      edged();
    }
  }

  Gfx.face = drawFace;
})();
