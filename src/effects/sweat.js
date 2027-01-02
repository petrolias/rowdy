/* Sweat: a drop beside a face on the board, for when the stack stands high. Painted on the window's canvas. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('sweat', {
    // a drop in the top right corner of the cell at x, y with side S, outlined in ink
    paint: function (g, x, y, S, ink) {
      var cx = x + S * 0.84, top = y + S * 0.04, r = S * 0.13;
      g.beginPath();
      g.moveTo(cx, top);
      g.quadraticCurveTo(cx + r * 1.4, top + r * 2.6, cx, top + r * 2.7);
      g.quadraticCurveTo(cx - r * 1.4, top + r * 2.6, cx, top);
      g.fillStyle = '#7FD0F5';
      g.fill();
      g.lineWidth = Math.max(1, S * 0.05);
      g.strokeStyle = ink;
      g.stroke();
    }
  });
})();
