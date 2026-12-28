/* Row slide: the rows that clear move away from each other, one to the left and the next to the right. */
(function () {
  'use strict';

  globalThis.RowdyFx.add('rowSlide', {
    // how far row number i has moved, in cells, when the clear is prog (0 to 1) done
    cells: function (prog, i, cols, reduced) {
      var slide = reduced ? 0 : Math.max(0, (prog - 0.3) / 0.7);
      slide = slide * slide;
      var dir = i % 2 ? -1 : 1;
      return dir * slide * (cols + 0.5);
    }
  });
})();
