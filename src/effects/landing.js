/* Landing: a piece that comes to rest squashes for a moment; a dropped one also kicks up dust and nudges the pile. */
(function () {
  'use strict';

  // 1 at the hit, 0 at the end: quick start, soft end
  function left(t) { return t >= 1 ? 0 : (1 - t) * (1 - t); }

  function puff(g, x, y, r, side, ink) {
    [[0, 0, 1], [side, 0.2, 0.7], [-side, 0.3, 0.55]].forEach(function (p) {
      g.beginPath();
      g.arc(x + p[0] * r, y + p[1] * r, r * p[2], 0, Math.PI * 2);
      g.fillStyle = '#FFFFFF';
      g.fill();
      g.strokeStyle = ink;
      g.lineWidth = Math.max(1, r * 0.22);
      g.stroke();
    });
  }

  // t below is how much of MS has passed, 0 to 1
  globalThis.RowdyFx.add('landing', {
    MS: 260,
    // how wide and how tall the piece is drawn, from its feet
    squash: function (t, dropped) {
      var k = left(t) * (dropped ? 0.22 : 0.12);
      return { x: 1 + k, y: 1 - k };
    },
    // how far down the pile is pushed by a drop, in cells
    nudge: function (t) { return left(t * 2) * 0.18; },
    // two puffs run out from the feet (left and right edge, in pixels) and shrink away
    dust: function (g, leftX, rightX, y, cell, t, ink) {
      var r = cell * 0.2 * (1 - t * t), run = cell * 0.5 * (1 - left(t));
      if (r < 1) return;
      puff(g, leftX - run, y - r, r, -1, ink);
      puff(g, rightX + run, y - r, r, 1, ink);
    },
    // a short line above each side of a dropped piece, showing where it came from
    lines: function (g, leftX, rightX, top, cell, rows, t, ink) {
      var long = cell * Math.min(rows, 3) * left(t), w = Math.max(2, cell * 0.1);
      if (long < 1) return;
      g.fillStyle = ink;
      g.fillRect(leftX + cell * 0.3, top - long - cell * 0.2, w, long);
      g.fillRect(rightX - cell * 0.3 - w, top - long * 0.7 - cell * 0.2, w, long * 0.7);
    }
  });
})();
