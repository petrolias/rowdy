/* The face of a block: two eyes and the mouth that blocks/blocks.json gives it. */
(function () {
  'use strict';

  var Gfx = globalThis.RowdyGfx;

  // face states: 0 none, 1 asleep, 2 awake looking down, 3 left, 4 right, 5 wide open (clearing)
  function drawFace(g, type, S, dpr, state) {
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
    if (state === 1) {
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

    if (css < 20) return;
    var my = 24 * k;
    // wide open: a big round mouth; asleep: the block's `sleep`; else its `mouth`
    var shape = state === 5 ? 'o' : state === 1 ? look.sleep : look.mouth;
    g.strokeStyle = line;
    g.fillStyle = line;
    g.lineWidth = Math.max(dpr, 1.9 * k);
    g.beginPath();
    if (shape === 'o') {
      g.ellipse(cx, my + 0.4 * k, (state === 5 ? 2.8 : 1.9) * k, (state === 5 ? 3.2 : 2.1) * k, 0, 0, 6.2832);
      g.fill();
    } else if (shape === 'frown') {
      g.moveTo(cx - 4 * k, my + 1.5 * k); g.quadraticCurveTo(cx, my - 2 * k, cx + 4 * k, my + 1.5 * k);
      g.stroke();
    } else if (shape === 'flat') {
      g.moveTo(cx - 2.6 * k, my); g.lineTo(cx + 2.6 * k, my);
      g.stroke();
    } else if (shape === 'wave') {
      g.moveTo(cx - 4 * k, my); g.quadraticCurveTo(cx - 2 * k, my - 2 * k, cx, my); g.quadraticCurveTo(cx + 2 * k, my + 2 * k, cx + 4 * k, my);
      g.stroke();
    } else {
      g.moveTo(cx - 3.8 * k, my - 0.8 * k); g.quadraticCurveTo(cx, my + 3.2 * k, cx + 3.8 * k, my - 0.8 * k);
      g.stroke();
    }
  }

  Gfx.face = drawFace;
})();
